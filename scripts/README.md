# Scripts

Ferramentas de manutenção escritas em Node.js, sem dependências.

*Maintenance tools written in Node.js, with no dependencies.*

## check-repo.js

Executa localmente as mesmas verificações usadas pela integração contínua.

*Runs the same checks as continuous integration, locally.*

```sh
node scripts/check-repo.js
node scripts/check-repo.js syntax links
```

| Verificação / Check | O que verifica / What it verifies |
| --- | --- |
| `syntax` | Arquivos JavaScript passam por `node --check`.<br>*JavaScript files pass `node --check`.* |
| `structure` | Arquivos obrigatórios existem e `package.json` é válido.<br>*Required files exist and `package.json` is valid.* |
| `links` | Links relativos existem.<br>*Relative links resolve.* |
| `svg` | SVGs são válidos, pequenos e acessíveis.<br>*SVGs are valid, small, and accessible.* |
| `secrets` | Não há padrões comuns de tokens ou credenciais.<br>*No common token or credential patterns are present.* |
