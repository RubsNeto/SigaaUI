import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPage, fixture, URLS } from '../helpers/harness.js';

const tick = () => new Promise((r) => setTimeout(r, 0));

// ---------- Login ----------

test('login UFJ: formulário novo envia para o action original com os mesmos nomes de campo', () => {
    const { document, window } = loadPage({ html: fixture('login-ufj.html'), url: URLS.ufjLogin });
    const form = document.querySelector('#login-redesign form');
    assert.equal(new window.URL(form.action).pathname + new window.URL(form.action).search, '/sigaa/logar.do?dispatch=logOn');
    assert.equal(form.method, 'post');
    assert.ok(form.querySelector('input[name="user.login"]'));
    assert.equal(form.querySelector('input[name="user.senha"]').type, 'password');
    assert.ok(form.querySelector('input[type="hidden"][name="acao"]'));
    // Outros sistemas vêm do adaptador UFJ
    assert.equal(document.querySelectorAll('.lr-sys-chip').length, 6);
});

test('login: rótulos associados aos campos e autocomplete correto', () => {
    const { document } = loadPage({ html: fixture('login-ufj.html'), url: URLS.ufjLogin });
    for (const label of document.querySelectorAll('#login-redesign label')) {
        const input = document.getElementById(label.htmlFor);
        assert.ok(input, `label sem campo: ${label.textContent}`);
    }
    assert.equal(document.getElementById('sr-login-user').autocomplete, 'username');
    assert.equal(document.getElementById('sr-login-pass').autocomplete, 'current-password');
});

test('login UFG (CAS): preserva tokens ocultos, usa username/password e gov.br', () => {
    const { document } = loadPage({ html: fixture('login-ufg-cas.html'), url: URLS.ufgLogin });
    const form = document.querySelector('#login-redesign form');
    assert.ok(form.action.includes('/cas/login'));
    assert.equal(form.querySelector('input[name="execution"]').value, 'exec-token-ficticio-123');
    assert.equal(form.querySelector('input[name="_eventId"]').value, 'submit');
    assert.ok(form.querySelector('input[name="username"]'));
    assert.ok(form.querySelector('input[name="password"]'));
    assert.equal(form.querySelector('input[name="width"]'), null, 'CAS não recebe campos do login nativo');
    assert.ok(document.querySelector('.lr-govbr'));
    assert.equal(document.querySelectorAll('.lr-sys-chip').length, 0);
});

test('login: credenciais digitadas não são persistidas nem enviadas a terceiros', () => {
    const { document, window, calls } = loadPage({ html: fixture('login-ufj.html'), url: URLS.ufjLogin });
    document.getElementById('sr-login-user').value = 'usuario.ficticio';
    document.getElementById('sr-login-pass').value = 'senha-ficticia';
    document.querySelector('#login-redesign form').dispatchEvent(new window.Event('submit', { cancelable: true }));
    assert.equal(window.localStorage.length, 0);
    assert.equal(window.sessionStorage.length, 0);
    assert.deepEqual(calls.fetch, []);
    assert.ok(!document.cookie.includes('senha'));
});

test('logos externos são carregados sem Referer', () => {
    for (const [file, url] of [['login-ufj.html', URLS.ufjLogin], ['dashboard.html', URLS.ufjDashboard], ['grades.html', URLS.ufjGrades], ['inner.html', URLS.ufjInner], ['turma-virtual.html', URLS.ufjTurma]]) {
        const { document } = loadPage({ html: fixture(file), url });
        const ext = [...document.querySelectorAll('img[src^="http"]')];
        assert.ok(ext.length > 0, file);
        for (const img of ext) assert.equal(img.getAttribute('referrerpolicy'), 'no-referrer', file);
    }
});

// ---------- Avisos ----------

test('avisos: preserva ViewState e nomes dos botões JSF', () => {
    const { document } = loadPage({ html: fixture('notice.html'), url: URLS.ufjNotice });
    const form = document.querySelector('#notice-redesign form');
    assert.equal(form.querySelector('input[name="javax.faces.ViewState"]').value, 'j_id9');
    assert.ok(form.querySelector('button[name="formAviso:naoVer"]'));
    assert.ok(form.querySelector('button[name="formAviso:continuar"]'));
    assert.ok(document.querySelector('.nr-content h2').textContent.includes('Comunicado'));
    assert.ok(document.querySelector('.nr-content a[href="/sigaa/calendario.jsf"]'));
});

