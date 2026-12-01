// Demonstração: monta uma página SIGAA sintética (test/fixtures, dados fictícios)
// e executa os content scripts reais da extensão, na ordem do manifest.
// Navegação, envio de formulários e rede ficam desativados.
(function () {
    'use strict';
    var PAGES = {
        dashboard: ['dashboard.html', 'dashboard'],
        login: ['login-ufj.html', 'login'],
        grades: ['grades.html', 'grades'],
        selected: ['selected-classes.html', 'inner'],
        curriculum: ['curriculum-classes.html', 'inner'],
        notice: ['notice.html', 'notice']
    };
    var key = new URLSearchParams(location.search).get('page');
    var entry = PAGES[key] || PAGES.dashboard;

    function notify(msg) {
        var el = document.getElementById('demo-msg');
        if (!el) {
            el = document.createElement('div');
            el.id = 'demo-msg';
            el.setAttribute('role', 'status');
            el.style.cssText = 'position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:2147483647;background:#0b1220;color:#fff;padding:10px 16px;border-radius:10px;font:600 14px system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35)';
            document.body.appendChild(el);
        }
        el.textContent = msg;
        clearTimeout(notify.t);
        notify.t = setTimeout(function () { el.remove(); }, 2600);
    }
    var BLOCKED = 'Demonstração: esta ação abriria o SIGAA real e está desativada.';

    var realFetch = window.fetch.bind(window);
    // Nada sai desta página.
    HTMLFormElement.prototype.submit = function () { notify(BLOCKED); };
    HTMLFormElement.prototype.requestSubmit = function () { notify(BLOCKED); };
    window.fetch = function () { return Promise.resolve(new Response('')); };
    document.addEventListener('submit', function (e) { e.preventDefault(); notify(BLOCKED); }, true);
    document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href]');
        if (a && a.getAttribute('href').charAt(0) !== '#') { e.preventDefault(); notify(BLOCKED); }
    }, true);

    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            var s = document.createElement('script');
            s.src = src;
            s.onload = resolve;
            s.onerror = function () { reject(new Error('falha ao carregar ' + src)); };
            document.head.appendChild(s);
        });
    }

    Promise.all([
        realFetch('fixtures/' + entry[0]).then(function (r) { return r.text(); }),
        realFetch('../extension/manifest.json').then(function (r) { return r.json(); })
    ]).then(function (res) {
        var doc = new DOMParser().parseFromString(res[0], 'text/html');
        document.title = 'SigaaUI — ' + doc.title + ' (fictício)';
        document.body.innerHTML = doc.body.innerHTML; // fixture própria do repositório
        doc.querySelectorAll('head script').forEach(function (old) {
            var s = document.createElement('script');
            s.textContent = old.textContent; // variáveis do menu JSCookMenu sintético
            document.head.appendChild(s);
        });
        var files = res[1].content_scripts[0].js.filter(function (f) { return f !== 'content/bootstrap.js'; });
        return files.reduce(function (p, f) { return p.then(function () { return loadScript('../extension/' + f); }); }, Promise.resolve());
    }).then(function () {
        var S = window.SigaaUI;
        S.detectInstitution = function () { return S.INSTITUTIONS.UFJ; };
        S.disableUI = function () { notify('Na extensão, este botão volta à interface original do SIGAA.'); };
        S.injectBaseCss();
        S.pageHandlers[entry[1]]();
    }).catch(function (err) {
        document.body.textContent = 'Não foi possível carregar a demonstração: ' + err.message;
    });
})();
