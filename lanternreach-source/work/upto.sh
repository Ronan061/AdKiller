#!/bin/bash
# bash work/upto.sh NN <build>: the same source with only the stories up to number NN, as a build of its own; the source is put back afterwards
rm -rf work/hold; cp -r tales work/hold
for f in tales/[0-9]*_*.txt; do n=$(basename $f | cut -d_ -f1); i=$(basename $f .txt | cut -d_ -f2); if [ $((10#$n)) -gt $((10#$1)) ]; then rm $f; grep -v "\[${i}_" tales/chat.txt > work/c; cp work/c tales/chat.txt; grep -v "| ${i}_" tales/topics.txt > work/c; cp work/c tales/topics.txt; fi; done
node build.mjs 2>&1 | grep "tales\|Error"; rm -rf $2; cp -r dist $2; mkdir -p logs/$(basename $2); cp work/hold/* tales/; node build.mjs >/dev/null 2>&1
