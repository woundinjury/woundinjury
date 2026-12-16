# Desenvolvimento / Development

## Requisitos / Requirements

- Node.js 18+
- Git
- Bash, tar

O repositório não usa dependências.

*The repository has no dependencies.*

## Instalação no Termux / Installing on Termux

```sh
pkg update && pkg upgrade
pkg install nodejs git
node --version
```

Clone o repositório:

*Clone the repository:*

```sh
git clone https://github.com/woundinjury/woundinjury.git
cd woundinjury
```

Se tiver baixado o repositório como ZIP pelo GitHub:

*If you downloaded the repository as a ZIP from GitHub:*

```sh
termux-setup-storage
pkg install unzip
unzip ~/storage/downloads/woundinjury-main.zip -d ~
cd ~/woundinjury-main
```

## Execução / Running

```sh
node experiments/javascript/hello-world.js
```

`npm run hello` faz o mesmo.

*`npm run hello` does the same.*

### Exemplo de saída / Sample output

```text
olá, mundo.
woundinjury — made by w.

  node        v22.12.0
  plataforma  android (arm64)
  termux      sim
  shell       bash
  cpus        8
  memória     7.2 GiB
  atividade   3h 12m
```

O programa exibe o relatório em português.

*The program prints its report in Portuguese.*

### Opções / Options

| Opção / Option | Efeito / Effect |
| --- | --- |
| `--json` | Mostra os mesmos dados em JSON.<br>*Prints the same data as JSON.* |
| `-h`, `--help` | Mostra a ajuda.<br>*Shows help.* |

Os códigos de saída são `0` para sucesso, `1` para erro inesperado e `2` para uso inválido.

*Exit codes are `0` for success, `1` for an unexpected error, and `2` for invalid usage.*

### backup.sh

```sh
bash experiments/bash/backup.sh PASTA [DESTINO]
```

Cria um `.tar.gz` da pasta no destino, ou no diretório atual. O destino não pode ficar dentro da pasta.

*Creates a `.tar.gz` of the folder in the destination, or in the current directory. The destination cannot be inside the folder.*

## Testes e verificações / Tests and checks

```sh
npm test
npm run check
```

As verificações incluem sintaxe, estrutura, links, SVGs e padrões comuns de segredos. Detalhes em [scripts/README.md](../scripts/README.md).

*The checks cover syntax, structure, links, SVGs, and common secret patterns. Details are in [scripts/README.md](../scripts/README.md).*

## Integração contínua / Continuous integration

O fluxo `validate` executa a sintaxe, as verificações do repositório e os testes em pushes para `main` e em pull requests.

*The `validate` workflow runs the syntax check, the repository checks, and the tests on pushes to `main` and on pull requests.*

## Estrutura / Structure

| Caminho / Path | Finalidade / Purpose |
| --- | --- |
| `README.md` | Apresentação principal.<br>*Main introduction.* |
| `docs/` | Sobre, desenvolvimento e próximos passos.<br>*About, development, and roadmap.* |
| `assets/` | Logo, banner e prévia.<br>*Logo, banner, and preview.* |
| `experiments/` | Pequenos programas de aprendizado.<br>*Small learning programs.* |
| `projects/` | Projetos concluídos ou mantidos.<br>*Completed or maintained projects.* |
| `scripts/` | Ferramentas de manutenção.<br>*Maintenance tools.* |
| `.github/` | Fluxo de validação e templates.<br>*Validation workflow and templates.* |
