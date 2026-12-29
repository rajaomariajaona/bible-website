# Reel 1, music version: Tabs without a voiceover

The story of [Reel 1](01-tabs.md) with only music, sound effects and text, in English and French. 30.2 s. The timeline and the reasons behind it are in [the design](../docs/superpowers/specs/2026-12-29-tabs-reel-music-design.md).

## Build it

With EffectCraft open on `reels.ecproj` and its control port on (`effectcraft --control 9877 reels/reels.ecproj`):

1. `tabs-music/build.sh [fr]` cuts the recording to the beat (`cut.sh`), renders the hook's book when it changed (`book.sh`) and builds the `Tabs music reel` comp, or `Tabs music reel (fr)` (`build.js`). `cut.sh` and `build.js` use the same times, so change both.
2. Save the project.
3. `tabs-music/render.sh [fr]` renders and masters `tabs-music/tabs-music-<lang>-reel.mp4`.

## Text

- Every word is in `tabs-music/text/<lang>.json`. The end card's words come from `full/text/<lang>.json`, unless the reel's own file changes one. The French says "tu".
- Each text must stay fully visible for 1 s per 3 words, and 1.5 s at least. The build stops with the text's name when it doesn't: shorten the text or give it more beats.

## The book

The hook's open Bible is a Blender scene written as a script: `book.py` models it and turns its pages, `pages.py` draws them. `book.sh [lang]` renders it on a transparent background, in about half a minute (Blender 5, and Python with Pillow). The books' names are `hook.books` in the text files; `turns` in `book.py` says which page turns when. The page sounds in `build.js` follow the same times, so change both.

## Recordings

`tabs-music/tabs-en.mp4` and `tabs-fr.mp4`, one take each on an emulator (1080 × 2444, status bar in demo mode, a clean profile), at a steady 60 fps. Every tab has its own version:

| | Tab 1 | Tab 2 | Tab 3 |
| --- | --- | --- | --- |
| English | Genesis 1, KJV | Psalm 23, BSB | John 3, LSG |
| French | Genesis 1, LSG | Psalm 23, KJV | John 3, BSB |

Then back to tab 2 and tab 1. Both takes have the same pauses, so `cut.sh` has one table of times. A debug build's "Mobile" button shows at the bottom of the app; the reel's framing crops it out, so keep the phone large.

## Music

`assets/music/hitslab-upbeat-upbeat-music-300654.mp3`, "Upbeat" by hitslab (Pixabay), 125 BPM. It starts at 59.58 s, so its full band comes back at 5.76 s in the reel, on the ink wipe. Check on its page whether it is registered for Content ID before publishing.

`page-flip`, `pop` and `chime` are CC BY: put their credits (`assets/sfx/CREDITS.md`) in the post caption.
