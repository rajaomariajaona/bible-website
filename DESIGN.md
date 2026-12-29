---
name: Bible, by Tout est accompli
description: Landing and legal pages for a free, private Android Bible reader. The landing page is light and editorial, opening on a verse, with numbered feature chapters, two dark bands, wine and ink, and a wine 3D phone floating over tinted panels.
colors:
  paper: "#fff9fa"
  blush: "#ffeef2"
  peach-pale: "#ffe5d8"
  peach: "#ffc4ad"
  wine: "#7f0032"
  wine-soft: "#9f3650"
  terracotta: "#cc5b36"
  ink: "#230008"
  ink-muted: "#524d4e"
  ink-faint: "#757071"
  hairline: "#d2cccd"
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
  panel: "32px"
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
    backgroundColor: "{colors.wine}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.5rem 0.95rem 1.25rem"
  button-pill:
    backgroundColor: "transparent"
    textColor: "{colors.wine}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "2.75rem"
  button-pill-hover:
    backgroundColor: "{colors.blush}"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "3.25rem"
  link-more:
    textColor: "{colors.wine}"
  panel:
    backgroundColor: "{colors.blush}"
    rounded: "{rounded.panel}"
  screenshot-frame:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.frame}"
    padding: "7px"
---

# Design System: Bible, by Tout est accompli

## Overview

**Creative North Star: "The Phone on the Table"**

The landing page is a bright, warm-white room, after the light product pages of modern fintech apps (seen.com/mobile-app was the reference). The real app is the only object in it. On wide screens the page is a deck of full-screen pages: one wheel notch, key or swipe turns one page, and the next paints in over the last with an ink wipe. A single 3D phone (wine body, rose-gold camera ring) stays on screen over a tinted, round-cornered panel in the right columns, takes a pose authored for each page, and wipes its screen to that page's real screenshots. Copy stays in the left five columns, large and quiet. Where the stage cannot run, the same screenshots sit inline in phone-like frames inside the same panels.

Everything comes from the app's own palette and face. Wine and peach from the logo, DM Sans from the app, the brush from the app's highlight tool. Decoration is limited to what the product itself does: highlights painted as ink and soft tinted panels. The legal pages are a separate, plain reading register that follows the system light/dark theme with the app's Classic palette.

**Key Characteristics:**
- Light landing on paper with a blush hero, cut by two full-bleed dark bands: a wine band presenting Tout est accompli after the daily verse chapter, then the ink download section. No system dark mode.
- Editorial "Ink & Scripture" voice: a centered hero ("The Bible you want to read", the last words painted by the brush) over the phone rising from the bottom edge (shown whole below 960px), with five small feature cards floating beside it (left: quick go-to, highlights / notes / bookmarks; right: tabs, where data is saved, offline); from 960px they hide when the space is too short, below it they shrink to 70% and overlap the phone's edges; the interlude presents Tout est accompli: their logo in a paper disc, 1 Corinthians 3:9 as a verse, their statement under it and a link to them. Verses are KJV (EN) and Louis Segond 1910 (FR), both public domain and both in the app.
- Each feature is a numbered chapter: an outlined giant numeral in peach, a wine kicker with a short rule, the heading, and a wine drop cap on the body. Side pages of one chapter share its numeral and panel tint.
- One filled action color (wine with paper text, pill-shaped); everything else is ink on paper.
- Big tight grotesque claims in deep wine-black over calm DM Sans reading text.
- Headings carry the app's highlight brush in peach, painted in on scroll.
- Each feature pairs its copy with a tinted panel (blush, peach-pale, alternating; wine for privacy).
- Real screenshots only, shown in the 3D phone or in inline frames.

## Colors

A warm light palette: paper and blush grounds, wine for action and emphasis, peach for highlights.

### Primary
- **Wine** (wine): the action color. Fills the Download button (paper text), outlines the header pill, colors the "Bible" display word, more links, install numerals, focus outlines, the field caret and focused border, and the privacy panel.

### Secondary
- **Highlighter Peach** (peach): the brush behind headings and text selection.
- **Brush Wine** (wine-soft): the scrollbar thumb.
- **Ember Terracotta** (terracotta): the fact bullets only.

### Neutral
- **Paper** (paper): the ground, the header, fields, frames, the QR plate.
- **Blush** (blush): the hero band, even-numbered feature panels, the header pill hover.
- **Peach Pale** (peach-pale): odd-numbered feature panels.
- **Ink** (ink): headings, active text.
- **Muted Ink** (ink-muted): body copy, lead, labels, footer and nav links at rest.
- **Faint Ink** (ink-faint): hints, placeholders, the "requires" line. Keep it to short secondary lines on paper (not on blush).
- **Hairline** (hairline): footer rule, field and frame borders, suggestion dividers, QR plate border.
- **Legal set** (surface, on-surface, on-surface-variant, primary, primary-container, outline-variant): the app's Classic light theme for the legal pages; a `prefers-color-scheme: dark` block swaps them (surface #131010, on-surface #fff9fa, on-surface-variant #757071, primary #ffeef2, primary-container #230008, outline-variant #252122).

