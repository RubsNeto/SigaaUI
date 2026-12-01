// Página pública e demonstração (GitHub Pages), servidas a partir de dist-site/.
import AxeBuilder from '@axe-core/playwright';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { test, expect } from './fixtures.js';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const SITE = path.join(ROOT, 'dist-site');
const ORIGIN = 'https://sigaaui.test';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };

test.beforeAll(() => { execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build-site.mjs')]); });

async function serveSite(page) {
    await page.route(`${ORIGIN}/**`, (route) => {
        let p = decodeURIComponent(new URL(route.request().url()).pathname);
        if (p.endsWith('/')) p += 'index.html';
        const file = path.join(SITE, p);
        if (!file.startsWith(SITE) || !existsSync(file)) return route.fulfill({ status: 404, body: 'not found' });
        return route.fulfill({ contentType: TYPES[path.extname(file)] || 'application/octet-stream', body: readFileSync(file) });
    });
}

for (const scheme of ['light', 'dark']) {
    test(`site: página inicial acessível (${scheme})`, async ({ page }) => {
        await serveSite(page);
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
        await page.goto(`${ORIGIN}/`);
        await expect(page.locator('h1')).toBeVisible();
        const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
        const overflow = await page.setViewportSize({ width: 375, height: 800 })
            .then(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
        expect(overflow).toBeLessThanOrEqual(1);
    });
}

const DEMO = [['dashboard', '#sigaa-redesign'], ['login', '#login-redesign'], ['grades', '#grades-redesign'], ['selected', '.mat-page-top'], ['curriculum', '.tc-page-top'], ['notice', '#notice-redesign']];
for (const [key, sel] of DEMO) {
    test(`demonstração roda o código real da extensão: ${key}`, async ({ page }) => {
        await serveSite(page);
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        await page.goto(`${ORIGIN}/demo/frame.html?page=${key}`);
        await expect(page.locator(sel)).toBeVisible();
        expect(errors).toEqual([]);
    });
}

test('demonstração não envia formulários nem navega para fora', async ({ page }) => {
    await serveSite(page);
    const external = [];
    page.on('request', (r) => { if (new URL(r.url()).origin !== ORIGIN) external.push(r.url()); });
    await page.goto(`${ORIGIN}/demo/frame.html?page=selected`);
    await page.click('#mat-btn-confirm');
    await page.goto(`${ORIGIN}/demo/frame.html?page=login`);
    await page.fill('#sr-login-user', 'ficticio');
    await page.fill('#sr-login-pass', 'ficticio');
    await page.click('.lr-submit');
    await expect(page.locator('#demo-msg')).toBeVisible();
    expect(page.url()).toContain('/demo/frame.html');
    expect(external.filter((u) => !/wikimedia|cercomp/.test(u))).toEqual([]);
});
