// Auditoria automatizada (axe-core) dos componentes criados pela extensão,
// critérios WCAG 2.0/2.1/2.2 A e AA. Não substitui avaliação manual com
// leitor de tela; ver docs/ACCESSIBILITY.md.
import AxeBuilder from '@axe-core/playwright';
import { test, expect, serve, URLS } from './fixtures.js';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const pages = [
    ['login UFJ', URLS.ufjLogin, 'login-ufj.html', '#login-redesign'],
    ['login UFG', URLS.ufgLogin, 'login-ufg-cas.html', '#login-redesign'],
    ['avisos', URLS.notice, 'notice.html', '#notice-redesign'],
    ['dashboard', URLS.dashboard, 'dashboard.html', '#sigaa-redesign'],
    ['notas', URLS.grades, 'grades.html', '#grades-redesign'],
    ['barra lateral interna', URLS.inner, 'inner.html', 'aside.sr-sidebar'],
    ['turmas selecionadas', URLS.inner, 'selected-classes.html', '#conteudo'],
    ['turmas do currículo', URLS.inner, 'curriculum-classes.html', '#tc-main'],
    ['turma virtual', URLS.turma, 'turma-virtual.html', 'aside.sr-sidebar'],
];

for (const theme of ['light', 'dark']) {
    for (const [name, url, file, root] of pages) {
        test(`axe (${theme}): ${name}`, async ({ page }) => {
            if (theme === 'dark') await page.addInitScript(() => localStorage.setItem('sr-theme', 'dark'));
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await serve(page, url, file);
            await page.locator(root).first().waitFor();
            // Espera estilos/fontes assentarem (no Edge o axe lia cores antes disso).
            await page.evaluate(() => document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))));
            const results = await new AxeBuilder({ page }).include(root).withTags(TAGS).analyze();
            const summary = results.violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.length}x ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
            if (process.env.A11Y_REPORT) console.log(`\n[${theme}] ${name}\n  ` + (summary.join('\n  ') || 'sem violações'));
            if (process.env.A11Y_JSON) {
                for (const v of results.violations) for (const n of v.nodes) {
                    console.log('A11YJSON ' + JSON.stringify({ theme, name, id: v.id, t: n.target.join(' '), d: n.any[0] && n.any[0].data }));
                }
            }
            expect(summary).toEqual([]);
        });
    }
}
