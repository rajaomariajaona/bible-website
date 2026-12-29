# Tabs reel without a voiceover: design

## Intent

A second version of the Tabs reel with only music, sound effects and text, in English and French, in the same family as the full tour. It must make sense on mute, and everyone must have time to read every text.

- **Goals:** the same story as the voiced reel (losing your place, then tabs that keep it), cuts on the beat, an English and a French video.
- **Not goals:** changing the voiced reel or the full tour.
- **Failure would be:** a text that leaves before it is read.

## Approaches

- **Mute the voiced reel:** fastest, but its pauses were made for the voice.
- **Re-cut to the music (picked by the publisher):** all timings are redone and the text is shortened.
- **Only the tab switch, about 10 s:** punchy, but loses the problem and the build-up.

## Decided by the publisher

- Music: `hitslab-upbeat-upbeat-music-300654.mp3`.
- English and French versions.
- The end card asks people to join the Google Play early access, as in the full tour. No "Link in bio", no site address.
- Every text must be readable.
- The hook asks two questions: do you read several books at the same time, and is it hard to find your way around? In French it says "tu".

## Reading rule

- A text stays fully visible for at least 1 s per 3 words, and never less than 1.5 s. Fade-in and fade-out don't count. Short facts on the end card build up one by one: the last one still gets 1 s per 3 words.
- The French text sets the slot when it is longer. Both languages share one timing.
- One caption at a time, 2 lines at most (the hook's two questions stack, the second arriving once the first has been read), inside the safe zone, never smaller than 44 px on the 1080 px wide frame.
- The build stops with an error when a caption breaks the time rule.

## Music

125 BPM: a beat every 0.48 s. Start the track at 59.58 s, in its soft part: the full band comes back at 65.34 s, which is 5.76 s into the reel, where the ink wipe goes. (The track's own intro lasts only 3.9 s, too short to read both questions.) From that start a beat falls at 0, 0.48, 0.96 s, and so on. The music stays full until 36 s into the reel. Fade out over the last 1.5 s. It is loud (-9.9 LUFS, peaks at +1.5 dBFS): start near -9 dB, then master to -14 LUFS, -1.5 dBTP like the other reels.

Check on the track's page whether it is registered for Content ID before publishing.

## Timeline: 30.2 s

| Time | Visual | English | French |
| --- | --- | --- | --- |
| 0-5.76 s | Ink, a 3D open Bible: one page turns, then another | Reading several books at once? | Tu lis plusieurs livres en même temps ? |
| from 2.40 s | The pages riffle forward and back, never stopping at the right place | Hard to find your place again? | Et c’est difficile de s’y retrouver ? |
| 5.76-8.64 s | Wipe to paper as the full band comes back | What if your Bible had tabs? | Et si ta Bible avait des onglets ? |
| 8.64-11.52 s | The phone comes in, Genesis 1 | Genesis in one. | La Genèse dans un onglet. |
| 11.52-13.92 s | Psalm 23 | A Psalm in another. | Un psaume dans un autre. |
| 13.92-16.80 s | John 3 | Your French Bible in a third. | Ta Bible anglaise dans un troisième. |
| 16.80-20.64 s | Zoom on the tabs, two taps | Each tab has its own version. | Chaque onglet a sa propre version. |
| 20.64-24.48 s | End card: logo, name, facts one by one | as in the full tour | as in the full tour |
| 24.48-30.24 s | Early access, then the button | as in the full tour | as in the full tour, but the button says "Écris-nous pour participer" |

The end card reuses the words in `reels/full/text/<lang>.json`, except the French button, which says "tu" like the rest of this reel. Its "Android only for now" line grows from 36 to 44 px.

## Footage

New recordings in both languages, with a clean profile, so that every tab shows its own version. English: Genesis 1 (KJV), Psalm 23 (BSB), John 3 (LSG). French: Genèse 1 (LSG), Psaume 23 (KJV), John 3 (BSB). Then back to the second tab and the first.

## Left to the builder

- The files go in `reels/tabs-music/`, built like `reels/full/`: one build script, one text file per language, one composition per language.
- The music is copied into `reels/assets/music/`.
- Sound effects are the ones in `reels/assets/sfx/`, each matching something that moves on screen.

## Check

Watch both videos on mute, on a phone, and read every text once at a normal pace. Then check that the cuts land on the beat.
