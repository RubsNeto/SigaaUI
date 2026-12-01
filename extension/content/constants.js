// SigaaUI — Constants
// Tipos de página, registro de instituições (adaptadores) e detecção da instituição atual.
// Cada universidade vive em content/institutions/<id>.js e chama S.registerInstitution().
// Guia: docs/ADDING-A-UNIVERSITY.md

(function () {
    'use strict';
    var S = window.SigaaUI = window.SigaaUI || {};

    S.PAGE_TYPES = {
        LOGIN: 'login',
        NOTICE: 'notice',
        DASHBOARD: 'dashboard',
        GRADES: 'grades',
        TURMA: 'turma',
        INNER: 'inner'
    };

    S.GOVBR_BASE64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAAoCAMAAADHRlSGAAAAflBMVEVHcEz6vRAxd5IoZK8odpQnY676vRD5vRAoZK0oZK4oY65GrUQlZa8nZqonY64oY677vRAmY6//vxD6vRBErUP6vxD8vBAnZK5FrURFrUNFrEMnY676vRAoYq35vBD/vxBFqkZFrENErUT4vBBGrEOhtCnXuRooZK76vRBGrUSZ2+N1AAAAJ3RSTlMA1iBAEPDwwYDAoH8wcNDgf1AQZGcwRbDA2piQkGCwILDwOKNQnYto80LJAAAC+klEQVRYw+2X2ZqbMAxGzW4zEAIEyEYWMi3p+79gsS3JZpu5aXLRb3SFE1knkn8Jh7F/Y702zt5kP7wf3v/ESzzPS97F83mmvLN2WAi9E76qz85TWrSt5PJD2w53drg2PDeVEbI4Vw7lVpl8isLn05Gf5UGPtvFHvK2GaXNqxm5/tPnAg/WH4XEKJqRTpPeyQkeSvLa3LPMNr7Jp0i7FJ/AwwbteusSLrViBa3gQKhryD2xe3xCvCp9TcwoAHDUO8Hs6v3GsoVrAK5/Ea/pFY8UcNwCPmnDXvCNluxyEIy8knktfxmkam9/HHuASlnVRnxH4GwraKd6BTtOqohAZLfxociIsRTfVDe4GPSvEVVqnuDygQqS3Ka751fILDNqnhnepr+x6pXJC59BpYkYlKAPXvzTjID/b6edPixdrbwQK4mEcTAgVjgIDQYXYaVfY97A64mbOsp+EwZJGVMjxYNjgGrvDCAoMjjzak0Z8S6uYD3qfJrxqwiNHb8zbEg92RlDEG3VDtzTP+JgXsrX88m94jn/HKh7NSX7HM2XCQrPJ+a3WE5uug27Y2bxmpZ4mDIyTvoXRHYz14sz0gmU8djjLLF7AJjKc8TgNTrWkaYP6r8Fva3St8zrs8BxtfaZjFYgZL6G5kPssF/20351CueEwDQuaYlDOvBGp4QWeqhKmd5rxKPPp/EQlO0NGRRla+oGxomXDtdrMxjj3TjQW3TnPW+FdF+d1YY1NVU4o43KQhs15JKXxTjMyLYNhujM8cEdVi1GswF/iMfsdGTPTH/U0QwemhE+4A1QHVTd6mcpXwBKPediEWY7vJ9X/xcMmhqb38VoxzLKNjoy/MjFyCHK2whtUymPR8NzMF5hvRXnRSOdRWu7dHsxVb7AhMlXFT+HuxVWDnSNl59W7mpgMCtnqdfHV7c5NZndL/uXd0rWe23HfvuZuDHdFeRHF4icvvouLmPOTUbN4IW6p4b338k7srbzX/qtKssnQS9iLzW25EIG6qvLWfynqL/r5D/3pBzTJAAAAAElFTkSuQmCC';

    // Mapa id -> adaptador. Preenchido pelos arquivos de content/institutions/.
    S.INSTITUTIONS = S.INSTITUTIONS || {};

    var REQUIRED = ['id', 'name', 'desc', 'hosts', 'auth'];

    /**
     * Registra o adaptador de uma instituição.
     * Campos obrigatórios: id, name, desc, hosts (hostnames exatos), auth.
     * Veja docs/ADDING-A-UNIVERSITY.md para a lista completa de campos.
     * @param {object} def
     */
    S.registerInstitution = function registerInstitution(def) {
        REQUIRED.forEach(function (k) {
            if (!def || def[k] === undefined) throw new Error('[SigaaUI] adaptador sem campo obrigatório: ' + k);
        });
        S.INSTITUTIONS[def.id.toUpperCase()] = def;
    };

    /**
     * Retorna o adaptador cujo hostname casa exatamente com o atual, ou null.
     * @param {string} [hostname=location.hostname]
     * @returns {object|null}
     */
    S.detectInstitution = function detectInstitution(hostname) {
        var host = String(hostname || location.hostname).toLowerCase();
        var keys = Object.keys(S.INSTITUTIONS);
        for (var i = 0; i < keys.length; i++) {
            var inst = S.INSTITUTIONS[keys[i]];
            if (inst.hosts.indexOf(host) !== -1) return inst;
        }
        return null;
    };
})();
