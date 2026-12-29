# Reels plan

A series of short vertical feature reels for the Bible app, in English. Each reel starts from a real frustration, turns, then shows the app solving it, and ends on the same brand card.

Built in EffectCraft from manual screen captures of the real app, with an AI-generated voiceover.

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
| Length | 25–32 s each |
| Export | H.264 MP4, high bitrate (~16 Mbit/s), AAC audio |
| Safe zone | Keep text out of the top ~250 px, bottom ~380 px and right ~120 px (platform UI covers them) |
| Captions | Burned in, every spoken line. Many people watch muted |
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
  - `assets/phone-skin.webp` (778 × 1622): the phone straight on, with a transparent screen hole: the flat mockup (`Phone` comp in `reels.ecproj`). Put the capture on a layer under the skin, in the screen hole: insets top 2.28%, left 5.4%, width 88.69%, height 95.44%, corners rounded about 9% / 4%. Then draw the camera pill on top: an ink (`#230008`) rounded rectangle at left 36.89%, top 3.64%, width 25.71%, height 3.39%. These are the values the site uses (`Shot.astro`).
  - `assets/phone.glb`: the 3D model behind the site's WebGL phone (wine body, rose-gold camera ring, lighting baked into one texture on its second UV set). EffectCraft imports `.gltf`, `.glb`, `.obj`, `.stl` and `.fbx` as 3D model layers, but it reads only the first UV set, so it shows this file's texture scrambled.
  - `assets/phone-effectcraft.glb`: the same model with the baked UV set moved first. **Use this one in EffectCraft.** It is the `Phone 3D` comp in `reels.ecproj`: the model, plus the `Screen 3D` comp (the capture, 1080 × 2444) on a 3D layer parented to it, sitting on the screen. A model layer keeps its file's materials, so the capture can't go on the model's own `Screen` material. Animate the model inside a reel's own copy of `Phone 3D` (as `Phone 3D · Tabs`), and keep the generic one untouched.
  - The skin is 1622 px tall: keep the flat phone at most about that height in the 1920 px frame, or it softens.
- Pain look: ink background `#230008`, muted, slightly desaturated, fast cuts.
- Payoff look: paper background `#FFF9FA`, calm, the real app.
- The turn: an ink-wipe / brush mask from ink to paper (echoes the site's page turns and the highlight brush).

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

## Voiceover

- Generated with your own AI voice. Use one voice for the whole series: warm, calm, not salesy.
- About 2.5 words per second. The scripts below fit their timings at that pace.
- Generate the whole script as one file (`tabs-vo.wav`, …) and cut it at the gaps between sentences in the edit.
- Music: one soft, royalty-free track under all reels, ducked under the voice (about −18 dB under speech).
- Mix the voice to about −14 LUFS for social.

## Reels

- [Reel 0: Full tour](00-full.md) (no voiceover: music, sound effects and text)
- [Reel 1: Tabs](01-tabs.md)
- [Reel 1, music version](01-tabs-music.md) (no voiceover, English and French)
- [Reel 2: Quick go-to](02-quick-go-to.md)
- [Reel 3: Study deeper](03-study-deeper.md)
- [Reel 4: Highlights](04-highlights.md)
- [Reel 5: Offline Bibles](05-offline-bibles.md)

Each file has the shots to record and the timeline. The end card below is shared by all of them.

---

## End card (all reels)

- Paper background. Logo animates in (a short brush reveal), then the text.
- Text:
  - **Bible**
  - by Tout est accompli
  - Free · No account · No ads · Reads offline
  - Android only for now (7.0+) · Link in bio
  - bible.tout-est-accompli.site (small, under the CTA, for people who watch without opening the profile)
- Voice: "We built a Bible app with you in mind, to help you enjoy reading the Word. Free, no account, no ads. Available on Android for now: tap the link in our bio." (about 12 s, so the end card runs 19–31 s; the last 4 s are the call to action) The publisher's name is on screen only, never spoken.
- Keep it identical across all reels. Build it once as a nested composition and reuse it.

## Post caption template

```
<one-line hook, same as the reel's hook>

<one sentence about the feature, from the site copy>

Bible, by Tout est accompli. Free, no account, no ads, reads offline.
Android 7.0+. Download: link in bio.

#Bible #BibleApp #BibleStudy #ReadTheBible #Android
```

- Link in bio: https://bible.tout-est-accompli.site/
- Downloads are a direct APK (outside the Play Store). Say so in a pinned comment: "Direct download from our site. Android asks once to allow installing apps."

## Production order

1. Build the end card and the ink-wipe transition once (nested compositions).
2. Do Reel 1 (Tabs) end to end, including the voice and the export. Check it on a phone in the real Reels feed (safe zones, caption size, loudness).
3. Fix the template from what you learn, then make Reels 2–6 from it.
4. Post about 2 a week. Tabs first: it's the clearest "why this app".

## Checklist per reel

- [ ] Every claim matches `PRODUCT.md`
- [ ] No other app shown, named or imitated
- [ ] Clean status bar, no personal data in the capture
- [ ] Captions match the voice word for word
- [ ] Text inside the safe zone
- [ ] Watched once with sound off: still makes sense
- [ ] End card identical to the others
