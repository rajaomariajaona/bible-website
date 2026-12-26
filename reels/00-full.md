# Reel 0: Full tour

The whole app in one reel. **No voiceover:** only music, sound effects and text on screen.

**Hook:** curiosity, not a problem: "Your Bible can do this?" **Payoff:** nine features, one after the other, are the answer.

## What changes from the other reels

- No pain part: one short hook, and the app is on screen by 3 s.
- The text carries the story, so the reel must make sense on mute.
- One idea per card, 5 words or fewer. Each card holds still for at least 1.2 s after it lands.
- One card on screen at a time, always in the same place above the phone.
- The music drives the edit: cuts land on its beats. Every sound effect matches something that moves on screen.
- The end card has the look of the other reels, but is shorter because nobody speaks, and it has one call to action: join the early access on Google Play by sending a message. No download, site address or "Link in bio", on screen or in the post caption.

## Build it

With EffectCraft open on `reels.ecproj` and its control port on (`effectcraft --control 9877 reels/reels.ecproj`):

1. `full/build.sh` cuts the recordings to the beat (`full/cut.sh`, into `full/screen-en.mp4`) and builds the `Full reel` comp (`full/build.js`).
2. Save the project.
3. `full/render.sh` renders and masters `full/full-en-reel.mp4` (about 5 minutes).

`cut.sh` holds the table of shots: when each one plays, and which part of which recording. `build.js` uses the same times for the captions, taps and sounds, so change both.

## Shots

All in `full/shots/`, recorded on an emulator (1080 × 2444, status bar in demo mode) with `adb shell screenrecord`, then converted to a steady 60 fps.

| File | What happens |
| --- | --- |
| `tabs.mp4` | The end of `tabs/tabs.mp4`: tap `Ps 23`, then `Gen 1` |
| `goto.mp4` | Type `1p57`, tap 1 Peter 5:7 |
| `scan.mp4`, `page.mp4` | Tap the camera button; then the page is read, tap `Romans 8:28`, open it |
| `brush.mp4` | Select Romans 8:28, open the colours, tap yellow |
| `split.mp4` | Open Louis Segond 1910 under John 1 (KJV), scroll both |
| `search.mp4` | Type `be still and know`, tap the suggestion, Psalm 46:10 is found |
| `offline.mp4` | Turn airplane mode on, back to John 15, scroll |
| `daily.png`, `light.png`, `dark.png`, `crayon.png` | Stills: the daily verse, and Psalm 23 in the three looks |

An emulator's camera can't see a real page, so the scan reads `scan-page.jpg` through the scanner's "Choose a picture". The text on that page is our own, and the references are found by the app itself. The edit cuts from the camera button to the page.

The highlights are samples made for the recording.

## Text and languages

Every word on screen is in `full/text/<language>.json`, never in the build script or in this plan. The timeline names the keys. English and French exist, with the same keys.

- `build.sh fr` and `render.sh fr` read `fr.json` and make a separate `Full reel (fr)` comp. Timing, layout and sounds are shared.
- Each entry of a caption's list is one line on screen, so each language chooses its own line breaks. French runs longer: keep a line under about 20 characters, 2 lines at most. The build shrinks a line that is still too wide.
- `hook.underline` is the word the brush underlines. It must appear in `hook.lines`; its place is measured from the text, not fixed.
- A `<name>-fr` recording in `full/shots/` replaces `<name>` for `cut.sh fr`. The French ones show the app in French with Louis Segond 1910: the tabs are Genèse 1, Psaumes 23 and Matthew 5 (KJV), the search is `sachez que je suis Dieu` (Psaumes 46:11), run with Enter because the app's suggestion writes "dieu", and the scanned page is `scan-page-fr.jpg`.
- `cut.sh` has one table of times for every language, so record a new language with the same pauses between taps as the English clips.

## Timeline

48.5 s. Each feature gets 3 to 5.5 s, so people can read the caption and then follow the phone. The strongest features come first, for people who leave early.

