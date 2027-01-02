#!/bin/bash
# waits for the newest run of the iPhone job and prints its steps and notes (public, no sign-in needed). Says so at once if nothing is running
A=https://api.github.com/repos/Ronan061/AdKiller; ask() { curl -s "$A/actions/runs?event=workflow_dispatch&per_page=1"; }
for i in $(seq 1 60); do R=$(ask); S=$(echo "$R" | grep -m1 '"status"' | cut -d'"' -f4); [ "$S" = completed ] && break; [ -z "$S" ] && [ $i -gt 2 ] && { echo "NO RUN"; exit 1; }; sleep 65; done
echo "$R" | grep -E -m3 '"(id|conclusion|head_sha)"'; U=$(echo "$R" | grep -m1 '"jobs_url"' | cut -d'"' -f4); J=$(curl -s "$U"); echo "$J" | grep -E '^ +"(name|conclusion|started_at|completed_at)"'
C=$(echo "$J" | grep -m1 '"check_run_url"' | cut -d'"' -f4); curl -s "$C/annotations" | grep -E '"(title|message|annotation_level)"'; exit 0
