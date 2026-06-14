#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="$(grep '"version"' "$ROOT/manifest.json" | sed 's/.*: "\(.*\)".*/\1/')"
OUTPUT="$ROOT/tab-indexer-v${VERSION}.zip"

cd "$ROOT"

zip -j "$OUTPUT" \
  manifest.json \
  background.js \
  icon16.png \
  icon48.png \
  icon128.png

echo "Created $OUTPUT"
