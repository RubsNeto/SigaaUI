# Como adicionar uma universidade

Este guia permite que um estudante de **qualquer instituição que use SIGAA** crie o suporte à própria universidade sem depender do mantenedor — que não tem conta na sua instituição. Tempo estimado: uma tarde.

> **Privacidade primeiro.** Você vai olhar o HTML de páginas logadas. Nada desse HTML pode ir para o repositório sem anonimização completa: nome, matrícula, CPF, e-mail, notas, foto, nomes de colegas e professores, tokens (`javax.faces.ViewState`, `execution`, `jsessionid`).

## 0. Verifique a matriz

Veja se a instituição já está em [UNIVERSITY-COMPATIBILITY.md](UNIVERSITY-COMPATIBILITY.md) e se já existe issue com a label `university-support`. Comente na issue (ou abra uma pelo template) dizendo que vai trabalhar nela.

## 1. Descubra os hosts

Abra o SIGAA da sua universidade e anote:

- **Host do SIGAA**: ex. `sigaa.exemplo.edu.br` (pode ser `sig.*`, `si3.*`, `sigaa.sistemas.*`…). O caminho quase sempre começa com `/sigaa/`.
- **Tipo de login**: abra `https://<host>/sigaa/verTelaLogin.do`.
  - Se o formulário fica na própria página e envia para `/sigaa/logar.do?dispatch=logOn` → `auth.type: 'sigaa'`.
  - Se redireciona para outro host (`/cas/login` ou `/sso-server/login`) → login centralizado. Anote o host e o caminho.

## 2. Prepare o ambiente

```bash
git clone https://github.com/<seu-usuario>/SigaaUI.git && cd SigaaUI
npm ci
git checkout -b university/<sigla>
```

## 3. Crie o adaptador

Copie o adaptador de referência:

```bash
cp extension/content/institutions/ufj.js extension/content/institutions/<sigla>.js
```

Edite os campos (a tabela completa está em [ARCHITECTURE.md](ARCHITECTURE.md#adaptadores-de-instituição)):

```js
S.registerInstitution({
    id: 'exemplo',
    name: 'UFEX',
    desc: 'Universidade Federal de Exemplo',
    hosts: ['sigaa.exemplo.edu.br'],          // hostnames EXATOS (inclua o do SSO, se houver)
    website: 'https://exemplo.edu.br',
    logoUrl: null,                             // URL pública do logo, ou null para o ícone padrão
    loginHelp: 'https://exemplo.edu.br/recuperar-senha',
    helpdeskUrl: null,                         // atalho "Abrir Chamado" (null = oculto)
    logoutRedirect: '/sigaa/verTelaLogin.do',
    auth: { type: 'sigaa', userField: 'user.login', passField: 'user.senha', userLabel: 'Usuário' },
    systems: []                                // atalhos "Outros sistemas" do login (opcional)
});
```

Dicas:

- `userField`/`passField`: use **exatamente** o atributo `name` dos campos do formulário original (inspecione com F12).
- Login CAS: `auth: { type: 'cas', userField: 'username', passField: 'password', ... }`.
- Se uma página da sua instituição tem layout próprio, implemente `detectPage(location, document)` no adaptador e retorne um dos `S.PAGE_TYPES` (ou `null` para cair na detecção padrão).

## 4. Registre no manifest

Em `extension/manifest.json`:

1. Adicione o arquivo **depois** de `content/constants.js` em `content_scripts[0].js`:
   ```json
   "content/institutions/<sigla>.js",
   ```
2. Adicione o padrão de URL em `content_scripts[0].matches` **e** em `host_permissions` (os dois precisam ser iguais):
   ```json
   "https://sigaa.exemplo.edu.br/sigaa/*"
   ```
   Para login centralizado, inclua também o caminho do SSO (ex. `https://sso.exemplo.edu.br/cas/*`). Nunca use curingas de host (`*.edu.br`) nem `<all_urls>`.

O teste `test/unit/manifest.test.js` verifica que os hosts do adaptador e do manifest batem 1:1.

## 5. Teste no SIGAA real (só você pode fazer isso)

1. `chrome://extensions` → *Carregar sem compactação* → pasta `extension/`.
2. Percorra, **sem confirmar nada que altere sua situação acadêmica**:
   - [ ] tela de login (entrar e sair)
   - [ ] avisos pós-login (se aparecerem)
   - [ ] portal do discente: turmas, atividades, perfil, índices
   - [ ] Ensino → relatório de notas
   - [ ] uma turma virtual
   - [ ] uma página interna qualquer (ex.: calendário)
   - [ ] modo escuro e botão "UI Original"
   - [ ] período de matrícula (se estiver aberto): só visualizar "Turmas do currículo" e "Turmas selecionadas"
3. Abra o console (F12) e procure mensagens `[SigaaUI]`.

## 6. Quando algo não funciona

A maior parte do código depende de seletores comuns a todos os SIGAA (`#conteudo`, `#turmas-portal`, `.tabelaRelatorio`, `tr.linhaPar`…). Se a sua instituição difere:

1. Salve o HTML da página (Ctrl+S) **fora do repositório**.
2. Crie uma versão **sintética** em `test/fixtures/<sigla>-<pagina>.html`: mantenha só a estrutura (ids, classes, tabelas) e troque todo texto pessoal por dados fictícios.
3. Escreva um teste em `test/unit/` reproduzindo o problema com `loadPage({ html: fixture('...'), url: 'https://<seu-host>/sigaa/...' })`.
4. Corrija de forma genérica (seletor alternativo) ou via campo/`detectPage` no adaptador — não com `if (inst.id === ...)` nas páginas.

## 7. Rode as verificações

```bash
npm run lint && npm test && npm run test:e2e
```

## 8. Abra o PR

- Título: `university: adiciona <SIGLA>`.
- Preencha o checklist e liste o que você testou na conta real (item 5) e o que não deu para testar.
- Atualize a linha da instituição em [UNIVERSITY-COMPATIBILITY.md](UNIVERSITY-COMPATIBILITY.md) para **Em desenvolvimento** (o mantenedor muda para **Suporte confirmado** após a revisão) e coloque seu usuário como responsável.

## Status possíveis

| Status | Significado |
|---|---|
| ✅ Suporte confirmado | Adaptador no `main`, validado em conta real em todas as páginas do item 5 |
| 🟡 Compatibilidade parcial | Adaptador no `main`, mas parte das páginas não foi validada ou tem problemas conhecidos |
| 🔧 Em desenvolvimento | PR aberto ou adaptador em construção |
| 🧪 Aguardando testes comunitários | Adaptador pronto, falta alguém com conta testar |
| ⚪ Não avaliada | Usa SIGAA, mas ninguém testou |

## Dúvidas

Comente na issue da sua instituição. Respostas no PR são a melhor forma de registrar decisões para quem vier depois.
