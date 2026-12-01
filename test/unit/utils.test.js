import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPage, URLS } from '../helpers/harness.js';

function S() {
    return loadPage({ html: '<html><body></body></html>', url: URLS.ufjLogin }).window.SigaaUI;
}

test('escapeHtml e escapeAttr neutralizam marcação', () => {
    const s = S();
    assert.equal(s.escapeHtml('<img src=x onerror="a">&\''), '&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;');
    assert.equal(s.escapeAttr('" onmouseover="x'), '&quot; onmouseover=&quot;x');
    assert.equal(s.escapeHtml(null), '');
    assert.equal(s.escapeHtml(0), '0');
});

test('decodeEntities decodifica entidades numéricas e nomeadas', () => {
    assert.equal(S().decodeEntities('Matr&#237;cula &amp; Notas&nbsp;'), 'Matrícula & Notas ');
});

test('findMenuAction busca recursivamente no menu cmDraw', () => {
    const menu = [[null, 'Ensino', null, null, null,
        [null, '<b>Relat&#243;rio de Notas</b>', 'f:A]#{ x }', null, null],
        [null, 'Pasta', null, null, null, [null, 'Profundo', 'f:A]#{ y }', null, null]]]];
    const s = S();
    assert.equal(s.findMenuAction(menu, 'Relatório de Notas'), 'f:A]#{ x }');
    assert.equal(s.findMenuAction(menu, 'Profundo'), 'f:A]#{ y }');
    assert.equal(s.findMenuAction(menu, 'Inexistente'), null);
    assert.equal(s.findMenuAction(null, 'x'), null);
});

test('classifySituacao: REPROVADO não é confundido com APROVADO (regressão)', () => {
    const s = S();
    assert.equal(s.classifySituacao('APROVADO'), 'approved');
    assert.equal(s.classifySituacao('APROVADO POR NOTA'), 'approved');
    assert.equal(s.classifySituacao('DISPENSADO'), 'approved');
    assert.equal(s.classifySituacao('REPROVADO'), 'failed');
    assert.equal(s.classifySituacao('REPROVADO POR FALTAS'), 'failed');
    assert.equal(s.classifySituacao('REPROVADO POR MÉDIA E POR FALTAS'), 'failed');
    assert.equal(s.classifySituacao('TRANCADO'), 'failed');
    assert.equal(s.classifySituacao('MATRICULADO'), 'pending');
    assert.equal(s.classifySituacao(''), 'pending');
});

test('cloneSafe remove scripts, handlers on* e URLs javascript:', () => {
    const { window } = loadPage({ html: '<html><body></body></html>', url: URLS.ufjLogin });
    const div = window.document.createElement('div');
    div.innerHTML = '<p onclick="x()">t<script>x()</script><a href=" JaVa\tScript:alert(1)">a</a>' +
        '<a href="/ok">ok</a><svg><a xlink:href="javascript:x"></a></svg><img src=x onerror=x>' +
        '<iframe src="https://example.org"></iframe><form action="javascript:x"><button formaction="javascript:y">b</button></form>' +
        '<a href="data:text/html,<script>x</script>">d</a><style>*{}</style></p>';
    const out = window.SigaaUI.cloneSafe(div);
    const html = out.outerHTML.toLowerCase();
    assert.ok(!html.includes('<script'), html);
    assert.ok(!html.includes('<iframe'), html);
    assert.ok(!html.includes('<style'), html);
    assert.ok(!/\son\w+=/.test(html), html);
    assert.ok(!html.includes('javascript:'), html);
    assert.ok(!html.includes('data:text/html'), html);
    assert.equal(out.querySelector('a[href="/ok"]').textContent, 'ok');
    // o original não é alterado
    assert.ok(div.querySelector('script'));
});

test('preferências toleram localStorage indisponível', () => {
    const { window } = loadPage({
        html: '<html><body></body></html>',
        url: URLS.ufjLogin,
        before(w) {
            Object.defineProperty(w, 'localStorage', { get() { throw new Error('SecurityError'); } });
        },
    });
    const s = window.SigaaUI;
    assert.equal(s.prefGet('sr-theme', 'light'), 'light');
    assert.doesNotThrow(() => s.prefSet('sr-theme', 'dark'));
    assert.equal(s.isUIDisabled(), false);
});

test('enableKeyboard: Enter e Espaço ativam elementos não nativos', () => {
    const { window } = loadPage({ html: '<html><body><div id="r"><span class="x">a</span></div></body></html>', url: URLS.ufjLogin });
    const doc = window.document;
    let clicks = 0;
    const el = doc.querySelector('.x');
    el.addEventListener('click', () => clicks++);
    window.SigaaUI.enableKeyboard(doc.getElementById('r'), '.x');
    assert.equal(el.getAttribute('tabindex'), '0');
    assert.equal(el.getAttribute('role'), 'button');
    el.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    el.dispatchEvent(new window.KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    el.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'a', bubbles: true }));
    assert.equal(clicks, 2);
});

test('safeSubmit usa requestSubmit preservando o botão', () => {
    const { window, calls } = loadPage({ html: '<html><body><form><input type="submit" name="b" value="v"></form></body></html>', url: URLS.ufjLogin });
    const form = window.document.querySelector('form');
    window.SigaaUI.safeSubmit(form, form.querySelector('input'));
    assert.equal(calls.requestSubmit.length, 1);
    assert.equal(calls.requestSubmit[0].btn.name, 'b');
});
