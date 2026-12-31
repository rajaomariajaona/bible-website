#!/usr/bin/env bash
# Cuts the three recordings to the reel's beat (125 BPM: a beat every 0.48 s) into highlights-reel-cut-<lang>.mp4, which has the
# reel's own times: build.js plays it as is. Usage: cut.sh [lang]
set -euo pipefail
export LC_ALL=C  # a dot in decimals
cd "$(dirname "$0")"
lang=${1:-en}
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT

# The taps are on the first beat of each row, except the holds. It ends on beat 55, once the phone has left.
# first beat, last beat, recording, source start, source end (the source is sped up or slowed to fit)
shots="
0     23    1 0.5  0.54
23    25    1 1.22 2.18
25    27    1 2.28 3.24
27    27.8  1 3.26 3.58
27.8  31    1 3.56 3.58
31    32    2 0.9  0.94
32    33    2 1.25 1.73
33    34    2 2.1  2.58
34    36.5  2 2.88 4.08
36.5  37.5  2 4.1  4.58
37.5  38.5  2 4.93 5.41
38.5  39.2  2 5.74 6.03
39.2  41.5  3 0.9  0.94
41.5  42.5  3 1.3  1.78
42.5  44    3 2.32 3.04
44    45.5  3 3.8  4.52
45.5  46.5  3 4.6  5.08
46.5  47.5  3 5.2  5.68
47.5  49.5  3 5.7  6.66
49.5  51.5  3 7.06 8.02
51.5  55    3 8.02 8.06
"
n=0
while read -r a b n1 s e; do
  [ -n "$a" ] || continue
  read -r d len k frames < <(awk -v a="$a" -v b="$b" -v s="$s" -v e="$e" \
    'BEGIN {a*=60/125; b*=60/125; printf "%.4f %.4f %.6f %d\n", b-a, e-s, (b-a)/(e-s), int(b*60+.5)-int(a*60+.5)}')
  # the last frame is held when the recording is shorter than its slot
  ffmpeg -v error -ss "$s" -t "$len" -i "highlights-$n1-$lang.mp4" -an \
    -vf "setpts=(PTS-STARTPTS)*$k,fps=60,tpad=stop_mode=clone:stop_duration=$d,setsar=1,format=yuv420p" \
    -frames:v "$frames" -c:v libx264 -crf 14 -preset veryfast "$tmp/$n.mp4" </dev/null &
  echo "file '$tmp/$n.mp4'" >>"$tmp/list"; n=$((n + 1))
  ((n % 6)) || wait
done <<<"$shots"
wait
ffmpeg -v error -y -f concat -safe 0 -i "$tmp/list" -c copy "highlights-reel-cut-$lang.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "highlights-reel-cut-$lang.mp4"
