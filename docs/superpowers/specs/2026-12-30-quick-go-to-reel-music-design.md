# Quick go-to reel without a voiceover: design

## Intent

Redo the Quick go-to reel with only music, sound effects and text, in English and French. Its message: however you write a reference, you land on the verse, and you can scan one too.

- **Goals:** show how flexible quick go-to is, make sense on mute, cuts on the beat.
- **Not goals:** changing the tabs reels or the full tour.
- **Failure would be:** a text that leaves before it is read, or a claim the app does not keep.

## Decided by the publisher

- No voiceover anymore.
- The text shows that quick go-to is as flexible as possible.
- The reel shows the scanner.
- The spellings caption says outright that the app is the flexible one, not only that you may write as you like: two letters of the book's name are enough.
- The language caption says that every language you install works, not only French.

## Approaches

- **Mute the voiced reel:** leaves gaps, and some captions show for less than a second.
- **Three different verses, as in the voiced reel:** shows speed more than flexibility.
- **One verse written many ways, then languages, then the scan (proposed):** each shot adds one kind of flexibility.

## Timeline: 36.57 s

The publisher changed the track on 2026-12-31: `nastelbom-cinematic-cinematic-theme-617072.mp3` from 70.637 s, 105 BPM, a beat every 0.571 s. It goes quiet before beat 10, where the full band comes back: that is the ink wipe. It stays full to the end. Fade out over the last 1.5 s.

| Time | Visual | English | French |
| --- | --- | --- | --- |
| 0-5.71 s | Ink. The Book, Chapter and Verse pickers pile up | Looking for a verse? / Book. Chapter. Verse. Every time. | Tu cherches un verset ? / Livre. Chapitre. Verset. À chaque fois. |
| 5.71-9.14 s | Wipe to paper | What if you could just type it? | Et si tu pouvais juste l'écrire ? |
| 9.14-16 s | One verse, four spellings, shorter each time: Hebrews 11:1 stays on top. Each one stays above the phone as a pill, once typed. Tap, land on it | Two letters of the book are enough. | Deux lettres du livre suffisent. |
| 16-20.57 s | `john 3 16`, `jean 3 16`, `jaona 3 16`: John 3:16 stays on top | Every language you install works. | Ça marche dans toutes les langues installées. |
| 20.57-26.29 s | Tap the camera in the field, the page's references light up, tap one, land | Or just scan it. | Ou scanne-le. |
| 26.29-36.57 s | End card | as in the tabs music reel | as in the tabs music reel |

Spellings: `hebrews 11:1`, `he 11 1`, `hw 11 1`, `hw111` in English; `hebreux 11:1` (no accent needed), `he 11 1`, `hx 11 1`, `hx111` in French, whose name has no "w". The two letters don't have to be the first two.

The reading rule of the tabs music reel applies (1 s per 3 words, 1.5 s at least), and the build stops when a text breaks it.

## Claims

- "Every language you install" means the language of every installed Bible: the app loads the book names of each one, for typing and for the scanner.
- "Two letters are enough" means the book is in the first 5 suggestions, for all 66 books in English and French (checked with `<2 letters> 1 1`, after the number for books like 1 Peter). It is not always first: `jo` lists Joshua before John.
- Don't say "any two letters": the first letter plus a later one finds the book in the first 5 suggestions for 328 of 335 pairs in English and 317 of 331 in French.
- Never promise typos: `romnas 8 28` and `phillipians 4 13` find nothing.
- The spellings above were checked in the app itself, with an English, a French and a Malagasy Bible installed.

## Footage

- New typing recordings in both languages, on an emulator with a clean profile and the status bar in demo mode. The old English one predates the camera button.
- The language shot needs an English, a French and a Malagasy Bible installed.
- The scan reuses `full/shots/page*.mp4`, which exists in both languages. It cuts from the camera button, in the new recording, straight to the page, because the emulator's camera shows a fake scene.

## Files

- The reel replaces the voiced one in `reels/quick-go-to/`, built like `reels/tabs-music/`: a cut, a build and a render script, and one text file per language.
- `assets/quick-go-to.flac` and the voice script go away; git keeps them.
- `02-quick-go-to.md` is rewritten. In `README.md`, the shared rules stop asking for a voice. Reels 3 to 5 get their own rewrite when their turn comes.

## Check

Watch both videos on mute, on a phone, and read every text once at a normal pace. Then check that the cuts land on the beat.
