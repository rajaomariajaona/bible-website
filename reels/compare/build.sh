#!/usr/bin/env bash
# Builds compare.ecproj, English and French: cuts the recordings that changed, then runs build.js (../make_project.py).
set -euo pipefail
cd "$(dirname "$0")"
for lang in en fr; do [ "compare-reel-cut-$lang.mp4" -nt cut.sh ] || ./cut.sh "$lang"; done
../make_project.py compare "Compare reel" 'compare-reel-cut-{lang}.mp4' ../assets/music/nastelbom-ambient-cinematic-647417.mp3
