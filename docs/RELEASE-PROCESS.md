# Processo de release

Substitui o antigo `PUBLISHING.md`. Publicação em loja é **sempre manual** e feita pelo mantenedor; nenhum workflow publica automaticamente.

## Versionamento (SemVer)

| Mudança | Versão |
|---|---|
| Correção sem mudança visível de comportamento | PATCH (3.3.0 → 3.3.1) |
| Nova página, nova universidade, mudança visível compatível | MINOR (3.3.x → 3.4.0) |
| Nova permissão, novo tipo de dado lido, remoção de funcionalidade | MAJOR — e atualização de PRIVACY.md |

A versão fica em **dois lugares** que precisam ser iguais (o build falha se divergirem): `extension/manifest.json` e `package.json`. Não aumente a versão só para gerar atividade.

## Passo a passo

1. Garanta que a `main` está verde no CI.
2. Atualize a versão nos dois arquivos e mova as entradas de "Não lançado" do `CHANGELOG.md` para a nova versão, com data.
3. Rode localmente:
   ```bash
   npm ci
   npm run check        # lint + testes + web-ext lint + build
   npm run test:e2e
   ```
4. Faça o checklist manual de [TESTING.md](TESTING.md#checklist-manual-antes-de-uma-release) carregando a pasta **extraída do ZIP** de `dist/`.
5. Crie a tag e a release no GitHub anexando `dist/sigaaui-X.Y.Z.zip` e `dist/SHA256SUMS.txt`:
   ```bash
   git tag -s vX.Y.Z -m "SigaaUI vX.Y.Z"   # tag assinada, se você tiver chave configurada
   git push origin vX.Y.Z
   gh release create vX.Y.Z dist/sigaaui-X.Y.Z.zip dist/SHA256SUMS.txt --notes-file <notas>
   ```
6. Publique nas lojas (abaixo).

### Notas de release (modelo)

```markdown
## SigaaUI X.Y.Z
**Destaques:** …
**Correções:** …
**Privacidade/permissões:** sem mudanças | <descrever>
**Validado em:** UFJ (Chrome xx), UFG (…)
SHA-256: <de SHA256SUMS.txt>
```

## Chrome Web Store

1. https://chrome.google.com/webstore/devconsole → SigaaUI → **Package** → enviar o ZIP.
2. Se mudou permissão ou host, atualize as justificativas em **Privacy practices**:
   - `host_permissions`: "Necessário para aplicar o redesign apenas nas páginas do SIGAA das instituições suportadas. Nenhum dado é coletado ou transmitido."
   - `world: MAIN`: o menu de navegação do SIGAA fica em variáveis globais da página (JSCookMenu) e os links JSF chamam funções globais; o redesign precisa delas para navegar pelos mesmos caminhos do menu original.
   - Coleta de dados: **nenhuma** categoria. URL da política: `https://github.com/RubsNeto/SigaaUI/blob/main/PRIVACY.md`.
3. Capturas para a loja (1280×800): use `docs/screenshots/` (dados fictícios). **Não use prints de contas reais.**
4. *Submit for review*.

## Mozilla Add-ons (Firefox)

Ainda não publicado. Antes da primeira submissão:

1. Validar manualmente no Firefox 140+ (login, portal, notas, matrícula).
2. `npm run lint:firefox` sem erros (o script roda o validador com as regras do AMO; resultado em 01/12/2026: 0 erros, 13 avisos).
3. https://addons.mozilla.org/developers/ → enviar o mesmo ZIP; o manifest já declara `browser_specific_settings.gecko.id` e `data_collection_permissions: { required: ["none"] }`.
4. O AMO pode pedir o código-fonte: aponte para a tag do GitHub (não há build/minificação; o ZIP é o próprio código).
5. Os avisos `UNSAFE_VAR_ASSIGNMENT` do validador referem-se a `innerHTML` com valores escapados por `S.escapeHtml`/`S.escapeAttr`; explique isso nas notas para o revisor.

## Verificação de artefato

```bash
sha256sum -c SHA256SUMS.txt          # Linux/macOS
Get-FileHash sigaaui-X.Y.Z.zip -Algorithm SHA256   # Windows
```

O ZIP não é byte-a-byte reproduzível (datas dos arquivos), mas o conteúdo é validado pelo `npm run build` contra a pasta `extension/`.

## Rollback

1. No Chrome Web Store não é possível "voltar" uma versão: gere um ZIP a partir da última tag estável com a **versão incrementada** (ex.: problema na 3.4.0 → publicar o código da 3.3.0 como 3.4.1).
   ```bash
   git checkout vX.Y.Z-estavel
   # ajustar versão em manifest.json e package.json para a nova versão
   npm ci && npm run build
   ```
2. Envie com prioridade e registre o motivo no `CHANGELOG.md`.
3. Enquanto a loja revisa, oriente estudantes a usar **UI Original** se a falha impedir o uso.
