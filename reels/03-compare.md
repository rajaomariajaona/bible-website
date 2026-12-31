# Reel 3: Compare

Sometimes the version you read doesn't really speak to you, and another one does. No voiceover: music, sound effects and text, in English and French. 35.7 s. The timeline and the reasons behind it are in [the design](../docs/superpowers/specs/2026-12-31-compare-reel-design.md).

## Build it

With EffectCraft open on `reels.ecproj` and its control port on (`effectcraft --control 9877 reels/reels.ecproj`):

1. `compare/build.sh [fr]` cuts the recording to the beat (`cut.sh`) and builds the `Compare reel` comp, or `Compare reel (fr)` (`build.js`). Both count in beats of the music and use the same ones, so change both.
2. Save the project.
3. `compare/render.sh [fr]` renders and masters `compare/compare-<lang>-reel.mp4`.

## Text

- Every word is in `compare/text/<lang>.json`. The end card's words come from `full/text/<lang>.json`, unless the reel's own file changes one. The French says "tu".
- Each text must stay fully visible for 1 s per 3 words, and 1.5 s at least. The build stops with the text's name when it doesn't. The verse behind the hook is not checked: it is there to fade.
- The hook's verse carries no version name: never suggest that one Bible is worse than another.

## Recordings

`compare/compare-en.mp4` and `compare-fr.mp4`, one take each on an emulator (1080 × 2444, 60 fps, status bar in demo mode, a clean profile), with KJV, BSB, Louis Segond 1910 and the Malagasy Bible installed: hold Philippians 4:6, scroll the list of versions and back, tap BSB, scroll through the chapter. The scroll plays at its own speed: slowed down, it looks stuck. English reads KJV, French reads Louis Segond 1910. Both were made by the same script, so `cut.sh` has one table of times.

## Music

`assets/music/nastelbom-ambient-cinematic-647417.mp3`, "Ambient Cinematic" by nastelbom (Pixabay), 131 BPM. It starts at 23.84 s, so its full band comes in at 5.5 s in the reel, on the ink wipe. Check on its page whether it is registered for Content ID before publishing.

`page-flip`, `pop` and `chime` are CC BY: put their credits (`assets/sfx/CREDITS.md`) in the post caption.
