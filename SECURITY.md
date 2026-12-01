# Política de segurança

O SigaaUI roda dentro de páginas do SIGAA que contêm dados acadêmicos e pessoais, inclusive telas de login. Levamos relatos de segurança a sério.

## Versões suportadas

| Versão | Suporte |
|---|---|
| 3.3.x (atual) | ✅ correções de segurança |
| < 3.3 | ❌ atualize pela loja |

## Como relatar uma vulnerabilidade

**Não abra issue pública.** Use o relato privado do GitHub:

👉 https://github.com/RubsNeto/SigaaUI/security/advisories/new

Inclua, se possível:

- versão do SigaaUI e navegador;
- página afetada (caminho da URL, sem parâmetros);
- passos para reproduzir ou prova de conceito **com dados fictícios**;
- impacto esperado (ex.: execução de script, vazamento de dado, envio indevido de formulário).

Não envie senhas, cookies, tokens ou dados reais de estudantes. Não teste ataques contra o SIGAA de uma instituição — reproduza com as páginas sintéticas de `test/fixtures/`.

## O que esperar

- Confirmação de recebimento em até **7 dias**.
- Avaliação inicial e plano de correção em até **14 dias**.
- Correção publicada na loja assim que possível, com crédito a quem relatou (se desejar) no aviso de segurança e no `CHANGELOG.md`.

Este é um projeto voluntário; os prazos são metas, não garantias contratuais.

## Escopo

Em escopo: o código da extensão (`extension/`), o empacotamento e os workflows do repositório.

Fora de escopo: vulnerabilidades do próprio SIGAA ou dos sistemas das universidades. Essas devem ser relatadas à equipe de TI da instituição (e, no caso do SIGAA, à UFRN/SINFO). O SigaaUI não tem acesso privilegiado a esses sistemas.

## Princípios de segurança do projeto

- Sem servidor, telemetria ou requisições para terceiros.
- Senha nunca lida nem armazenada; formulários enviam para o `action` original.
- Sem permissões de API do navegador; hosts restritos aos caminhos do SIGAA das instituições suportadas.
- Texto da página sempre escapado; HTML reaproveitado passa por `S.cloneSafe`.
- CI com CodeQL, varredura de segredos (gitleaks), auditoria de dependências e testes com payloads de XSS.

Histórico da última auditoria: [docs/SECURITY-AUDIT.md](docs/SECURITY-AUDIT.md).
