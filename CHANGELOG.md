# Changelog

Todas as mudanças relevantes do SigaaUI. Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/); versões seguem [SemVer](https://semver.org/lang/pt-BR/).

## [Não lançado]

### Correções
- Login: Shift+Tab deixa de passar pelos campos encobertos pelo painel. Se o painel falhar ao iniciar o foco, o formulário original volta a ficar disponível.

## [3.3.0] — preparada em 2026-12-01 (não publicada nas lojas)

### Segurança e privacidade
- Avisos pós-login: o sanitizador por expressão regular (contornável, ex.: `<svg/onload>` e links `javascript:`) foi trocado por `S.cloneSafe`, que clona os nós já renderizados removendo elementos ativos, atributos `on*` e URLs perigosas.
- Logos externos carregados com `referrerpolicy="no-referrer"`; links externos com `rel="noopener noreferrer"`.
- `host_permissions` restritas aos mesmos caminhos dos content scripts (`/sigaa/*` e `/cas/*`).
- A extensão só atua em hosts com adaptador registrado (antes, qualquer host que não fosse UFG era tratado como UFJ).
- Capturas de tela do repositório agora são geradas automaticamente com dados fictícios.
- `PRIVACY.md` corrigida: a chave `sigaa-ui-disabled` também é armazenada.

### Corrigido
- Relatório de notas exibia **REPROVADO** com o estilo de aprovado (a palavra contém "APROVADO"); situações como "MATRICULADO" ganharam estilo neutro.
- Portal do discente exibia valores inventados ("Ciência da Computação", "2025.2", "ICET (15.20)", "Ativo") quando o dado não existia na página.
- Matrícula: o botão de remover podia acionar a turma errada quando alguma turma não tinha link de remoção.
- Matrícula: valores de turma com aspas quebravam a seleção em "Adicionar Turmas".
- Navegação pelo menu do SIGAA agora encontra itens no formato padrão do JSCookMenu.
- Modo escuro de "Turmas Selecionadas" e "Turmas do Currículo" tinha texto claro sobre fundo claro.
- Relatório de notas inutilizável em telas de celular.

### Acessibilidade
- Contraste WCAG AA em textos e botões (verificado com axe-core nos temas claro e escuro).
- Foco visível para teclado e suporte a `prefers-reduced-motion`.
- Menus sanfona e itens clicáveis acessíveis por teclado, com `aria-expanded`.
- Rótulos associados aos campos de login; `aria-label` em botões só com ícone; avisos com `role="alert"`/`status`; tabelas com `scope`.

### Adicionado
- Arquitetura de **adaptadores por instituição** (`extension/content/institutions/`), com guia para adicionar universidades.
- Testes unitários (jsdom), E2E com a extensão carregada no Chromium, auditoria axe-core e testes de XSS.
- CI (GitHub Actions), CodeQL, OpenSSF Scorecard, Dependabot, gitleaks e verificação de links.
- Empacotamento reprodutível (`npm run build`) com validação do ZIP e SHA-256.
- Firefox: `data_collection_permissions` (exigência atual do Mozilla Add-ons) e versão mínima 140.
- Documentação: README bilíngue, AGENTS.md, CONTRIBUTING, SECURITY, governança, roadmap e guias técnicos.

## [3.2.0] — 2026-04-17

Primeira versão publicada na Chrome Web Store. Redesign de login, avisos, portal do discente, relatório de notas, matrícula (turmas selecionadas e turmas do currículo), turma virtual e páginas internas; modo escuro; suporte a UFJ e UFG; configuração Gecko para Firefox (contribuição de @Luucasgontijo, #1).

_Versões anteriores (alpha, fevereiro–março de 2026) não tiveram changelog; veja o histórico do Git._

[Não lançado]: https://github.com/RubsNeto/SigaaUI/compare/main...HEAD
[3.3.0]: https://github.com/RubsNeto/SigaaUI/pull/2
[3.2.0]: https://github.com/RubsNeto/SigaaUI/commit/08f8357
