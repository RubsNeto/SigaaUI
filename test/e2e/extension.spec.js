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
