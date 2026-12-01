// SigaaUI — Notice Page
// Construção da página de avisos/comunicados
// Preserva JSF form, ViewState, button names para submissão funcionar

(function () {
    'use strict';
    var S = window.SigaaUI = window.SigaaUI || {};

    function buildNotice() {
        var inst = S.detectInstitution();

        // Extract original form and buttons
        var originalForm = document.querySelector('form');
        var formAction = originalForm ? originalForm.action : '';
        var formName = originalForm ? originalForm.name : '';
        var viewState = document.getElementById('javax.faces.ViewState')?.value || '';

        // Avisos: reaproveita os nós já renderizados pelo SIGAA via S.cloneSafe
        // (sem scripts, sem atributos on*, sem URLs javascript:) em vez de
        // reinterpretar HTML como string.
        var contentNodes = [];
        document.querySelectorAll('.aviso-ufj').forEach(function (aviso) {
            Array.prototype.forEach.call(aviso.childNodes, function (n) { contentNodes.push(S.cloneSafe(n)); });
        });

        // Sem .aviso-ufj: usa os blocos de nível superior de #conteudo (exceto formulários).
        if (!contentNodes.length) {
            document.querySelectorAll('#conteudo > h2, #conteudo > div').forEach(function (el) {
                if (el.querySelector('form') || el.closest('form')) return;
                contentNodes.push(S.cloneSafe(el));
            });
        }
        // Em páginas JSF o texto costuma ficar dentro do próprio <form>: clona o
        // container e remove os controles (os botões reais ficam no formulário novo).
        if (!contentNodes.length) {
            var box = document.querySelector('#conteudo') || originalForm;
            if (box) {
                var copy = S.cloneSafe(box);
                copy.querySelectorAll('input, button, select, textarea').forEach(function (el) { el.remove(); });
                Array.prototype.slice.call(copy.childNodes).forEach(function (n) { contentNodes.push(n); });
            }
        }

        // Extract button names
        var dismissBtn = originalForm?.querySelector('input[type="submit"][value*="visualizar"]');
        var continueBtn = originalForm?.querySelector('input[type="submit"][value*="Continuar"]');
        var dismissName = dismissBtn ? dismissBtn.name : '';
        var continueName = continueBtn ? continueBtn.name : '';

        var bellIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>';

        var style = document.createElement('style');
        var customCss = S.Styles.NOTICE_CSS;
        if (inst.bgUrl) {
            customCss += '\n.nr-bg::before { ' +
                'background-image: url("' + inst.bgUrl + '"), url("' + inst.bgUrl + '"); ' +
                'background-size: 800px, 1000px; ' +
                'background-position: -200px -100px, calc(100% + 200px) calc(100% + 200px); ' +
                'background-repeat: no-repeat; ' +
                'opacity: 0.15; ' +
                '}';
        }
        style.textContent = customCss;
        document.head.appendChild(style);

        var root = document.createElement('div');
        root.id = 'notice-redesign';
        root.innerHTML =
            '<div class="nr-bg"></div>' +
            '<div class="nr-card">' +
            '<div class="nr-header">' +
            '<div class="nr-icon" aria-hidden="true">' + bellIcon + '</div>' +
            '<div class="nr-header-text">' +
            '<h1>Comunicados</h1>' +
            '<p>Leia os avisos antes de continuar</p>' +
            '</div>' +
            '</div>' +
            '<div class="nr-content"></div>' +
            '<div class="nr-actions">' +
            '<form method="post" action="' + S.escapeAttr(formAction) + '" style="display:contents;">' +
            '<input type="hidden" name="' + S.escapeAttr(formName) + '" value="' + S.escapeAttr(formName) + '">' +
            '<input type="hidden" name="javax.faces.ViewState" value="' + S.escapeAttr(viewState) + '">' +
            (dismissName ? '<button type="submit" name="' + S.escapeAttr(dismissName) + '" class="nr-btn nr-btn-secondary">Não exibir novamente</button>' : '') +
            (continueName ? '<button type="submit" name="' + S.escapeAttr(continueName) + '" class="nr-btn nr-btn-primary">Continuar</button>' : '') +
            '</form>' +
            '</div>' +
            '</div>' +
            '<div class="nr-footer">' +
            'SIGAA | <a href="' + S.escapeAttr(inst.website) + '" target="_blank" rel="noopener noreferrer">' + S.escapeHtml(inst.name) + '</a>' +
            '</div>';

        var contentBox = root.querySelector('.nr-content');
        contentNodes.forEach(function (n) { contentBox.appendChild(n); });

        document.body.appendChild(root);
    }

    S.registerPage(S.PAGE_TYPES.NOTICE, buildNotice);
})();
