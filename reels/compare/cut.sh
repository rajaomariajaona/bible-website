#!/usr/bin/env bash
# Cuts the recording to the reel's beat (131 BPM: a beat every 0.458 s) into compare-reel-cut-<lang>.mp4, which has the
# reel's own times: build.js plays it as is. Usage: cut.sh [lang]
set -euo pipefail
export LC_ALL=C  # a dot in decimals
cd "$(dirname "$0")"
lang=${1:-en}
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
src=compare-$lang.mp4  # both recordings were made by the same script, so they share these times

# The verse is held from beat 22, a version is tapped on beat 33. The scroll plays at its own speed. It ends on beat 58, once the phone has left.
# first beat, last beat, source start, source end (the source is sped up or slowed to fit)
shots="
0     23    1.5   1.54
23    25.5  1.93  3.0
25.5  28    4.0   5.1
28    30    5.1   6.0
30    31.5  6.22  7.02
31.5  33    7.02  7.7
33    36    8.1   9.4
36    45.5  9.4   10.5
45.5  56    10.55 15.25
56    58    15.25 15.27
"
n=0
while read -r a b s e; do
  [ -n "$a" ] || continue
  read -r d len k frames < <(awk -v a="$a" -v b="$b" -v s="$s" -v e="$e" \
    'BEGIN {a*=60/131; b*=60/131; printf "%.4f %.4f %.6f %d\n", b-a, e-s, (b-a)/(e-s), int(b*60+.5)-int(a*60+.5)}')
  # the last frame is held when the recording is shorter than its slot
  ffmpeg -v error -ss "$s" -t "$len" -i "$src" -an \
    -vf "setpts=(PTS-STARTPTS)*$k,fps=60,tpad=stop_mode=clone:stop_duration=$d,setsar=1,format=yuv420p" \
    -frames:v "$frames" -c:v libx264 -crf 14 -preset veryfast "$tmp/$n.mp4" </dev/null &
  echo "file '$tmp/$n.mp4'" >>"$tmp/list"; n=$((n + 1))
done <<<"$shots"
wait
ffmpeg -v error -y -f concat -safe 0 -i "$tmp/list" -c copy "compare-reel-cut-$lang.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "compare-reel-cut-$lang.mp4"
