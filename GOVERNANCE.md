# Governança

Modelo simples, adequado ao tamanho atual do projeto, que deve evoluir conforme a comunidade crescer.

## Papéis

| Papel | Quem | Responsabilidades |
|---|---|---|
| Mantenedor principal | [@RubsNeto](https://github.com/RubsNeto) | Visão do projeto, revisão e merge, releases, publicação nas lojas, segurança |
| Responsável por instituição | quem criou/mantém um adaptador (veja [docs/UNIVERSITY-COMPATIBILITY.md](docs/UNIVERSITY-COMPATIBILITY.md)) | Validar mudanças no SIGAA da própria universidade, revisar PRs que afetam o adaptador |
| Contribuidor | qualquer pessoa com PR aceito | — |

## Decisões

- Mudanças comuns: decididas na revisão do PR.
- Mudanças grandes (arquitetura, novas permissões, novos tipos de dado lidos, mudanças de privacidade): abrir issue com a proposta antes do código; o mantenedor decide após pelo menos 7 dias de discussão.
- Qualquer mudança que amplie permissões, hosts ou dados acessados precisa de aprovação explícita do mantenedor principal e atualização do [PRIVACY.md](PRIVACY.md).

## Tornar-se mantenedor

Contribuidores com histórico consistente (ex.: vários PRs revisados e aceitos, ajuda na triagem de issues, manutenção de um adaptador por alguns meses) podem ser convidados para permissão de *triage* ou *write*. O objetivo é ter pelo menos um segundo mantenedor com permissão de revisão para que nenhuma mudança dependa de uma única pessoa.

## Continuidade

Se o mantenedor principal ficar indisponível, as credenciais de publicação das lojas são o ponto único de falha. Pendência registrada no [ROADMAP.md](ROADMAP.md): documentar um plano de sucessão quando houver um segundo mantenedor.

## Código de conduta

Todas as interações seguem o [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
