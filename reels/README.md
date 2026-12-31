# Reels plan

A series of short vertical feature reels for the Bible app, in English and French. Each reel starts from a real frustration, turns, then shows the app solving it, and ends on the same brand card.

Built in EffectCraft from screen captures of the real app, with music, sound effects and text. **No voiceover anymore** (decided 2026-12-30): only the first version of Reel 1 has one. The plan of Reel 5 still describes a voice: rework it before building it, like [Reel 2](02-quick-go-to.md).

## Rules (same as the site)

- Every claim is a shipped feature (`PRODUCT.md`, "Capabilities and Constraints") or stated in the legal docs.
- No testimonials, ratings, download counts, "#1", "best", "most popular".
- Never show, name or imitate another Bible app. The "pain" part is built from kinetic type and a generic, blurred page, never a recording of a competitor.
- Never name or show the app's source repo.
- Captures show only public-domain text (KJV, Louis Segond 1910, Berean Standard Bible) and a clean profile: no personal notes, highlights or account.

## Format

| Item | Value |
| --- | --- |
| Composition | 1080 × 1920, 9:16, 30 fps (60 fps if the captures are 60) |
| Length | 25–37 s each |
| Export | H.264 MP4, high bitrate (~16 Mbit/s), AAC audio |
| Safe zone | Keep text out of the top ~250 px, bottom ~380 px and right ~120 px (platform UI covers them) |
| Captions | Burned in, they carry the story. Each stays fully visible 1 s per 3 words, and 1.5 s at least |
| Platforms | Instagram Reels, TikTok, YouTube Shorts, Facebook Reels (same file) |

## Brand kit

- Colors (from `src/styles/global.css`):
  - paper `#FFF9FA`
  - wine `#7F0032`
  - wine soft `#9F3650`
  - terracotta `#CC5B36`
  - peach `#FFC4AD`
  - peach pale `#FFE5D8`
  - ink `#230008`
  - ink muted `#524D4E`
- Fonts: Bricolage Grotesque (display: hooks, titles), DM Sans (captions, small text). Both are free (Google Fonts / Fontsource); install them locally for EffectCraft.
- Logo: `public/logo.svg`.
- Name: "Bible", shown as "Bible, by Tout est accompli".
- Phone mockup: use the site's phone in every reel, never full-bleed, so the reels look like the site. The files are in `assets/`:
  - `assets/phone-skin.webp` (778 × 1622): the phone straight on, with a transparent screen hole: the flat mockup. Put the capture on a layer under the skin, in the screen hole: insets top 2.28%, left 5.4%, width 88.69%, height 95.44%, corners rounded about 9% / 4%. Then draw the camera pill on top: an ink (`#230008`) rounded rectangle at left 36.89%, top 3.64%, width 25.71%, height 3.39%. These are the values the site uses (`Shot.astro`).
  - `assets/phone.glb`: the 3D model behind the site's WebGL phone (wine body, rose-gold camera ring, lighting baked into one texture on its second UV set). EffectCraft imports `.gltf`, `.glb`, `.obj`, `.stl` and `.fbx` as 3D model layers, but it reads only the first UV set, so it shows this file's texture scrambled.
  - `assets/phone-effectcraft.glb`: the same model with the baked UV set moved first. **Use this one in EffectCraft**, through `phone.js`: it builds the model, plus the capture (1080 × 2444) on a 3D layer parented to it, sitting on the screen. A model layer keeps its file's materials, so the capture can't go on the model's own `Screen` material. The phone is defined only there: a change reaches each reel at its next build.
  - The skin is 1622 px tall: keep the flat phone at most about that height in the 1920 px frame, or it softens.
