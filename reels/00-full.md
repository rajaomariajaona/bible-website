# Reel 0: Full tour

The whole app in one reel. **No voiceover:** only music, sound effects and text on screen.

**Hook:** curiosity, not a problem: "Your Bible can do this?" **Payoff:** nine features, one after the other, are the answer.

## What changes from the other reels

- No pain part: one short hook, and the app is on screen by 3 s.
- The text carries the story, so the reel must make sense on mute.
- One idea per card, 5 words or fewer. Each card holds still for at least 1.2 s after it lands.
- One card on screen at a time, always in the same place above the phone. The chips, such as `1p57`, are the only exception.
- The music drives the edit: cuts land on its beats. Every sound effect matches something that moves on screen.
- The end card looks the same as in the other reels, but is shorter because nobody speaks.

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
| `daily` | New: `full/daily.mp4` | Open the daily verse page (hold 2 s) |
| `styles` | New: `full/styles.mp4` | The same chapter in Classic light, Classic dark, then Crayon (hold 2 s on each) |

`library` needs a few sample bookmarks, notes and highlights. Make them for the recording: never show personal ones.

## Timeline

About 30 s. The strongest features come first, for people who leave early.

| Time | Visual | On-screen text | Sound |
| --- | --- | --- | --- |
| 0–2 s | Ink. The words land in big type, the brush underlines "this" | Your Bible can do this? | `tick` on the text, `marker` on the underline |
| 2–3 s | Ink-wipe to paper, starting on the music's drop at 2 s, and the phone swings in | | `whoosh` |
| 3–6 s | `switch`, zoomed onto the tab strip | Tabs that keep your place. | `tap` on each tab |
| 6–9.5 s | `goto`, with the `1p57` chip | Type it. You're there. | `tick` on each key, `tap` on the suggestion, `pop` on landing |
| 9.5–12 s | `brush`, the stroke slowed down a little | Highlight like on paper. | `marker`, along the stroke |
| 12–14.5 s | `scroll` | Two versions, side by side. | `page-flip` as the capture changes |
| 14.5–17 s | `search`, with the `be still` chip | Search every word. | `tick` on each key, `tap` on the result |
| 17–19 s | `library` | All in your Library. | `pop` |
| 19–21 s | `daily` | A verse for every day. | `pop` |
| 21–23.5 s | `styles`: light, then dark at 21.5 s and Crayon at 22.5 s | Make it yours. | `tick` on each cut |
| 23.5–25.5 s | `offline` | Read it offline. | `tap` on airplane mode |
| 25.5–30 s | End card: logo, name, the facts one by one, then the "Link in bio" line grows | End card text, see [README.md](README.md) | `whoosh` as the phone leaves, `pop` on the logo and each fact, `chime` on "Link in bio" |

## Music

- Track: `assets/music/jonasblakewood-positive-positive-music-300530.mp3`, "Positive" by jonasblakewood ([Pixabay](https://pixabay.com/music/upbeat-positive-positive-music-300530/), 2 min 29 s, 120 BPM). Check on its page whether it is registered for Content ID before publishing.
- **Start it at 14.15 s.** Its soft intro ends at 16.15 s, where the full band comes in: that hit lands at 2 s in the reel, on the ink wipe. It then stays full until the end of the reel.
- From that start, a beat falls on every half second (0, 0.5, 1 s…), and a bar lasts 2 s. Keep every cut on a half second.
- The track is quiet, then loud, by itself: no filter or volume change on the hook.
- It is mastered very loud (−8.2 LUFS, with peaks above 0 dBFS). Start at −10 dB for the whole reel, to leave room for the sound effects.
- Fade out from 28.5 s to 30 s.

## Sound effects

- Every sound is already in `assets/sfx/`: `tick`, `tap`, `pop`, `page-flip`, `marker`, `whoosh`, `chime`.
- Start from the levels in `tabs/build.js`, then adjust by ear: each one must be heard over the music, but never louder than the wipe's `whoosh`.
- Vary the level of repeated sounds by 1–2 dB so the ticks don't sound like a machine.
- `page-flip`, `pop` and `chime` are CC BY: put their credits (`assets/sfx/CREDITS.md`) in the post caption.
- Master to −14 LUFS, −1.5 dBTP like the other reels (`tabs/render.sh`).

## Edit notes

- Reuse the wipe, tap dots, chips and end card from `tabs/build.js` and `quick-go-to/build.js`.
- Keep the phone in place from 3 s to 25.5 s. Only the capture changes, plus one zoom each for `switch` and `goto`.
- Check it twice on a phone: once on mute, where every card must be readable, and once with the screen out of sight, where no sound should feel random.
- To make it shorter, drop `library` and `daily` first.

Shared parts (format, brand kit, capture setup, end card, checklist): see [README.md](README.md). Its voiceover section, with the voice levels, doesn't apply here.
