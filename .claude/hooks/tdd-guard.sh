#!/bin/bash
# PreToolUse (Write): when CREATING a new implementation file, require a sibling
# test first (red before green). Exit 2 = block; stderr is fed back to Claude.
set -u

INPUT=$(cat)
TOOL=$(jq -r '.tool_name // empty' <<<"$INPUT")
FILE_PATH=$(jq -r '.tool_input.file_path // empty' <<<"$INPUT")
[ "$TOOL" != "Write" ] && exit 0
[ -z "$FILE_PATH" ] && exit 0

FILE_PATH="${FILE_PATH//\\//}"
ROOT="${CLAUDE_PROJECT_DIR:-$(pwd)}"
REL="${FILE_PATH#"$ROOT"/}"

# Only brand-new files: existing files are edited, not created.
[ -e "$FILE_PATH" ] && exit 0

# Only implementation code in these folders.
[[ "$REL" =~ ^src/(components|graphql|server|lib|utils|hooks|stores|config)/.+\.(ts|tsx)$ ]] || exit 0

# Skip tests, stories, barrels, type declarations and Icon SVG components.
case "$REL" in
	*.test.ts | *.test.tsx | *.server.test.ts | *.stories.tsx | *.stories.ts) exit 0 ;;
	*/index.ts | *.d.ts) exit 0 ;;
	src/components/atoms/Icon/icons/*) exit 0 ;;
esac

DIR=$(dirname "$FILE_PATH")
NAME=$(basename "$FILE_PATH")
STEM="${NAME%.*}"

for candidate in "$DIR/$STEM.test.ts" "$DIR/$STEM.test.tsx" "$DIR/$STEM.server.test.ts"; do
	[ -e "$candidate" ] && exit 0
done

cat >&2 <<MSG
Blocked: TDD guard - $REL has no test yet.
Write the failing test first, run it and see it fail for the right reason, then create the implementation.
Expected one of: $STEM.test.ts, $STEM.test.tsx, $STEM.server.test.ts next to the file
(use .server.test.ts for node code such as resolvers and server utilities).
See the 'tdd' skill.
MSG
exit 2
