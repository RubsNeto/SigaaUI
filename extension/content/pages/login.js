// SigaaUI — Login Page
// Construção da página de login redesenhada
// Preserva form action, hidden inputs, systems links

(function () {
    'use strict';
    var S = window.SigaaUI = window.SigaaUI || {};

    function buildLogin() {
        var inst = S.detectInstitution();
        var auth = inst.auth;
        var isSSO = auth.type === 'cas';

        // Extract original form data
        var originalForm = document.querySelector('form[name="loginForm"], form#fm1');
        var formAction = originalForm ? originalForm.action : (isSSO ? 'login' : '/sigaa/logar.do?dispatch=logOn');

        // Preserva os campos ocultos originais (tokens CAS como execution/_eventId).
        // A senha nunca é lida, copiada ou armazenada: os campos abaixo são novos e
        // o envio continua indo direto para o action original do SIGAA/CAS.
        var hiddenInputsHTML = '';
        if (originalForm) {
            var hiddens = originalForm.querySelectorAll('input[type="hidden"]');
            hiddens.forEach(function (inp) {
                hiddenInputsHTML += '<input type="hidden" name="' + S.escapeAttr(inp.name) + '" value="' + S.escapeAttr(inp.value || '') + '">';
            });
        }
        if (!isSSO && !hiddenInputsHTML.includes('width')) {
            hiddenInputsHTML += '<input type="hidden" name="width" value="' + screen.width + '">' +
                '<input type="hidden" name="height" value="' + screen.height + '">' +
                '<input type="hidden" name="urlRedirect" value="">' +
                '<input type="hidden" name="subsistemaRedirect" value="">' +
                '<input type="hidden" name="acao" value="">' +
                '<input type="hidden" name="acessibilidade" value="">';
        }

        // Atalhos "Outros sistemas" definidos no adaptador
        var systemsHTML = '';
        if (inst.systems && inst.systems.length) {
            systemsHTML = '<div class="lr-sep">Outros sistemas</div>' +
                '<nav class="lr-systems" aria-label="Outros sistemas">' + inst.systems.map(function (s) {
                    return '<a href="' + S.escapeAttr(s.url) + '" class="lr-sys-chip' + (s.active ? ' active' : '') + '"' +
                        (s.active ? ' aria-current="page"' : ' target="_blank" rel="noopener noreferrer"') + '>' +
                        '<span class="lr-sys-dot" aria-hidden="true"></span>' + S.escapeHtml(s.name) +
                        '</a>';
                }).join('') + '</nav>';
        }

        var govbrBtn = '';
        if (auth.govBrFallback) {
            var origGov = document.querySelector('.govbr-button');
            var govUrl = origGov ? origGov.href : auth.govBrFallback;
            govbrBtn = '<div style="margin-top: 12px"><a href="' + S.escapeAttr(govUrl) + '" class="lr-govbr">' +
                '<img src="' + S.GOVBR_BASE64 + '" alt="" style="height:20px;margin-right:8px">' +
                'Entrar com gov.br</a></div>';
        }

        var warnIcon = '<svg class="lr-warn-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';

        var style = document.createElement('style');
        var customCss = S.Styles.LOGIN_CSS;
        if (inst.bgUrl) {
            customCss += '\n.lr-bg::before { ' +
                'background-image: url("' + inst.bgUrl + '"), url("' + inst.bgUrl + '"); ' +
                'background-size: 800px, 1000px; ' +
                'background-position: -200px -100px, calc(100% + 200px) calc(100% + 200px); ' +
                'background-repeat: no-repeat; ' +
                'opacity: 0.15; ' +
                '}';
        }
        if (!inst.hideCardWatermark && inst.logoUrl) {
            customCss += '\n.lr-card::after { content:""; position:absolute; bottom:-430px; right:-611px; width:1200px; height:1200px; background:url("' + inst.logoUrl + '") no-repeat center / contain; opacity:0.04; pointer-events:none; }';
        }
        style.textContent = customCss;
        document.head.appendChild(style);

        var root = document.createElement('div');
        root.id = 'login-redesign';

        var logoElement = S.logoHtml(inst, inst.logoHeight ? 'height:' + inst.logoHeight + 'px;width:auto' : '', 'lr-logo');
        var userFieldName = auth.userField;
        var passFieldName = auth.passField;

        root.innerHTML = '<div class="lr-bg"></div>' +
            '<div class="lr-card">' +
            logoElement +
            '<div class="lr-header">' +
            '<h1 class="lr-title">Entrar no SIGAA</h1>' +
            '<p class="lr-subtitle">' + S.escapeHtml(inst.desc) + '</p>' +
            '</div>' +
            '<form name="loginFormNew" method="post" action="' + S.escapeAttr(formAction) + '">' +
            hiddenInputsHTML +
            '<div class="lr-field">' +
            '<label class="lr-label" for="sr-login-user">' + S.escapeHtml(auth.userLabel || 'Usuário') + '</label>' +
            '<input class="lr-input" id="sr-login-user" type="text" name="' + S.escapeAttr(userFieldName) + '" placeholder="Digite seu usuário" autocomplete="username" autocapitalize="none" spellcheck="false" required aria-describedby="sr-login-warn">' +
            '</div>' +
            '<div class="lr-field">' +
            '<label class="lr-label" for="sr-login-pass">Senha</label>' +
            '<input class="lr-input" id="sr-login-pass" type="password" name="' + S.escapeAttr(passFieldName) + '" placeholder="Digite sua senha" autocomplete="current-password" required aria-describedby="sr-login-warn">' +
            '</div>' +
            '<div class="lr-warn">' +
            warnIcon +
            '<span class="lr-warn-text" id="sr-login-warn">A senha diferencia letras maiúsculas de minúsculas. Digite exatamente como cadastrada.</span>' +
            '</div>' +
            '<div id="captcha-container" style="display: flex; justify-content: center; margin-bottom: 15px;"></div>' +
            '<button type="submit" class="lr-submit">Entrar</button>' +
            '</form>' +
            govbrBtn +
            '<a href="' + S.escapeAttr(inst.loginHelp) + '" target="_blank" rel="noopener noreferrer" class="lr-forgot">Esqueceu a senha / Ajuda?</a>' +
            systemsHTML +
            '</div>' +
            '<div class="lr-footer">' +
            'SIGAA | <a href="' + S.escapeAttr(inst.website) + '" target="_blank" rel="noopener noreferrer">' + S.escapeHtml(inst.name) + '</a>' +
            '</div>';

        document.body.appendChild(root);
        try {
            var userInput = root.querySelector('#sr-login-user');
            if (userInput) userInput.focus();

            // Mova o captcha por último para preservá-lo se a montagem falhar.
            var originalCaptcha = document.querySelector('.g-recaptcha, #g-recaptcha');
            var captchaContainer = root.querySelector('#captcha-container');
            if (originalCaptcha && captchaContainer) {
                captchaContainer.appendChild(originalCaptcha);
            }
        } catch (err) {
            root.remove();
            throw err;
        }
    }

    S.registerPage(S.PAGE_TYPES.LOGIN, buildLogin);
})();
