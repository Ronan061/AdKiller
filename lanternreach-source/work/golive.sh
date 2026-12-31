#!/bin/bash
# after tests/all.sh: bash work/golive.sh <name of the build> "title" "body" [changed companions]. Publishes only if everything passed, backs up, waits until it is live
N=$1; T=$2; B=$3; shift 3; L=logs/all-$N.txt
[ "$(grep -c 'exit 0' $L)" = 8 ] && grep -q '11 same":true' $L && ! grep -q 'same":false' $L && tail -1 $L | grep -q 'different 0 ' || { cat $L; echo NOT PASSED; exit 1; }
git add -A && git -c user.name=Ronan061 -c user.email="$(git -C ../AdKiller log -1 --format=%ae)" commit -q -m "$T" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
bash work/publish-tale.sh builds/$N $L "$T" "$B" "$@" 2>&1 | grep -v "LF will" | tail -2
[ "$(git -C ../AdKiller show HEAD:lanternreach.html | sha1sum)" = "$(sha1sum < builds/$N/lanternreach.html)" ] && echo head equal || { echo HEAD DIFFERS; exit 1; }
bash work/backup.sh "$T" 2>&1 | grep -v "LF will" | tail -1
W=$(sha1sum < builds/$N/lanternreach.html); for i in $(seq 1 30); do [ "$(curl -s "https://ronan061.github.io/AdKiller/lanternreach.html?x=$i$RANDOM" | sha1sum)" = "$W" ] && { echo LIVE; break; }; sleep 10; done; git -C ../AdKiller status -sb | head -3
