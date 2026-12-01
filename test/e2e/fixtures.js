// Contexto do Chromium com a extensão SigaaUI carregada e rede 100% simulada.
import { test as base, chromium } from '@playwright/test';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const EXT = path.join(ROOT, 'extension');
const FIX = path.join(ROOT, 'test', 'fixtures');
const PNG_1PX = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');

export const URLS = {
    ufjLogin: 'https://sigaa.sistemas.ufj.edu.br/sigaa/verTelaLogin.do',
    ufgLogin: 'https://sso.ufg.br/cas/login?service=x',
    notice: 'https://sigaa.sistemas.ufj.edu.br/sigaa/telaAvisoLogon.jsf',
    dashboard: 'https://sigaa.sistemas.ufj.edu.br/sigaa/portais/discente/discente.jsf',
    grades: 'https://sigaa.sistemas.ufj.edu.br/sigaa/portais/discente/discente.jsf?notas',
    inner: 'https://sigaa.sistemas.ufj.edu.br/sigaa/graduacao/matricula/turmas.jsf',
    turma: 'https://sigaa.sistemas.ufj.edu.br/sigaa/ava/index.jsf',
};

export const test = base.extend({
    // eslint-disable-next-line no-empty-pattern
    context: async ({}, use) => {
        const context = await chromium.launchPersistentContext('', {
            // PW_CHANNEL=msedge roda no Microsoft Edge instalado (aceita --load-extension).
            channel: process.env.PW_CHANNEL || 'chromium',
            executablePath: process.env.PW_CHANNEL ? undefined : (process.env.CHROMIUM_PATH || undefined),
            headless: true,
            viewport: { width: 1366, height: 900 },
            args: [`--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`],
        });
        // Bloqueia toda a rede; fixtures são servidas pela função serve().
        await context.route('**/*', (route) => {
            const type = route.request().resourceType();
            if (type === 'image') return route.fulfill({ contentType: 'image/png', body: PNG_1PX });
            if (route.request().url().includes('logar.do?dispatch=logOff')) return route.fulfill({ body: '' });
            return route.abort();
        });
        await use(context);
        await context.close();
    },
    page: async ({ context }, use) => {
        const page = context.pages()[0] || await context.newPage();
        const errors = [];
        page.on('pageerror', (e) => errors.push(e));
        page.on('console', (m) => { if (m.type() === 'error' && m.text().includes('SigaaUI')) errors.push(new Error(m.text())); });
        page.sigaaErrors = errors;
        await use(page);
    },
});

/** Serve um fixture na URL informada e navega até ela. */
export async function serve(page, url, file, transform = (h) => h) {
    const html = transform(readFileSync(path.join(FIX, file), 'utf8'));
    await page.route(url, (route) => route.fulfill({ contentType: 'text/html; charset=utf-8', body: html }));
    await page.goto(url);
}

export { expect } from '@playwright/test';
