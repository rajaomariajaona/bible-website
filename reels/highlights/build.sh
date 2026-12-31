#!/usr/bin/env bash
# Builds highlights.ecproj, English and French: cuts the recordings that changed, then runs build.js (../make_project.py).
set -euo pipefail
cd "$(dirname "$0")"
for lang in en fr; do [ "highlights-reel-cut-$lang.mp4" -nt cut.sh ] || ./cut.sh "$lang"; done
../make_project.py highlights "Highlights reel" 'highlights-reel-cut-{lang}.mp4' ../assets/music/hitslab-upbeat-upbeat-music-300654.mp3
