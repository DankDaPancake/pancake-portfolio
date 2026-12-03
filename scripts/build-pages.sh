#!/usr/bin/env bash
set -euo pipefail

npm run build

for page in dist/index.html dist/vi/index.html; do
  if [[ ! -s "$page" ]]; then
    printf 'Missing or empty Pages output: %s\n' "$page" >&2
    exit 1
  fi
done
