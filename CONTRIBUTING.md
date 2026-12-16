# Contribuição

Este é um repositório pessoal para experimentos e aprendizado. Contribuições pequenas e focadas são bem-vindas.

Para uma mudança maior que uma correção simples, abra uma issue antes.

## Regras

- Mantenha as mudanças simples e sem novas dependências.
- Atualize a documentação quando alterar o comportamento.
- Nunca envie segredos, tokens, chaves ou dados pessoais.
- Respeite o [Código de Conduta](CODE_OF_CONDUCT.md).
- Reporte problemas de segurança conforme a [Política de Segurança](SECURITY.md).

## Configuração

Você precisa do Node.js 18 ou superior. A configuração está em [docs/development.md](docs/development.md).

```sh
npm test
npm run check
```

Ambos devem passar antes de abrir um pull request.

## Pull requests

1. Crie uma branch a partir de `main`.
2. Faça uma mudança focada.
3. Atualize os testes quando o JavaScript mudar.
4. Atualize o [CHANGELOG.md](CHANGELOG.md) na seção `Não lançado`.
5. Explique o que mudou e por quê.

## Estilo

- UTF-8, finais de linha LF, indentação de dois espaços e nova linha final.
- JavaScript em modo estrito, usando apenas a biblioteca padrão.
- Documentação pública clara e concisa em português-BR.
