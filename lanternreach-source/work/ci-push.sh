#!/bin/bash
# bash work/ci-push.sh "what changed": commits, copies the source into AdKiller and keeps the job in .github/workflows the same as app/ci/iphone.yml
cd "$(dirname "$0")/.." || exit 1; A=../AdKiller; E="$(git -C $A log -1 --format=%ae)"; C="Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git add -A; git -c user.name=Ronan061 -c user.email="$E" commit -q -m "$1" -m "$C"; bash work/backup.sh "$1" 2>&1 | grep -v "LF will" | tail -1
cd $A; cmp -s lanternreach-source/app/ci/iphone.yml .github/workflows/iphone.yml || { cp lanternreach-source/app/ci/iphone.yml .github/workflows/iphone.yml; git add .github/workflows/iphone.yml; git -c user.name=Ronan061 -c user.email="$E" commit -q -m "$1" -m "$C"; GCM_INTERACTIVE=never GIT_TERMINAL_PROMPT=0 git push origin main 2>&1 | tail -1; }; git status -sb | head -3; git log -1 --format=%h
