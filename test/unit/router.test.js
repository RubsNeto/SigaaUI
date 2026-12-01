import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { loadPage, fixture, URLS, EXT_DIR } from '../helpers/harness.js';

const cases = [
    ['login-ufj.html', URLS.ufjLogin, 'login'],
    ['login-ufg-cas.html', URLS.ufgLogin, 'login'],
    ['notice.html', URLS.ufjNotice, 'notice'],
    ['dashboard.html', URLS.ufjDashboard, 'dashboard'],
    ['dashboard.html', URLS.ufgDashboard, 'dashboard'],
    ['grades.html', URLS.ufjGrades, 'grades'],
    ['selected-classes.html', URLS.ufjInner, 'inner'],
    ['curriculum-classes.html', URLS.ufjInner, 'inner'],
    ['inner.html', URLS.ufjInner, 'inner'],
    ['turma-virtual.html', URLS.ufjTurma, 'turma'],
];

for (const [file, url, expected] of cases) {
    test(`detectPage: ${file} em ${new URL(url).hostname} → ${expected}`, () => {
        const { window, errors } = loadPage({ html: fixture(file), url });
        assert.equal(window.SigaaUI.detectPage(), expected);
        assert.deepEqual(errors, []);
    });
}

test('logout (dispatch=logOff) não é tratado como tela de login', () => {
    const { window } = loadPage({
        html: '<html><body></body></html>',
        url: 'https://sigaa.sistemas.ufj.edu.br/sigaa/logar.do?dispatch=logOff',
    });
    assert.equal(window.SigaaUI.detectPage(), null);
});

test('portal do discente sem marcadores do dashboard cai para página interna', () => {
    const { window } = loadPage({ html: fixture('inner.html'), url: URLS.ufjDashboard });
    assert.equal(window.SigaaUI.detectPage(), 'inner');
});

test('detectInstitution usa hostname exato', () => {
    const { window } = loadPage({ html: '<html><body></body></html>', url: URLS.ufjLogin });
    const S = window.SigaaUI;
    assert.equal(S.detectInstitution('sigaa.sistemas.ufj.edu.br').id, 'ufj');
    assert.equal(S.detectInstitution('sigaa.sistemas.ufg.br').id, 'ufg');
    assert.equal(S.detectInstitution('sso.ufg.br').id, 'ufg');
    assert.equal(S.detectInstitution('SIGAA.SISTEMAS.UFG.BR').id, 'ufg');
    assert.equal(S.detectInstitution('ufg.br.example.com'), null);
    assert.equal(S.detectInstitution('sigaa.example.edu.br'), null);
});

test('host sem adaptador: a extensão não altera a página', () => {
    const { document } = loadPage({
        html: fixture('login-ufj.html'),
        url: 'https://sigaa.outra-universidade.example/sigaa/verTelaLogin.do',
    });
    assert.equal(document.querySelector('#login-redesign'), null);
    assert.equal(document.querySelector('#sr-base-a11y-css'), null);
});

test('registerInstitution valida campos obrigatórios', () => {
    const { window } = loadPage({ html: '<html><body></body></html>', url: URLS.ufjLogin });
    assert.throws(() => window.SigaaUI.registerInstitution({ id: 'x' }), /campo obrigatório/);
});

test('adaptador pode sobrescrever a detecção de página (ponto de extensão)', () => {
    const { window } = loadPage({ html: '<html><body></body></html>', url: URLS.ufjDashboard });
    const S = window.SigaaUI;
    S.INSTITUTIONS.UFJ.detectPage = (loc) => (loc.pathname.includes('discente') ? 'grades' : null);
    assert.equal(S.detectPage(), 'grades');
});

test('inicialização dupla é ignorada', () => {
    const { window, document } = loadPage({ html: fixture('login-ufj.html'), url: URLS.ufjLogin });
    window.eval(readFileSync(path.join(EXT_DIR, 'content/bootstrap.js'), 'utf8'));
    assert.equal(document.querySelectorAll('#login-redesign').length, 1);
});
