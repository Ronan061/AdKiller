#!/bin/bash
# bash work/backup.sh "what changed": copies the source into the AdKiller repository (PUBLIC) as lanternreach-source/ and pushes it.
# Left out on purpose: NOTES.md and HANDOFF.md (personal), the older copies, whatever can be made again. Stops if a personal word is in it.
cd "$(dirname "$0")/.." || exit 1; A=../AdKiller; T=$A/lanternreach-source
git -C $A fetch -q origin main; [ -z "$(git -C $A status --porcelain)" ] && [ "$(git -C $A rev-parse HEAD)" = "$(git -C $A rev-parse origin/main)" ] || { echo "NOT BACKED UP: AdKiller is not clean or is behind"; exit 1; }
L=$(mktemp); git ls-files -co --exclude-standard src tales tests work app build.mjs tales.mjs package.json package-lock.json | grep -v '^work/sounds/wav/\|^work/spells/\(src\|dist\)/\|^work/patch\|^work/fixt' | while read -r f; do [ -f "$f" ] && echo "$f"; done > $L
W="$(whoami | sed 's/.*[\\+]//')"; H=$(tr '\n' '\0' < $L | xargs -0 grep -IliE "\bethan\b|$W|@gmail\.|ghp_|github_pat_|sk-ant-|PRIVATE KEY"  | grep -v '^work/backup.sh$'); [ -z "$H" ] || { echo "NOT BACKED UP, personal words in: $H"; exit 1; }
[ "$1" = "--list" ] && { wc -l < $L; exit 0; }
rm -rf "$T"; mkdir -p "$T"; tar cf - -T $L | tar xf - -C "$T"
printf 'The source of lanternreach.html and its five lanternreach-*.js files.\nBuild: npm install, then node build.mjs; the result is in dist/.\n' > "$T/README.txt"
cd $A; git add lanternreach-source; git diff --cached --quiet && { echo "nothing new"; exit 0; }; git -c user.name=Ronan061 -c user.email="$(git log -1 --format=%ae)" commit -q -m "Lanternreach source: $1" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" && GCM_INTERACTIVE=never GIT_TERMINAL_PROMPT=0 git push origin main 2>&1 | tail -1
