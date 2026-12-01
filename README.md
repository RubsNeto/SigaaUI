<div align="center">

<img
  alt="SigaaUI"
  src="https://capsule-render.vercel.app/api?type=waving&color=0:0b1220,45:141c2e,80:1e2940,100:0891b2&height=230&section=header&text=SigaaUI&fontSize=64&fontAlignY=38&animation=twinkling&fontColor=ffffff&stroke=0b1220&strokeWidth=1"
/>

<p>
  <img
    alt="Redesign moderno do SIGAA via extensão — Dashboard, Notas e Matrícula mais claros — 100% no navegador, sem tracking"
    src="https://readme-typing-svg.demolab.com?font=Plus+Jakarta+Sans&weight=700&size=16&duration=2200&pause=900&color=FFFFFF&center=true&vCenter=true&width=900&lines=Redesign+moderno+do+SIGAA+via+extens%C3%A3o;Dashboard,+Notas+e+Matr%C3%ADcula+mais+claros;100%25+no+navegador+-+sem+backend%2C+sem+tracking"
  />
</p>

**Português** · [English](README.en.md)

<p>
  <a href="https://chromewebstore.google.com/detail/sigaaui-redesign-moderno/npmkbciebfokcnnpbiibhjnphoacgbni"><img alt="Chrome Web Store" src="https://img.shields.io/badge/Chrome%20Web%20Store-instalar-0891b2?style=for-the-badge&logo=googlechrome&logoColor=white" /></a>
  <a href="#-instalação"><img alt="Instalação manual" src="https://img.shields.io/badge/Instala%C3%A7%C3%A3o%20manual-1e2940?style=for-the-badge&logo=github&logoColor=white" /></a>
  <a href="CONTRIBUTING.md"><img alt="Contribuir" src="https://img.shields.io/badge/Contribuir-141c2e?style=for-the-badge&logo=github&logoColor=white" /></a>
</p>

<p>
  <img alt="Versão" src="https://img.shields.io/github/manifest-json/v/RubsNeto/SigaaUI?filename=extension%2Fmanifest.json&style=flat-square&color=0891b2&label=vers%C3%A3o" />
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/github/license/RubsNeto/SigaaUI?style=flat-square&color=16a34a" /></a>
  <a href="https://github.com/RubsNeto/SigaaUI/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/RubsNeto/SigaaUI/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/RubsNeto/SigaaUI"><img alt="OpenSSF Scorecard" src="https://api.scorecard.dev/projects/github.com/RubsNeto/SigaaUI/badge" /></a>
  <img alt="Stars" src="https://img.shields.io/github/stars/RubsNeto/SigaaUI?style=flat-square" />
  <img alt="Último commit" src="https://img.shields.io/github/last-commit/RubsNeto/SigaaUI?style=flat-square" />
</p>

<p>
  <strong>SigaaUI</strong> é uma extensão de navegador <strong>open source (MIT)</strong> que redesenha a interface do <strong>SIGAA</strong> — o sistema acadêmico usado por dezenas de universidades públicas brasileiras — deixando login, portal do discente, notas e matrícula mais claros, acessíveis e agradáveis, <strong>sem alterar o backend nem enviar dados a lugar nenhum</strong>.
</p>

<sub>Projeto comunitário criado por estudantes. <strong>Não</strong> é desenvolvido, aprovado nem mantido pelas universidades, por suas equipes de TI ou pela equipe do SIGAA.</sub>

<br/><br/>

<a href="#-o-problema">Problema</a> •
<a href="#-demonstração">Demonstração</a> •
<a href="#-instalação">Instalação</a> •
<a href="#-compatibilidade">Compatibilidade</a> •
<a href="#-funcionalidades">Funcionalidades</a> •
<a href="#-arquitetura">Arquitetura</a> •
<a href="#-privacidade-e-segurança">Privacidade</a> •
<a href="#-contribuindo">Contribuindo</a>

</div>

---

## 🎯 O problema

O SIGAA concentra a vida acadêmica — notas, matrícula, turmas, prazos —, mas sua interface é antiga: tabelas densas, menus aninhados, pouco contraste, nenhum modo escuro e layout que não se adapta ao celular. Encontrar a nota de uma disciplina ou montar a grade de horários na matrícula exige mais esforço do que deveria, especialmente para quem usa teclado, leitor de tela ou telas pequenas.

O SigaaUI reorganiza **a camada visual** dessas páginas no próprio navegador. O SIGAA continua fazendo tudo: autenticação, regras de matrícula, envio de formulários e validações.

**Para quem é:** estudantes de graduação das instituições suportadas e desenvolvedores de outras universidades que usam SIGAA e queiram adaptar a extensão (veja [como adicionar uma universidade](docs/ADDING-A-UNIVERSITY.md)).

## 🖼️ Demonstração

> Capturas geradas automaticamente (`npm run screenshots`) com a extensão real sobre **páginas sintéticas com dados fictícios**. Nenhum dado de estudante real aparece aqui.

