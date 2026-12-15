#!/bin/sh
# Render the Go-to reel from the saved project, then master its audio to -14 LUFS / -1.5 dBTP (two-pass loudnorm).
# Save the project in EffectCraft first (build.sh does not save).
set -e
here=$(cd "$(dirname "$0")" && pwd)
raw=$(mktemp --suffix=.mp4)
effectcraft-cli --project "$here/../reels.ecproj" render --comp "Go-to reel" --out "$raw" --format h264 --audio on --bitrate 16000
m=$(ffmpeg -hide_banner -i "$raw" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
get() { echo "$m" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -hide_banner -loglevel error -y -i "$raw" -c:v copy -c:a aac -b:a 192k -ar 48000 \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true" \
  "$here/quick-go-to-reel.mp4"
rm -f "$raw"
ffmpeg -hide_banner -i "$here/quick-go-to-reel.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E '^\s+(I|Peak):' | tail -2