### Named Rules
**The One Fill Rule.** The Download button is the only filled control: wine with paper text on light grounds, inverted to paper with wine text on the ink download band. The wine bands are surfaces, not controls.

**Dark Bands.** On wine or ink: headings paper, body blush, links and verse references peach, focus outline paper, the brush in wine-soft (a second data URI, #9f3650). The interlude sits above the stage (z-index 2), so the phone slides under it.

**The Palette-Only Rule.** Every color comes from the app palette through a custom property. The only raw values are the brush SVG fill (a data URI cannot read variables; it mirrors peach), the `theme-color` metas (paper, and the dark surface on legal pages) and the phone's baked texture, made in Blender from wine (#7f0032).

## Typography

**Display Font:** Bricolage Grotesque Variable (fallback DM Sans Variable, system-ui)
**Body Font:** DM Sans Variable (fallback system-ui), the app's own face

**Character:** Heavy, tightly tracked grotesque for claims; open, unhurried DM Sans for everything read. Both self-hosted with `@fontsource-variable`.

### Hierarchy
- **Hero title** (800, clamp(2.6rem, min(6vw, 8.5svh), 4.75rem), 1.02, -0.045em): the h1, centered, ink with the brushed words in wine, under a wine uppercase eyebrow ("Bible · by Tout est accompli").
- **Verse** (800, clamp(2.3rem, 4.6vw, 3.7rem)): 1 Corinthians 3:9 on the interlude, paper on wine, with a hanging quote mark.
- **Chapter numeral** (800, clamp(5.5rem, 10vw, 9rem), 0.8; small steps clamp(4rem, 7vw, 6rem)): transparent fill, 1.5px peach stroke (wine-soft on wine), decorative, aria-hidden.
- **Kicker** (600, 0.8rem, 0.14em tracking, uppercase, wine): the feature name, after a 2.5rem rule.
- **Drop cap**: first letter of each feature body, Bricolage 800, 3.5em, wine (peach on wine).
- **Headline** (750, clamp(2.25rem, 5.2vw, 3.75rem), 1.08): headings of big feature steps, balanced wrap. The download heading goes larger and heavier (800, clamp(2.75rem, 7vw, 5rem), -0.04em).
- **Title** (750, clamp(1.6rem, 3vw, 2.25rem), 1.08): headings of small feature steps.
- **Lead** (400, clamp(1.05rem, 1.6vw, 1.25rem), 1.5): hero pitch, centered, max 40ch, balanced wrap.
- **Body** (400, 1.15rem, 1.65): step and download copy, max 60ch (44ch in download).
- **Label** (0.95rem): facts, nav, footer, hints. The go-to label is 0.9rem / 600.
- Small display accents: brand wordmark and "by" line (1.25rem, 700 / 500), install-steps heading (1.25rem).

### Named Rules
**The Display-for-Claims Rule.** Bricolage only sets headings, display verses, the wordmark, the "by" line, numerals and drop caps. Reading text is always DM Sans.

## Layout

Fourteen pages in ten chapters: hero, Tabs, Quick go-to, Highlights, Study (side pages Parallel reading, Search, Library), Offline, Styles (side pages Classic/Crayon, Light or dark), Daily verse (side pages the daily verse, the widget), the Tout est accompli interlude, Download (which holds the footer). Every feature page shows one screenshot. Single column below 960px with 16px gutters (32px from 640px). The hero is one centered column at every width: copy, then a stage taking the height left, where the phone (1.7× the stage, 30 to 44rem tall) is cut by the page's bottom edge, over faint hairline rings (below 960px the phone shows whole, min(32rem, 125vw) tall); from 960px the 3D phone lands on it. From 960px, steps become a 12-column grid: copy in columns 1 to 5, the tinted panel in 7 to 12 (stretched to the page's height when the stage runs, holding the inline screenshots otherwise).

**The deck** (`deck-on`, from 960px with motion allowed): every page is fixed, full-viewport, 6rem top and 3rem bottom padding, 5rem on the right for the rail, and scrolls inside itself only if its content overflows (the deck turns once it reaches the edge). Below 960px there is no deck and no snap: the pages scroll as one plain page with inline screenshots; side pages show one at a time in the same spot, and only their arrows and marks turn them (scrolling never does). Wide screens without the deck (reduced motion) scroll with `scroll-snap-type: y mandatory`, each page at least the viewport under the 4.75rem sticky header. Copy columns cap at 30rem; the download block caps at 34rem, then 41.6% (the 5/12 column) on wide screens. Spacing inside copy stacks is gap 1.25 to 1.5rem.

