# Compatibilidade com universidades

O SigaaUI só é carregado em hosts listados no `manifest.json` e com adaptador em `extension/content/institutions/`. **Usar SIGAA não significa ser suportado**: cada instituição tem host, login e pequenas variações próprias, e só anunciamos suporte depois de validação em conta real.

## Instituições com adaptador

| Instituição | Hosts | Login | Status | Responsável | Última validação |
|---|---|---|---|---|---|
| UFJ — Universidade Federal de Jataí | `sigaa.sistemas.ufj.edu.br` | nativo (`/sigaa/logar.do`) | ✅ Suporte confirmado | @RubsNeto | conta real do mantenedor (v3.2.0); v3.3.0 aguarda revalidação manual, possivelmente por outro estudante da UFJ |
| UFG — Universidade Federal de Goiás | `sigaa.sistemas.ufg.br`, `sso.ufg.br` | CAS (`sso.ufg.br/cas/login`) + gov.br | 🟡 Compatibilidade parcial | procura-se | sem registro de validação completa; testes com fixtures sintéticas passam |

Legenda dos status em [ADDING-A-UNIVERSITY.md](ADDING-A-UNIVERSITY.md#status-possíveis).

## Matriz de expansão

Instituições cujo SIGAA respondeu publicamente em **01/12/2026** (requisição GET anônima à tela de login, sem envio de dados). Todas estão **⚪ Não avaliadas**: nenhuma foi testada com a extensão. "SSO UFRN" é o servidor de login único distribuído com os sistemas SIG (`/sso-server/login`), ainda não reconhecido pelo roteador (item do [ROADMAP](../ROADMAP.md)).

| Sigla | Instituição | Endereço do SIGAA | Login observado |
|---|---|---|---|
| UFCAT | Univ. Federal de Catalão | sigaa.sistemas.ufcat.edu.br | nativo |
| UFRN | Univ. Federal do Rio Grande do Norte | sigaa.ufrn.br | SSO UFRN (autenticacao.ufrn.br) |
| UnB | Universidade de Brasília | sig.unb.br | SSO UFRN (autenticacao.unb.br) |
| UFMA | Univ. Federal do Maranhão | sigaa.ufma.br | SSO UFRN (autenticacao.ufma.br) |
| UFRA | Univ. Federal Rural da Amazônia | sigaa.ufra.edu.br | SSO UFRN (autenticacao.ufra.edu.br) |
| UFERSA | Univ. Federal Rural do Semi-Árido | sigaa.ufersa.edu.br | SSO UFRN (sso.ufersa.edu.br) |
| UNILA | Univ. Federal da Integração Latino-Americana | sig.unila.edu.br | SSO UFRN (autenticacao-sig.unila.edu.br) |
| UESC | Univ. Estadual de Santa Cruz | sig.uesc.br | SSO UFRN (autenticacao-server.uesc.br) |
| UFPB | Univ. Federal da Paraíba | sigaa.ufpb.br | nativo, porém em `/sigaa/logon.jsf` |
| UFPI | Univ. Federal do Piauí | sigaa.ufpi.br | nativo |
| UFC | Univ. Federal do Ceará | si3.ufc.br | nativo |
| UFCA | Univ. Federal do Cariri | sigaa.ufca.edu.br | nativo |
| UFBA | Univ. Federal da Bahia | sigaa.ufba.br | nativo |
| UFS | Univ. Federal de Sergipe | www.sigaa.ufs.br | nativo |
| UFAL | Univ. Federal de Alagoas | sigaa.sig.ufal.br | nativo |
| UFPE | Univ. Federal de Pernambuco | sigaa.ufpe.br | nativo |
| UFRPE | Univ. Federal Rural de Pernambuco | sigaa.ufrpe.br | nativo |
| UFCG | Univ. Federal de Campina Grande | sigaa.ufcg.edu.br | nativo |
| UFDPar | Univ. Federal do Delta do Parnaíba | sigaa.ufdpar.edu.br | nativo |
| UNILAB | Univ. da Integração Internacional da Lusofonia Afro-Brasileira | sig.unilab.edu.br | nativo |
| UFOB | Univ. Federal do Oeste da Bahia | sig.ufob.edu.br | nativo |
| UFSB | Univ. Federal do Sul da Bahia | sig.ufsb.edu.br | nativo |
| UFRB | Univ. Federal do Recôncavo da Bahia | sistemas.ufrb.edu.br | não confirmado (captcha) |
| UFPA | Univ. Federal do Pará | sigaa.ufpa.br | nativo |
| UFOPA | Univ. Federal do Oeste do Pará | sigaa.ufopa.edu.br | nativo |
| UNIFESSPA | Univ. Federal do Sul e Sudeste do Pará | sigaa.unifesspa.edu.br | nativo |
| UNIFAP | Univ. Federal do Amapá | sigaa.unifap.br | nativo |
| UFRR | Univ. Federal de Roraima | sigaa.ufrr.br | nativo |
| UNIR | Univ. Federal de Rondônia | sigaa.unir.br | nativo |
| UFABC | Univ. Federal do ABC | sig.ufabc.edu.br | nativo |
| UFSJ | Univ. Federal de São João del-Rei | sigaa.ufsj.edu.br | nativo |
| UFLA | Univ. Federal de Lavras | sigaa.ufla.br | nativo |
| UNIFEI | Univ. Federal de Itajubá | sigaa.unifei.edu.br | nativo |
| UFRRJ | Univ. Federal Rural do Rio de Janeiro | sigaa.ufrrj.br | não confirmado (verificação anti-robô) |
| CEFET-MG | Centro Federal de Educação Tecnológica de MG | sig.cefetmg.br | nativo |
| IFSC | Instituto Federal de Santa Catarina | sigaa.ifsc.edu.br | nativo |
| IFC | Instituto Federal Catarinense | sig.ifc.edu.br | nativo |
| IFRS | Instituto Federal do Rio Grande do Sul | sig.ifrs.edu.br | nativo |
| IFFar | Instituto Federal Farroupilha | sig.iffarroupilha.edu.br | nativo |
| IFPR | Instituto Federal do Paraná | sigaa.ifpr.edu.br | nativo |
| IFRJ | Instituto Federal do Rio de Janeiro | sigaa.ifrj.edu.br | nativo |
| IFES | Instituto Federal do Espírito Santo | sigaa.ifes.edu.br | nativo |
| IFAL | Instituto Federal de Alagoas | sigaa.ifal.edu.br | nativo |
| IFPA | Instituto Federal do Pará | sigaa.ifpa.edu.br | nativo |
| UERN | Univ. do Estado do Rio Grande do Norte | sigaa.uern.br | nativo |
| UEMASUL | Univ. Estadual da Região Tocantina do Maranhão | sigaa.uemasul.edu.br | nativo |
| UEAP | Univ. do Estado do Amapá | sigaa.ueap.edu.br | nativo |
| UNEMAT | Univ. do Estado de Mato Grosso | sigaa.unemat.br | nativo |

### Prioridade sugerida

1. **UFCAT** — mesma infraestrutura `sigaa.sistemas.*` e login nativo da UFJ; provavelmente funciona só com um adaptador.
2. Instituições com **login nativo** (maioria da tabela) — esforço baixo por instituição.
3. Instituições com **SSO UFRN** — exigem reconhecer `/sso-server/login` no roteador; um único trabalho beneficia várias.
4. **UFPB** — fluxo de login diferente (`logon.jsf`).

### Limitações deste levantamento

- Feito por verificação direta de endereços prováveis; a lista oficial de cooperação da UFRN não pôde ser consultada. Um termo de cooperação de 2021 menciona cerca de 70 instituições usando os sistemas SIG, então **esta tabela é parcial**.
- Hosts que não responderam podem estar apenas bloqueando acesso automatizado.
- Endereços mudam; confirme antes de criar o adaptador.

## Como mudar o status de uma instituição

Siga [ADDING-A-UNIVERSITY.md](ADDING-A-UNIVERSITY.md). Relatos de teste (mesmo sem código) são bem-vindos pelo template **Pedir suporte a uma universidade**.
