#!/bin/bash
# bash work/without.sh <file in tales> <id> <build>: the same source without the newest story, as a build of its own; the source is put back
F=$1; I=$2; rm -rf work/hold; cp -r tales work/hold; rm tales/$F; grep -v "\[${I}_" work/hold/chat.txt > tales/chat.txt; grep -v "| ${I}_" work/hold/topics.txt > tales/topics.txt
node build.mjs 2>&1 | grep "tales\|Error"; rm -rf $3; cp -r dist $3; cp work/hold/* tales/; node build.mjs >/dev/null 2>&1
