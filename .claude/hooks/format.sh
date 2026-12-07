#!/bin/bash
# PostToolUse (Edit|Write): format the touched file with Biome. Never blocks.
set -u

INPUT=$(cat)
FILE_PATH=$(jq -r '.tool_input.file_path // empty' <<<"$INPUT")
[ -z "$FILE_PATH" ] && exit 0
[ -f "$FILE_PATH" ] || exit 0

case "$FILE_PATH" in
	*.ts | *.tsx | *.mts | *.js | *.jsx | *.json | *.css) ;;
	*) exit 0 ;;
esac

cd "${CLAUDE_PROJECT_DIR:-$(pwd)}" || exit 0
npx --no-install biome check --write --no-errors-on-unmatched "$FILE_PATH" >&2 || true
exit 0
