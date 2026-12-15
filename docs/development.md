# Desenvolvimento

## Requisitos

- Node.js 18 ou mais recente
- Git

O repositório não tem dependências; basta instalar o Node.js.

## Configuração do Termux

```sh
pkg update && pkg upgrade
pkg install nodejs git
node --version
```

Se você baixou este repositório como arquivo ZIP, extraia-o no diretório pessoal do Termux. Execute `termux-setup-storage` uma vez para permitir que o Termux acesse seus downloads e, em seguida:

```sh
pkg install unzip
unzip ~/storage/downloads/woundinjury.zip -d ~
cd ~/woundinjury
```

## Executar o exemplo

```sh
node experiments/javascript/hello-world.js
```

O resultado será semelhante a este, com os valores do seu dispositivo:

```text
olá, mundo.
woundinjury — feito por w.

  Node.js      v22.12.0
  plataforma   android (arm64)
  Termux       sim
  shell        bash
  CPUs         8
  memória      7.2 GiB
  tempo ativo  3h 12min
```

Opções:

| Opção | Efeito |
| ------ | ------ |
| `--json` | Exibe os mesmos dados em JSON. |
| `-h`, `--help` | Exibe as instruções de uso. |

O formato JSON mantém os nomes dos campos em inglês para preservar a compatibilidade com scripts.

Códigos de saída: `0` sucesso, `1` erro inesperado, `2` uso inválido, como uma opção desconhecida.

Algumas chamadas do sistema podem falhar no Android. O script trata cada uma delas e exibe `desconhecido` em vez de encerrar com erro.

## Testes e verificações

```sh
npm test         # testes do exemplo com node:test
npm run check    # sintaxe, estrutura, links, SVGs e segredos
```

Você também pode executar os comandos diretamente: `node --test experiments/javascript/hello-world.test.js` e `node scripts/check-repo.js`. As verificações estão descritas em [scripts/README.md](../scripts/README.md).

## Integração contínua

`.github/workflows/validate.yml` é executado em pushes para qualquer branch e em pull requests que alterem JavaScript, Markdown, SVG, `package.json`, `.github/`, `.gitignore`, `.editorconfig` ou `LICENSE`. Tem permissões somente de leitura e executa três etapas:

1. Verificação da sintaxe JavaScript
2. Verificações de integridade do repositório (estrutura, links, SVGs e segredos)
3. Testes unitários

O Dependabot abre um pull request mensal quando há uma nova versão de uma GitHub Action.

## Estrutura do repositório

| Caminho | Finalidade |
| ---- | ------- |
| `README.md` | Perfil e ponto de entrada. |
| `docs/` | Sobre, roteiro e este guia. |
| `assets/` | Logotipo, banner e prévia de terminal (SVG). |
| `experiments/` | Pequenos programas feitos para aprender. |
| `projects/` | Projetos que cresceram além da fase de experimento. |
| `scripts/` | Ferramentas do repositório, incluindo `check-repo.js`. |
| `.github/` | Fluxo de trabalho, configuração do Dependabot e modelos de issue. |

## Publicar no GitHub

Crie um repositório vazio no GitHub, sem README ou licença, e execute estes comandos na pasta do repositório:

```sh
git init -b main
git config user.name "<seu nome>"
git config user.email "<seu e-mail ou endereço noreply do GitHub>"
git add .
git commit -m "commit inicial"
git remote add origin https://github.com/SEU_USUARIO/woundinjury.git
git push -u origin main
```

O GitHub solicitará autenticação. Use um token de acesso pessoal ou a CLI do GitHub (`pkg install gh` e, em seguida, `gh auth login`).

Se o repositório tiver exatamente o mesmo nome do seu usuário no GitHub, o README será exibido na página do seu perfil.

Depois do primeiro push:

1. Confira as informações de contato no `README.md`.
2. Ative o envio privado de vulnerabilidades em **Settings** > **Advanced Security** para habilitar as instruções de `SECURITY.md`.
3. Confira a aba **Actions** para confirmar que a validação passou.
