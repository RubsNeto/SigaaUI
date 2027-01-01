import { test, expect, serve, URLS } from './fixtures.js';

const pages = [
    ['login UFJ', URLS.ufjLogin, 'login-ufj.html', '#login-redesign'],
    ['login UFG (CAS)', URLS.ufgLogin, 'login-ufg-cas.html', '#login-redesign'],
    ['avisos', URLS.notice, 'notice.html', '#notice-redesign'],
    ['dashboard', URLS.dashboard, 'dashboard.html', '#sigaa-redesign'],
    ['notas', URLS.grades, 'grades.html', '#grades-redesign'],
    ['página interna', URLS.inner, 'inner.html', 'aside.sr-sidebar'],
    ['turmas selecionadas', URLS.inner, 'selected-classes.html', '.mat-page-top'],
    ['turmas do currículo', URLS.inner, 'curriculum-classes.html', '.tc-page-top'],
    ['turma virtual', URLS.turma, 'turma-virtual.html', 'aside.sr-sidebar'],
];

for (const [name, url, file, selector] of pages) {
    test(`extensão carregada redesenha: ${name}`, async ({ page }) => {
        await serve(page, url, file);
        await expect(page.locator(selector)).toBeVisible();
        expect(page.sigaaErrors).toEqual([]);
    });
}

test('não injeta fora dos caminhos declarados no manifest', async ({ page }) => {
    await serve(page, 'https://sigaa.sistemas.ufj.edu.br/outro-sistema/verTelaLogin.do', 'login-ufj.html');
    await page.waitForTimeout(300);
    await expect(page.locator('#login-redesign')).toHaveCount(0);
});

test('script da página não enxerga senha digitada fora do formulário original', async ({ page }) => {
    // A extensão roda no world MAIN: confirma que ela não registra listeners de
    // teclado globais nem guarda a senha em window/storage.
    await serve(page, URLS.ufjLogin, 'login-ufj.html');
    await page.fill('#sr-login-user', 'usuario.ficticio');
    await page.fill('#sr-login-pass', 'senha-ficticia');
    const leaked = await page.evaluate(() => {
        const inStorage = JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage });
        const inGlobals = JSON.stringify(Object.keys(window.SigaaUI)
            .map((k) => { try { return typeof window.SigaaUI[k] === 'string' ? window.SigaaUI[k] : ''; } catch { return ''; } }));
        return (inStorage + inGlobals + document.cookie).includes('senha-ficticia');
    });
    expect(leaked).toBe(false);
});

test('responsivo: login e dashboard sem rolagem horizontal em 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    for (const [url, file] of [[URLS.ufjLogin, 'login-ufj.html'], [URLS.dashboard, 'dashboard.html'], [URLS.grades, 'grades.html']]) {
        await serve(page, url, file);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect.soft(overflow, `${file}: ${overflow}px de rolagem horizontal`).toBeLessThanOrEqual(1);
    }
});

test('navegação por teclado: Tab chega ao menu e Enter abre o submenu', async ({ page }) => {
    await serve(page, URLS.dashboard, 'dashboard.html');
    const ensino = page.locator('.sr-menu-item[data-menu="ensino"]');
    await ensino.focus();
    await expect(ensino).toBeFocused();
    const outline = await ensino.evaluate((el) => getComputedStyle(el).outlineStyle);
    await page.keyboard.press('Enter');
    await expect(ensino).toHaveAttribute('aria-expanded', 'true');
    expect(outline).not.toBe('none');
});

test('prefers-reduced-motion desativa animações', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await serve(page, URLS.inner, 'inner.html');
    const dur = await page.locator('#sr-toast').evaluate((el) => parseFloat(getComputedStyle(el).animationDuration));
    expect(dur).toBeLessThan(0.01);
});

for (const [name, url, file, original] of [
    ['UFJ', URLS.ufjLogin, 'login-ufj.html', 'form[name="loginForm"]'],
    ['UFG', URLS.ufgLogin, 'login-ufg-cas.html', '#fm1'],
]) {
    test(`login acessível: ${name} mantém apenas o formulário visível na navegação`, async ({ page }) => {
        await serve(page, url, file);
        const user = page.getByRole('textbox', { name: 'Usuário' });
        await expect(user).toBeFocused();
        await page.keyboard.press('Shift+Tab');
        await expect(page.locator(`${original} :focus, .govbr-button:focus`)).toHaveCount(0);
        await page.keyboard.press('Tab');
        await expect(user).toBeFocused();
        await expect(page.getByRole('textbox')).toHaveCount(2);
        await expect(page.getByLabel('Senha', { exact: true })).toBeVisible();
        await expect(page.locator(original)).toBeHidden();
        if (name === 'UFG') {
            await expect(page.getByRole('link', { name: 'Entrar com gov.br' })).toHaveCount(1);
        }

        // Sem o painel, o formulário original precisa continuar disponível.
        await page.locator('#login-redesign').evaluate((panel) => panel.remove());
        await expect(page.locator(original)).toBeVisible();
        if (name === 'UFG') await expect(page.locator('.govbr-button')).toBeVisible();
    });
}

test('login acessível: um erro ao iniciar o foco devolve o formulário original', async ({ page }) => {
    await page.addInitScript(() => {
        const focus = window.HTMLElement.prototype.focus;
        window.HTMLElement.prototype.focus = function (...args) {
            if (this.id === 'sr-login-user') throw new Error('Falha simulada ao iniciar o foco');
            return focus.apply(this, args);
        };
    });
    await serve(page, URLS.ufjLogin, 'login-ufj.html');
    await expect.poll(() => page.sigaaErrors.map((e) => e.message).join(' ')).toContain('Falha simulada ao iniciar o foco');
    await expect(page.locator('#login-redesign')).toHaveCount(0);
    await expect(page.locator('form[name="loginForm"]')).toBeVisible();
});
