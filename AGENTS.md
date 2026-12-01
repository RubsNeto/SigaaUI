# AGENTS.md — instruções para agentes de IA

Instruções permanentes para qualquer agente (Claude Code, Codex, Copilot etc.) que trabalhe neste repositório. Humanos também devem segui-las; o guia humano completo está em [CONTRIBUTING.md](CONTRIBUTING.md).

## O projeto em uma frase

Extensão de navegador (Manifest V3, JavaScript puro, sem dependências em runtime) que redesenha a interface do SIGAA **no navegador do estudante**, sem backend, sem coleta de dados e sem alterar o funcionamento do sistema acadêmico.

## Arquitetura

- `extension/manifest.json` — único manifest para Chrome/Edge/Brave/Firefox. A ordem de `content_scripts[0].js` é a ordem de execução.
- Todos os scripts rodam no world `MAIN` e se comunicam pelo namespace global `window.SigaaUI` (alias `S`), cada arquivo em uma IIFE com `'use strict'`. Não há módulos ES nem bundler.
- Ordem: `utils/` → `shared/` (ícones e CSS como strings) → `constants.js` (tipos de página + registro de instituições) → `institutions/*.js` (adaptadores) → `router.js` → `registry.js` → `pages/*.js` (registram handlers) → `bootstrap.js` (único que executa algo).
- `bootstrap.js` só age se `S.detectInstitution()` reconhecer o host. Host sem adaptador = página intocada.
- Detalhes: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Comandos

```bash
npm ci                 # instala ferramentas de desenvolvimento
npm run lint           # ESLint (regras de correção, sem estilo)
npm test               # testes unitários (node:test + jsdom + fixtures sintéticas)
npm run test:e2e       # Playwright: extensão carregada no Chromium + axe-core
npm run lint:firefox   # web-ext lint (requisitos do Mozilla Add-ons)
npm run build          # dist/sigaaui-<versão>.zip + SHA256SUMS.txt
npm run screenshots    # docs/screenshots/*.png com dados fictícios
npm run check          # lint + test + lint:firefox + build
```

Local sem Chromium do Playwright instalado: `CHROMIUM_PATH=<caminho do chrome.exe do Chromium>` para E2E e screenshots. Chrome "de marca" recente ignora `--load-extension`; use o Chromium do Playwright.

## Padrões de código

- ES5-compatível dentro de `extension/` (`var`, `function`), seguindo o código existente. Sem frameworks, sem dependências, sem build step para a extensão.
- **Todo texto vindo da página do SIGAA** entra no HTML via `S.escapeHtml` / `S.escapeAttr`. Para reaproveitar nós HTML do SIGAA use `S.cloneSafe`. Nunca concatene valor extraído em seletor CSS.
- Logos e imagens externas: `S.logoHtml` (aplica `referrerpolicy="no-referrer"`). Links externos: `rel="noopener noreferrer"`.
- Preferências: só `S.prefGet`/`S.prefSet`. Chaves permitidas hoje: `sr-theme`, `sigaa-ui-disabled`. Nova chave exige atualizar [PRIVACY.md](PRIVACY.md).
- Elementos clicáveis que não são `<button>`/`<a href>`: `S.enableKeyboard`. Menus sanfona: `S.wireAccordion`. Botões só com ícone precisam de `aria-label`.
- Diferença entre universidades vai no **adaptador** (`extension/content/institutions/<id>.js`), nunca em `if (inst.id === 'xyz')` espalhado pelas páginas.
- Não reformate arquivos inteiros nem misture refatoração com correção.

## Restrições de segurança e dados acadêmicos (inegociáveis)

1. Não ler, copiar, registrar, armazenar ou transmitir senha, cookies, tokens de sessão, ViewState para fora do próprio formulário, notas ou qualquer dado pessoal.
2. Nenhuma requisição de rede nova além do próprio SIGAA da instituição (o logout faz `GET /sigaa/logar.do?dispatch=logOff`). Nada de analytics, telemetria, CDN, fontes remotas ou "eval".
3. Envio de formulário sempre para o `action` original, com os campos originais, por ação explícita do estudante. Não automatizar matrícula, escolha de turmas, confirmações ou qualquer operação acadêmica.
4. Não adicionar `permissions`, `<all_urls>` ou hosts amplos. Host novo só com adaptador, teste e revisão humana.
5. Fixtures, testes, capturas e documentação usam **somente dados fictícios** (ex.: "MARIA EXEMPLO DA SILVA", matrícula `2026000001`). Nunca salve HTML real de páginas logadas sem anonimizar.
6. Não faça testes destrutivos nem automatizados contra um SIGAA real.
7. Não publique nas lojas, não crie tags/releases, não faça merge na `main` e não altere configurações do repositório sem pedido explícito do mantenedor.

## Preservar o que funciona

- Antes de mudar uma página, rode o teste dela (`npm test`) e o E2E correspondente; adicione teste de regressão para todo bug corrigido.
- Mudanças visuais: mantenha a paleta e a tipografia atuais; contraste WCAG AA é verificado pelo axe no E2E (temas claro e escuro).
- Se uma mudança depende do SIGAA real (ex.: matrícula), marque no PR como "aguardando validação humana".

## Revisão

- PR pequeno e focado, com o checklist de `.github/pull_request_template.md`.
- CI precisa passar (lint, unit, E2E + axe, web-ext lint, build, gitleaks, CodeQL).
- Agentes não aprovam o próprio trabalho: um humano revisa antes do merge.

## Release

Siga [docs/RELEASE-PROCESS.md](docs/RELEASE-PROCESS.md): semver em `extension/manifest.json` **e** `package.json` (o build falha se divergirem), entrada no `CHANGELOG.md`, `npm run check`, ZIP + SHA-256. Publicação em loja é manual e feita pelo mantenedor.

## Quando uma tarefa está concluída

- [ ] `npm run lint`, `npm test` e `npm run test:e2e` passam (ou o motivo de não rodar está explícito).
- [ ] Teste novo cobre o comportamento novo ou o bug corrigido.
- [ ] Nenhum dado real, segredo ou host novo foi introduzido.
- [ ] Documentação afetada atualizada (README, PRIVACY, compatibilidade, CHANGELOG em "Não lançado").
- [ ] O relatório final diferencia o que foi validado automaticamente do que depende de teste humano no SIGAA real.