An inline head script sets the gates before paint: all three only from 960px (crossing it reloads the page): `deck-on` when `prefers-reduced-motion` is `no-preference`, `gl-ok` when WebGL2 exists, and `stage-on` unless the visitor switched the 3D phone off. Without the stage, inline screenshot frames show inside the panels, in a horizontal snap row when a section has several.

## Elevation & Depth

Depth comes from flat tinted panels and one floating object. The page is flat ink on paper; the sticky header is solid paper. Shadows appear on three objects only, all wine-tinted and soft.

### Shadow Vocabulary
- **Wine lift** (`box-shadow: 0 10px 30px -8px color-mix(in srgb, var(--wine) 45%, transparent)`, hover `0 16px 40px -10px` at 55%): the Download button.
- **Frame drop** (`box-shadow: 0 30px 60px -24px color-mix(in srgb, var(--wine) 35%, transparent)`): inline screenshot frames.
- **Stage shadow**: the 3D phone casts a soft wine radial shadow plane (35% opacity) behind and below it. Its own shading is baked: the scene has no lights.

### Named Rules
**The Tinted-Shadow Rule.** Every shadow is tinted from the palette (wine). No neutral gray shadows.

## Shapes

Soft, phone-like geometry. Fully round pills for the nav download link and the go-to field; 14px corners on the main button; 28px outer / 22px inner corners on screenshot frames, echoing a phone body; 16px on the QR plate; 32px on feature panels. Small round dots (0.4rem) mark the facts. The one organic shape is the brush: an uneven ink stroke behind heading text, cloned per line.

## Components

### Buttons
- **Primary (Google Play):** wine fill, paper text, 700 weight, 1.1rem, pill corners, the one-colour Google Play logo, in the label's colour, before the label. Hover lifts 2px with a stronger wine shadow over 0.25s `cubic-bezier(0.16, 1, 0.3, 1)`. Pressed, it settles and shrinks to 98% over 0.1s.
- **Outlined (Download from GitHub):** the primary's size, transparent, 1.5px wine border and wine text; peach on dark grounds. Always second to the Google Play button.
- **Pill (header Download):** 2.75rem (44px) tall, transparent, 1px wine border, wine text, 600 weight, 0.95rem; hover fills blush, pressed fills peach-pale.
- **Focus:** 2px wine outline, 3px offset, on every link and input.

### Links
- **More links:** wine, underline offset 0.25em, underline 45% wine at rest and full wine on hover.
- **Nav / footer links:** ink-muted, no underline, ink on hover.

### Inputs / Fields
- **Go-to field:** a rounded pill (3.25rem tall) in paper with a 1px hairline border and a stroked search icon. Text is ink at 1.15rem, caret wine, placeholder ink-faint. Focus-within turns the border wine.
- **Suggestions:** plain rows divided by hairlines, tabular numerals; the best match is ink at 650 weight.

### Highlight Brush (signature)
An SVG ink stroke in peach (wine-soft on dark bands) sits behind each feature heading and the marked words of each verse at 46% of line height, 72% down. It paints in left to right (background-size 0% to 100%, 1.1s expo-out) when the heading crosses the lower quarter of the viewport, once. Under reduced motion it is already painted.

