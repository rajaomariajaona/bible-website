#!/usr/bin/env bash
# Cuts the recording to the reel's beat (125 BPM: a beat every 0.48 s) into tabs-music-<lang>.mp4, which has the
# reel's own times: build.js plays it as is. Usage: cut.sh [lang]
# Taps: + at 11.52 and 13.92 s, Ps 23 at 17.76 s, Gen 1 at 19.2 s.
# Each + cuts straight to the passage already open: the app first copies the current tab, which looks like a glitch.
set -euo pipefail
export LC_ALL=C  # a dot in decimals
cd "$(dirname "$0")"
lang=${1:-en}
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT

# reel start, reel end, source start, source end (the source is sped up or slowed to fit)
src=tabs-$lang.mp4  # both recordings were made by the same script, so they share these times
shots='
0     8.8   1.90  1.94
8.8   10.7  1.94  5.6
10.7  11.52 6.08  6.9
11.52 13    15.6  17.3
13    13.92 17.6  18.52
13.92 16.3  27.1  30.72
16.3  17.76 30.72 32.1
17.76 18.7  32.1  33.04
18.7  19.2  33.62 34.12
19.2  21.6  34.12 36.52
21.6  30.24 36.48 36.52
'
n=0
while read -r a b s e; do
  [ -n "$a" ] || continue
  read -r d len k frames < <(awk -v a="$a" -v b="$b" -v s="$s" -v e="$e" \
    'BEGIN {printf "%.4f %.4f %.6f %d\n", b-a, e-s, (b-a)/(e-s), int(b*60+.5)-int(a*60+.5)}')
  # the last frame is held when the recording is shorter than its slot
  ffmpeg -v error -ss "$s" -t "$len" -i "$src" -an \
    -vf "setpts=(PTS-STARTPTS)*$k,fps=60,tpad=stop_mode=clone:stop_duration=$d,setsar=1,format=yuv420p" \
    -frames:v "$frames" -c:v libx264 -crf 12 -preset veryfast "$tmp/$n.mp4" </dev/null &
  echo "file '$tmp/$n.mp4'" >>"$tmp/list"; n=$((n + 1))
  ((n % 6)) || wait
done <<<"$shots"
wait
ffmpeg -v error -y -f concat -safe 0 -i "$tmp/list" -c:v libx264 -crf 14 -preset fast "tabs-music-$lang.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "tabs-music-$lang.mp4"
