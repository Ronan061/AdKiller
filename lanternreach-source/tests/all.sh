#!/bin/bash
# every regression test on one build, three at a time: bash tests/all.sh builds/new     results in logs/<build>/
B=$1; L=logs/$(basename $B); rm -rf $L; mkdir -p $L; export ROOT=$B OLD=builds/live SHOTS=$L GPU=1
printf '%s\n' "saves builds/live $B" "t151" "t155" "t153" "t179 $B" "t159 $B" "t156 $B" "t158 $B" $2 | xargs -P 3 -I{} bash -c 'set -- {}; n=$1; shift; s=$SECONDS; timeout 200 node tests/$n.mjs "$@" > '$L'/$n.log 2>&1; echo "$n exit $? $((SECONDS-s))s"'
