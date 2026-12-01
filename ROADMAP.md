# Roadmap

Planejamento público para os próximos seis meses (dez/2026 – mai/2027). Itens viram issues e milestones no GitHub; prioridades podem mudar conforme a comunidade. Datas são metas de um projeto voluntário.

## Concluído

- [x] Extensão MV3 modular em JavaScript puro
- [x] Redesign de login, avisos, portal, notas, matrícula, turma virtual e páginas internas
- [x] Modo escuro
- [x] Publicação na Chrome Web Store (v3.2.0)
- [x] Adaptadores por instituição, testes automatizados, CI, CodeQL e Scorecard (v3.3.0)

## Milestone v3.3.x — Estabilização (dez/2026)

- [ ] Publicar a v3.3.0 na Chrome Web Store após validação manual na UFJ
- [ ] Validar a UFG ponta a ponta com conta real (login CAS, portal, notas)
- [ ] Ativar relato privado de vulnerabilidades, proteção da branch `main` e GitHub Discussions
- [ ] Dar ação real ou remover os botões sem função do portal (Foto, Dados, Ações rápidas, Detalhes)

## Milestone v3.4 — Firefox e acessibilidade (jan–fev/2027)

- [ ] Testar no Firefox 140+ (login, portal, notas, matrícula) e publicar no Mozilla Add-ons
- [ ] Teste com leitor de tela (NVDA e Orca) nas páginas principais; corrigir achados
- [ ] Responsividade do portal e da matrícula em 360–414 px
- [ ] Testes E2E também no Firefox

## Milestone v3.5 — Expansão universitária (mar–mai/2027)

- [ ] Reconhecer o login SSO padrão da UFRN (`/sso-server/login`), usado por várias instituições (ver [matriz](docs/UNIVERSITY-COMPATIBILITY.md))
- [ ] Primeiros adaptadores da comunidade (meta: 3 instituições validadas por estudantes locais)
- [ ] Biblioteca de fixtures sintéticas por instituição
- [ ] Página de preferências (tema, páginas ativadas)

## Contínuo

- Atualizar seletores quando o SIGAA mudar
- Manter dependências de desenvolvimento e actions atualizadas (Dependabot)
- Formar um segundo mantenedor (ver [GOVERNANCE.md](GOVERNANCE.md))

## Fora do escopo

- Automação de matrícula ou de qualquer operação acadêmica
- Coleta de dados, contas, servidor próprio, anúncios ou versão paga
- Contornar regras, captchas ou limites das instituições
