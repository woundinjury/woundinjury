# Scripts

Ferramentas de manutenção deste repositório, feitas em Node.js puro e sem dependências.

## check-repo.js

Executa localmente as mesmas verificações de integridade da integração contínua, para encontrar problemas antes.

```sh
node scripts/check-repo.js                executa todas as verificações
node scripts/check-repo.js syntax links   executa apenas as verificações indicadas
```

| Verificação | O que confere |
| ----- | ---------------- |
| `syntax` | Todos os arquivos `.js`, `.cjs` e `.mjs` passam na verificação `node --check`. |
| `structure` | Os arquivos obrigatórios existem, nenhum arquivo `.env` ou de log foi enviado e `package.json` é um JSON válido sem dependências. |
| `links` | Links relativos e imagens em arquivos Markdown apontam para arquivos existentes. |
| `svg` | Os SVGs são bem formados, pequenos, declaram namespace, `viewBox` e `<title>`, e não contêm scripts nem recursos externos. |
| `secrets` | Nenhum arquivo corresponde a padrões comuns de tokens, chaves ou credenciais embutidas. |

O código de saída é `0` quando tudo passa, `1` quando uma verificação falha e `2` para uso inválido. `npm run check` executa o mesmo script.
