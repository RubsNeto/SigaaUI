# Testes

## Estratégia

O SIGAA real exige conta institucional e contém dados pessoais, então a base dos testes são **páginas sintéticas** (`test/fixtures/`) que reproduzem a estrutura do SIGAA (ids, classes, tabelas, menu JSCookMenu) com **dados fictícios**.

| Camada | Ferramenta | O que garante | Onde roda |
|---|---|---|---|
| Unitária/integração | `node:test` + jsdom | Roteamento, adaptadores, extração de dados, escape, formulários JSF, regressões | local e CI |
| Segurança | `node:test` + jsdom | Payloads de XSS em todos os campos extraídos; nenhum formulário para hosts externos; senha fora de storage | local e CI |
| Manifest | `node:test` | MV3, arquivos existentes, menor privilégio, hosts ↔ adaptadores, Gecko | local e CI |
| E2E | Playwright (Chromium) | A extensão **carregada de verdade** injeta nas URLs do SIGAA, respeita o escopo do manifest, teclado, movimento reduzido, responsividade | local e CI |
| Acessibilidade | axe-core | WCAG 2.0/2.1/2.2 A e AA nos componentes da extensão, temas claro e escuro | local e CI |
| Firefox | `web-ext lint` | Manifest e código aceitos pelo validador do Mozilla Add-ons | local e CI |
| Manual | humano com conta real | Fluxos que só existem no SIGAA real | antes de cada release |

### Como os testes carregam a extensão

- **Unitários:** `test/helpers/harness.js` lê `extension/manifest.json` e executa os scripts de `content_scripts[0].js` **na mesma ordem** dentro de um jsdom com a URL simulada. Como a extensão roda no world `MAIN` e não usa APIs `chrome.*`, isso é equivalente à injeção real. `form.submit`, `requestSubmit`, `fetch` e navegação são interceptados e registrados em `calls`.
- **E2E:** `test/e2e/fixtures.js` abre o Chromium com `--load-extension=extension`, bloqueia **toda** a rede e responde às URLs do SIGAA com os fixtures. Nenhuma requisição chega a um servidor real.

## Escrever um teste

```js
import { loadPage, fixture, URLS } from '../helpers/harness.js';

test('minha regressão', () => {
    const { document, calls } = loadPage({ html: fixture('dashboard.html'), url: URLS.ufjDashboard });
    document.querySelector('[data-action="..."]').click();
    assert.equal(calls.submit.length, 1);
});
```

Variações de fixture podem ser feitas no próprio teste com `fixture('x.html').replace(...)`.

## Regras para fixtures

- Somente dados claramente fictícios (`MARIA EXEMPLO DA SILVA`, `2026000001`, `ENGENHARIA DE EXEMPLO`, `Pessoa Docente Um`).
- Formulários com `action="#"`; nenhum token real.
- Comentário no topo: `<!-- Fixture sintética ... DADOS FICTÍCIOS -->`.

## O que os testes automatizados NÃO garantem

- Que o HTML sintético é idêntico ao SIGAA de hoje — o SIGAA muda sem aviso.
- O fluxo real de login (CAS/gov.br, reCAPTCHA) e a matrícula, que só existe no período de matrícula.
- Experiência com leitores de tela (axe cobre só regras automatizáveis).
- Comportamento no Firefox depois do login (só a página pública de login foi verificada em execução; ver abaixo).

## Checklist manual antes de uma release

Com a extensão carregada a partir do ZIP gerado (`npm run build`), numa conta real, **sem confirmar operações acadêmicas**:

- [ ] Login e logout (UFJ; UFG pelo CAS)
- [ ] Avisos pós-login (quando houver)
- [ ] Portal: turmas abrem, atividades abrem, menu Ensino → Minhas Notas
- [ ] Relatório de notas (incluindo uma disciplina reprovada/trancada, se houver)
- [ ] Turma virtual: navegação lateral
- [ ] Modo escuro em todas as páginas acima
- [ ] "UI Original" e "UI Moderna"
- [ ] Teclado: Tab percorre o menu, Enter abre submenus
- [ ] Período de matrícula: visualizar turmas do currículo e turmas selecionadas
- [ ] Chrome e, se possível, Edge e Firefox 140+

## Resultado da última execução (01/12/2026, branch `chore/oss-maturity`)

| Suite | Resultado |
|---|---|
| `npm run lint` | 0 problemas |
| `npm test` | 75/75 testes passando |
| `npm run test:e2e` | 41/41 passando (Chromium 1248, Windows): extensão (14), axe em 9 páginas × 2 temas sem violações (18) e site/demonstração (9) |
| `npm run lint:firefox` (regras do AMO ativas) | 0 erros, 13 avisos (12 × uso de `innerHTML` com valores escapados; 1 × chave de manifest não suportada pelo Firefox Android < 142) |
| `npm run build` | ZIP com 28 arquivos validado |
| `PW_CHANNEL=msedge npm run test:e2e` | 41/41 passando no Microsoft Edge 158 (Windows) |
| Firefox 156 (Windows), verificação pontual e manual | ZIP instalado como add-on temporário (geckodriver/Selenium, fora do repositório); `#login-redesign` renderizado nas páginas **públicas** de login da UFJ e da UFG (CAS), adaptador e tipo de página corretos, `action` do formulário original preservado. Só GET, nada enviado, sem credenciais. Não vira teste automatizado: a regra 6 do AGENTS.md proíbe automação contra SIGAA real |
| Validação manual no SIGAA real | **não executada** — depende do mantenedor |
