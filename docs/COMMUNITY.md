# Comunidade: estratégia, onboarding e materiais de divulgação

> **Nada aqui foi publicado ou enviado.** São rascunhos para o mantenedor usar quando e onde quiser. Não faça spam: uma mensagem bem colocada vale mais que dez repetidas.

## 1. Estratégia de crescimento orgânico

**Objetivo de longo prazo:** uma comunidade real de estudantes de várias universidades mantendo seus próprios adaptadores — com 20+ contribuidores externos com contribuições relevantes aceitas ao longo do tempo. É consequência de bom onboarding e revisão rápida, não meta de quantidade.

**Por que alguém contribuiria:** usa o SIGAA todo dia, quer a extensão na própria universidade, quer um PR real no portfólio, gosta de acessibilidade/front-end.

| Público | Onde encontrar | Proposta |
|---|---|---|
| Estudantes de computação de universidades com SIGAA | Centros acadêmicos, grupos de turma, servidores Discord de curso | "Traga o SigaaUI para a sua universidade" — adaptador em uma tarde |
| Empresas juniores e grupos de desenvolvimento (PETs, ligas) | Contato institucional dos grupos | Projeto real, revisão de código, testes e CI para treinar membros |
| Projetos de extensão universitária | Coordenadores de extensão de cursos de TI | Atividade de extensão com impacto direto nos estudantes |
| Grupos de acessibilidade digital / núcleos de acessibilidade | Núcleos de acessibilidade das universidades | Testes com leitor de tela e pessoas com deficiência |
| Desenvolvedores de extensões semelhantes para o SIGAA | GitHub (busca por "sigaa extension") | Trocar seletores e fixtures, evitar trabalho duplicado |
| Comunidades de software livre | Grupos de usuários locais, eventos (FLISoL, Python Brasil, Front-end BR) | Palestra-relâmpago "redesenhando um sistema legado sem tocar no backend" |

**Sequência sugerida (90 dias):**

1. Semanas 1–2: merge desta preparação (Discussions já ativado em 01/12/2026); abrir as issues `good first issue`; publicar a v3.3.0.
2. Semanas 3–4: convite em 2–3 centros acadêmicos de instituições da matriz com login nativo (ex.: UFCAT, que tem a mesma infraestrutura da UFJ).
3. Mês 2: post no LinkedIn e em uma comunidade de programação com o antes/depois e o guia de universidades.
4. Mês 3: apresentar em um evento local; registrar contribuições e lições aprendidas em `docs/IMPACT.md`.

**O que mede sucesso:** issues de universidades novas abertas por estudantes locais, PRs externos aceitos, tempo até a primeira revisão (meta: < 7 dias), instituições que passam a "Suporte confirmado".

## 2. Programa de onboarding de contribuidores

1. **Primeiro contato (≤ 3 dias):** responder toda issue/PR de primeira vez, agradecer, indicar o próximo passo.
2. **Trilha "primeiro PR" (1 hora):** issues `good first issue` com arquivo, critérios de aceite e teste esperado já descritos.
3. **Trilha "minha universidade" (1 tarde):** [ADDING-A-UNIVERSITY.md](ADDING-A-UNIVERSITY.md) + issue da instituição.
4. **Revisão como mentoria:** sugestões com o porquê; aceitar PRs parciais quando o resto pode virar issue.
5. **Reconhecimento:** créditos no README, responsável pela instituição na matriz, menção nas notas de release.
6. **Próximo nível:** após alguns PRs, convite para revisar PRs da própria universidade e permissão de *triage* ([GOVERNANCE.md](../GOVERNANCE.md)).

## 3. Materiais (rascunhos)

### GitHub Discussions — anúncio fixado (PT)

> **Bem-vindo ao SigaaUI!**
> O SigaaUI é uma extensão open source (MIT) que redesenha o SIGAA no navegador — login, portal, notas e matrícula — sem coletar dados. Hoje funciona na UFJ e (parcialmente) na UFG, mas o SIGAA é usado por dezenas de instituições.
> **Quer o SigaaUI na sua universidade?** Siga o guia [Adicionar uma universidade](https://github.com/RubsNeto/SigaaUI/blob/main/docs/ADDING-A-UNIVERSITY.md) ou abra um pedido. **Quer começar pequeno?** Veja as issues `good first issue`.
> Nunca poste prints ou HTML com dados pessoais.

### LinkedIn (PT)

> O SIGAA é o sistema acadêmico de dezenas de universidades públicas brasileiras — e a interface dele é a mesma há muitos anos.
> Criei o **SigaaUI**, uma extensão open source que redesenha login, portal do discente, notas e matrícula direto no navegador, sem backend e sem coletar nenhum dado. Na versão 3.3 vieram modo escuro acessível (WCAG AA verificado com axe-core), testes automatizados com a extensão rodando de verdade no Chromium e uma arquitetura de adaptadores para que estudantes de **outras universidades** adicionem a própria instituição.
> Se você estuda em uma universidade com SIGAA e programa em JavaScript, seu primeiro PR pode ser trazer o SigaaUI para o seu campus: github.com/RubsNeto/SigaaUI
> #opensource #acessibilidade #universidade #javascript

### LinkedIn (EN)

> SIGAA is the academic system behind dozens of Brazilian public universities. **SigaaUI** is an open-source (MIT) browser extension that redesigns it — login, student portal, grades, enrollment — entirely client-side, with zero data collection. v3.3 adds an accessible dark mode (WCAG AA checked with axe-core), real-browser end-to-end tests and a per-university adapter architecture so students anywhere can bring it to their campus. Contributions welcome: github.com/RubsNeto/SigaaUI

### Reddit / comunidades de programação (PT)

> **[Projeto] Extensão open source que redesenha o SIGAA — procurando estudantes de outras universidades**
> Fiz uma extensão (JS puro, MV3, sem dependências) que troca a interface do SIGAA por algo mais moderno e acessível, sem tocar no backend: o login ainda vai direto para o servidor da universidade e nada é coletado. Tem testes com páginas sintéticas, E2E com a extensão carregada no Chromium e axe-core no CI.
> O desafio agora é a parte "multiuniversidade": cada instituição tem host e login diferentes. Escrevi um guia para adicionar a sua em uma tarde. Feedback técnico também é bem-vindo — principalmente sobre rodar no world MAIN e sobre o modelo de adaptadores.
> Repo: github.com/RubsNeto/SigaaUI

### Convite para grupos universitários e centros acadêmicos (PT)

> Oi, pessoal! Sou estudante e mantenho o **SigaaUI**, uma extensão gratuita e open source que deixa o SIGAA com cara de sistema moderno (modo escuro, notas mais claras, matrícula com grade de horários colorida). Hoje ela funciona na UFJ e queremos levar para a **[UNIVERSIDADE]**, que também usa SIGAA.
> Procuramos 1 ou 2 estudantes de computação daqui para criar e testar o adaptador — o guia passo a passo está em github.com/RubsNeto/SigaaUI/blob/main/docs/ADDING-A-UNIVERSITY.md. É uma contribuição real de código aberto, com revisão e crédito.
> A extensão não coleta dados nem guarda senha (o código é aberto para conferir). Não é um projeto oficial da universidade.

### Invitation for other universities (EN)

> **Bring SigaaUI to your university.** If your institution runs SIGAA, you can add support in an afternoon: copy the reference adapter, set your hostnames and login fields, run the tests and open a PR. You don't need the maintainer's access — you're the one with the account. Guide: docs/ADDING-A-UNIVERSITY.md
