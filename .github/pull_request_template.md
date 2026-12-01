## O que muda

<!-- Resumo curto. Relacione a issue: "Closes #123". -->

## Tipo

- [ ] Correção de bug
- [ ] Nova funcionalidade
- [ ] Nova universidade (adaptador)
- [ ] Acessibilidade
- [ ] Documentação / testes / CI

## Como foi testado

- [ ] `npm run lint` e `npm test` passam
- [ ] `npm run test:e2e` passa (ou explique por que não rodou)
- [ ] Testei no SIGAA real — instituição: ____ , páginas: ____
- [ ] Adicionei ou atualizei fixture sintética/teste para o comportamento novo

## Checklist de segurança e privacidade

- [ ] Nenhum dado pessoal real em código, fixtures, prints ou logs (nomes, matrículas, CPF, notas, fotos)
- [ ] Nada lê, guarda ou envia senha, cookie ou token; nenhum host novo fora do SIGAA da instituição
- [ ] Texto vindo da página entra no HTML só via `S.escapeHtml`/`S.escapeAttr` ou `S.cloneSafe`
- [ ] Envio de formulários continua indo para o action original do SIGAA, por ação explícita do estudante
- [ ] Se mudou `manifest.json`: novos hosts justificados e o teste de manifest atualizado

## Capturas (antes/depois, anonimizadas)
