---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/fr/index.astro"]
---

Scope: `/` (en) and `/fr/` landing page. Mode: Persuade. Audience: anyone worldwide reading the Bible on Android; job: understand the app's distinct tools and install the APK directly.

## Direction contract
THESIS: The app itself is the presentation. One real phone, in 3D, travels with the reader down the page, and its screen shows the real app at each feature. This replaces the category's split hero with a row of icon cards.
OWN-WORLD:
- Night wine ground (#131010 to #230008 to #410014), with the phone lit warm from the peach flame (#FFC4AD).
- Peach #FFC4AD with dark text is the action color (wine lacks contrast on the night ground). Wine #7F0032 and wine-soft #9F3650 carry the brush highlights. Terracotta #CC5B36 is used only for warmth and accent strokes. Teal #0081A0 is used only for links and info.
- Type: Bricolage Grotesque (self-hosted) for big claims, DM Sans (the app's face) for reading.
- Brush-stroke underlines echo the highlight brush.
STORY: First, it is free, private and works offline. Then the visitor sees tabs and Quick go-to (rare elsewhere), the beautiful brush highlights, then offline Bibles, styles, daily verse and sync. Then they download.
FIRST VIEWPORT:
- Left 5/12: "Bible" huge, "by Tout est accompli", a one-line pitch, the Download APK button, and a line with free / no account / no ads / Android 7+.
- Right 7/12: the 3D phone, tilted, showing the reader with highlights, in a soft flame glow.
- Scrolling pins the phone and turns it. Its screen swaps to each feature's screenshot as that section's copy passes.
FORM: user-pinned "3D phone tour" (three.js + GSAP ScrollTrigger). The user declined the roll's hand. seed:045369609da8de79
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and the detector run.

Constraints: no third-party requests (gsap/three are bundled from npm). There is a no-WebGL / reduced-motion fallback: static screenshots inline with the copy. Real screenshots only, no fake proof.
Unresolved: none.
