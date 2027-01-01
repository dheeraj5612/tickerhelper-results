#!/usr/bin/env bash
# Gate: runs the existing tests. Usage: scripts/check.sh
set -euo pipefail
cd "$(dirname "$0")/.."
node --test test/*.mjs
