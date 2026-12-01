# Dossiê de impacto — Claude for Open Source

Documento de apoio para o mantenedor usar **se** a Anthropic pedir informações complementares ou em uma candidatura futura. A candidatura atual já foi enviada; este documento **não** foi enviado e não substitui o formulário oficial.

- Projeto: **SigaaUI** — https://github.com/RubsNeto/SigaaUI
- Mantenedor: [@RubsNeto](https://github.com/RubsNeto)
- Data de referência dos dados: **01/12/2026**

## 1. Resumo

O SigaaUI é uma extensão de navegador open source (MIT) que moderniza a interface do SIGAA, sistema acadêmico usado por dezenas de instituições públicas brasileiras, com foco em clareza, acessibilidade e privacidade: tudo roda no navegador, sem servidor e sem coleta de dados. Está publicado na Chrome Web Store desde abril de 2026.

## 2. Histórico

| Data | Marco |
|---|---|
| fev/2026 | Criação do repositório e versões alpha (script monolítico) |
| mar/2026 | Arquitetura modular MV3; suporte à UFG; primeiro PR externo (Firefox, #1) |
| abr/2026 | v3.2.0 publicada na Chrome Web Store; modo escuro |
| dez/2026 | v3.3.0 preparada: auditoria de segurança/privacidade, adaptadores por universidade, testes, CI, acessibilidade WCAG AA verificada, documentação e estrutura comunitária |

## 3. Problema e impacto social/educacional

- O SIGAA concentra notas, matrícula e prazos de estudantes de universidades públicas, mas tem interface antiga, sem modo escuro, pouco acessível e ruim em celulares.
- O SigaaUI reduz atrito em tarefas críticas (consultar notas, montar a grade na matrícula, acompanhar prazos) sem depender de mudanças institucionais e sem riscos de privacidade.
- A arquitetura de adaptadores permite que estudantes de outras instituições tragam a melhoria para o próprio campus — 50 instituições com SIGAA foram confirmadas por acesso público ([matriz](UNIVERSITY-COMPATIBILITY.md)). **Isso é alcance potencial, não impacto realizado.**

## 4. Evidências verificáveis

| Evidência | Valor | Link |
|---|---|---|
| Licença | MIT (OSI) | [LICENSE](../LICENSE) |
| Distribuição pública | Chrome Web Store, 16 usuários, v3.2.0 | [loja](https://chromewebstore.google.com/detail/sigaaui-redesign-moderno/npmkbciebfokcnnpbiibhjnphoacgbni) |
| Stars / forks | 16 / 1 | [repositório](https://github.com/RubsNeto/SigaaUI) |
| Contribuidores | 2 (1 externo, PR #1) | [contributors](https://github.com/RubsNeto/SigaaUI/graphs/contributors) |
| Testes | 75 unitários + 41 E2E (inclui axe-core em 9 páginas × 2 temas e no site) | [TESTING.md](TESTING.md) |
| Segurança | Auditoria com 20 achados, correções e testes de XSS | [SECURITY-AUDIT.md](SECURITY-AUDIT.md) |
| Acessibilidade | 0 violações axe (WCAG 2.2 A/AA automatizável) | [ACCESSIBILITY.md](ACCESSIBILITY.md) |
| OpenSSF Scorecard (base) | 2,6/10 em 01/12/2026, antes das melhorias | [OPENSSF.md](OPENSSF.md) |
| OpenSSF Criticality Score | 0,21431 | [OPENSSF.md](OPENSSF.md) |
| Impacto | Indicadores com fonte e limitação | [IMPACT.md](IMPACT.md) |

## 5. Comparação com os critérios oficiais

Fonte: página do programa e termos (`https://www.anthropic.com/claude-for-oss-terms`), consultados em 01/12/2026. Benefício descrito: 6 meses de Claude Ultra. Os termos permitem que a Anthropic mude critérios a qualquer momento e afirmam que atingir um critério não garante aprovação.

### Trilha de mantenedor (§2.1 — basta um)

| Critério | Situação do SigaaUI | Status |
|---|---|---|
| ≥ 500 repositórios dependentes ou ≥ 100 pacotes dependentes | 0 — é uma extensão, não uma biblioteca | ❌ não cumprido |
| ≥ 200.000 downloads mensais em registro público | 16 usuários na Chrome Web Store | ❌ não cumprido |
| Committer/maintainer listado em fundação ou projeto de linguagem reconhecido | nenhum vínculo conhecido | ❌ não cumprido (não verificado além do GitHub) |
| ≥ 100 PRs mesclados em repositórios públicos de terceiros nos últimos 12 meses | 0 PRs mesclados em repositórios **públicos** de terceiros nos últimos 12 meses (busca do GitHub com `--visibility public`, 01/12/2026) | ❌ não cumprido |
| Repositório com ≥ 20 contribuidores externos únicos com PRs mesclados nos últimos 12 meses | 1 contribuidor externo (PR de mar/2026) | ❌ não cumprido |
| Repositório mantido com OpenSSF Criticality Score ≥ 0,4 | SigaaUI: 0,21431; outros repositórios do mantenedor não foram medidos | ❌ não cumprido (para o SigaaUI) |

### Trilha de impacto no ecossistema (§2.2 — discricionária)

Exige uma explicação escrita da relevância do projeto. É o caminho realista para o SigaaUI. Argumentos com base em evidência:

- Ferramenta de uso direto por estudantes de universidades públicas, distribuída em loja oficial, gratuita e sem coleta de dados.
- Base técnica e comunitária pronta para expansão multi-institucional (adaptadores, guia, matriz de 50 instituições, templates).
- Práticas de segurança e acessibilidade documentadas e verificadas automaticamente.
- Limitação honesta: a adoção atual é pequena (16 usuários na loja) e há um único contribuidor externo até aqui.

### Requisitos gerais (§2.3)

| Requisito | Status |
|---|---|
| Conta do GitHub com ≥ 2 anos | ✅ cumprido (conta criada em 2019) |
| Licença aprovada pela OSI | ✅ MIT |
| Atividade pública nos 90 dias anteriores à candidatura | ⚠️ não verificável sem a data da candidatura; o último push no SigaaUI antes deste trabalho foi em 17/04/2026, mas há atividade pública em outros repositórios do mantenedor em nov/2026 |
| Pessoa física, maioridade, residência elegível, sem vínculo com a Anthropic | ⚠️ não verificável por este levantamento — declaração do mantenedor |

## 6. Roadmap dos próximos seis meses

Resumo do [ROADMAP.md](../ROADMAP.md): estabilizar e publicar a v3.3.0, validar a UFG, publicar no Firefox, auditoria com leitores de tela, reconhecer o login SSO padrão da UFRN e receber os primeiros adaptadores da comunidade.

## 7. Como manter este dossiê honesto

- Atualize números com os comandos de [IMPACT.md](IMPACT.md) e [OPENSSF.md](OPENSSF.md), sempre com data.
- Não conte instalações acumuladas como usuários ativos, nem instituições com SIGAA como instituições atendidas.
- Contribuições só contam se forem reais e relevantes; os próprios termos do programa descontam atividade trivial ou automatizada.
