#!/bin/bash
# bash work/add-tale.sh NN id file: copies a story and its small talk out of the Unreal project (which is only read)
UE=$HOME/Documents/Lanternreach-UE/Tools/story
awk -v i="$2" '/^== /{p=($2==i)} p' $UE/$3 > tales/$1_$2.txt ; sed -i "s/tamsin_wain/tamsinw/g" tales/$1_$2.txt
awk -v i="$2" '/^== /{who=$2;next} index($0,"["i"_")==1{print who" "$0}' $UE/banter.txt >> tales/chat.txt; sed -i "s/^tamsin_wain /tamsinw /" tales/chat.txt; wc -l tales/$1_$2.txt; tail -4 tales/chat.txt | cut -c1-60
