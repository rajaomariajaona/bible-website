# Reel 4: Highlights

A verse spoke to you and you can't find it again: mark it, give each theme a colour, and find it by that colour in the Library. No voiceover: music, sound effects and text, in English and French. 35 s. The timeline and the reasons behind it are in [the design](../docs/superpowers/specs/2026-12-31-highlights-reel-design.md).

## Build it

With EffectCraft open on `reels.ecproj` and its control port on (`effectcraft --control 9877 reels/reels.ecproj`):

1. `highlights/build.sh [fr]` cuts the recordings to the beat (`cut.sh`) and builds the `Highlights reel` comp, or `Highlights reel (fr)` (`build.js`). Both count in beats of the music and use the same ones, so change both.
2. Save the project.
3. `highlights/render.sh [fr]` renders and masters `highlights/highlights-<lang>-reel.mp4`.

## Text

- Every word is in `highlights/text/<lang>.json`. The end card's words come from `full/text/<lang>.json`, unless the reel's own file changes one. The French says "tu".
- Each text must stay fully visible for 1 s per 3 words, and 1.5 s at least. The build stops with the text's name when it doesn't. `hook.wall` is not checked: it is Isaiah 41 (KJV, Louis Segond 1910), there to scroll away.
- The app does not name the colours: "promises" and "prayer" are what the reader decides they mean.
- `spots` are the places tapped that move with the language, in the recording's pixels. Measure them again after a new recording.

## Recordings

Three per language in `highlights/`, on an emulator (1080 × 2444, 60 fps, status bar in demo mode, a clean profile). English reads KJV, French reads Louis Segond 1910.

| File | What happens |
| --- | --- |
| `highlights-1-<lang>.mp4` | Tap Isaiah 41:10, open the colours, tap yellow |
| `highlights-2-<lang>.mp4` | Philippians 4:7 in yellow, then 4:6 in blue |
| `highlights-3-<lang>.mp4` | Menu, Library, Highlights, tap yellow, tap Isaiah 41:10 |

The Library also has four samples made for the recording: Matthew 11:28 and John 14:27 in yellow, Matthew 7:7 and 1 Thessalonians 5:17 in blue.

## Music

The track of the music version of [Reel 1](01-tabs-music.md), from the same place: its full band comes back at 5.76 s, on the ink wipe. The same credits go in the post caption.
