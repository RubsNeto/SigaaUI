# Auditoria técnica, de segurança e privacidade — dezembro de 2026

- **Data:** 01/12/2026
- **Base auditada:** `main` @ `08f8357` (versão 3.2.0 publicada na Chrome Web Store)
- **Correções:** branch `chore/oss-maturity` (versão 3.3.0)
- **Método:** leitura integral do código (`extension/`, 4.687 linhas), do histórico Git e dos metadados do repositório; testes com fixtures sintéticas; extensão carregada no Chromium; axe-core; `web-ext lint`; OpenSSF Scorecard e Criticality Score.
- **Limites:** nenhum teste foi feito contra um SIGAA real (exige conta e não deve ser automatizado). Fluxos de login real e matrícula seguem pendentes de validação humana.

## 1. Estado inicial

| Item | Situação em `08f8357` |
|---|---|
| Versão | 3.2.0, Manifest V3, `world: MAIN`, `run_at: document_end` |
| Permissões | `permissions: []`; `host_permissions` em 3 hosts inteiros (`/*`) |
| Domínios | `sigaa.sistemas.ufj.edu.br`, `sigaa.sistemas.ufg.br`, `sso.ufg.br` |
| Dependências | nenhuma (runtime ou desenvolvimento) |
| Licença | MIT |
| Histórico | 30 commits do mantenedor + 1 PR externo (#1, Firefox), fev–abr/2026 |
| Comunidade | 16 stars, 1 fork, 2 contribuidores, 0 issues, 1 PR, 0 releases, perfil de comunidade 42% |
| Testes / CI | nenhum |
| Documentação | README (só UFJ, roadmap desatualizado), PRIVACY.md, PUBLISHING.md |
| Proteção da `main` | desativada; relato privado de vulnerabilidades desativado |

## 2. Achados

Severidade: **Alta** = risco a dados ou ação acadêmica errada; **Média** = falha de segurança em profundidade, privacidade ou correção relevante; **Baixa** = robustez/qualidade.

| # | Achado | Sev. | Impacto | Esforço | Status |
|---|---|---|---|---|---|
| 1 | Capturas de tela no repositório exibem dados pessoais reais, incluindo nome completo e prioridade de matrícula de **terceiro** e nomes de docentes | Alta | Exposição de dados pessoais (LGPD) | Baixo | ✅ Removidas do `HEAD` e substituídas por imagens sintéticas. ⚠️ Continuam no histórico Git e possivelmente na página da loja — **decisão do mantenedor** (ver §4) |
| 2 | Fixtures HTML antigos no histórico (`28e1b86`) contêm nome de estudante aparentemente real | Média | Exposição de dado pessoal | — | ⚠️ Apenas no histórico; registrado de forma redigida (§4) |
| 3 | Remoção de turma na matrícula usava índice global sobre todos os links "Remover Turma"; se uma turma não tivesse link, o botão de outra acionava a turma errada | Alta | Remoção de disciplina errada por clique do estudante | Baixo | ✅ Corrigido; teste de regressão |
| 4 | Sanitizador de avisos por regex contornável (`<svg/onload=…>`, `href="javascript:…"`) | Média (defesa em profundidade: o conteúdo vem do próprio SIGAA) | Execução de script se o aviso contiver HTML malicioso | Baixo | ✅ Trocado por `S.cloneSafe` (nós clonados, sem elementos ativos/`on*`/`javascript:`); testes |
| 5 | Qualquer host que não contivesse `ufg.br` era tratado como UFJ (`detectInstitution` por substring) | Baixa | Comportamento inesperado em hosts futuros | Baixo | ✅ Hostname exato; host sem adaptador não é alterado |
| 6 | Relatório de notas: "REPROVADO" estilizado como aprovado (`includes('APROVADO')`) | Média | Informação acadêmica enganosa | Baixo | ✅ `S.classifySituacao`; testes |
| 7 | Dashboard exibia valores inventados ("Ciência da Computação", "2025.2", "ICET (15.20)", "Ativo") quando o dado faltava | Média | Informação acadêmica falsa, especialmente na UFG | Baixo | ✅ Campos vazios/neutros; teste |
| 8 | `PRIVACY.md` omitia a chave `sigaa-ui-disabled` no `localStorage` | Baixa | Declaração pública inexata | Baixo | ✅ Corrigido |
| 9 | Logos externos enviavam `Referer` (origem do SIGAA) a Wikimedia/UFG; links `target=_blank` sem `rel` | Baixa | Metadado de navegação a terceiros | Baixo | ✅ `referrerpolicy="no-referrer"`, `rel="noopener noreferrer"` |
| 10 | `host_permissions` mais amplas que os `matches` (`sso.ufg.br/*`, hosts inteiros) | Baixa | Privilégio acima do necessário | Baixo | ✅ Restritas a `/sigaa/*` e `/cas/*` |
| 11 | Seletor CSS montado com valor de checkbox (`[value="' + cb.value + '"]`) | Baixa | Exceção/seleção errada com valores com aspas | Baixo | ✅ Comparação direta de `.value`; teste |
| 12 | `findMenuAction` não encontrava itens no formato padrão do JSCookMenu | Baixa | Navegação pelo menu caía no fallback | Baixo | ✅ Aceita os dois formatos; teste |
| 13 | `localStorage` acessado sem `try/catch` em 4 páginas (exceção em contextos com storage bloqueado) | Baixa | Página não redesenhada | Baixo | ✅ `S.prefGet/prefSet` |
| 14 | Acessibilidade: sem foco visível, menus só por mouse, rótulos sem `for`, botões só com ícone sem nome, contraste < 4,5:1 em vários textos, modo escuro da matrícula ilegível | Média | Barreiras para teclado, leitor de tela e baixa visão | Médio | ✅ Corrigido nas páginas da extensão; axe sem violações (ver [ACCESSIBILITY.md](ACCESSIBILITY.md)) |
| 15 | Relatório de notas inutilizável em 375 px | Baixa | Uso no celular | Baixo | ✅ Corrigido; teste E2E |
| 16 | Avanço automático da tela de **instruções** da matrícula (envia o formulário da página sem clique) | Média (decisão de produto) | Pula uma tela informativa; não escolhe nem confirma turmas | — | ⚠️ Mantido (comportamento existente), coberto por teste; **decisão do mantenedor** (§4) |
| 17 | Botões sem ação no portal (Foto, Dados, Enviar Mensagem, Regulamento, Calendário, Detalhes, lupa de turma) e cartões "Notícias"/"Comunidades" sempre vazios | Baixa | Confusão de uso | Médio | 📌 Issue aberta |
| 18 | Uso amplo de `innerHTML` com concatenação (12 avisos do `web-ext lint`) | Baixa | Risco futuro se alguém esquecer o escape | Médio | 🟡 Mitigado por regra no AGENTS/CONTRIBUTING e testes de XSS; refatoração gradual sugerida |
| 19 | Sem testes, CI, política de segurança, templates, Dependabot ou SAST | Média | Regressões e baixa confiança | Médio | ✅ Implementado |
| 20 | Proteção de branch e relato privado de vulnerabilidades desativados | Média | Mudanças sem revisão; canal de segurança inexistente | Baixo | ⚠️ Configuração administrativa — **mantenedor** (§4) |

## 3. Verificações sem achados

- **Credenciais:** a senha nunca é lida pelo código; o formulário novo envia ao `action` original. Teste E2E confirma que o valor digitado não aparece em `localStorage`, `sessionStorage`, cookies ou propriedades de `window.SigaaUI`.
- **Rede:** única requisição própria é `GET /sigaa/logar.do?dispatch=logOff` (mesma origem). Nenhum analytics, CDN ou fonte remota.
- **Formulários JSF:** `javax.faces.ViewState`, campos ocultos e nomes de botões preservados; ações reais são cliques nos elementos originais.
- **Cookies/sessão:** nunca acessados.
- **Comunicação entre scripts:** nenhuma (`postMessage`, mensagens de extensão) — não há background.
- **`eval`/`new Function`:** inexistentes (regra ESLint impede).
- **Segredos no histórico:** busca por padrões de chave/senha/token em todo o `git log -p` sem resultados; `gitleaks` passa a rodar no CI.
- **Dependências:** nenhuma em runtime; `npm audit` das ferramentas de desenvolvimento: 0 vulnerabilidades.

## 4. Decisões que dependem do mantenedor

1. **Dados pessoais no histórico Git** (achados 1 e 2): remover exige reescrever o histórico (`git filter-repo`) e *force push*, o que este trabalho não faz. Avalie também trocar as capturas da página da Chrome Web Store, que podem ser as mesmas imagens. Os nomes não são reproduzidos neste relatório.
2. **Avanço automático das instruções de matrícula** (achado 16): manter, tornar opcional ou remover.
3. **Ativar** relato privado de vulnerabilidades, proteção da `main` (PR obrigatório + CI verde) e definir o canal de contato do Código de Conduta.
4. **Validar em conta real** (UFJ e UFG) antes de publicar a 3.3.0.

## 5. Riscos remanescentes

- O world `MAIN` compartilha o `window` com o SIGAA; o modelo de ameaça assume que o SIGAA é confiável (é o próprio site que o estudante acessa).
- Mudanças de HTML do SIGAA podem quebrar extração de dados; os testes sintéticos não detectam isso.
- Fluxo de matrícula validado apenas com fixtures.
