# Como contribuir

woundinjury é um repositório pessoal para experimentos e aprendizado. Contribuições são bem-vindas, especialmente as pequenas e focadas: correções de digitação, relatos de bugs, ajustes na documentação e sugestões para os exemplos.

Para mudanças maiores, abra uma issue antes para alinharmos a direção antes de você investir tempo. As respostas podem demorar um pouco.

## Princípios

- Mantenha a simplicidade. Este repositório não tem dependências de propósito; só adicione alguma se houver uma boa justificativa.
- A documentação deve corresponder ao código. Se alterar um comportamento, atualize a documentação no mesmo pull request.
- Nunca envie segredos, tokens, chaves ou dados pessoais.
- Siga o [Código de Conduta](CODE_OF_CONDUCT.md).
- Relate problemas de segurança em particular, conforme descrito em [SECURITY.md](SECURITY.md).

## Configuração

Você precisa do Node.js 18 ou mais recente. As instruções para Termux e outros sistemas estão em [docs/development.md](docs/development.md).

```sh
git clone URL_DO_SEU_FORK
cd woundinjury
npm test
npm run check
```

Os dois comandos devem passar antes de abrir um pull request. São as mesmas verificações executadas pela integração contínua.

## Pull requests

1. Crie um fork do repositório e uma branch a partir de `main`.
2. Faça uma alteração focada.
3. Adicione ou atualize testes quando alterar o comportamento do JavaScript.
4. Adicione uma linha à seção `[Unreleased]` de [CHANGELOG.md](CHANGELOG.md).
5. Descreva o que mudou e por quê.

## Estilo

- A formatação segue `.editorconfig`: UTF-8, finais de linha LF, indentação de dois espaços e quebra de linha final.
- O JavaScript usa modo estrito e apenas a biblioteca padrão do Node.js.
- Mensagens de commit são curtas e em minúsculas, no imperativo: `corrige formato do tempo ativo`.
- A documentação pública deve ser escrita em português claro e conciso.
