# Arquitetura

## Visão geral

O SigaaUI é um conjunto de *content scripts* Manifest V3 em JavaScript puro. Não há background/service worker, popup, permissões de API, servidor nem dependências em tempo de execução.

```mermaid
flowchart TD
  M[manifest.json<br/>matches: /sigaa/* e /cas/*] --> U[utils/ e shared/<br/>helpers, ícones, CSS]
  U --> C[constants.js<br/>PAGE_TYPES, registerInstitution, detectInstitution]
  C --> I[institutions/ufj.js, ufg.js…<br/>adaptadores]
  I --> R[router.js<br/>detectPage]
  R --> G[registry.js]
  G --> P[pages/*.js<br/>registram handlers]
  P --> B[bootstrap.js]
  B -->|host sem adaptador| X[sai sem alterar nada]
  B -->|UI desligada| Y[só o botão 'UI Moderna']
  B -->|caso normal| Z[injectBaseCss + handler da página]
```

## World `MAIN`

Os scripts rodam no contexto da página (`"world": "MAIN"`), não no mundo isolado. Motivos:

- o menu do SIGAA (JSCookMenu) fica em variáveis globais como `menu_form_menu_discente_j_id_jsp_*_menu`, acessíveis só no contexto da página;
- os links JSF usam `onclick` que chamam funções globais do SIGAA (`jsfcljs`), disparadas por `element.click()` nos elementos originais.

Consequências e mitigação:

- O código da extensão compartilha o `window` com o SIGAA. Por isso ela **não guarda nada sensível em variáveis globais** — apenas funções, constantes e adaptadores em `window.SigaaUI`.
- Não há APIs `chrome.*` disponíveis (e nenhuma é necessária).
- O `localStorage` usado é o do domínio do SIGAA, só para duas preferências.

## Fluxo de uma página

1. `bootstrap.js` verifica `S.detectInstitution()` (hostname exato) e `S.isUIDisabled()`.
2. `S.detectPage()` combina URL e marcadores do DOM e retorna `login`, `notice`, `dashboard`, `grades`, `turma`, `inner` ou `null`. Um adaptador pode responder antes, via `detectPage(location, document)`.
3. O handler da página lê dados do DOM original, gera o HTML novo (todo texto via `S.escapeHtml`/`S.escapeAttr`), injeta CSS e liga eventos.
4. Ações (navegar, confirmar matrícula, remover turma, enviar login) são delegadas aos **formulários e links originais**, preservados ocultos — o SIGAA continua validando tudo, inclusive ViewState/CSRF.

## Adaptadores de instituição

Cada arquivo em `extension/content/institutions/` chama `S.registerInstitution({...})`. Campos:

| Campo | Obrigatório | Uso |
|---|---|---|
| `id`, `name`, `desc` | sim | Identificação e textos |
| `hosts` | sim | Hostnames **exatos**; devem bater 1:1 com os `matches` do manifest (testado) |
| `auth` | sim | `{ type: 'sigaa' \| 'cas', userField, passField, userLabel, govBrFallback? }` |
| `website`, `logoUrl`, `logoHeight`, `bgUrl`, `hideCardWatermark` | não | Identidade visual |
| `loginHelp`, `helpdeskUrl`, `systems[]` | não | Links de ajuda, "Abrir Chamado" e "Outros sistemas" |
| `logoutRedirect` | não | Destino após sair (padrão `/sigaa/verTelaLogin.do`) |
| `detectPage(location, document)` | não | Reconhecer páginas com layout próprio |

Regra: diferença entre instituições vira campo de adaptador, nunca `if (inst.id === …)` espalhado. Guia passo a passo: [ADDING-A-UNIVERSITY.md](ADDING-A-UNIVERSITY.md).

## Utilitários compartilhados (`utils/dom.js`)

| Função | Para quê |
|---|---|
| `escapeHtml`, `escapeAttr` | Inserir texto da página em HTML |
| `cloneSafe(node)` | Reaproveitar HTML do SIGAA sem scripts, `on*` ou `javascript:` |
| `logoHtml(inst)` | Logo com `referrerpolicy="no-referrer"` |
| `prefGet`, `prefSet` | Preferências tolerantes a `localStorage` bloqueado |
| `applySavedTheme`, `wireThemeToggle` | Tema claro/escuro |
| `wireLogout` | Logout pelo próprio SIGAA + redirecionamento do adaptador |
| `wireAccordion`, `enableKeyboard` | Menus e itens clicáveis acessíveis por teclado |
| `classifySituacao` | Aprovado / reprovado / pendente no relatório de notas |
| `showSigaaErrors` | Erros do SIGAA como aviso (`role="alert"`) |
| `injectBaseCss` | Foco visível e `prefers-reduced-motion` |

## Decisões registradas

| Decisão | Motivo |
|---|---|
| Sem framework/bundler | Extensão pequena, revisão simples pelas lojas, zero dependências em runtime, fácil para iniciantes |
| Um único manifest para todos os navegadores | Chrome ignora `browser_specific_settings`; evita build por navegador |
| `host_permissions` = `matches` | Menor privilégio; nenhum fetch cross-origin é necessário |
| Testes com fixtures sintéticas | Não dependem de conta real nem expõem dados; o SIGAA real só é usado em validação manual |
| Adaptadores em vez de detecção por substring do host | Evita tratar hosts desconhecidos como UFJ e facilita contribuições de outras universidades |
| Avanço automático da tela de **instruções** da matrícula (comportamento herdado) | Pula apenas uma página informativa após o estudante clicar em "Realizar Matrícula"; nenhuma turma é escolhida ou confirmada. Mantido e coberto por teste; revisão pelo mantenedor registrada em [SECURITY-AUDIT.md](SECURITY-AUDIT.md) |
