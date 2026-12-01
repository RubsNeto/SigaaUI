// Injeta payloads de XSS em todos os campos de texto que a extensão extrai das
// páginas do SIGAA e verifica que nada vira marcação ativa no redesign.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPage, fixture, URLS } from '../helpers/harness.js';

const PAYLOAD = '<img src=x onerror="window.__xss=1"><svg/onload="window.__xss=1"><script>window.__xss=1</script>';
const ENCODED = PAYLOAD.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Troca cada nó de texto "de dados" do fixture pelo payload (como texto, não marcação).
function poison(html) {
    return html.replace(/>([^<>]*[A-Za-zÀ-ú0-9][^<>]*)</g, (m, txt) => {
        if (/^\s*(var |\[)/.test(txt)) return m; // não mexe no <script> do menu cmDraw
        return '>' + txt + ENCODED + '<';
    });
}

const ROOTS = '#login-redesign, #notice-redesign, #sigaa-redesign, #grades-redesign, aside.sr-sidebar, #conteudo, #tc-main, #sr-toast';

const pages = [
    ['login-ufj.html', URLS.ufjLogin],
    ['login-ufg-cas.html', URLS.ufgLogin],
    ['notice.html', URLS.ufjNotice],
    ['notice-jsf.html', URLS.ufjNotice],
    ['dashboard.html', URLS.ufjDashboard],
    ['grades.html', URLS.ufjGrades],
    ['selected-classes.html', URLS.ufjInner],
    ['curriculum-classes.html', URLS.ufjInner],
    ['inner.html', URLS.ufjInner],
    ['turma-virtual.html', URLS.ufjTurma],
];

for (const [file, url] of pages) {
    test(`XSS: dados extraídos de ${file} são tratados como texto`, () => {
        const html = poison(fixture(file));
        assert.ok(html.includes('&lt;img src=x'), 'fixture envenenado');
        const { document, window, errors } = loadPage({ html, url });
        assert.deepEqual(errors, []);
        const roots = [...document.querySelectorAll(ROOTS)].filter((r) => !r.closest('#mat-hidden-forms, #tc-hidden-forms'));
        assert.ok(roots.length > 0, 'redesign não renderizou');
        for (const root of roots) {
            const live = [...root.querySelectorAll('img[onerror], svg[onload], script, [onload], [onerror]')]
                .filter((el) => !el.closest('#mat-hidden-forms, #tc-hidden-forms'));
            assert.deepEqual(live.map((el) => el.outerHTML), [], `${file}: marcação ativa em ${root.id || root.className}`);
        }
        assert.equal(window.__xss, undefined);
    });
}

test('XSS: HTML ativo dentro de um aviso do SIGAA é neutralizado ao ser exibido', () => {
    const html = fixture('notice.html').replace('<h2>Comunicado fictício</h2>',
        '<h2>Comunicado</h2><img src=x onerror="window.__xss=1"><svg/onload="window.__xss=1"></svg>' +
        '<a href="javascript:window.__xss=1">link</a><iframe src="https://example.org"></iframe>');
    const { document } = loadPage({ html, url: URLS.ufjNotice });
    const box = document.querySelector('.nr-content');
    assert.ok(box.querySelector('h2'));
    assert.equal(box.querySelector('[onerror], [onload], iframe, script'), null);
    assert.equal(box.querySelector('a').getAttribute('href'), null);
});

test('formulários: a extensão não cria envio para hosts externos', () => {
    for (const [file, url] of pages) {
        const { document, window } = loadPage({ html: fixture(file), url });
        for (const form of document.querySelectorAll('form')) {
            const target = new window.URL(form.action, url);
            assert.ok(['sigaa.sistemas.ufj.edu.br', 'sso.ufg.br'].includes(target.hostname), `${file}: ${target.href}`);
        }
    }
});
