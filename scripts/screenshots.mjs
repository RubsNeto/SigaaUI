// Gera capturas de tela do SigaaUI com a extensão real carregada no Chromium,
// sobre páginas SINTÉTICAS (test/fixtures, dados fictícios). Nenhum acesso a
// SIGAA real. Saída: docs/screenshots/*.png
// Uso: npm run screenshots   (CHROMIUM_PATH opcional)
import { chromium } from '@playwright/test';
import { readFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXT = path.join(ROOT, 'extension');
const OUT = path.join(ROOT, 'docs', 'screenshots');
mkdirSync(OUT, { recursive: true });

const SHOTS = [
    ['login', 'https://sigaa.sistemas.ufj.edu.br/sigaa/verTelaLogin.do', 'login-ufj.html'],
    ['dashboard', 'https://sigaa.sistemas.ufj.edu.br/sigaa/portais/discente/discente.jsf', 'dashboard.html'],
    ['dashboard-dark', 'https://sigaa.sistemas.ufj.edu.br/sigaa/portais/discente/discente.jsf', 'dashboard.html', 'dark'],
    ['notas', 'https://sigaa.sistemas.ufj.edu.br/sigaa/portais/discente/discente.jsf?notas', 'grades.html'],
    ['matricula', 'https://sigaa.sistemas.ufj.edu.br/sigaa/graduacao/matricula/turmas.jsf', 'selected-classes.html'],
    ['turmas-curriculo', 'https://sigaa.sistemas.ufj.edu.br/sigaa/graduacao/matricula/turmas.jsf', 'curriculum-classes.html'],
    ['login-mobile', 'https://sigaa.sistemas.ufj.edu.br/sigaa/verTelaLogin.do', 'login-ufj.html', 'light', { width: 390, height: 844 }],
];

const ctx = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    executablePath: process.env.CHROMIUM_PATH || undefined,
    headless: true,
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    args: [`--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`],
});
// Só os logos públicos das instituições saem para a rede; todo o resto é bloqueado.
const LOGO_HOSTS = ['upload.wikimedia.org', 'files.cercomp.ufg.br'];
await ctx.route('**/*', (r) => (LOGO_HOSTS.includes(new URL(r.request().url()).hostname) ? r.continue() : r.abort()));

const page = ctx.pages()[0] || await ctx.newPage();
await page.emulateMedia({ reducedMotion: 'reduce' });
for (const [name, url, file, theme = 'light', viewport] of SHOTS) {
    await page.setViewportSize(viewport || { width: 1280, height: 800 });
    await page.addInitScript((t) => localStorage.setItem('sr-theme', t), theme);
    await page.unroute(url).catch(() => {});
    await page.route(url, (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: readFileSync(path.join(ROOT, 'test/fixtures', file), 'utf8') }));
    await page.goto(url);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, `${name}.png`) });
    console.log('ok', name);
}
await ctx.close();