- Pain look: ink background `#230008`, muted, slightly desaturated, fast cuts.
- Payoff look: paper background `#FFF9FA`, calm, the real app.
- The turn: an ink-wipe / brush mask from ink to paper (echoes the site's page turns and the highlight brush).

## Projects

Each reel has its own EffectCraft project, `<reel>/<reel>.ecproj`, with one composition per language. It is built from nothing by `<reel>/build.sh`, without opening EffectCraft, and it is not in git.

- `make_project.py` makes the project: the reel's media, the logo, `phone.js` (the shared phone), then the reel's `build.js` for each language. When a step fails, it says why and keeps the previous project.
- Open the project in EffectCraft to look or to try something, but put lasting changes in the scripts: the next build replaces the project. Close it before building, then open it again.
- A new reel needs a folder with `build.sh`, `build.js` and `text/<lang>.json`: copy the closest one.
- Before 2026-12-31, all reels were in one `reels.ecproj`: it is in the git history.

## Structure of every reel

| Beat | Time | Look | Content |
| --- | --- | --- | --- |
| Hook | 0–3 s | ink | The frustration in one line of big type, moving |
| Pain | 3–8 s | ink | Make it worse: repetition, fast cuts, "back, back, back" |
| Turn | 8–10 s | wipe | The question, e.g. "What if your Bible had tabs?" |
| Payoff | 10–19 s | paper | Real capture of the app doing it, with captions |
| End card | 19–31 s | paper | Logo, name, facts, CTA (shared across all reels) |

## Capturing the app

### Phone setup (once per session)

1. Use a clean install or a clean profile. Install KJV, plus Louis Segond 1910 for reels that need a second version.
2. Theme: Classic, light (matches the paper look). Default font size, or one step bigger so text reads on a phone feed.
3. Turn on Do Not Disturb.
4. Clean status bar with Android demo mode:

   ```bash
   adb shell settings put global sysui_demo_allowed 1
   adb shell am broadcast -a com.android.systemui.demo -e command enter
   adb shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 0900
   adb shell am broadcast -a com.android.systemui.demo -e command battery -e level 100 -e plugged false
   adb shell am broadcast -a com.android.systemui.demo -e command network -e wifi show -e level 4
   adb shell am broadcast -a com.android.systemui.demo -e command notifications -e visible false
   # when done:
   adb shell am broadcast -a com.android.systemui.demo -e command exit
   ```

5. Touch dots are optional: `adb shell settings put system show_touches 1` (set it back to `0` after). If you use them, use them in every reel.

### Recording

```bash
scrcpy --no-audio --max-fps=60 --video-bit-rate=16M --record=tabs-01.mp4
```

- Record either one long take with a 2 s pause between beats (the pauses are the cut points), or one short clip per shot. Timing is decided in the edit, not on the phone.
- Move slowly and deliberately: pause about 0.5 s before and after each tap.
- Do each shot 3 times and keep the best take.
- The phone records at its own ratio (often 20:9). In EffectCraft it goes in the phone mockup's screen hole (see Brand kit): scale it to fill the hole and crop the overflow.

## Sound

- Music: a royalty-free track, with the cuts on its beat and its drop on the ink wipe. Credit it, and check whether it is registered for Content ID.
- Sound effects: the ones in `assets/sfx/`, each on something that moves on screen.
- Master to -14 LUFS, -1.5 dBTP.

## Reels

- [Reel 0: Full tour](00-full.md) (no voiceover: music, sound effects and text)
- [Reel 1: Tabs](01-tabs.md)
- [Reel 1, music version](01-tabs-music.md) (no voiceover, English and French)
- [Reel 2: Quick go-to](02-quick-go-to.md) (no voiceover, English and French)
- [Reel 3: Compare](03-compare.md) (no voiceover, English and French)
- [Reel 4: Highlights](04-highlights.md) (no voiceover, English and French)
- [Reel 5: Offline Bibles](05-offline-bibles.md)

Each file has the shots to record and the timeline. The end card below is shared by all of them.

---

## End card (all reels)

- Paper background. Logo animates in (a short brush reveal), then the text.
- Text:
  - **Bible**
  - by Tout est accompli
  - Free · No account · No ads · Reads offline
  - Early access on Google Play, with the button "Send us a message to join"
  - Android only for now
- No download, site address or "Link in bio". The words are in `full/text/<lang>.json`.
- Keep it identical across all reels. Build it once as a nested composition and reuse it.

## Post caption template

```
<one-line hook, same as the reel's hook>

<one sentence about the feature, from the site copy>

Bible, by Tout est accompli. Free, no account, no ads, reads offline.
Early access on Google Play: send us a message to join. Android only for now.

#Bible #BibleApp #BibleStudy #ReadTheBible #Android
```

- Add the credits of the music and of the CC BY sounds (`assets/sfx/CREDITS.md`).

## Production order

1. Build the end card and the ink-wipe transition once (nested compositions).
2. Do Reel 1 (Tabs) end to end, including the sound and the export. Check it on a phone in the real Reels feed (safe zones, caption size, loudness).
3. Fix the template from what you learn, then make Reels 2–6 from it.
4. Post about 2 a week. Tabs first: it's the clearest "why this app".

## Checklist per reel

- [ ] Every claim matches `PRODUCT.md`
- [ ] No other app shown, named or imitated
- [ ] Clean status bar, no personal data in the capture
- [ ] Text inside the safe zone
- [ ] Watched once with sound off: still makes sense
- [ ] End card identical to the others