// ---------- Dashboard ----------

test('dashboard: mostra dados extraídos da página', () => {
    const { document } = loadPage({ html: fixture('dashboard.html'), url: URLS.ufjDashboard });
    const root = document.getElementById('sigaa-redesign');
    assert.ok(root);
    assert.equal(root.querySelector('.sr-greeting').textContent, 'Bem-vindo, MARIA.');
    assert.ok(root.querySelector('.sr-greeting-sub').textContent.includes('2026.2'));
    assert.equal(root.querySelectorAll('.sr-turma-link').length, 2);
    assert.equal(root.querySelectorAll('.sr-atividade-link').length, 2);
    assert.ok(root.querySelector('.sr-profile-percent').textContent.startsWith('50'));
    assert.ok(root.textContent.includes('2026000001'));
    // atividade vencida vai para o fim da lista
    const rows = root.querySelectorAll('.sr-atividade-row');
    assert.ok(rows[1].classList.contains('expired'));
});

test('dashboard: sem dados na página não inventa curso, semestre ou unidade (regressão)', () => {
    const html = fixture('dashboard.html')
        .replace(/<div id="info-usuario">[\s\S]*?<\/div>/, '')
        .replace(/<table>\s*<tr><td>Matrícula[\s\S]*?<\/table>/, '');
    const { document } = loadPage({ html, url: URLS.ufjDashboard });
    const text = document.getElementById('sigaa-redesign').textContent;
    for (const invented of ['Ciência da Computação', '2025.2', 'ICET', 'Estudante']) {
        assert.ok(!text.includes(invented), `valor inventado: ${invented}`);
    }
    assert.equal(document.querySelector('.sr-greeting').textContent, 'Bem-vindo.');
});

test('dashboard: menu sanfona acessível por teclado com aria-expanded', () => {
    const { document, window } = loadPage({ html: fixture('dashboard.html'), url: URLS.ufjDashboard });
    const item = document.querySelector('.sr-menu-item[data-menu="ensino"]');
    assert.equal(item.getAttribute('tabindex'), '0');
    assert.equal(item.getAttribute('aria-expanded'), 'false');
    item.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    assert.ok(item.classList.contains('open'));
    assert.equal(item.getAttribute('aria-expanded'), 'true');
    for (const el of document.querySelectorAll('.sr-turma-link, .sr-atividade-link, .sr-submenu-item:not([href])')) {
        assert.equal(el.getAttribute('tabindex'), '0', el.className);
    }
});

test('dashboard: submenu "Realizar Matrícula" navega pelo menu JSF original', () => {
    const { document, calls } = loadPage({ html: fixture('dashboard.html'), url: URLS.ufjDashboard });
    document.querySelector('[data-action="matriculaGraduacao.telaInstrucoes"]').click();
    assert.equal(calls.submit.length, 1);
    const form = calls.submit[0];
    assert.equal(form.id, 'form_menu_discente');
    assert.equal(form.querySelector('input[name="jscook_action"]').value, 'form_menu_discente:A]#{ matriculaGraduacao.telaInstrucoes }');
});

test('dashboard: clicar numa turma aciona o link original do SIGAA', () => {
    const { document, calls } = loadPage({ html: fixture('dashboard.html'), url: URLS.ufjDashboard });
    document.querySelector('.sr-turma-link[data-idx="1"]').click();
    assert.deepEqual(calls.clicks, ['#turma2']);
});

test('dashboard: tema escuro alterna e persiste só a preferência', () => {
    const { document, window } = loadPage({ html: fixture('dashboard.html'), url: URLS.ufjDashboard });
    const btn = document.getElementById('sr-theme-btn');
    assert.equal(btn.getAttribute('aria-pressed'), 'false');
    btn.click();
    assert.equal(document.getElementById('sigaa-redesign').getAttribute('data-sr-theme'), 'dark');
    assert.equal(btn.getAttribute('aria-pressed'), 'true');
    assert.equal(window.localStorage.getItem('sr-theme'), 'dark');
    assert.deepEqual(Object.keys(window.localStorage), ['sr-theme']);
});