<div align="center">
  <img src="docs/screenshots/login.png" alt="Tela de login redesenhada do SIGAA com campos de usuário e senha" width="49%" />
  <img src="docs/screenshots/dashboard.png" alt="Portal do discente com turmas, atividades, perfil e índices acadêmicos em cartões" width="49%" />
</div>
<br/>
<div align="center">
  <img src="docs/screenshots/matricula.png" alt="Turmas selecionadas na matrícula com grade de horários colorida" width="49%" />
  <img src="docs/screenshots/dashboard-dark.png" alt="Portal do discente no modo escuro" width="49%" />
</div>

## ⚡ Instalação

### Chrome Web Store (recomendado)

Instale pela [Chrome Web Store](https://chromewebstore.google.com/detail/sigaaui-redesign-moderno/npmkbciebfokcnnpbiibhjnphoacgbni). Funciona também no Microsoft Edge e no Brave, que aceitam extensões da Chrome Web Store.

### Instalação manual (modo desenvolvedor)

1. Clone o repositório (ou use **Code → Download ZIP** e extraia):
   ```bash
   git clone https://github.com/RubsNeto/SigaaUI.git
   ```
2. Abra `chrome://extensions` (Chrome/Brave) ou `edge://extensions` (Edge).
3. Ative o **Modo do desenvolvedor** e clique em **Carregar sem compactação**.
4. Selecione a pasta `extension/` (ou a pasta extraída do ZIP).
5. Acesse o SIGAA da sua instituição normalmente.

**Firefox (experimental):** abra `about:debugging#/runtime/this-firefox` → *Carregar extensão temporária* → selecione `extension/manifest.json`. Requer Firefox 140+. A extensão ainda **não** está publicada no Mozilla Add-ons.

Para desativar a qualquer momento, use o botão **UI Original** na barra lateral; para voltar, use o botão flutuante **UI Moderna**.

## 🌐 Compatibilidade

### Navegadores

| Navegador | Declarado | Testado | Publicado |
|---|---|---|---|
| Google Chrome | ✅ Manifest V3 | ✅ testes E2E automatizados (Chromium) a cada PR | ✅ [Chrome Web Store](https://chromewebstore.google.com/detail/sigaaui-redesign-moderno/npmkbciebfokcnnpbiibhjnphoacgbni) |
| Microsoft Edge | ✅ (Chromium) | 🟡 suíte E2E completa no Edge 158 (local, 01/12/2026); instalação pela loja não testada | via Chrome Web Store |
| Brave | ✅ (Chromium) | ⏳ sem teste dedicado | via Chrome Web Store |
| Mozilla Firefox | ✅ `browser_specific_settings` (140+) | 🟡 `web-ext lint` (0 erros) e verificação pontual no Firefox 156 (01/12/2026): o add-on instala e o login redesenhado aparece nas páginas públicas da UFJ e da UFG/CAS; páginas após o login não testadas | ❌ ainda não publicado no AMO |

### Universidades

| Instituição | Status | Observação |
|---|---|---|
| UFJ — Universidade Federal de Jataí | ✅ Suporte confirmado | Instituição de origem do projeto (adaptador de referência). |
| UFG — Universidade Federal de Goiás | 🟡 Compatibilidade parcial | Adaptador e login via CAS existem; falta validação documentada em conta real. |
| Outras instituições com SIGAA | ⚪ Não avaliadas | Veja a [matriz de expansão](docs/UNIVERSITY-COMPATIBILITY.md) e [ajude a adicionar a sua](docs/ADDING-A-UNIVERSITY.md). |

## ✨ Funcionalidades

| Página | O que muda |
|---|---|
| Login (SIGAA e CAS/gov.br) | Formulário limpo com os mesmos campos oficiais; tokens do CAS e reCAPTCHA preservados. |
| Avisos pós-login | Comunicados em um cartão legível, com os mesmos botões do SIGAA. |
| Portal do discente | Turmas, atividades ordenadas por prazo, fórum, perfil com progresso do curso e índices acadêmicos. |
| Relatório de notas | Notas por semestre com destaque de aprovação/reprovação; utilizável no celular. |
| Matrícula — turmas selecionadas | Cartões por turma, grade de horários colorida e botões de confirmar/sair ligados aos originais. |
| Matrícula — turmas do currículo | Turmas agrupadas por período, pré-requisitos sinalizados, seleção em massa por período. |
| Turma virtual e páginas internas | Barra lateral organizada com o menu original. |

Em todas: **modo claro/escuro**, botão para voltar à interface original, foco visível para teclado e respeito a `prefers-reduced-motion`.

## 🧠 Arquitetura

JavaScript puro (sem framework e sem dependências em tempo de execução), Manifest V3, scripts no *world* `MAIN` — necessário para usar o menu JSF do próprio SIGAA.

```mermaid
flowchart LR
  A[Página do SIGAA] --> B{Adaptador da instituição<br/>content/institutions/*.js}
  B -- host desconhecido --> X[Nada é alterado]
  B --> C[Roteador<br/>router.js]
  C --> D[Página: login, avisos, dashboard,<br/>notas, matrícula, turma, interna]
  D --> E[Interface redesenhada]
  E -- cliques e envios --> F[Formulários e links<br/>originais do SIGAA]
```

- `content/institutions/` — um adaptador por universidade (hosts, login, logout, atalhos, identidade visual).
- `content/router.js` — identifica o tipo de página pela URL e pelo DOM.
- `content/pages/` — cada página redesenhada.
- `content/utils/` e `content/shared/` — utilitários (escape de HTML, preferências, teclado, tema) e estilos.

Detalhes em [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## 🔐 Privacidade e segurança

- **Nenhum dado sai do navegador**: sem servidor, analytics, telemetria ou anúncios.
- **Senha nunca é lida nem armazenada**: o formulário redesenhado envia direto para o endereço original do SIGAA/CAS.
- Apenas duas preferências ficam no `localStorage` do domínio do SIGAA: tema (`sr-theme`) e interface desativada (`sigaa-ui-disabled`).
- Permissões mínimas: nenhuma API do navegador, apenas os caminhos do SIGAA das instituições suportadas.
- Texto extraído das páginas é sempre escapado; testes automatizados injetam payloads de XSS em todos os campos.

Política completa em [PRIVACY.md](PRIVACY.md). Encontrou uma vulnerabilidade? Siga o [SECURITY.md](SECURITY.md) — não abra issue pública.

## 🧨 Limitações conhecidas

- O SIGAA não tem API pública: mudanças de HTML pela instituição podem quebrar partes do redesign até uma atualização.
- Os testes automatizados usam páginas sintéticas; o fluxo de matrícula só pode ser validado no período de matrícula, com conta real.
- Alguns botões do portal (Foto, Dados, Ações rápidas) ainda não têm ação — veja as issues abertas.
- Páginas internas menos comuns mantêm o layout original, apenas com a barra lateral nova.

## 🗺️ Roadmap

Resumo — detalhes em [ROADMAP.md](ROADMAP.md):

- [x] Publicação na Chrome Web Store
- [x] Modo escuro
- [x] Arquitetura de adaptadores por universidade
- [x] Testes automatizados e CI
- [ ] Validação completa da UFG em conta real
- [ ] Publicação no Mozilla Add-ons (Firefox)
- [ ] Novas universidades via contribuições da comunidade
- [ ] Página de preferências da extensão

## 🤝 Contribuindo

Contribuições são bem-vindas — de estudantes de qualquer universidade que use SIGAA.

```bash
git clone https://github.com/RubsNeto/SigaaUI.git && cd SigaaUI
npm ci            # ferramentas de desenvolvimento (a extensão não tem dependências)
npm test          # testes unitários com páginas sintéticas
npm run test:e2e  # extensão carregada no Chromium + axe-core
```

Comece por [CONTRIBUTING.md](CONTRIBUTING.md) e pelas issues [`good first issue`](https://github.com/RubsNeto/SigaaUI/labels/good%20first%20issue).

## 📚 Documentação

| | |
|---|---|
| [CONTRIBUTING.md](CONTRIBUTING.md) | Como contribuir, padrões e revisão |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | Ambiente de desenvolvimento |
| [docs/TESTING.md](docs/TESTING.md) | Estratégia de testes e fixtures |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Arquitetura e decisões |
| [docs/ADDING-A-UNIVERSITY.md](docs/ADDING-A-UNIVERSITY.md) | Adicionar uma universidade |
| [docs/UNIVERSITY-COMPATIBILITY.md](docs/UNIVERSITY-COMPATIBILITY.md) | Matriz de compatibilidade |
| [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md) | Acessibilidade (WCAG 2.2) |
| [docs/RELEASE-PROCESS.md](docs/RELEASE-PROCESS.md) | Versões, empacotamento e lojas |
| [SECURITY.md](SECURITY.md) · [PRIVACY.md](PRIVACY.md) | Segurança e privacidade |
| [ROADMAP.md](ROADMAP.md) · [CHANGELOG.md](CHANGELOG.md) | Planejamento e histórico |
| [GOVERNANCE.md](GOVERNANCE.md) · [SUPPORT.md](SUPPORT.md) · [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Comunidade |

## 💙 Créditos

- [@RubsNeto](https://github.com/RubsNeto) — criador e mantenedor
- [@Luucasgontijo](https://github.com/Luucasgontijo) — suporte inicial ao Firefox ([#1](https://github.com/RubsNeto/SigaaUI/pull/1))

Lista completa em [contributors](https://github.com/RubsNeto/SigaaUI/graphs/contributors).

## 📄 Licença

[MIT](LICENSE) © 2025–2026 Rubens Neto. SIGAA é um sistema desenvolvido pela UFRN; nomes e marcas das instituições pertencem a seus titulares.
