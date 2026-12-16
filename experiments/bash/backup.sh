#!/usr/bin/env bash
#
# backup.sh
# woundinjury / made by w.
#
# Compacta uma pasta em um arquivo .tar.gz com data e hora no nome.
# Usa apenas bash, tar e utilitários básicos.
#
# Uso:
#   bash backup.sh PASTA [DESTINO]
#   bash backup.sh --help
#
# Códigos: 0 sucesso, 1 erro inesperado, 2 uso inválido.

set -euo pipefail
unset CDPATH

partial=''

usage() {
  cat <<'HELP'
uso: backup.sh PASTA [DESTINO]

Cria DESTINO/<pasta>-AAAAMMDD-HHMMSS.tar.gz.
Sem DESTINO, usa o diretório atual.

opções:
  -h, --help  mostra esta ajuda
HELP
}

fail() {
  printf 'erro: %s\n' "$1" >&2
  exit 1
}

fail_usage() {
  printf 'erro: %s\n\n' "$1" >&2
  usage >&2
  exit 2
}

# Remove o arquivo incompleto se algo der errado no meio do caminho.
cleanup() {
  if [[ -n $partial ]]; then
    rm -f -- "$partial"
  fi
}

main() {
  case ${1-} in
    -h | --help) usage; return 0 ;;
    -*) fail_usage "opção desconhecida: $1" ;;
  esac
  (($# >= 1 && $# <= 2)) || fail_usage 'informe a pasta e, se quiser, o destino'

  local source=$1 target=${2-.} name archive
  [[ -d $source ]] || fail_usage "pasta não encontrada: $source"
  [[ -d $target ]] || fail_usage "destino não encontrado: $target"

  source=$(cd -- "$source" && pwd -P)
  target=$(cd -- "$target" && pwd -P)
  [[ $source != / ]] || fail_usage 'não é possível compactar a raiz do sistema'
  # Um destino dentro da própria pasta faria o arquivo incluir a si mesmo.
  [[ $target/ != "$source"/* ]] || fail_usage 'o destino não pode ficar dentro da pasta'

  name=$(basename -- "$source")
  archive=${target%/}/$name-$(date +%Y%m%d-%H%M%S).tar.gz
  [[ ! -e $archive ]] || fail "o arquivo já existe: $archive"

  trap cleanup EXIT
  partial=$(mktemp "${target%/}/.backup.XXXXXX")
  tar -czf "$partial" -C "$(dirname -- "$source")" -- "$name" || fail 'falha ao compactar'
  mv -- "$partial" "$archive"
  printf '%s\n' "$archive"
}

main "$@"
