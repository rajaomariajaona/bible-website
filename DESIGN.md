---
name: Bible, by Tout est accompli
description: Landing and legal pages for a free, private Android Bible reader. The landing page is always night, lit by a peach flame.
colors:
  night-0: "#131010"
  night-1: "#230008"
  night-2: "#410014"
  wine: "#7f0032"
  wine-soft: "#9f3650"
  terracotta: "#cc5b36"
  peach: "#ffc4ad"
  peach-pale: "#ffe5d8"
  teal-light: "#62bcd6"
  ink: "#fff9fa"
  ink-muted: "#ffd1d9"
  ink-faint: "#c86d7f"
  hairline: "#410014"
  surface: "#fff9fa"
  on-surface: "#181515"
  on-surface-variant: "#524d4e"
  primary: "#7f0032"
  primary-container: "#ffeef2"
  outline-variant: "#d2cccd"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, DM Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 13vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
    fontVariation: "'opsz' 96"
  headline:
    fontFamily: "Bricolage Grotesque Variable, DM Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5.2vw, 3.75rem)"
    fontWeight: 750
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque Variable, DM Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3vw, 2.25rem)"
    fontWeight: 750
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 2.2vw, 1.45rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans Variable, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
rounded:
  pill: "999px"
  button: "14px"
  qr: "16px"
  frame: "28px"
  frame-inner: "22px"
  code: "4px"
spacing:
  gutter-mobile: "16px"
  gutter: "32px"
  step-y: "12vh"
  step-y-small: "6vh"
components:
  button-primary:
    backgroundColor: "{colors.peach}"
    textColor: "{colors.night-1}"
    rounded: "{rounded.button}"
    padding: "0.95rem 1.5rem 0.95rem 1.25rem"
  button-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 1rem"
  button-pill-hover:
    backgroundColor: "{colors.wine}"
  input-field:
    backgroundColor: "{colors.night-1}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "3.25rem"
  link-more:
    textColor: "{colors.teal-light}"
  screenshot-frame:
    backgroundColor: "{colors.night-1}"
    rounded: "{rounded.frame}"
    padding: "7px"
---

# Design System: Bible, by Tout est accompli

## Overview

**Creative North Star: "The Phone by Candlelight"**

The landing page is a dark wine room lit by one warm flame, and the real app is the only object in it. On wide screens a single 3D phone (rose-gold rim, wine-black body) floats over the right seven columns, sways with the scroll, wipes its screen to each feature's real screenshot, and turns to show its back at the privacy section. Copy stays in the left five columns, large and quiet. Where the stage cannot run, the same screenshots sit inline in phone-like frames.

Everything comes from the app's own palette and face. Wine and peach from the logo, DM Sans from the app, the brush from the app's highlight tool. Decoration is limited to what the product itself does: highlights painted as ink, a flame glow, a fine grayscale grain that hides gradient banding. The legal pages are a separate, plain reading register that follows the system light/dark theme with the app's Classic palette.

**Key Characteristics:**
- Always-night landing: wine-black gradient ground, never a light mode.
- One accent action color (peach with dark text), everything else is ink on night.
- Big tight grotesque claims over calm DM Sans reading text.
- Headings carry the app's highlight brush, painted in on scroll.
- Real screenshots only, shown in the 3D phone or in inline frames.

## Colors

A warm monochrome of wine blacks, with peach as the one bright and terracotta as an ember.

### Primary
- **Flame Peach** (peach): the action color. Fills the Download button (with night-1 text), focus outlines, input caret and focused field border, and the stage's warm key light and glow core. Wine is never the action color here: it lacks contrast on night.

### Secondary
- **Brush Wine** (wine-soft): the highlight brush fill behind headings, the pill and field borders, text selection, the scrollbar thumb.
- **Cover Wine** (wine): the pill's hover fill only.
- **Ember Terracotta** (terracotta): small warm accents only: fact bullets, the numbered steps of the install list, the stage rim light, the outer glow of inline screenshot frames.

