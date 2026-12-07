#!/bin/bash
# Stop: when src/test files changed, type-check and run the related tests.
# Exit 2 sends the errors back to Claude so it keeps working.
# CLAUDE_VERIFY_FILES (newline separated) overrides change detection (used by tests).
set -u

INPUT=$(cat)
# Already continuing because of this hook: let Claude stop to avoid a loop.
[ "$(jq -r '.stop_hook_active // false' <<<"$INPUT")" = "true" ] && exit 0

cd "${CLAUDE_PROJECT_DIR:-$(pwd)}" || exit 0

if [ -n "${CLAUDE_VERIFY_FILES+x}" ]; then
	CHANGED="$CLAUDE_VERIFY_FILES"
else
	CHANGED=$( { git diff --name-only HEAD 2>/dev/null; git ls-files --others --exclude-standard 2>/dev/null; } | sort -u)
fi

FILES=$(printf '%s\n' "$CHANGED" | grep -E '^(src|test|e2e)/.*\.(ts|tsx)$' || true)
[ -z "$FILES" ] && exit 0
# Only files that still exist (deleted files cannot be tested).
FILES=$(for f in $FILES; do [ -e "$f" ] && echo "$f"; done)
[ -z "$FILES" ] && exit 0

OUT=$(npx --no-install tsc --noEmit 2>&1)
if [ $? -ne 0 ]; then
	echo "Type check failed. Fix these errors before finishing:" >&2
	echo "$OUT" | head -60 >&2
	exit 2
fi

# shellcheck disable=SC2086
OUT=$(npx --no-install vitest related --run --passWithNoTests --project unit --project server $FILES 2>&1)
if [ $? -ne 0 ]; then
	echo "Related tests failed. Fix these failures before finishing:" >&2
	echo "$OUT" | tail -80 >&2
	exit 2
fi

exit 0
