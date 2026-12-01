# Contribuindo com o SigaaUI

Obrigado pelo interesse! O SigaaUI é feito por estudantes para estudantes, e a contribuição mais valiosa costuma vir de quem usa o SIGAA de **outra universidade**.

Leia também o [Código de Conduta](CODE_OF_CONDUCT.md).

## Formas de contribuir

| Você tem… | Contribua com |
|---|---|
| 15 minutos | Teste em outra universidade/navegador e relate o resultado ([template](https://github.com/RubsNeto/SigaaUI/issues/new/choose)) |
| 1 hora | Uma issue [`good first issue`](https://github.com/RubsNeto/SigaaUI/labels/good%20first%20issue), documentação ou tradução |
| Uma tarde | Adaptador para a sua universidade ([guia](docs/ADDING-A-UNIVERSITY.md)) |
| Conhecimento de acessibilidade | Revisão com leitor de tela ([docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md)) |

## Primeira contribuição — passo a passo

1. Escolha uma issue e comente "quero fazer" para não haver trabalho duplicado.
2. Faça um fork e clone:
   ```bash
   git clone https://github.com/<seu-usuario>/SigaaUI.git && cd SigaaUI
   npm ci
   ```
3. Crie uma branch: `git checkout -b fix/descricao-curta` (ou `feat/`, `docs/`, `test/`, `university/<sigla>`).
4. Carregue `extension/` em `chrome://extensions` → *Carregar sem compactação* para testar manualmente.
5. Antes de abrir o PR:
   ```bash
   npm run lint && npm test && npm run test:e2e
   ```
6. Abra o PR preenchendo o template. Um mantenedor revisa — normalmente em poucos dias.

Detalhes do ambiente: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md). Testes: [docs/TESTING.md](docs/TESTING.md).

## Regras que todo PR precisa respeitar

- **Privacidade:** nenhum dado real em código, fixtures, prints ou logs. Use dados fictícios ("MARIA EXEMPLO DA SILVA", matrícula `2026000001`). Remova nomes de colegas e professores também.
- **Segurança:** texto da página só entra no HTML via `S.escapeHtml`/`S.escapeAttr`/`S.cloneSafe`; nada lê ou guarda senha/cookie/token; nenhuma requisição a hosts externos.
- **Sem automação acadêmica:** a extensão não escolhe turmas, não confirma matrícula e não envia formulários sem clique do estudante.
- **Sem dependências em runtime** na extensão e sem frameworks.
- **Testes:** todo bug corrigido ganha um teste de regressão; toda página nova ganha fixture sintética.
- **Escopo:** PRs pequenos. Não reformate arquivos que você não precisou mudar.

## Commits

Mensagens curtas no imperativo, com prefixo quando fizer sentido: `fix:`, `feat:`, `docs:`, `test:`, `ci:`, `refactor:`, `university:`. Exemplo: `fix: relatório de notas classificava REPROVADO como aprovado`.

## Revisão

O mantenedor verifica: CI verde, testes novos, ausência de dados pessoais, impacto em privacidade/permissões e consistência visual. Mudanças que só podem ser verificadas no SIGAA real (ex.: matrícula) ficam marcadas como "aguardando validação" até alguém com conta testar.

## Reconhecimento

Todo contribuidor com PR aceito aparece no gráfico de contribuidores do GitHub e na seção de créditos do README. Quem cria e mantém um adaptador é listado como responsável por aquela instituição em [docs/UNIVERSITY-COMPATIBILITY.md](docs/UNIVERSITY-COMPATIBILITY.md).

## Dúvidas

Veja [SUPPORT.md](SUPPORT.md). Para vulnerabilidades, **não** abra issue: siga o [SECURITY.md](SECURITY.md).
