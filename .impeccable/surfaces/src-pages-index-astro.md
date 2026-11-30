---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/fr/index.astro"]
---

Scope: `/` (en) and `/fr/` landing page. Mode: Persuade. Audience: anyone worldwide reading the Bible on Android; job: understand the app's distinct tools and install the APK directly.

## Direction contract
THESIS: The app itself is the presentation. The page is a deck of full-screen pages turned one at a time with an ink wipe; one real phone, in 3D, stays on screen through every turn (it steps aside only for the Psalm interlude, which owns its page), takes a pose per page, and its screen shows the real app at each feature. This replaces the category's split hero with a row of icon cards.
OWN-WORLD (as built, see DESIGN.md):
- Light paper (#FFF9FA) and blush (#FFEEF2) ground, cut by three dark pages: wine (#7F0032) for the Psalm interlude and privacy, ink (#230008) for download.
- Wine with paper text is the one filled action (inverted to paper on ink). Peach #FFC4AD is the highlight brush on light grounds, wine-soft #9F3650 on dark. Terracotta only for the fact dots.
- Type: Bricolage Grotesque (self-hosted) for big claims, DM Sans (the app's face) for reading.
- Brush strokes behind headings echo the highlight brush.
STORY: A verse first, then Bible and its promise (free, no account, offline). Then tabs and Quick go-to (rare elsewhere), the brush highlights, a Psalm, study tools, offline Bibles, styles, daily verse, privacy and sync. Then they download.
FIRST VIEWPORT:
- Left 6/12: John 3:16 as display type, then "Bible" with "by Tout est accompli", a one-line pitch, the Download button, and the facts line.
- Right: the 3D phone, tilted, showing the reader with highlights, over the blush ground.
- Each wheel notch, key or swipe turns one page; the phone moves to that page's pose and its screen swaps to the page's screenshots. A chapter rail at the right edge shows and jumps between pages.
FORM: user-pinned "3D phone tour" as a paged deck (deck.ts + three.js + GSAP), user-chosen over scroll-scrubbed animation; ink-wipe page turns, per-page phone poses, chapter rail, self-typing Quick go-to demo. Phones and reduced motion get CSS scroll-snap pages. The user declined the roll's hand. seed:045369609da8de79
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and the detector run.

Constraints: no third-party requests (gsap/three are bundled from npm). There is a no-WebGL / reduced-motion fallback: static screenshots inline with the copy. Real screenshots only, no fake proof.
Unresolved: none.
