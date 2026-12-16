# Contribuição

*[English version below](#contributing)*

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
4. Atualize o [CHANGELOG.md](CHANGELOG.md) na seção `Não lançado / Unreleased`.
5. Explique o que mudou e por quê.

## Estilo

- UTF-8, finais de linha LF, indentação de dois espaços e nova linha final.
- JavaScript em modo estrito, usando apenas a biblioteca padrão.
- Documentação pública clara e concisa, em português e inglês. Ao alterar um idioma, atualize o outro.
- Assinatura: `made by w.` (com o ponto final).

---

# Contributing

This is a personal repository for experiments and learning. Small, focused contributions are welcome.

For anything larger than a simple fix, please open an issue first.

## Rules

- Keep changes simple and add no new dependencies.
- Update the documentation when you change behavior.
- Never commit secrets, tokens, keys, or personal data.
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- Report security issues as described in the [Security Policy](SECURITY.md).

## Setup

You need Node.js 18 or later. Setup instructions are in [docs/development.md](docs/development.md).

Run `npm test` and `npm run check`. Both must pass before you open a pull request.

## Pull requests

1. Create a branch from `main`.
2. Make one focused change.
3. Update the tests when the JavaScript changes.
4. Update [CHANGELOG.md](CHANGELOG.md) under `Não lançado / Unreleased`.
5. Explain what changed and why.

## Style

- UTF-8, LF line endings, two-space indentation, and a final newline.
- JavaScript in strict mode, using only the standard library.
- Clear, concise public documentation in Portuguese and English. When you change one language, update the other.
- Signature: `made by w.` (including the period).
