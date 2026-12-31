# Highlights reel: plan

**Goal:** build Reel 4 in English and French. **Spec:** `docs/superpowers/specs/2026-12-31-highlights-reel-design.md`.

**Architecture:** `reels/highlights/`, same shape as `reels/compare/`: `cut.sh`, `build.js`, `build.sh`, `render.sh`, `text/<lang>.json`, all counting in beats.

**Constraints:** those of the quick go-to plan. A few sample highlights are added to the clean profile, so the Library has something to filter.

**Review focus:** the colour filter must keep only the yellow verses; the tap dots must land on what they tap in both languages; the hook's verse must be the one found at the end; no dark or empty screen between two shots.

- [x] Task 1: back up the app's data, record both languages, put the data back
- [x] Task 2: `cut.sh`, checked with a contact sheet
- [x] Task 3: texts and `build.js`, frames of every shot in both languages
- [x] Task 4: render both, -14 LUFS, then rewrite `04-highlights.md` and its links
