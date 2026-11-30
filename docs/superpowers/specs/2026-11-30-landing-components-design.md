# Landing page split into components

## Why

`src/components/Landing.astro` is 1698 lines: about 80 lines of data, 230 of markup, 95 of inline script and 1290 of scoped CSS. It is hard to work in. Some pieces are also written out twice (the download CTA, the verse figure), and their dark versions are hand-patched with section overrides (`.private .more`, `.download .cta`, `.interlude .verse …`), so copies drift apart. Each part should live in one file and be used everywhere it appears.

## Goals

- Every landing section and repeated piece is its own component, with its own markup, scoped CSS and, where it has one, its own script.
- A piece used in two places comes from one component. Its light and dark looks live in that component.
- `Landing.astro` only puts the pieces together (about 100 lines).
- The site looks and behaves exactly as it does today, in English and French, with and without the deck, with and without the 3D phone, on phones and wide screens.

## Non-goals

- No change to the legal pages, `src/pages/[slug].astro`, `src/layouts/Base.astro`, `src/styles/global.css` or `src/content/legal/*`.
- No visual, copy or behavior change. No new feature.
- No rewrite of `deck.ts`, `stage.ts`, `goto.ts` or `books.ts`. They may only be called from a different file.
- No generic page renderer or page config driving the markup (rejected, see Approaches).

## Anti-goals

- A split that changes the DOM the scripts depend on, so the deck, the 3D phone or the go-to demo quietly breaks.
- CSS that leaks: a rule meant for one component matching elements in another, or a dark-variant rule matching light pages.
- Loosening the UnoCSS blocklist or moving colors/typography into utilities.

## Constraints

- Contract with the scripts. Keep these names, attributes and structure as they are:
  - `deck.ts`: `[data-page]`, `data-chapter`, `data-ground`, `.rail button[data-to]`, `.ink` (adds `.inked`), `.is-active` / `.is-entering` / `.is-leaving` / `up` / `left` / `right`, `.sides`, `.sides a`, `.sides [aria-current]`, `.off`, the first `h1, h2` of a page.
  - `stage.ts`: `canvas.stage`, `data-textures`, `data-pose`, `data-shots`, `.shot-inline img`, `[data-page] > :first-child` (the copy block must stay the first child of every page), `.stage-on`, `.stage-ready`.
  - `goto.ts`: `.goto`, `data-lang`, `data-msg`, its `input`, `ul`, `[data-status]`; it reads `.deck-on` and `.is-active`.
  - `Base.astro`'s inline script sets `deck-on`, `gl-ok`, `stage-on`; `localStorage` key `phone-3d`.
- Astro scopes CSS per component. A selector that names an ancestor from another component (`.hero .shot-inline` written in `Shot.astro`) needs `:global(...)` on the outside part.
- Dark variants select on the section, never on any ancestor: `:global([data-page][data-ground='dark']) .cta`. `deck.ts` also sets `data-ground` on `<html>`, so a bare `[data-ground='dark']` would match light pages whenever a dark page is active, including during a page turn when both show.
- The header follows the page under it through `html[data-ground='dark']`; that stays as it is, inside `Header.astro`.
- UnoCSS stays layout only. Copy stays in `src/i18n/en.ts` / `fr.ts`.
- `src/pages/index.astro` and `src/pages/fr/index.astro` keep importing `src/components/Landing.astro` with `lang`.

## Approaches

- **A. Components own their CSS (picked).** Section and shared components each carry their scoped styles; dark looks are variants inside the component, keyed on the section's `data-ground`. Rules that style every page at once go to one global landing stylesheet. It ends both the long file and the drift. Cost: every cross-component selector must be placed and rewritten with care.
- **B. Split markup, keep one stylesheet.** Components only hold markup; the 1290 lines of CSS move to `landing.css`. Rejected: the hardest part to work in stays one big file, and drift stays in the CSS.
- **C. Page config plus a generic `<Page>` renderer.** Rejected: one more layer for 12 pages, and the hero, lamp, private and download pages do not share one shape.

## Design

### Files