### Tertiary
- **Link Teal** (teal-light): secondary text links ("more" links: checksum, release notes, privacy policy), underlined at 45% then full on hover. The brand teal (#0081a0) is too dark on night; the build uses this lighter tint.

### Neutral
- **Night** (night-0 / night-1 / night-2): the ground. Body is a vertical night-0 to night-1 to night-0 gradient with a night-2 radial bloom at the top right. night-1 also fills fields and screenshot frames; night-2 is frame borders.
- **Ink** (ink): headings, active text, the QR plate.
- **Muted Ink** (ink-muted): body copy, lead, labels, footer and nav links at rest.
- **Faint Ink** (ink-faint): hints, placeholders, the "requires" line. Smallest emphasis; keep it to short secondary lines.
- **Hairline** (hairline): footer rule and suggestion dividers.
- **Legal set** (surface, on-surface, on-surface-variant, primary, primary-container, outline-variant): the app's Classic light theme for the legal pages; a `prefers-color-scheme: dark` block swaps them (surface #131010, on-surface #fff9fa, on-surface-variant #757071, primary #ffeef2, primary-container #230008, outline-variant #252122).

### Named Rules
**The One Flame Rule.** Peach is the only filled, bright surface on the page: the Download button. Nothing else competes with it.

**The Palette-Only Rule.** Every color comes from the app palette through a custom property. The only raw values are the brush SVG fill (a data URI cannot read variables; it mirrors wine-soft) and the phone model's physical finishes in the stage script.

## Typography

**Display Font:** Bricolage Grotesque Variable (fallback DM Sans Variable, system-ui)
**Body Font:** DM Sans Variable (fallback system-ui), the app's own face

**Character:** Heavy, tightly tracked grotesque for claims; open, unhurried DM Sans for everything read. Both self-hosted with `@fontsource-variable`.

### Hierarchy
- **Display** (800, clamp(4.5rem, 13vw, 6rem), 0.9): the single word "Bible" in the hero. Fixed at 6rem on screens at least 960px wide and 760px tall.
- **Headline** (750, clamp(2.25rem, 5.2vw, 3.75rem), 1.08): headings of big feature steps, balanced wrap. The download heading goes larger and heavier (800, clamp(2.75rem, 7vw, 5rem), -0.04em).
- **Title** (750, clamp(1.6rem, 3vw, 2.25rem), 1.08): headings of small feature steps.
- **Lead** (400, clamp(1.2rem, 2.2vw, 1.45rem), 1.5): hero pitch, max 34ch, pretty wrap.
- **Body** (400, 1.15rem, 1.65): step and download copy, max 60ch (44ch in download).
- **Label** (0.95rem): facts, nav, footer, hints. The go-to label is 0.9rem / 600.
- Small display accents: brand wordmark and "by" line (1.25rem, 700 / 500), install-steps heading (1.25rem).

### Named Rules
**The Display-for-Claims Rule.** Bricolage only sets headings, the wordmark, the "by" line and list numerals. Reading text is always DM Sans.

## Layout

Single column below 960px with 16px gutters (32px from 640px). From 960px, hero and steps become a 12-column grid: copy in columns 1 to 5, the phone (or inline screenshots) in 7 to 12. Big steps stand at least 88vh tall with 12vh vertical padding so the phone can dwell; small steps 62vh with 6vh. The hero fills the viewport under the 4.5rem sticky header. Copy columns cap at 30rem; the download block caps at 34rem, then 41.6% (the 5/12 column) on wide screens. Spacing inside copy stacks is gap 1.25 to 1.5rem.

The stage runs only when an inline head script sets `stage-on` before paint: viewport at least 960px, `prefers-reduced-motion: no-preference`, and WebGL2. Otherwise inline screenshot frames show, in a horizontal snap row when a section has two.

## Elevation & Depth

Depth comes from light, not stacked cards. The page is flat ink on a gradient night, with a fixed 5% grayscale fractal-noise grain over it. The sticky header is solid night-0 and fades into the page with a 1.5rem gradient below it. Shadows appear on two objects only, both colored, both soft.

### Shadow Vocabulary
- **Peach glow** (`box-shadow: 0 10px 30px -8px color-mix(in srgb, var(--peach) 45%, transparent)`, hover `0 16px 40px -10px` at 60%): the Download button.
- **Frame drop + ember** (`box-shadow: 0 30px 60px -20px color-mix(in srgb, var(--night-0) 85%, transparent), 0 0 80px -30px color-mix(in srgb, var(--terracotta) 45%, transparent)`): inline screenshot frames.
- **Stage light**: the 3D phone is lit by a peach key light (top left) and a terracotta rim light (behind right), over an additive peach-to-terracotta radial glow plane at 55% opacity.

### Named Rules
**The Warm-Light-Only Rule.** Every glow or shadow is tinted from the palette (peach, terracotta, night). No neutral gray shadows.

## Shapes

Soft, phone-like geometry. Fully round pills for the nav download link and the go-to field; 14px corners on the main button; 28px outer / 22px inner corners on screenshot frames, echoing a phone body; 16px on the QR plate. Small round dots (0.4rem) mark the facts. The one organic shape is the brush: an uneven ink stroke behind heading text, cloned per line.

## Components

### Buttons
- **Primary (Download):** peach fill, night-1 text, 700 weight, 1.1rem, 14px corners, a stroked down-arrow SVG icon (2.2 stroke, round caps) before the label. Hover lifts 2px with a stronger peach glow over 0.25s `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Pill (header Download):** transparent, 1px wine-soft border, 600 weight, 0.95rem; hover fills wine.
- **Focus:** 2px peach outline, 3px offset, on every link and input.

### Links
- **More links:** teal-light, underline offset 0.25em, underline 45% teal at rest and full teal on hover.
- **Nav / footer links:** ink-muted, no underline, ink on hover.

### Inputs / Fields
- **Go-to field:** a rounded pill (3.25rem tall) in night-1 with a 1px wine-soft border and a stroked search icon. Text is ink at 1.15rem, caret peach, placeholder ink-faint. Focus-within turns the border peach.
- **Suggestions:** plain rows divided by hairlines, tabular numerals; the best match is ink at 650 weight.

### Highlight Brush (signature)
An SVG ink stroke in wine-soft sits behind each feature heading at 46% of line height, 72% down. It paints in left to right (background-size 0% to 100%, 1.1s expo-out) when the heading crosses the lower quarter of the viewport, once. Under reduced motion it is already painted.

### 3D Phone Stage (signature)
A fixed full-viewport canvas behind the content. The GLB phone is repainted: rose-gold metal rim and buttons (#e7b9a8), clearcoated wine-black body (#2a0d15), the logo on the back under the camera. It rises into place on load (1.8s expo-out), sways with total scroll progress, eases toward the pointer, and bobs slightly. Each section names its shots in `data-shots`; the screen changes with an ink wipe that flows down with an uneven brush edge (0.9s expo-out), one wipe at a time. The section marked `data-turn` (privacy) turns the phone to its back and around again, scrubbed. The canvas fades out over the footer.

### Inline Screenshot Frame
Phone-like frame (night-1 fill, night-2 border, 7px padding) around a real screenshot. Where scroll-driven animations exist and motion is allowed, it tilts up into place as it enters view.

### Install Steps and QR
Numbered list with terracotta Bricolage numerals in a 2rem column. A QR code to the APK on an ink plate shows only from 960px.

## Do's and Don'ts

### Do:
- **Do** keep the landing on the night palette in both system themes; only the legal pages follow light/dark.
- **Do** use peach with night-1 text for the primary action, and peach for focus.
- **Do** reserve terracotta for small warm accents (bullets, numerals, glow, rim light).
- **Do** show only real app screenshots, in the phone or in the inline frame.
- **Do** gate any WebGL or scroll-driven motion on width, `prefers-reduced-motion` and capability, with a static fallback that shows the same content.
- **Do** put colors, type and borders in CSS with tokens; UnoCSS utilities are for layout only.

### Don't:
- **Don't** use wine as text or as a button fill on the night ground; it lacks contrast.
- **Don't** use neutral gray shadows or untinted glows.
- **Don't** set reading text in Bricolage Grotesque.
- **Don't** load fonts, scripts or images from a third party; everything is self-hosted or bundled.
- **Don't** add mock screens, ratings, testimonials or download counts as visual proof.
