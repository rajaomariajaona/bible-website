# Quick go-to reel without a voiceover: plan

**Goal:** replace the voiced Quick go-to reel with a music-only one, in English and French.

**Architecture:** same shape as `reels/tabs-music/`: `cut.sh` cuts the recordings to the beat, `build.sh` runs `build.js` in the open EffectCraft, `render.sh` renders and masters. The words are in `text/<lang>.json`.

**Spec:** `docs/superpowers/specs/2026-12-30-quick-go-to-reel-music-design.md` (timeline, words, spellings, claims).

## Constraints

- 1080 × 1920, 30 fps, 36.57 s, a beat every 0.571 s, the drop at 5.71 s (retimed to a new track on 2026-12-31). Both languages share one timing.
- Every text stays fully visible 1 s per 3 words and 1.5 s at least; the build throws when one does not.
- Text at least 44 px, inside the safe zone.
- Only public-domain Bible text, a clean profile, a clean status bar. The app's data on the emulator is backed up first and put back after.
- Nothing names the app's source repo.

## Review focus

- A spelling that finds something else in the app than in the web build: check each one on the emulator before recording.
- A French text wider than the frame: `fit` shrinks it, and the frames are checked.
- A tap dot that misses what it taps: checked frame by frame, in both languages.
- A cut that shows the emulator's fake camera scene: cut from the camera button to the page.
- `build.sh` run twice must give the same comp, without duplicate items.

## Task 1: Recordings

Create `reels/quick-go-to/goto-{en,fr}.mp4` (60 fps, 1080 × 2444), one script for both languages so they share their times.

- [x] Back up the app's data, install a clean profile, check the seven spellings in the app
- [x] Record: the four spellings of Hebrews 11:1, tap, land; then `john 3 16`, `jean 3 16`, `jaona 3 16`
- [x] Put the app's data back

## Task 2: Cut

Rewrite `reels/quick-go-to/` with `cut.sh [lang]`, which makes `quick-go-to-<lang>.mp4` at the reel's own times, from the recording and `full/shots/page[-fr].mp4`.

- [x] Check: 36.57 s for both, and a contact sheet with each spelling in its slot

## Task 3: Build

`text/{en,fr}.json`, `build.js`, `build.sh [lang]`, `render.sh [lang]`. Comps `Go-to music reel` and `Go-to music reel (fr)`. The pickers come from the voiced `build.js`, the rest from `tabs-music/build.js`.

- [x] Check: both build, twice; frames of every shot in both languages
- [x] Render both: 36.57 s, -14 LUFS, peak at most -1.5 dBTP

## Task 4: Clean up

- [x] Remove the voiced comps, `goto.mp4` and `assets/quick-go-to.flac` from the project and from git
- [x] Rewrite `reels/02-quick-go-to.md`; update the shared rules in `reels/README.md` and the paths in `.gitignore`
