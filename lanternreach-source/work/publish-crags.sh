#!/bin/bash
# bash work/publish-crags.sh builds/X <output of all.sh> "title" "body": like publish-tale.sh, and sends lanternreach-crags.js along
B=$1; O=$2; cat $O
if [ "$(grep -c 'exit 0 ' $O)" != 8 ] || ! grep -q '11 same":true' $O || grep -qi 'same":false\|\.log' $O; then echo "NOT PUBLISHED"; exit 1; fi
for f in assets frostwatch sunspan sounds; do [ "$(sha1sum < $B/lanternreach-$f.js)" = "$(git -C ../AdKiller show HEAD:lanternreach-$f.js | sha1sum)" ] || { echo "NOT PUBLISHED: $f differs"; exit 1; }; done
cd ../AdKiller; git fetch -q origin main; [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] && [ -z "$(git status --porcelain)" ] || { echo "NOT PUBLISHED: repo not clean or behind"; exit 1; }
cp ../lanternreach-web/$B/lanternreach.html ../lanternreach-web/$B/lanternreach-crags.js . && git add lanternreach.html lanternreach-crags.js && git -c user.name=Ronan061 -c user.email="$(git log -1 --format=%ae)" commit -q -m "$3" -m "$4" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" && GCM_INTERACTIVE=never GIT_TERMINAL_PROMPT=0 git push origin main 2>&1 | tail -1
