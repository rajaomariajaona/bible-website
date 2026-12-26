# Reel 0: Full tour

The whole app in one reel. **No voiceover:** only music, sound effects and text on screen.

**Hook:** curiosity, not a problem: "Your Bible can do this?" **Payoff:** ten features, one after the other, are the answer.

## What changes from the other reels

- No pain part: one short hook, and the app is on screen by 3 s.
- The text carries the story, so the reel must make sense on mute.
- One idea per card, 5 words or fewer. Each card holds still for at least 1.2 s after it lands.
- One card on screen at a time, always in the same place above the phone. The chips, such as `1p57`, are the only exception.
- The music drives the edit: cuts land on its beats. Every sound effect matches something that moves on screen.
- The end card has the look of the other reels, but is shorter because nobody speaks, and it has one call to action: join the early access on Google Play by sending a message. No download, site address or "Link in bio", on screen or in the post caption.

## Shots

Already recorded:

| Cut | Source | Use |
| --- | --- | --- |
| `switch` | `tabs/tabs.mp4`, 59–62 s | Tap `Ps 23`, then `Gen 1`: each tab is where it was left |
| `goto` | `quick-go-to/goto.mp4`, 3–9 s | Type `1p57`, tap the suggestion, land on 1 Peter 5:7 |

To record, with the setup in [README.md](README.md). The takes for reels 3, 4 and 5 can be used here too, so record those first:

| Cut | Source | What to do on the phone |
| --- | --- | --- |
| `scroll` | Reel 3, `study.mp4` | Two versions side by side, scrolling together |
| `search` | Reel 3, `study.mp4` | Type `be still`, results appear, tap Psalm 46:10 |
| `brush` | Reel 4, `highlights-01.mp4` | Highlight a verse: the stroke paints across it |
| `library` | Reel 4, `highlights-03.mp4` | The Library with bookmarks, notes and highlights |
| `offline` | Reel 5, `offline-02.mp4`, then `offline-03.mp4` | Airplane mode on, then read and scroll a chapter |
| `scan` | New: `full/scan.mp4` | In Quick go-to, tap the camera button and photograph the printed page. Each reference gets a box (hold 2 s). Tap the `John 3:16` box, then the verse: it opens (hold 2 s) |
| `daily` | New: `full/daily.mp4` | Open the daily verse page (hold 2 s) |
| `styles` | New: `full/styles.mp4` | The same chapter in Classic light, Classic dark, then Crayon (hold 2 s on each) |

`scan` needs a printed page: print one yourself, with a few lines of your own text and 3 or 4 references in large type (`John 3:16`, `Psalm 23`, `Romans 8:28`). Never film a published book. Record it on a real phone, in good light, and check that every reference gets its box.

`library` needs a few sample bookmarks, notes and highlights. Make them for the recording: never show personal ones.

## Text and languages

Every word on screen is in `full/text/<language>.json`, never in the build script or in this plan. The timeline names the keys. `en.json` exists; the French version is a `fr.json` with the same keys.

- The build script takes the language and reads its file. Timing, layout and sounds are shared.
- Each entry of a caption's list is one line on screen, so each language chooses its own line breaks. French runs longer: keep a line under about 20 characters, 2 lines at most, and shrink a line that is still too wide.
- `hook.underline` is the word the brush underlines. It must appear in `hook.lines`; its place is measured from the text, not fixed.
- `chips` must match what is typed in the capture.
- French needs its own captures, with the app in French and Louis Segond 1910. Name them `<name>-fr.mp4`, next to the English ones.

## Timeline

About 33.5 s. The strongest features come first, for people who leave early.

| Time | Visual | Text key | Sound |
| --- | --- | --- | --- |
| 0–2 s | Ink. The words land in big type, the brush underlines `hook.underline` | `hook` | `tick` on the text, `marker` on the underline |
| 2–3 s | Ink-wipe to paper, starting on the music's drop at 2 s, and the phone swings in | | `whoosh` |
| 3–6 s | `switch`, zoomed onto the tab strip | `captions.switch` | `tap` on each tab |
| 6–9 s | `goto`, with its chip | `captions.goto` | `tick` on each key, `tap` on the suggestion, `pop` on landing |
| 9–12 s | `scan`: the boxes appear on the page, one tap, the verse opens. Cut the wait after the photo | `captions.scan` | `tap` on the shutter, `pop` as the boxes appear, `tap` on the box and on the verse |
| 12–14.5 s | `brush`, the stroke slowed down a little | `captions.brush` | `marker`, along the stroke |
| 14.5–17 s | `scroll` | `captions.scroll` | `page-flip` as the capture changes |
| 17–19.5 s | `search`, with its chip | `captions.search` | `tick` on each key, `tap` on the result |
| 19.5–21.5 s | `library` | `captions.library` | `pop` |
| 21.5–23.5 s | `daily` | `captions.daily` | `pop` |
| 23.5–26 s | `styles`: light, then dark at 24 s and Crayon at 25 s | `captions.styles` | `tick` on each cut |
| 26–28 s | `offline` | `captions.offline` | `tap` on airplane mode |
| 28–30 s | End card: logo, name, then the facts one by one | `endCard` | `whoosh` as the phone leaves, `pop` on the logo and each fact |
| 30–33.5 s | End card: the facts give way to the early access line, in big type. At 31 s `endCard.action` lands under it as a button, and pulses on the beat | `endCard.earlyAccess`, `endCard.action` | `pop` on the line, `chime` on the button |

## Music

- Track: `assets/music/jonasblakewood-positive-positive-music-300530.mp3`, "Positive" by jonasblakewood ([Pixabay](https://pixabay.com/music/upbeat-positive-positive-music-300530/), 2 min 29 s, 120 BPM). Check on its page whether it is registered for Content ID before publishing.
- **Start it at 14.15 s.** Its soft intro ends at 16.15 s, where the full band comes in: that hit lands at 2 s in the reel, on the ink wipe. It then stays full until the end of the reel.
- From that start, a beat falls on every half second (0, 0.5, 1 s…), and a bar lasts 2 s. Keep every cut on a half second.
- The track is quiet, then loud, by itself: no filter or volume change on the hook.
- It is mastered very loud (−8.2 LUFS, with peaks above 0 dBFS). Start at −10 dB for the whole reel, to leave room for the sound effects.
- Fade out from 32 s to 33.5 s. Don't make the reel any longer: the track drops to a quiet part there.

## Sound effects

- Every sound is already in `assets/sfx/`: `tick`, `tap`, `pop`, `page-flip`, `marker`, `whoosh`, `chime`.
- Start from the levels in `tabs/build.js`, then adjust by ear: each one must be heard over the music, but never louder than the wipe's `whoosh`.
- Vary the level of repeated sounds by 1–2 dB so the ticks don't sound like a machine.
- `page-flip`, `pop` and `chime` are CC BY: put their credits (`assets/sfx/CREDITS.md`) in the post caption.
- Master to −14 LUFS, −1.5 dBTP like the other reels (`tabs/render.sh`).

## Edit notes

- Reuse the wipe, tap dots, chips and end card from `tabs/build.js` and `quick-go-to/build.js`.
- Keep the phone in place from 3 s to 28 s. Only the capture changes, plus one zoom each for `switch`, `goto` and `scan`.
- Check it twice on a phone: once on mute, where every card must be readable, and once with the screen out of sight, where no sound should feel random.
- To make it shorter, drop `library` and `daily` first.

Shared parts (format, brand kit, capture setup, end card, checklist): see [README.md](README.md). Its voiceover section, with the voice levels, doesn't apply here.
