#!/usr/bin/env bash
# Cuts the app recordings to the reel's beat (120 BPM: a beat every 0.5 s) into screen-<lang>.mp4,
# which has the reel's own times: build.js plays it as is.
# Usage: cut.sh [lang]. A shots/<name>-<lang> file replaces shots/<name> when it exists.
set -euo pipefail
export LC_ALL=C  # a dot in decimals
cd "$(dirname "$0")"
lang=${1:-en}
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT

# reel start, reel end, file, source start, source end (the source is sped up or slowed to fit)
shots='
0     4     shots/tabs.mp4     1.0   2.5
4     5     shots/tabs.mp4     2.58  3.58
5     6     shots/tabs.mp4     3.78  4.78
6     6.5   shots/goto.mp4     1.0   1.17
6.5   7.5   shots/goto.mp4     1.17  2.28
7.5   8     shots/goto.mp4     2.4   3.08
8     9     shots/goto.mp4     3.08  3.95
9     9.65  shots/scan.mp4     0.58  1.23
9.65  10    shots/page.mp4     2.6   2.95
10    10.5  shots/page.mp4     3.1   3.38
10.5  11    shots/page.mp4     3.38  4.2
11    12    shots/page.mp4     4.6   5.6
12    12.25 shots/brush.mp4    1.0   1.15
12.25 12.75 shots/brush.mp4    1.15  1.9
12.75 13.25 shots/brush.mp4    2.17  3.0
13.25 14.5  shots/brush.mp4    3.14  4.39
14.5  14.75 shots/split.mp4    2.3   2.62
14.75 15.25 shots/split.mp4    2.62  3.4
15.25 17    shots/split.mp4    3.7   6.6
17    18.25 shots/search.mp4   0.95  1.85
18.25 18.5  shots/search.mp4   2.4   2.72
18.5  19.5  shots/search.mp4   2.72  3.7
19.5  19.75 shots/library.mp4  1.0   1.15
19.75 20.5  shots/library.mp4  1.15  2.1
20.5  21.5  shots/library.mp4  2.35  3.85
21.5  23.5  shots/daily.png    0     2
23.5  24    shots/light.png    0     0.5
24    25    shots/dark.png     0     1
25    26    shots/crayon.png   0     1
26    26.5  shots/offline.mp4  1.45  2.36
26.5  27    shots/offline.mp4  2.36  2.95
27    27.5  shots/offline.mp4  3.5   4.1
27.5  33.5  shots/offline.mp4  4.1   5.9
'
n=0 list=
while read -r a b file s e; do
  [ -n "$a" ] || continue
  local_file=${file%.*}-$lang.${file##*.}; [ -f "$local_file" ] && file=$local_file
  read -r d len k frames < <(awk -v a="$a" -v b="$b" -v s="$s" -v e="$e" \
    'BEGIN {printf "%.4f %.4f %.6f %d\n", b-a, e-s, (b-a)/(e-s), (b-a)*60+.5}')
  in=(-ss "$s" -t "$len")
  [[ $file == *.png ]] && in=(-loop 1 -t "$d") k=1
  # the last frame is held when a recording is shorter than its slot
  ffmpeg -v error "${in[@]}" -i "$file" -an \
    -vf "setpts=(PTS-STARTPTS)*$k,fps=60,tpad=stop_mode=clone:stop_duration=$d,setsar=1,format=yuv420p" \
    -frames:v "$frames" -c:v libx264 -crf 12 -preset veryfast "$tmp/$n.mp4" </dev/null &
  list+="file '$tmp/$n.mp4'"$'\n'; n=$((n + 1))
  ((n % 6)) || wait
done <<<"$shots"
wait
printf %s "$list" >"$tmp/list"
ffmpeg -v error -y -f concat -safe 0 -i "$tmp/list" -c:v libx264 -crf 14 -preset fast "screen-$lang.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "screen-$lang.mp4"
