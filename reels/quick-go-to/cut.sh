#!/usr/bin/env bash
# Cuts the recordings to the reel's beat (105 BPM: a beat every 0.571 s) into quick-go-to-<lang>.mp4, which has the
# reel's own times: build.js plays it as is. Usage: cut.sh [lang]
# goto-<lang>.mp4 types each spelling in 0.48 s, then waits as long: here it takes one beat to type. Its camera is tapped on beat 38.
# The scan goes straight to the page, because an emulator's camera shows a fake scene.
set -euo pipefail
export LC_ALL=C  # a dot in decimals
cd "$(dirname "$0")"
lang=${1:-en}
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
goto=goto-$lang.mp4 page=../full/shots/page-$lang.mp4
[ -f "$page" ] || page=../full/shots/page.mp4

# It ends on beat 48, once the phone has left.
# first beat, last beat, file, source start, source end (the source is sped up or slowed to fit)
shots="
0     15    $goto 0     0.04
15    25    $goto 0     4.8
25    28    $goto 4.8   6.24
28    29.5  $goto 6.24  6.96
29.5  31    $goto 7.2   7.92
31    36    $goto 8.16  10.56
36    38.5  $goto 11.04 12
38.5  39.5  $page 2.35  2.95
39.5  42    $page 3.1   3.3
42    43.5  $page 3.38  4.38
43.5  48    $page 4.6   7
"
n=0
while read -r a b src s e; do
  [ -n "$a" ] || continue
  read -r d len k frames < <(awk -v a="$a" -v b="$b" -v s="$s" -v e="$e" \
    'BEGIN {a*=60/105; b*=60/105; printf "%.4f %.4f %.6f %d\n", b-a, e-s, (b-a)/(e-s), int(b*60+.5)-int(a*60+.5)}')
  # the last frame is held when the recording is shorter than its slot
  ffmpeg -v error -ss "$s" -t "$len" -i "$src" -an \
    -vf "setpts=(PTS-STARTPTS)*$k,fps=60,tpad=stop_mode=clone:stop_duration=$d,setsar=1,format=yuv420p" \
    -frames:v "$frames" -c:v libx264 -crf 14 -preset veryfast "$tmp/$n.mp4" </dev/null &
  echo "file '$tmp/$n.mp4'" >>"$tmp/list"; n=$((n + 1))
done <<<"$shots"
wait
ffmpeg -v error -y -f concat -safe 0 -i "$tmp/list" -c copy "quick-go-to-$lang.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "quick-go-to-$lang.mp4"