test('dashboard: tema salvo é aplicado ao carregar', () => {
    const { document } = loadPage({
        html: fixture('dashboard.html'), url: URLS.ufjDashboard,
        before: (w) => w.localStorage.setItem('sr-theme', 'dark'),
    });
    assert.equal(document.getElementById('sigaa-redesign').getAttribute('data-sr-theme'), 'dark');
});

test('logout chama o próprio SIGAA e respeita o redirecionamento do adaptador', async () => {
    const ufj = loadPage({ html: fixture('dashboard.html'), url: URLS.ufjDashboard });
    ufj.document.getElementById('sr-logout-btn').click();
    assert.deepEqual(ufj.calls.fetch, ['/sigaa/logar.do?dispatch=logOff']);
    assert.equal(ufj.window.SigaaUI.detectInstitution().logoutRedirect, '/sigaa/verTelaLogin.do');
    const ufg = loadPage({ html: fixture('dashboard.html'), url: URLS.ufgDashboard });
    assert.equal(ufg.window.SigaaUI.detectInstitution().logoutRedirect, 'https://sso.ufg.br/cas/login');
    await tick();
});

test('"Abrir Chamado" só aparece quando o adaptador define helpdeskUrl', () => {
    const ufj = loadPage({ html: fixture('dashboard.html'), url: URLS.ufjDashboard });
    assert.ok(ufj.document.querySelector('a[href="https://atendimento.ufj.edu.br/"]'));
    const ufg = loadPage({ html: fixture('dashboard.html'), url: URLS.ufgDashboard });
    assert.ok(![...ufg.document.querySelectorAll('.sr-menu-item')].some((a) => a.textContent.includes('Abrir Chamado')));
});

test('"UI Original" desliga a interface e o botão flutuante religa', () => {
    const page = loadPage({ html: fixture('dashboard.html'), url: URLS.ufjDashboard });
    page.document.getElementById('sr-toggle').click(); // reload() não é implementado no jsdom
    assert.equal(page.window.localStorage.getItem('sigaa-ui-disabled'), '1');
    const off = loadPage({
        html: fixture('dashboard.html'), url: URLS.ufjDashboard,
        before: (w) => w.localStorage.setItem('sigaa-ui-disabled', '1'),
    });
    assert.equal(off.document.getElementById('sigaa-redesign'), null);
    assert.ok(off.document.getElementById('sigaa-ui-enable-btn'));
});

// ---------- Notas ----------

test('notas: situação REPROVADO recebe estilo de reprovação (regressão)', () => {
    const { document } = loadPage({ html: fixture('grades.html'), url: URLS.ufjGrades });
    const status = [...document.querySelectorAll('.gr-status')].map((el) => [el.textContent, el.classList[1]]);
    assert.deepEqual(status, [
        ['APROVADO', 'approved'],
        ['REPROVADO', 'failed'],
        ['MATRICULADO', 'pending'],
        ['REPROVADO POR FALTAS', 'failed'],
    ]);
    assert.equal(document.querySelector('.gr-student-name').textContent, 'MARIA EXEMPLO DA SILVA');
    assert.equal(document.querySelectorAll('.gr-table th[scope="col"]').length, 7);
});

// ---------- Páginas internas ----------

test('página interna: injeta barra lateral, oculta o menu original e mantém o conteúdo', () => {
    const { document } = loadPage({ html: fixture('inner.html'), url: URLS.ufjInner });
    assert.ok(document.querySelector('aside.sr-sidebar'));
    assert.equal(document.getElementById('menu-lateral-original').style.display, 'none');
    assert.ok(document.getElementById('conteudo').textContent.includes('Conteúdo original preservado'));
});

test('página interna: erros do SIGAA viram aviso com role="alert"', () => {
    const { document } = loadPage({ html: fixture('inner.html'), url: URLS.ufjInner });
    const toast = document.getElementById('sr-toast');
    assert.equal(toast.getAttribute('role'), 'alert');
    assert.ok(toast.textContent.includes('Mensagem de erro fictícia.'));
    assert.equal(document.getElementById('sr-toast-close').getAttribute('aria-label'), 'Fechar aviso');
});

