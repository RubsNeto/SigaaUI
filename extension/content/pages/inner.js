// SigaaUI — Inner Pages
// Página genérica de conteúdo interno do SIGAA
// Auto-skip de instrução de matrícula, sidebar, CSS inner,
// e chamadas para transformMatricula() e transformTurmasCurriculo()

(function () {
    'use strict';
    var S = window.SigaaUI = window.SigaaUI || {};
    var I = S.Icons;

    function buildInner() {
        // ---- Auto-skip matrícula instructions page ----
        // Restrict to actual matrícula URLs to avoid false positives on other "instruções" pages
        var isMatriculaUrl = /matriculaGraduacao|matricula\.do|telaInstrucoes/i.test(location.pathname + location.search);
        var instrTitle = document.querySelector('#conteudo h3');
        if (isMatriculaUrl && instrTitle && /instruções/i.test(instrTitle.textContent)) {
            var form = document.querySelector('#conteudo form, form[id*="matricula"]');
            if (form) {
                var btn = form.querySelector('input[type="submit"], button[type="submit"]');
                if (btn) {
                    S.safeSubmit(form, btn);
                    return;
                }
            }
        }

        // ---- Inject sidebar ----
        var _inst = S.detectInstitution();
        var _innerLogoHtml = S.logoHtml(_inst);
        var sidebar = document.createElement('aside');
        sidebar.className = 'sr-sidebar';
        sidebar.setAttribute('aria-label', 'Menu do SigaaUI');
        sidebar.innerHTML =
            '<div class="sr-sidebar-header">' +
            '<div class="sr-logo">' + _innerLogoHtml + '</div>' +
            '<div class="sr-header-sub">SIGAA</div>' +
            '</div>' +
            '<div class="sr-sidebar-content">' +
            '<div class="sr-sidebar-label">Menu Principal</div>' +
            '<nav class="sr-menu">' +
            '<a class="sr-menu-item" href="/sigaa/verPortalDiscente.do">' + I.layout + ' Início</a>' +
            '<div class="sr-menu-item" data-menu="ensino">' + I.book + ' Ensino' +
            '<div class="sr-submenu">' +
            '<a class="sr-submenu-item" data-action="Relatório de Notas">Minhas Notas</a>' +
            '<a class="sr-submenu-item" data-action="Realizar Matrícula">Realizar Matrícula</a>' +
            '<a class="sr-submenu-item" data-action="Acréscimo de Disciplinas">Acréscimo de Disciplinas</a>' +
            '<a class="sr-submenu-item" data-action="Cancelamento de Disciplina">Cancelamento de Disciplina</a>' +
            '<a class="sr-submenu-item" data-action="Turmas Solicitadas">Turmas Solicitadas</a>' +
            '<a class="sr-submenu-item" href="/sigaa/graduacao/turma/busca.jsf">Consultar Turma</a>' +
            '<a class="sr-submenu-item" href="/sigaa/graduacao/calendario_academico/busca.jsf">Calendário Acadêmico</a>' +
            '</div>' +
            '</div>' +
            '<div class="sr-menu-item" data-menu="pesquisa">' + I.flask + ' Pesquisa' +
            '<div class="sr-submenu">' +
            '<a class="sr-submenu-item" href="/sigaa/pesquisa/projetoPesquisa/busca.jsf">Consultar Projetos</a>' +
            '<a class="sr-submenu-item" href="/sigaa/pesquisa/projetoPesquisa/meusProjetos.jsf">Meus Projetos</a>' +
            '<a class="sr-submenu-item" href="/sigaa/pesquisa/relatorioIniciacaoCientifica/listar.jsf">Relatórios IC</a>' +
            '</div>' +
            '</div>' +
            '<div class="sr-menu-item" data-menu="extensao">' + I.puzzle + ' Extensão' +
            '<div class="sr-submenu">' +
            '<a class="sr-submenu-item" href="/sigaa/extensao/projetoExtensao/busca.jsf">Consultar Ações</a>' +
            '<a class="sr-submenu-item" href="/sigaa/extensao/projetoExtensao/minhasAcoes.jsf">Minhas Ações</a>' +
            '<a class="sr-submenu-item" href="/sigaa/extensao/projetoExtensao/submeterProposta.jsf">Submeter Proposta</a>' +
            '</div>' +
            '</div>' +
            '<div class="sr-menu-item" data-menu="monitoria">' + I.users + ' Monitoria' +
            '<div class="sr-submenu">' +
            '<a class="sr-submenu-item" href="/sigaa/monitoria/projetoMonitoria/busca.jsf">Projetos</a>' +
            '<a class="sr-submenu-item" href="/sigaa/monitoria/projetoMonitoria/meusProjetos.jsf">Meus Projetos</a>' +
            '</div>' +
            '</div>' +
            '<div class="sr-menu-item" data-menu="bolsas">' + I.award + ' Bolsas' +
            '<div class="sr-submenu">' +
            '<a class="sr-submenu-item" href="/sigaa/bolsas/oportunidadeBolsa/busca.jsf">Oportunidades</a>' +
            '<a class="sr-submenu-item" href="/sigaa/bolsas/minhasBolsas.jsf">Minhas Bolsas</a>' +
            '</div>' +
            '</div>' +
            '</nav>' +
            '<div class="sr-sidebar-sep"></div>' +
            '<div class="sr-sidebar-label">Atalhos</div>' +
            '<nav class="sr-menu">' +
            '<a class="sr-menu-item" href="/sigaa/abrirCaixaPostal.jsf?sistema=2">' + I.mail + ' Caixa Postal</a>' +
            (_inst && _inst.helpdeskUrl ? '<a class="sr-menu-item" href="' + S.escapeAttr(_inst.helpdeskUrl) + '" target="_blank" rel="noopener noreferrer">' + I.headphones + ' Abrir Chamado</a>' : '') +
            '</nav>' +
            '</div>' +
            '<div class="sr-sidebar-footer">' +
            '<div class="sr-footer-actions">' +
            '<button type="button" id="sr-toggle-inner"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg> UI Original</button>' +
            '<button type="button" id="sr-theme-btn-inner" title="Alternar tema"></button>' +
            '</div>' +
            '<a href="#" id="sr-logout-btn-inner" class="sr-logout">' + I.logout + ' Sair</a>' +
            '</div>';

        document.body.insertBefore(sidebar, document.body.firstChild);

        S.wireLogout(document.getElementById('sr-logout-btn-inner'));
        S.wireThemeToggle(document.getElementById('sr-theme-btn-inner'), document.body);

        // ---- UI Original toggle (desliga a extensão nesta origem) ----
        var toggleInner = document.getElementById('sr-toggle-inner');
        if (toggleInner) {
            toggleInner.addEventListener('click', function () {
                S.disableUI();
            });
        }

        // ---- Accordion menu (teclado incluso) ----
        S.wireAccordion(sidebar);

        // ---- Wire submenu items ----
        sidebar.querySelectorAll('.sr-submenu-item').forEach(function (item) {
            item.addEventListener('click', function (e) {
                var action = item.dataset.action;
                if (action) {
                    e.preventDefault();
                    e.stopPropagation();
                    S.sgNav(action);
                }
            });
        });

        // ---- Inject inner CSS ----
        var innerStyle = document.createElement('style');
        innerStyle.textContent = S.Styles.INNER_CSS;
        document.head.appendChild(innerStyle);

        // ---- Nuclear hide: walk from #conteudo up to body, hiding every sibling ----
        // This guarantees ANY native SIGAA nav/sidebar is hidden regardless of ID/class.
        var _content = document.querySelector('#conteudo') || document.querySelector('#container');
        if (_content) {
            var _node = _content;
            while (_node && _node.parentElement) {
                Array.from(_node.parentElement.children).forEach(function (sib) {
                    if (sib === _node) return;           // ancestor chain — keep
                    if (sib === sidebar) return;          // our sidebar — keep
                    if (sib.tagName === 'STYLE' || sib.tagName === 'SCRIPT' || sib.tagName === 'LINK') return;
                    if (sib.tagName === 'INPUT' && sib.type === 'hidden') return;
                    sib.style.setProperty('display', 'none', 'important');
                });
                if (_node.parentElement === document.body) break;
                _node = _node.parentElement;
            }
        }

        // ---- Call page-specific transformers ----
        if (S.transformMatricula) S.transformMatricula();
        if (S.transformTurmasCurriculo) S.transformTurmasCurriculo();

        // ---- Show SIGAA error/warning messages as toast ----
        if (S.showSigaaErrors) S.showSigaaErrors();
    }

    S.registerPage(S.PAGE_TYPES.INNER, buildInner);
})();
