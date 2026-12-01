// Carrega os content scripts do SigaaUI em um DOM sintético (jsdom), na mesma
// ordem declarada em extension/manifest.json. Como todos os scripts rodam no
// world MAIN e não usam APIs chrome.*, isso reproduz a injeção real da extensão.
// Fixtures contêm apenas DADOS FICTÍCIOS.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { JSDOM, VirtualConsole } from 'jsdom';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const EXT_DIR = path.join(ROOT, 'extension');
export const FIXTURES_DIR = path.join(ROOT, 'test', 'fixtures');

export function readManifest() {
    return JSON.parse(readFileSync(path.join(EXT_DIR, 'manifest.json'), 'utf8'));
}

export function contentScriptFiles() {
    return readManifest().content_scripts[0].js;
}

export function fixture(name) {
    return readFileSync(path.join(FIXTURES_DIR, name), 'utf8');
}

/**
 * Cria uma página sintética e injeta a extensão.
 * @param {object} opts
 * @param {string} opts.html  HTML da página (fixture)
 * @param {string} opts.url   URL simulada (define host/path para o roteador)
 * @param {boolean} [opts.inject=true] injeta os content scripts
 * @param {(window) => void} [opts.before] roda antes da injeção (ex.: localStorage)
 */
export function loadPage({ html, url, inject = true, before } = {}) {
    const errors = [];
    const virtualConsole = new VirtualConsole();
    virtualConsole.on('jsdomError', (e) => errors.push(e));
    virtualConsole.on('error', (...a) => errors.push(new Error(a.join(' '))));

    const dom = new JSDOM(html, {
        url,
        runScripts: 'outside-only',
        pretendToBeVisual: true,
        virtualConsole,
    });
    const { window } = dom;

    // Registro de efeitos colaterais que um navegador real executaria.
    const calls = { submit: [], requestSubmit: [], fetch: [], reload: 0, clicks: [] };
    const FormProto = window.HTMLFormElement.prototype;
    FormProto.submit = function () { calls.submit.push(this); };
    FormProto.requestSubmit = function (btn) { calls.requestSubmit.push({ form: this, btn }); };
    window.fetch = (u) => { calls.fetch.push(String(u)); return Promise.resolve({ ok: true }); };
    // jsdom não implementa innerText; textContent é equivalente para estes fixtures.
    if (!('innerText' in window.HTMLElement.prototype)) {
        Object.defineProperty(window.HTMLElement.prototype, 'innerText', {
            get() { return this.textContent; },
            configurable: true,
        });
    }
    // Navegação real (clique em <a href>) não existe no jsdom: registra o alvo.
    window.document.addEventListener('click', (e) => {
        const a = e.target.closest && e.target.closest('a[href]');
        if (a) { calls.clicks.push(a.getAttribute('href')); e.preventDefault(); }
    });

    // Executa os <script> inline do fixture (ex.: variáveis do menu cmDraw), como a página real faria.
    for (const el of window.document.querySelectorAll('script:not([src])')) window.eval(el.textContent);

    if (before) before(window);

    if (inject) {
        for (const file of contentScriptFiles()) {
            const code = readFileSync(path.join(EXT_DIR, file), 'utf8');
            window.eval(code + '\n//# sourceURL=' + file);
        }
    }
    return { dom, window, document: window.document, calls, errors };
}

export const URLS = {
    ufjLogin: 'https://sigaa.sistemas.ufj.edu.br/sigaa/verTelaLogin.do',
    ufgLogin: 'https://sso.ufg.br/cas/login?service=https%3A%2F%2Fsigaa.sistemas.ufg.br%2Fsigaa%2F',
    ufjNotice: 'https://sigaa.sistemas.ufj.edu.br/sigaa/telaAvisoLogon.jsf',
    ufjDashboard: 'https://sigaa.sistemas.ufj.edu.br/sigaa/portais/discente/discente.jsf',
    ufgDashboard: 'https://sigaa.sistemas.ufg.br/sigaa/portais/discente/discente.jsf',
    ufjGrades: 'https://sigaa.sistemas.ufj.edu.br/sigaa/portais/discente/discente.jsf#notas',
    ufjInner: 'https://sigaa.sistemas.ufj.edu.br/sigaa/graduacao/matricula/turmas_selecionadas.jsf',
    ufjInstrucoes: 'https://sigaa.sistemas.ufj.edu.br/sigaa/graduacao/matriculaGraduacao/telaInstrucoes.jsf',
    ufjTurma: 'https://sigaa.sistemas.ufj.edu.br/sigaa/ava/index.jsf',
};