test('página interna: submenu usa o menu JSF original (sgNav)', () => {
    const { document, calls } = loadPage({ html: fixture('inner.html'), url: URLS.ufjInner });
    document.querySelector('.sr-submenu-item[data-action="Turmas Solicitadas"]').click();
    assert.equal(calls.submit.length, 1);
    assert.ok(calls.submit[0].querySelector('input[name="jscook_action"]').value.includes('consultarTurmasSolicitadas'));
});

test('instruções da matrícula: o avanço automático usa o único botão de envio da página', () => {
    // Comportamento existente, mantido e documentado (ver docs/SECURITY-AUDIT.md):
    // a tela apenas de instruções é pulada; nenhuma turma é escolhida ou confirmada.
    const { calls, document } = loadPage({ html: fixture('instrucoes-matricula.html'), url: URLS.ufjInstrucoes });
    assert.equal(calls.requestSubmit.length, 1);
    assert.equal(calls.requestSubmit[0].btn.name, 'formInstrucoes:continuar');
    assert.equal(document.querySelector('aside.sr-sidebar'), null);
});

// ---------- Matrícula ----------

test('turmas selecionadas: lista turmas, horas e grade de horários', () => {
    const { document } = loadPage({ html: fixture('selected-classes.html'), url: URLS.ufjInner });
    assert.equal(document.querySelectorAll('.mat-turma').length, 2);
    assert.ok(document.querySelector('.mat-chip-value').textContent.includes('Maria Exemplo Da Silva'));
    assert.ok(document.body.textContent.includes('96 horas'));
    assert.ok(document.querySelector('.mat-sched td.s1'));
    assert.equal(document.getElementById('rodape').style.display, 'none');
});

test('turmas selecionadas: "Confirmar" e "Sair" acionam os links JSF originais', () => {
    const { document, calls } = loadPage({ html: fixture('selected-classes.html'), url: URLS.ufjInner });
    document.getElementById('mat-btn-confirm').click();
    document.getElementById('mat-btn-sair').click();
    assert.deepEqual(calls.clicks.slice(-2), ['#', '#']);
    const hidden = document.getElementById('mat-hidden-forms');
    assert.ok(hidden.querySelector('a[title="Confirmar Solicitação"]'));
});

test('turmas selecionadas: remover aciona o formulário da PRÓPRIA turma mesmo se outra não tiver link (regressão)', () => {
    // A primeira turma não tem link de remoção: antes, o índice global deslocava e
    // o botão da segunda turma clicava no link errado (ou em nenhum).
    const html = fixture('selected-classes.html').replace(
        '<td><form id="del0" method="post" action="#"><a href="#" id="del0:link" title="Remover Turma">x</a></form></td>', '<td></td>');
    const { document, window } = loadPage({ html, url: URLS.ufjInner });
    const btns = document.querySelectorAll('.mat-turma-del');
    assert.equal(btns.length, 1, 'turma sem link não ganha botão de remover inerte');
    let clicked = null;
    document.getElementById('mat-hidden-forms').addEventListener('click', (e) => { clicked = e.target.id; }, true);
    btns[0].click();
    assert.equal(clicked, 'del1:link');
    assert.equal(btns[0].dataset.idx, '1');
    assert.ok(window);
});

test('turmas do currículo: seleção é copiada para o formulário original antes do envio', () => {
    const { document, window } = loadPage({ html: fixture('curriculum-classes.html'), url: URLS.ufjInner });
    const checks = document.querySelectorAll('.tc-check');
    assert.equal(checks.length, 2, 'disciplina bloqueada não lista turmas');
    checks[1].checked = true;
    checks[1].dispatchEvent(new window.Event('change'));
    assert.equal(document.querySelector('.tc-selected-count').textContent, '1');
    let submitted = null;
    const hiddenForm = document.querySelector('#tc-hidden-forms form');
    hiddenForm.querySelector('input[type="submit"]').addEventListener('click', (e) => { submitted = e.target.name; e.preventDefault(); });
    document.getElementById('tc-btn-add').click();
    assert.equal(submitted, 'formTurmas:adicionar');
    const orig = [...hiddenForm.querySelectorAll('input[name="selecaoTurmas"]')].map((cb) => [cb.value, cb.checked]);
    assert.deepEqual(orig, [['1001', false], ['1002', true]]);
    assert.ok(document.querySelector('.tc-disc.denied'));
});

