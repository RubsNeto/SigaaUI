# Impacto — dados verificáveis

Regras deste documento: só números com fonte; data, método e limitação para cada um; **potencial de alcance não é impacto realizado**; nenhuma telemetria é usada para obter métricas.

Última atualização: **01/12/2026**.

## Indicadores

| Indicador | Valor | Fonte e método | Limitações |
|---|---|---|---|
| Usuários na Chrome Web Store | **16** | Página pública da extensão (contador "users"), consultada em 01/12/2026 | Número arredondado pelo Google; mede instalações com o navegador ativo recentemente, não uso no SIGAA nem pessoas únicas |
| Versão publicada | 3.2.0 (atualizada em 18/04/2026) | Página pública da loja | — |
| Instalações acumuladas / ativas semanais | não disponível | Painel do desenvolvedor da Chrome Web Store (exige login do mantenedor) | Ver "Como atualizar" |
| Stars no GitHub | 16 | API do GitHub (`gh repo view`) | Indica interesse, não uso |
| Forks | 1 | API do GitHub | — |
| Contribuidores | 2 (1 externo) | API `/contributors` | — |
| PRs externos aceitos | 1 (#1, suporte a Firefox) | API do GitHub | — |
| Issues abertas/fechadas | 0 / 0 (antes deste trabalho) | API do GitHub | — |
| Downloads de releases | 0 (nenhuma release no GitHub) | API do GitHub | Instalações vêm da loja |
| Tráfego do repositório (14 dias) | 3 visualizações (1 única), 7 clones (7 únicos) | API `/traffic` (requer permissão de admin) | Janela curta; inclui robôs |
| Instituições com suporte confirmado | 1 (UFJ) + 1 parcial (UFG) | [UNIVERSITY-COMPATIBILITY.md](UNIVERSITY-COMPATIBILITY.md) | — |
| Bugs corrigidos na v3.3.0 | 7 (seção "Corrigido"), todos com teste de regressão, além de 6 itens de segurança/privacidade | [CHANGELOG.md](../CHANGELOG.md) | — |
| Feedback espontâneo | nenhum registro público encontrado | Issues do GitHub e avaliações da loja | Feedback por canais privados não é contabilizado |

## Alcance potencial (não é impacto)

- 50 instituições públicas com SIGAA confirmadas por acesso público à tela de login em 01/12/2026 ([matriz](UNIVERSITY-COMPATIBILITY.md)); um termo de cooperação de 2021 menciona cerca de 70.
- O público potencial é o corpo discente dessas instituições — isso é alcance possível, **não** usuários do SigaaUI.

## Casos de uso documentados

- Desenvolvimento e capturas originais (v3.x) feitos pelo mantenedor em conta real da UFJ — evidência de teste em ambiente real, não de uso recorrente por terceiros.
- Nenhum outro caso publicado ainda. Relatos podem ser enviados por issue (sem dados pessoais).

## Como atualizar

1. Chrome Web Store: painel do desenvolvedor → *Analytics* → exportar "Weekly users" e "Installs" (CSV) e registrar aqui o valor e o período. Não confundir instalações acumuladas com usuários ativos.
2. GitHub:
   ```bash
   gh repo view RubsNeto/SigaaUI --json stargazerCount,forkCount
   gh api repos/RubsNeto/SigaaUI/contributors --jq 'length'
   gh pr list -R RubsNeto/SigaaUI --state merged --search "-author:RubsNeto" --json number --jq length
   gh api repos/RubsNeto/SigaaUI/traffic/views
   ```
3. Releases: `gh release list` e `gh api repos/RubsNeto/SigaaUI/releases --jq '.[].assets[].download_count'`.
