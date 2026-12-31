#!/usr/bin/env bash
# Builds full.ecproj, English and French: cuts the recordings that changed, then runs build.js (../make_project.py).
set -euo pipefail
cd "$(dirname "$0")"
for lang in en fr; do [ "screen-$lang.mp4" -nt cut.sh ] || ./cut.sh "$lang"; done
../make_project.py full "Full reel" 'screen-{lang}.mp4' ../assets/music/jonasblakewood-positive-positive-music-300530.mp3