```
src/components/Landing.astro          composes everything; holds canvas.stage; keeps deck start + ink observer script
src/components/landing/
  data.ts            RELEASES, APK, chapters, chapterLabel, rail list
  shots.ts           shot(lang, key), mock(lang, key), textures(lang, keys): screenshot/mockup lookup
  Brand.astro        logo + "Bible" text (header) or longer label (footer)
  Header.astro       Brand, language switch, 3D switch, download pill; its script loads the 3D phone and runs the switch
  Rail.astro         chapter rail
  Hero.astro         hero page
  Step.astro         one feature page (single or side page); optional GotoDemo and SideNav
  SideNav.astro      arrows and marks of a chapter's side pages
  GotoDemo.astro     Quick go-to demo markup; its script calls startGoto
  Interlude.astro    the full-bleed lamp verse page
  Private.astro      privacy page
  Download.astro     download page; holds Footer
  Footer.astro       footer
  Verse.astro        verse figure (hero, interlude)
  DownloadButton.astro  CTA with its icon (hero, download); dark look on ink pages
  Shot.astro         inline phone figure: mockup if present, else flat frame; nothing if no shot
src/styles/landing.css  global, imported only by Landing.astro
src/i18n/index.ts       copy(lang) returning en or fr
```

Components take `lang` and read copy through `copy(lang)`. Step takes its step, its chapter, the chapter index and its index in the chapter, and computes `num`, `pose`, `alt` as today.

### CSS placement

- `landing.css` (global, landing only): landing `body` / `html` / `::selection` / scroll-snap / smooth scroll; element defaults now in Landing's scoped style (`a`, focus outlines, `h2`, `main`); the `.ink` brush and `.inked`; `.mark` (shared by Rail and SideNav); `.more`; `.page` and every `.deck-on .page` rule (turns, wipes, keyframes, phone-deck padding); `.stage` canvas rules; `[tabindex='-1']:focus`.
- Everything that styles one component's own elements moves into that component, including its `.deck-on`, `.stage-on`, breakpoint and dark rules.
- The overrides `.private .more`, `.download .cta`, `.interlude .verse …`, `.interlude .ink`, `.private .ink`, `.download a:focus-visible` and similar become dark variants inside the owning component (Verse, DownloadButton, the `.more` / `.ink` rules in `landing.css`), keyed on `[data-page][data-ground='dark']`.
- Verse takes a `size` prop (`hero` / `interlude`) for the interlude's larger, lighter quote; only its colour is keyed on the dark ground, since size and ground are separate things. (Our call.)
- Private reuses Step's `.step`, `.step-copy` and `.panel` look. Those rules go in `landing.css` rather than being copied into two components. (Our call.)
- Specificity shifts: rules moved from scoped CSS to `landing.css` lose the `[data-astro-cid]` attribute. The global `a` rule then ties with `global.css` and wins or loses on load order. Keep the result the same, by bundle order or by a more specific selector such as `main a`; the pixel diff checks it.
- Cascade order is part of today's look. Where a rule's result depended on coming later in the one stylesheet, check the result after the move, not the selector.

### Scripts

The inline script splits by owner:
- Header: 3D switch state, `localStorage`, lazy `import('../scripts/stage')`, `resize` event.
- Step (or SideNav): `evenSides` on `fonts.ready` and `resize`.
- GotoDemo: `startGoto` on each `.goto`.
- Landing: `startDeck` when `deck-on`, else the `.ink` IntersectionObserver.

### Verification

1. Before any change, build and keep `dist/index.html` and `dist/fr/index.html`.
2. After, build again and diff both after removing Astro scope attributes/classes and CSS bundle filenames. Expected: same elements, same order, same attributes and text. Any other difference is explained or fixed.
3. Before/after screenshots with Playwright (already used by `pnpm mockups`) of every page, with the 3D phone off: deck at 1440×900, deck at 390×844, and reduced motion (scroll-snap) at both. Pixel diff must be empty or explained.
4. Manual pass with the 3D phone on: poses, side-page turns, go-to demo, header over dark pages, rail.
5. `pnpm build`, `pnpm check:uno`, `node src/scripts/books.test.ts` pass.
6. Update `CLAUDE.md`: `chapters` now lives in `src/components/landing/data.ts`, and the component layout is one line there.

Take the baseline (steps 1 and 3) before any code changes: after them, they are the only safety net.

## Left to the builder

- Exact prop names and types.
- Whether `evenSides` lives in Step or SideNav.
- The order the files are extracted in, and commit granularity.
- The script that normalizes and diffs the HTML, and the screenshot script (scratch, not committed).
- Whether a CSS rule shared by exactly two components goes into `landing.css` or stays in one with `:global`.
