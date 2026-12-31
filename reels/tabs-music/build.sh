#!/usr/bin/env bash
# Builds tabs-music.ecproj, English and French: cuts the recordings that changed, renders the 3D book when it did, then runs build.js (../make_project.py).
set -euo pipefail
cd "$(dirname "$0")"
for lang in en fr; do
  [ "tabs-music-$lang.mp4" -nt cut.sh ] || ./cut.sh "$lang"
  book=tabs-music-book-$lang.mov
  [[ $book -nt book.py && $book -nt pages.py && $book -nt text/$lang.json ]] || ./book.sh "$lang"
done
../make_project.py tabs-music "Tabs music reel" 'tabs-music-{lang}.mp4' 'tabs-music-book-{lang}.mov' ../assets/music/hitslab-upbeat-upbeat-music-300654.mp3
