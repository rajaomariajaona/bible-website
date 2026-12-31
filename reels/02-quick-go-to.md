# Reel 2: Quick go-to

However you write a reference, you land on the verse, and you can scan one too. No voiceover: music, sound effects and text, in English and French. 36.6 s. The timeline and the reasons behind it are in [the design](../docs/superpowers/specs/2026-12-30-quick-go-to-reel-music-design.md).

## Build it

With EffectCraft open on `reels.ecproj` and its control port on (`effectcraft --control 9877 reels/reels.ecproj`):

1. `quick-go-to/build.sh [fr]` cuts the recordings to the beat (`cut.sh`) and builds the `Go-to music reel` comp, or `Go-to music reel (fr)` (`build.js`). Both count in beats of the music and use the same ones, so change both.
2. Save the project.
3. `quick-go-to/render.sh [fr]` renders and masters `quick-go-to/quick-go-to-<lang>-reel.mp4`.

## Text

- Every word is in `quick-go-to/text/<lang>.json`. The end card's words come from `full/text/<lang>.json`, unless the reel's own file changes one. The French says "tu".
- `typed` repeats what the recording types, as pills above the phone: change both together.
- Each text must stay fully visible for 1 s per 3 words, and 1.5 s at least. The build stops with the text's name when it doesn't.

## What it may claim

- "Two letters of the book are enough": the book is then in the first 5 suggestions, for all 66 books in English and French. It is not always first (`jo` lists Joshua before John), and it is not true of any two letters: `jh` does not find Joshua.
- "Every language you install works": the app knows the book names in the language of every installed Bible, for typing and for the scanner.
- Never promise typos: `romnas 8 28` finds nothing.

Check a new spelling in the app before recording it.

## Recordings

`quick-go-to/goto-en.mp4` and `goto-fr.mp4`, 12 s each (1080 × 2444, 60 fps), made on an emulator with the status bar in demo mode, a clean profile, and an English, a French and a Malagasy Bible installed. They hold one capture of the app per key, laid out so that each spelling takes 0.48 s to type (`cut.sh` stretches that to one beat), then the live recording of the landing. Both have the same times.

| | Hebrews 11:1 | John 3:16 |
| --- | --- | --- |
| English | `hebrews 11:1`, `he 11 1`, `hw 11 1`, `hw111` | `john 3 16`, `jean 3 16`, `jaona 3 16` |
| French | `hebreux 11:1`, `he 11 1`, `hx 11 1`, `hx111` | the same |

The French uses `hx` because "Hébreux" has no "w". The scanned page is the full tour's (`full/shots/page.mp4` and `page-fr.mp4`).

## Music

`assets/music/nastelbom-cinematic-cinematic-theme-617072.mp3`, "Cinematic Theme" by nastelbom (Pixabay), 105 BPM. It starts at 70.637 s: it goes quiet just before the ink wipe, and its full band comes back on it, at 5.71 s in the reel. Check on its page whether it is registered for Content ID before publishing.

`page-flip`, `pop` and `chime` are CC BY: put their credits (`assets/sfx/CREDITS.md`) in the post caption.
