#!/usr/bin/env bash
set -euo pipefail

npm run build

# The legacy builder writes to the repository root. Astro builds directly into dist/.
if [[ ! -f astro.config.mjs ]]; then
  mkdir -p dist/assets dist/vi
  cp index.html dist/index.html
  cp vi/index.html dist/vi/index.html
  cp assets/site.css dist/assets/site.css
fi

for page in dist/index.html dist/vi/index.html; do
  if [[ ! -s "$page" ]]; then
    printf 'Missing or empty Pages output: %s\n' "$page" >&2
    exit 1
  fi
done
