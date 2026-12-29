#!/usr/bin/env bash
# Renders the hook's 3D book into tabs-music-book-<lang>.mov (ProRes 4444, transparent background).
# Needs Blender 5 and Python with Pillow. Usage: book.sh [lang]
set -euo pipefail
cd "$(dirname "$0")"
lang=${1:-en}
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
mkdir "$tmp/pages" "$tmp/frames"
python3 pages.py "text/$lang.json" "$tmp/pages"
# Blender exits with 0 when a script fails, unless told otherwise
blender -b --factory-startup --python-exit-code 1 -P book.py -- "$tmp/pages" "$tmp/frames" >"$tmp/log" 2>&1 || { tail -20 "$tmp/log" >&2; exit 1; }
ffmpeg -v error -y -framerate 30 -i "$tmp/frames/%04d.png" -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le \
  -vf scale=out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 "tabs-music-book-$lang.mov"
ffprobe -v error -show_entries format=duration -of csv=p=0 "tabs-music-book-$lang.mov"
