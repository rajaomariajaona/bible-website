#!/usr/bin/env bash
# Builds tabs.ecproj: runs build.js (../make_project.py).
set -euo pipefail
cd "$(dirname "$0")"
../make_project.py tabs "Tabs reel" tabs.mp4 ../assets/audio1.flac ../assets/music/atlasaudio-background-music-630757.mp3
