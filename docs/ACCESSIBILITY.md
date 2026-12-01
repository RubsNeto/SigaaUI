# Acessibilidade

Meta: componentes criados pelo SigaaUI em conformidade com **WCAG 2.2 nível AA**. Esta página registra o que foi verificado e o que ainda não foi — **não declaramos conformidade integral**, porque testes com tecnologias assistivas reais ainda não foram feitos.

## Escopo

Somente a interface gerada pela extensão (login, avisos, portal, notas, barras laterais, matrícula, turma virtual). Conteúdo original do SIGAA exibido dentro de `#conteudo` nas páginas internas mantém a marcação da instituição.

## O que foi feito (v3.3.0)

| Critério WCAG | Mudança |
|---|---|
| 1.3.1 Info e relações | `label for` nos campos de login; `th scope="col"`; `caption` nas tabelas de notas; cabeçalhos `h1` nas páginas redesenhadas; `nav` com `aria-label` |
| 1.4.1 Uso de cor | Links dentro de avisos sublinhados |
| 1.4.3 Contraste mínimo | Textos e botões ≥ 4,5:1 nos temas claro e escuro (tons ajustados dentro da mesma paleta) |
| 1.4.10 Refluxo | Relatório de notas utilizável em 375 px; login e portal sem rolagem horizontal |
| 2.1.1 Teclado | Menus sanfona, cartões de turma/atividade e links do fórum focáveis e ativáveis com Enter/Espaço |
| 2.3.3 Animação por interação | `prefers-reduced-motion: reduce` desativa animações e transições |
| 2.4.7 Foco visível | Contorno de 2 px (`:focus-visible`) em todos os elementos focáveis |
| 4.1.2 Nome, função, valor | `aria-label` em botões só com ícone; `aria-expanded` nos menus; `aria-pressed` no botão de tema; `aria-current` no item ativo |
| 4.1.3 Mensagens de status | Avisos do SIGAA com `role="alert"`/`role="status"`; contador de turmas selecionadas com `aria-live` |

## Como é verificado

`npm run test:e2e` executa o **axe-core** (regras `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) com a extensão carregada no Chromium, em 9 páginas × 2 temas. Resultado em 01/12/2026: **0 violações**. Também há testes de navegação por teclado, foco visível, movimento reduzido e largura de 375 px.

Ferramentas automáticas detectam só parte dos problemas.

## Pendências conhecidas

- [ ] Teste com leitores de tela (NVDA + Firefox/Chrome no Windows, Orca no Linux, TalkBack no Android).
- [ ] Ordem de leitura e anúncios ao trocar de página no portal.
- [ ] Botões sem ação no portal (Foto, Dados, Ações rápidas) — confundem também usuários de leitor de tela.
- [ ] Área de toque mínima (2.5.8) em chips e ícones pequenos da matrícula.
- [ ] Zoom de 200% e 400% em todas as páginas.
- [ ] Portal e matrícula em 360–414 px.

## Como relatar

Abra uma issue com a label `accessibility` descrevendo a tecnologia assistiva, navegador e página. Relatos de pessoas que usam tecnologia assistiva no dia a dia têm prioridade.
