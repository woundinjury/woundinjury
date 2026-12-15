# Desenvolvimento

## Requisitos

- Node.js 18 ou superior
- Git

O repositório não usa dependências.

## Configuração no Termux

```sh
pkg update && pkg upgrade
pkg install nodejs git
node --version
```

Se tiver baixado o repositório como ZIP:

```sh
pkg install unzip
unzip ~/storage/downloads/woundinjury.zip -d ~
cd ~/woundinjury
```

## Executar o exemplo

```sh
node experiments/javascript/hello-world.js
```

Saída de exemplo:

```text
olá, mundo.
woundinjury — feito por w.

  node        v22.12.0
  plataforma  android (arm64)
  termux      sim
  shell       bash
  cpus        8
  memória     7.2 GiB
  atividade   3h 12m
```

Opções:

| Opção | Efeito |
| --- | --- |
| `--json` | Mostra os mesmos dados em JSON. |
| `-h`, `--help` | Mostra a ajuda. |

Os códigos de saída são `0` para sucesso, `1` para erro inesperado e `2` para uso inválido.

## Testes e verificações

```sh
npm test
npm run check
```

As verificações incluem sintaxe, estrutura, links, SVGs e padrões comuns de segredos.

## Integração contínua

O fluxo `validate` executa a sintaxe, as verificações do repositório e os testes em pushes para `main` e em pull requests.

## Organização

| Caminho | Finalidade |
| --- | --- |
| `README.md` | Apresentação principal. |
| `docs/` | Sobre, desenvolvimento e próximos passos. |
| `assets/` | Logo, banner e prévia. |
| `experiments/` | Pequenos programas de aprendizado. |
| `projects/` | Projetos concluídos ou mantidos. |
| `scripts/` | Ferramentas de manutenção. |
| `.github/` | Fluxo de validação e templates. |
