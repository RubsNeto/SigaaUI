# Desenvolvimento

## Requisitos

- Node.js 22+ e npm (só para ferramentas de desenvolvimento — a extensão não tem dependências)
- Um navegador Chromium (Chrome, Edge, Brave) e, opcionalmente, Firefox 140+

## Primeiros passos

```bash
git clone https://github.com/RubsNeto/SigaaUI.git
cd SigaaUI
npm ci
npm test
```

Para os testes E2E, instale o Chromium do Playwright uma vez (≈150 MB):

```bash
npx playwright install chromium
npm run test:e2e
```

Se você já tem um Chromium (não o Chrome "de marca", que ignora `--load-extension`), aponte para ele: `CHROMIUM_PATH=/caminho/para/chrome npm run test:e2e`. Para rodar no Microsoft Edge instalado (que ainda aceita `--load-extension`): `PW_CHANNEL=msedge npm run test:e2e`.

## Carregar a extensão para testar à mão

- **Chrome/Edge/Brave:** `chrome://extensions` → Modo do desenvolvedor → *Carregar sem compactação* → pasta `extension/`. Depois de editar, clique no ícone de recarregar da extensão e dê F5 na página.
- **Firefox:** `about:debugging#/runtime/this-firefox` → *Carregar extensão temporária* → `extension/manifest.json`. Ou `npx web-ext run --source-dir extension` (requer Firefox instalado).

## Estrutura

```text
extension/
├─ manifest.json            # MV3; ordem dos scripts = ordem de execução
├─ icons/
└─ content/
   ├─ utils/                # dom.js (escape, prefs, teclado, tema), strings, navigation (menu JSF), forms
   ├─ shared/               # ícones SVG e CSS (strings)
   ├─ constants.js          # PAGE_TYPES, registerInstitution, detectInstitution
   ├─ institutions/         # um adaptador por universidade
   ├─ router.js             # detectPage
   ├─ registry.js           # registerPage
   ├─ pages/                # login, notice, dashboard, grades, inner, selectedClasses, curriculumClasses, turma
   └─ bootstrap.js          # ponto de entrada
test/
├─ fixtures/                # páginas SIGAA sintéticas (dados fictícios)
├─ helpers/harness.js       # injeta os scripts do manifest no jsdom
├─ unit/                    # node:test
└─ e2e/                     # Playwright + axe-core
scripts/                    # build.mjs, screenshots.mjs
site/                       # página pública e demonstração (GitHub Pages)
```

## Comandos

| Comando | O que faz |
|---|---|
| `npm run lint` | ESLint (regras de correção; sem formatação automática) |
| `npm test` | Testes unitários |
| `npm run test:e2e` | E2E + acessibilidade |
| `npm run lint:firefox` | `web-ext lint` (validação para o Mozilla Add-ons) |
| `npm run build` | Gera e valida `dist/sigaaui-<versão>.zip` + SHA-256 |
| `npm run screenshots` | Regera `docs/screenshots/` |
| `npm run check` | lint + testes + web-ext lint + build |

## Depuração

- Mensagens da extensão no console começam com `[SigaaUI]`.
- No console da página, `window.SigaaUI` expõe as funções (ex.: `SigaaUI.detectPage()`, `SigaaUI.detectInstitution()`).
- Para ver o SIGAA original sem desinstalar: botão **UI Original** (grava `sigaa-ui-disabled` no `localStorage`).

## Convenções

Veja [CONTRIBUTING.md](../CONTRIBUTING.md) e [AGENTS.md](../AGENTS.md).
