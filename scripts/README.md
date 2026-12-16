# Scripts

Ferramentas de manutenção escritas em Node.js, sem dependências.

## check-repo.js

Executa localmente as mesmas verificações usadas pela integração contínua.

```sh
node scripts/check-repo.js
node scripts/check-repo.js syntax links
```

| Verificação | O que verifica |
| --- | --- |
| `syntax` | Arquivos JavaScript passam por `node --check`. |
| `structure` | Arquivos obrigatórios existem e `package.json` é válido. |
| `links` | Links relativos existem. |
| `svg` | SVGs são válidos, pequenos e acessíveis. |
| `secrets` | Não há padrões comuns de tokens ou credenciais. |
