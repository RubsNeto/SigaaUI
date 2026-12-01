# Política de Privacidade — SigaaUI

**Última atualização:** 1º de dezembro de 2026 (versão 3.3.0)

## Resumo

**O SigaaUI não coleta, não armazena e não transmite dados pessoais.** Todo o processamento acontece localmente no navegador, dentro das páginas do SIGAA que você já abriu.

## O que a extensão faz

O SigaaUI modifica a **aparência** das páginas do SIGAA destas instituições:

- Universidade Federal de Jataí (UFJ) — `sigaa.sistemas.ufj.edu.br/sigaa/*`
- Universidade Federal de Goiás (UFG) — `sigaa.sistemas.ufg.br/sigaa/*` e `sso.ufg.br/cas/*` (login)

Em qualquer outro site a extensão não é carregada.

## Dados lidos na página (e nunca enviados)

Para montar a interface, a extensão **lê** o conteúdo que o SIGAA já exibiu para você:

| Dado | Para quê | Armazenado? | Transmitido? |
|---|---|---|---|
| Nome, matrícula, curso, foto, índices | Exibir no portal redesenhado | Não | Não |
| Turmas, horários, atividades e prazos | Cartões do portal e da matrícula | Não | Não |
| Notas e situação das disciplinas | Relatório de notas redesenhado | Não | Não |
| Tópicos do fórum do curso | Cartão "Fórum do Curso" | Não | Não |

**Usuário e senha:** a extensão desenha um formulário de login novo cujos campos são enviados **diretamente** ao endereço original do SIGAA/CAS, exatamente como no formulário oficial. A extensão nunca lê o valor digitado, não o guarda e não o envia a nenhum outro lugar.

## Armazenamento local

Somente duas preferências, no `localStorage` do próprio domínio do SIGAA:

| Chave | Valor | Para quê |
|---|---|---|
| `sr-theme` | `light` ou `dark` | Lembrar o tema escolhido |
| `sigaa-ui-disabled` | `1` | Lembrar que você clicou em "UI Original" |

Você pode apagá-las limpando os dados do site nas configurações do navegador.

## Comunicação de rede

A extensão faz apenas:

- `GET /sigaa/logar.do?dispatch=logOff` no próprio SIGAA, quando você clica em **Sair**;
- os mesmos envios de formulário e navegações que os botões originais do SIGAA fariam, quando **você** clica neles.

Nenhuma requisição é feita a servidores do projeto, analytics, telemetria ou anúncios — não existe servidor do projeto.

## Recursos externos

Os **logotipos** das instituições são carregados de servidores públicos (`upload.wikimedia.org` para a UFJ e `files.cercomp.ufg.br` para a UFG), com `referrerpolicy="no-referrer"`. Como em qualquer carregamento de imagem, esses servidores recebem o seu endereço IP, mas não recebem a página do SIGAA que você está vendo nem qualquer dado da sua conta. A tipografia usa fontes do sistema; nenhuma fonte é baixada.

## Permissões

- `permissions`: nenhuma.
- `host_permissions`: apenas os caminhos do SIGAA/CAS listados acima, necessários para aplicar o redesign.

## Código aberto e verificação

O código completo está em [github.com/RubsNeto/SigaaUI](https://github.com/RubsNeto/SigaaUI) (licença MIT). Testes automatizados verificam que a senha digitada não chega ao `localStorage`, `sessionStorage`, cookies ou variáveis globais da extensão, e que nenhum formulário é enviado para hosts externos.

## Público

Destinado a estudantes universitários das instituições suportadas; não é direcionado a menores de 13 anos.

## Alterações

Mudanças nesta política são publicadas neste arquivo; a data no topo indica a última revisão. O histórico fica no Git.

## Contato

Dúvidas: [issues](https://github.com/RubsNeto/SigaaUI/issues). Problemas de segurança ou privacidade sensíveis: [relato privado](https://github.com/RubsNeto/SigaaUI/security/advisories/new) (veja [SECURITY.md](SECURITY.md)).

---

Projeto comunitário sem afiliação oficial com UFJ, UFG, suas equipes de TI ou a equipe do SIGAA.
