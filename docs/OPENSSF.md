# Avaliação OpenSSF

Duas métricas diferentes, com escalas diferentes — não confundir:

- **OpenSSF Scorecard** (0–10): práticas de segurança do repositório (CI, revisão, dependências, políticas).
- **OpenSSF Criticality Score** (0–1): quão crítico o projeto é para o ecossistema (dependentes, contribuidores, atividade, popularidade).

## Medição de base — 01/12/2026

Executadas localmente com os binários oficiais, autenticadas com token do GitHub, sobre `RubsNeto/SigaaUI` (`main` @ `08f8357`, **antes** das mudanças da v3.3.0).

### Scorecard v5.7.0 — **2,6 / 10**

O projeto nunca havia sido analisado pelo serviço público (`api.securityscorecards.dev` retornou 404).

| Check | Nota | Motivo |
|---|---|---|
| Binary-Artifacts | 10 | sem binários |
| License | 10 | MIT detectada |
| Vulnerabilities | 10 | 0 vulnerabilidades conhecidas |
| Contributors | 3 | contribuidores de 1 organização |
| Branch-Protection | 0 | `main` sem proteção |
| CI-Tests | 0 | nenhum PR verificado por CI |
| CII-Best-Practices | 0 | sem selo OpenSSF Best Practices |
| Code-Review | 0 | 1/29 mudanças aprovadas por revisão |
| Dependency-Update-Tool | 0 | sem Dependabot/Renovate |
| Fuzzing | 0 | sem fuzzing |
| Maintained | 0 | nenhum commit/issue nos últimos 90 dias |
| SAST | 0 | sem CodeQL ou similar |
| Security-Policy | 0 | sem SECURITY.md |
| Dangerous-Workflow, Packaging, Pinned-Dependencies, Signed-Releases, Token-Permissions | — | não aplicável (sem workflows, releases ou dependências) |

### Criticality Score v2.0.4 — **0,21431**

Fonte deps.dev desativada (`-depsdev-disable`), pois exige credenciais do Google Cloud; o projeto não é um pacote publicado, então essa fonte contribuiria pouco.

| Sinal | Valor |
|---|---|
| created_since (meses) | 9 |
| updated_since (meses) | 7 |
| contributor_count | 2 |
| org_count | 1 |
| commit_frequency | 0,6 |
| recent_release_count | 0 |
| closed / updated issues | 0 / 0 |
| issue_comment_frequency | 0 |
| github_mention_count | 2 |
| star_count | 16 |

O critério de 0,4 do programa Claude for Open Source **não é atendido** e não deve ser perseguido artificialmente: a nota cresce com uso real, contribuidores, releases e atividade de issues ao longo do tempo.

## O que a v3.3.0 muda (esperado, a medir após o merge)

| Check | Antes | Esperado | Por quê |
|---|---|---|---|
| Security-Policy | 0 | 10 | `SECURITY.md` |
| Dependency-Update-Tool | 0 | 10 | `.github/dependabot.yml` |
| SAST | 0 | sobe gradualmente | CodeQL em todo push/PR (conta commits futuros) |
| CI-Tests | 0 | sobe gradualmente | CI em todo PR (conta PRs futuros) |
| Pinned-Dependencies | — | alto | actions fixadas por SHA, `npm ci` com lockfile |
| Token-Permissions | — | alto | `permissions: contents: read` por padrão |
| Dangerous-Workflow | — | 10 | sem `pull_request_target` nem interpolação de dados não confiáveis |
| Maintained | 0 | sobe | atividade de commits/issues |
| Code-Review | 0 | depende do mantenedor | exige PRs revisados e proteção de branch |
| Branch-Protection | 0 | depende do mantenedor | configuração administrativa |

**Não medido nesta data:** a execução de `scorecard --local` no Windows não detectou os workflows, então o resultado local não é confiável e não foi registrado. A medição oficial acontece pelo workflow `.github/workflows/scorecard.yml` após o merge, com resultado público em https://scorecard.dev/viewer/?uri=github.com/RubsNeto/SigaaUI.

## Como reproduzir

```bash
# Scorecard (https://github.com/ossf/scorecard)
GITHUB_AUTH_TOKEN=<token> scorecard --repo=github.com/RubsNeto/SigaaUI --format=json

# Criticality Score (https://github.com/ossf/criticality_score)
GITHUB_TOKEN=<token> criticality_score -depsdev-disable -format json https://github.com/RubsNeto/SigaaUI
```

Binários: releases oficiais `ossf/scorecard` v5.7.0 e `ossf/criticality_score` v2.0.4. Um token com escopo de leitura pública é suficiente.

## Próximos passos legítimos

1. ~~Ativar proteção da `main` exigindo PR e CI verde~~ feito em 01/12/2026 (Branch-Protection). Code-Review continua baixo enquanto houver um só mantenedor.
2. Publicar releases versionadas com o ZIP e o checksum (Signed-Releases/Packaging, Criticality: `recent_release_count`).
3. Pedir o selo [OpenSSF Best Practices](https://www.bestpractices.dev/) — o projeto já atende boa parte do nível *passing*.
4. Crescer contribuições externas reais (adaptadores de outras universidades).