| Time | Visual | Text key | Sound |
| --- | --- | --- | --- |
| 0–2 s | Ink. The words land in big type, the brush underlines `hook.underline` | `hook` | `tick` on each line, `marker` on the underline |
| 2–3 s | Ink-wipe to paper, on the music's drop at 2 s, and the phone swings in | | `whoosh` |
| 2.6–7.5 s | `tabs`: `Ps 23` at 4.5 s, `Gen 1` at 6 s | `captions.switch` | `tap` on each tab |
| 7.5–11.5 s | `goto`: typing from 8.25 s, the verse at 10.25 s | `captions.goto` | `tick` on each key, `tap` on the suggestion, `pop` on landing |
| 11.5–17 s | `scan`: tap the camera, the boxes appear at 13 s, tap one, the verse opens at 15.5 s. From 14 to 16 s the whole phone moves up, over the caption's place, to show the reference found at the bottom of the app, with an outline around it | `captions.scan` | `tap` on each step, `pop` as the boxes appear |
| 17–20.5 s | `brush`: highlighted at 19 s | `captions.brush` | `tap` on each step, `marker` on the highlight |
| 20.5–24.5 s | `split`, the whole phone, a little to the right: open at 21 s, then both versions scroll. On the left, a label and an arrow for each version, and an outline around the compared one | `captions.split`, `split.main`, `split.compared` | `tap`, `page-flip` as the second version opens, `pop` on each label |
| 24.5–29 s | `search`: the verse is found at 26.75 s | `captions.search` | `tick` on the keys, `tap` on the suggestion |
| 29–32 s | `daily`, the whole phone | `captions.daily` | `whoosh` on the zoom out, `page-flip` |
| 32–36 s | `styles`: light, dark at 33 s, Crayon at 34.5 s | `captions.styles` | `tick` on each cut |
| 36–40.5 s | `offline`: airplane mode at 37 s, then reading | `captions.offline` | `whoosh` on the zoom in, `tap` on airplane mode |
| 40.5–44 s | End card: logo, name, then the facts one by one | `endCard` | `whoosh` as the phone leaves, `pop` on the logo and each fact |
| 44–48.5 s | End card: the facts give way to the early access line, in big type. At 45 s `endCard.action` lands under it as a button, and pulses on the beat | `endCard.earlyAccess`, `endCard.action`, `endCard.platform` | `pop` on the line, `chime` on the button |

## Music

- Track: `assets/music/jonasblakewood-positive-positive-music-300530.mp3`, "Positive" by jonasblakewood ([Pixabay](https://pixabay.com/music/upbeat-positive-positive-music-300530/), 2 min 29 s, 120 BPM). Check on its page whether it is registered for Content ID before publishing.
- **Start it at 78.15 s.** A soft part ends at 80.15 s, where the full band comes back: that hit lands at 2 s in the reel, on the ink wipe. It then stays full for 64 s. (The same hit at 16.15 s is followed by only 32 s of full music, too short for this reel.)
- From that start, a beat falls on every half second (0, 0.5, 1 s…), and a bar lasts 2 s. Keep every cut on a half second.
- The track is quiet, then loud, by itself: no filter or volume change on the hook.
- It is mastered very loud (−8.2 LUFS, with peaks above 0 dBFS). Start at −10 dB for the whole reel, to leave room for the sound effects.
- Fade out from 47 s to 48.5 s.

## Sound effects

- Every sound is already in `assets/sfx/`: `tick`, `tap`, `pop`, `page-flip`, `marker`, `whoosh`, `chime`.
- Start from the levels in `tabs/build.js`, then adjust by ear: each one must be heard over the music, but never louder than the wipe's `whoosh`.
- Vary the level of repeated sounds by 1–2 dB so the ticks don't sound like a machine.
- `page-flip`, `pop` and `chime` are CC BY: put their credits (`assets/sfx/CREDITS.md`) in the post caption.
- Master to −14 LUFS, −1.5 dBTP like the other reels (`tabs/render.sh`).

## Edit notes

- The phone's top edge stays in place from 3 s to 40.5 s, except in `scan`. It is large, cropped by the bottom of the frame, so the app's text can be read; it zooms out to the whole phone for `split`, `daily` and `styles`.
- Check it twice on a phone: once on mute, where every card must be readable, and once with the screen out of sight, where no sound should feel random.
- To make it shorter, drop `daily` first.

Shared parts (format, brand kit, capture setup, end card, checklist): see [README.md](README.md). Its voiceover section, with the voice levels, doesn't apply here.
