# Compare reel: plan

**Goal:** build Reel 3 (compare) in English and French. **Spec:** `docs/superpowers/specs/2026-12-31-compare-reel-design.md`.

**Architecture:** `reels/compare/`, same shape as `reels/quick-go-to/`: `cut.sh`, `build.js`, `build.sh`, `render.sh`, `text/<lang>.json`, all counting in beats.

**Constraints:** those of the quick go-to plan (30 fps, reading rule, safe zone, public-domain text, the emulator's data backed up and put back).

**Review focus:** both panes must be on the same verse; the sheet's texts must match the app; no version named on the ink; a French caption must not be wider than the frame; a second `build.sh` must not duplicate items.

- [x] Task 1: back up the app's data, install the fourth Bible, record both languages, put the data back
- [x] Task 2: `cut.sh`, checked with a contact sheet
- [x] Task 3: texts and `build.js`, frames of every shot in both languages
- [x] Task 4: render both, -14 LUFS, then rewrite `03-study-deeper.md` and its links