### 3D Phone Stage (signature)
A fixed full-viewport canvas over the pages (z-index 2) and under the header and rail. The GLB phone ("Low poly phone for mockups", UV-mapped screen) carries its color and lighting baked in Blender into one JPEG on its second UV set (satin wine body #7f0032 with low specular so the bake stays on the token, black bezel and lenses, rose-gold camera ring, lit by a warm key, a fill, a back and a peach rim light) and is drawn unlit. The screen keeps the first UV set for the screenshots. The logo sits on the back. It rises into place on load (1.8s expo-out), eases toward the pointer and bobs slightly. Each page names a pose (`data-pose`, table in `stage.ts`) and its shots (`data-shots`); on each turn the phone moves to the pose (1.1s expo-in-out): turned left or right on alternating features, larger and frontal on Quick go-to, dropped out of the viewport for the Psalm interlude, turned to its back on Privacy, smaller on Download. The screen changes with an ink wipe that flows down with an uneven brush edge (0.9s expo-out), one wipe at a time. Nothing changes on a timer. On side pages (`side-0` to `side-2` poses) the phone turns a little further with each page.

### Page Turn (signature)
The entering page paints over the leaving one through a CSS mask: twice the page tall, opaque on one half, with the same uneven brush edge as the screen wipe. It flows down when going forward and up when going back, 1s `cubic-bezier(0.65, 0, 0.25, 1)`. This is the page's one authored motion; copy does not stagger in. The brush on the page's headings paints once the turn ends. Input: wheel (50px of travel per turn, then 180ms of silence before the next, so trackpad momentum can't skip pages), ↓/↑, PgDn/PgUp, Space/Shift+Space, Home/End, touch swipes, the rail, and in-page links. Inactive pages are `inert`; keyboard turns focus the new page's heading. The hash follows the page (`#goto`, `#download`), so pages can be linked.

### 3D Switch
In the header between the language link and the Download pill, only with `gl-ok`: "3D" after a small track-and-knob (1.75rem × 1rem, 1.5px border). Off: ink-muted. On (`aria-pressed="true"`): wine track, paper knob slid right, wine label; on dark pages peach and blush. The choice is kept in `localStorage` on the device. On narrow screens the 3D phone takes the exact box of the page's hidden inline mockup (first shot only) and follows it if the copy above changes height; pages without a shot send it below the screen. Below 480px the header drops the "Bible" word (kept for screen readers) so it stays on one line.

### Side Pages
A chapter with several pages (`data-chapter` shared) lays them side by side. Scrolling down or up walks through them like any page, so none is skipped; they also turn sideways: ←/→, a horizontal swipe (not one that starts within 24px of the screen edge, which iOS keeps for "back"), a sideways trackpad scroll, or the controls under the copy. The entering side page wipes in sideways with the same uneven edge (from the right going on, from the left going back) in 0.55s, quicker than a chapter turn. Side pages share one copy height (set from the tallest, on load and resize) and the controls sit at its foot, so the numeral, the arrows and the panel stay still and only the content changes. Controls: two 2.75rem round arrow links (1px wine border, wine chevron; blush on hover; 30% opacity and unfocusable at the ends) around one mark per side page, drawn like the rail's (current = wine brush, `aria-current="step"`). They are plain `#id` links, so without the deck they scroll to the page. A keyboard press on them keeps focus on the same control of the new page.

### Chapter Rail
A column of 44px-wide buttons at the right edge, vertically centered, one per chapter (side pages share their chapter's mark). Each is a short 2px mark in ink at 35% (paper on dark pages); hover lengthens it; the current page (`aria-current="page"`) is a peach brush stroke. The page's name slides out in a paper pill on hover or focus. Over dark pages (`html[data-ground=dark]`) the header turns paper too: brand paper, language switch blush, header pill peach.

### Quick Go-to Demo
The field types sample references on its own (a verse, a chapter, a book, a chapter past the end), holds each with its suggestions, erases it and moves on, only while its page is on screen. Its suggestions are not announced during the demo. Focusing the field stops the demo for good and clears it. Under reduced motion it shows one filled sample instead.

### Inline Phone Mockup
Each real screenshot laid in the screen of the 3D phone captured empty and straight on (`phone-skin.webp`, from `pnpm mockups`), with the camera pill drawn over it, shown inside its tinted panel with a wine drop shadow (`drop-shadow(0 24px 28px)`, wine 28%) on the phone's outline. Where scroll-driven animations exist and motion is allowed, it tilts up into place as it enters view.

### Install Steps and QR
Numbered list with wine Bricolage numerals in a 2rem column. A 168px QR code to the Google Play listing (ink dashes, wine and terracotta corners, the logo in the middle) on a paper plate shows only from 960px, beside the steps; the first step then says to scan it, and below 960px to tap the button. In early access there is no QR code, and the steps install the APK from GitHub.

## Do's and Don'ts

### Do:
- **Do** keep the landing the same in both system themes; only the legal pages follow light/dark. Dark bands are fixed design, not a dark mode.
- **Do** quote scripture only from public-domain texts the app ships (KJV, Louis Segond 1910), with the reference.
- **Do** use wine with paper text for the primary action, and wine for focus.
- **Do** pair each feature's copy with a tinted panel; keep panel tints to blush, peach-pale and wine.
- **Do** show only real app screenshots, in the phone or in the inline frame.
- **Do** gate the deck and any WebGL on width, `prefers-reduced-motion` and capability, with a scrolling fallback that shows the same content.
- **Do** put colors, type and borders in CSS with tokens; UnoCSS utilities are for layout only.

### Don't:
- **Don't** use peach or terracotta as text color; they lack contrast on paper.
- **Don't** put faint ink on blush or peach-pale; keep it on paper.
- **Don't** use neutral gray shadows.
- **Don't** set reading text in Bricolage Grotesque.
- **Don't** load fonts, scripts or images from a third party; everything is self-hosted or bundled.
- **Don't** add mock screens, ratings, testimonials or download counts as visual proof.