test('turmas do currículo: valor com aspas não quebra a seleção (regressão)', () => {
    const html = fixture('curriculum-classes.html').replace('value="1002"', 'value="10&quot;02"');
    const { document, window } = loadPage({ html, url: URLS.ufjInner });
    const cb = document.querySelectorAll('.tc-check')[1];
    cb.checked = true;
    const hiddenForm = document.querySelector('#tc-hidden-forms form');
    hiddenForm.querySelector('input[type="submit"]').addEventListener('click', (e) => e.preventDefault());
    assert.doesNotThrow(() => document.getElementById('tc-btn-add').click());
    assert.equal(hiddenForm.querySelectorAll('input[name="selecaoTurmas"]')[1].checked, true);
    assert.ok(window);
});

// ---------- Turma virtual ----------

test('turma virtual: barra lateral recriada a partir do menu original', () => {
    const { document, calls } = loadPage({ html: fixture('turma-virtual.html'), url: URLS.ufjTurma });
    const headers = document.querySelectorAll('.turma-accordion-header');
    assert.equal(headers.length, 2);
    assert.equal(headers[0].getAttribute('aria-expanded'), 'true');
    assert.equal(document.querySelector('.turma-main-title').textContent, 'EXE0001 - ALGORITMOS FICTÍCIOS (2026.2)');
    document.querySelector('.turma-menu-item[data-ref="m-participantes"]').click();
    assert.ok(calls.clicks.includes('#participantes'));
    headers[1].click();
    assert.equal(headers[1].getAttribute('aria-expanded'), 'true');
    assert.equal(headers[0].getAttribute('aria-expanded'), 'false');
});

// ---------- Guia de nova universidade ----------

test('adaptador novo (conforme docs/ADDING-A-UNIVERSITY.md) funciona sem mudar as páginas', () => {
    const exemplo = {
        id: 'exemplo', name: 'UFEX', desc: 'Universidade Federal de Exemplo',
        hosts: ['sigaa.exemplo.edu.br'], website: 'https://exemplo.edu.br', logoUrl: null,
        loginHelp: 'https://exemplo.edu.br/ajuda', helpdeskUrl: null, logoutRedirect: '/sigaa/verTelaLogin.do',
        auth: { type: 'sigaa', userField: 'user.login', passField: 'user.senha', userLabel: 'Usuário' },
        systems: [],
    };
    const before = (w) => { w.SigaaUI = { INSTITUTIONS: { EXEMPLO: exemplo } }; };
    const login = loadPage({ html: fixture('login-ufj.html'), url: 'https://sigaa.exemplo.edu.br/sigaa/verTelaLogin.do', before });
    const form = login.document.querySelector('#login-redesign form');
    assert.ok(form.querySelector('input[name="user.login"]'));
    assert.ok(login.document.querySelector('.lr-subtitle').textContent.includes('Exemplo'));
    assert.equal(login.document.querySelector('#login-redesign img[src^="http"]'), null, 'sem logo => ícone padrão');
    const dash = loadPage({ html: fixture('dashboard.html'), url: 'https://sigaa.exemplo.edu.br/sigaa/portais/discente/discente.jsf', before });
    assert.ok(dash.document.getElementById('sigaa-redesign'));
    assert.ok(![...dash.document.querySelectorAll('.sr-menu-item')].some((a) => a.textContent.includes('Abrir Chamado')));
    assert.deepEqual([...login.errors, ...dash.errors], []);
});

test('avisos: texto dentro do formulário JSF (sem .aviso-ufj) continua visível (regressão)', () => {
    const { document } = loadPage({ html: fixture('notice-jsf.html'), url: 'https://sigaa.sistemas.ufg.br/sigaa/telaAvisoLogon.jsf' });
    const box = document.querySelector('#notice-redesign .nr-content');
    assert.ok(box.textContent.includes('Texto do aviso dentro do formulário.'));
    assert.equal(box.querySelector('input, button, select'), null, 'controles duplicados removidos do conteúdo');
    const form = document.querySelector('#notice-redesign .nr-actions form');
    assert.equal(form.querySelector('input[name="javax.faces.ViewState"]').value, 'j_id3');
    assert.ok(form.querySelector('button[name="formAviso:continuar"]'));
});
