#!/usr/bin/env bash
# Builds quick-go-to.ecproj, English and French: cuts the recordings that changed, then runs build.js (../make_project.py).
set -euo pipefail
cd "$(dirname "$0")"
for lang in en fr; do [ "quick-go-to-$lang.mp4" -nt cut.sh ] || ./cut.sh "$lang"; done
../make_project.py quick-go-to "Go-to music reel" 'quick-go-to-{lang}.mp4' ../assets/music/nastelbom-cinematic-cinematic-theme-617072.mp3
