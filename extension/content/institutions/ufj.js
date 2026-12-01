// SigaaUI — Adaptador: Universidade Federal de Jataí (UFJ)
// Adaptador de referência: é a instituição em que o SigaaUI foi desenvolvido e usado.
// Copie este arquivo ao adicionar uma universidade (docs/ADDING-A-UNIVERSITY.md).

(function () {
    'use strict';
    var S = window.SigaaUI = window.SigaaUI || {};

    S.registerInstitution({
        // Identificador curto, minúsculo e único.
        id: 'ufj',
        // Sigla e nome exibidos na interface.
        name: 'UFJ',
        desc: 'Universidade Federal de Jataí',
        // Hostnames EXATOS em que o adaptador vale. Devem bater com os "matches"
        // de extension/manifest.json (verificado por test/unit/manifest.test.js).
        hosts: ['sigaa.sistemas.ufj.edu.br'],
        website: 'https://ufj.edu.br',
        // Logo carregado de servidor público, sempre com referrerpolicy="no-referrer".
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/29/UFJ_PNG_HORIZONTAL_COM_DESCRITOR.png',
        loginHelp: 'https://login.dev.ufj.edu.br/recuperar',
        // Atalho "Abrir Chamado" na barra lateral (null = oculto).
        helpdeskUrl: 'https://atendimento.ufj.edu.br/',
        // Para onde ir depois do logout.
        logoutRedirect: '/sigaa/verTelaLogin.do',
        auth: {
            // 'sigaa' = formulário nativo /sigaa/logar.do; 'cas' = SSO CAS.
            type: 'sigaa',
            userField: 'user.login',
            passField: 'user.senha',
            userLabel: 'Usuário'
        },
        // Atalhos "Outros sistemas" na tela de login.
        systems: [
            { name: 'SIGAA', url: 'https://sigaa.sistemas.ufj.edu.br/sigaa/?modo=classico', active: true },
            { name: 'SIPAC', url: 'https://sipac.sistemas.ufj.edu.br/sipac/?modo=classico' },
            { name: 'SIGRH', url: 'https://sigrh.sistemas.ufj.edu.br/sigrh/?modo=classico' },
            { name: 'SIGEleição', url: 'https://sigeleicao.sistemas.ufj.edu.br/sigeleicao/' },
            { name: 'SIGEventos', url: 'https://sigeventos.sistemas.ufj.edu.br/sigeventos/' },
            { name: 'SIGAdmin', url: 'https://sigadmin.sistemas.ufj.edu.br/admin/' }
        ]
    });
})();
