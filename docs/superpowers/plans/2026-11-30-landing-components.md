# Landing Components Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Split the 1698-line `src/components/Landing.astro` into focused components with their own CSS and scripts, with no visible or behavioral change.

**Architecture:** Section and shared components live in `src/components/landing/`. Each owns its markup, scoped CSS (including its dark look, keyed on `[data-page][data-ground='dark']`) and script. Rules that style every page at once go to the global `src/styles/landing.css`. `Landing.astro` only composes the pieces. A baseline of the built HTML and screenshots, taken before any change, proves each step changed nothing.

**Tech Stack:** Astro 7, UnoCSS (layout only), TypeScript, playwright-core 1.58.2 (with Playwright's Chromium or `CHROME=/path/to/chrome`).

**Spec:** `docs/superpowers/specs/2026-11-30-landing-components-design.md`

## Global Constraints

- Don't touch `src/pages/[slug].astro`, `src/layouts/Base.astro`, `src/styles/global.css`, `src/content/legal/*`, `src/scripts/*.ts` (except importing them from new places), `uno.config.ts`.
- `src/pages/index.astro` and `src/pages/fr/index.astro` keep `<Landing lang="en|fr" />` from `src/components/Landing.astro`.
- Keep every name the scripts read: `[data-page]`, `data-chapter`, `data-ground`, `data-pose`, `data-shots`, `data-textures`, `data-to`, `data-lang`, `data-msg`, `[data-status]`, `.rail`, `.sides`, `.turn`, `.off`, `.side`, `.ink`, `.goto`, `.shot-inline`, `.step-copy`, `.panel`, `canvas.stage`. The copy block stays the first child of every `[data-page]`.
- Dark variants select on `[data-page][data-ground='dark']`, never a bare `[data-ground='dark']`. The header keeps `html[data-ground='dark']`.
- UnoCSS utilities only for layout. Colors, type, borders, radii, shadows in CSS with the landing tokens.
- No third-party requests. Never name the app's source repo.
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

- French page: `-fr` screenshots, `goto-fr` ids, `hreflang`/`lang` on the switch. The check runs on `/fr/` as well as `/`.
- A missing screenshot: its section has no figure and no `data-shots`, and the 3D textures skip it. Covered by Task 7, Step 3.
- A dark-variant selector leaking to light pages while a dark page is active. Covered by the selector lint in `check.ts` (Task 0).
- Reduced motion (scroll-snap instead of the deck). Screenshotted in both viewports.
- Global `a` and focus rules losing or winning differently against `global.css` once they're unscoped. The screenshots catch it. Task 2 says how to fix it.

---

### Task 0: Baseline and check harness

**Files:**
- Create (not committed): `scratch/landing-check/check.ts`, `scratch/landing-check/baseline/`
- Modify: `.git/info/exclude` (add `scratch/`). Local only, not committed.

**Interfaces:**
- Produces: `node scratch/landing-check/check.ts baseline` and `node scratch/landing-check/check.ts compare`. Exit code 0 means no difference. Every later task runs `compare`.

- [ ] **Step 1: Write `check.ts`.** It runs `pnpm build`, then:
  - **HTML:** read `dist/index.html` and `dist/fr/index.html`, and normalize them:
    - remove `data-astro-cid-*` attributes;
    - remove the `astro-[a-z0-9]+` classes;
    - remove `<link rel="stylesheet">`, inline `<style>` and `<script type="module">` tags;
    - pretty-print one tag per line.
  - **Screenshots:** serve `dist/` with `pnpm preview --port 4398`, then open Chromium with an init script that sets `localStorage['phone-3d']='off'`. Take these runs: viewport 1440×900 and 390×844, each with `reducedMotion: 'no-preference'` (deck) and `'reduce'` (scroll-snap), for `/` and `/fr/`.
    - For each `[data-page]` id: in deck mode, click `.rail button[data-to=<id>]`, or for side pages the `.sides a[href="#<id>"]` of the visible page. Otherwise scroll the section into view.
    - Wait 1600 ms for the wipe and the brush, then screenshot the viewport.
    - Mask `.goto .field` and `.goto .suggestions`: the demo types on a timer.
    - Save as `<lang>-<w>-<motion>-<id>.png`.
  - **Selector lint:** fail if any built CSS file in `dist/_astro/*.css` holds `[data-ground=dark]` (any quoting) that isn't immediately preceded by `html` or `[data-page]`.
  - **Modes:**
    - `baseline` writes the normalized HTML and the PNGs into `baseline/`.
    - `compare` writes into `current/`, prints a unified diff of each HTML file, and lists every PNG whose bytes differ from the baseline. It exits 1 on any difference.

- [ ] **Step 2: Take the baseline on the untouched code**

Run: `node scratch/landing-check/check.ts baseline`
Expected: 2 HTML files, and for every page id × 2 languages × 4 runs, one PNG.

- [ ] **Step 3: Prove the harness is stable**

Run: `node scratch/landing-check/check.ts compare`
Expected: exit 0. If PNGs differ with no code change, raise the waits or mask the region that moves until two runs match. A harness that flickers proves nothing.

The selector lint must pass on the baseline too.

No commit: the harness is scratch.

### Task 1: Data modules

**Files:**
- Create: `src/i18n/index.ts`, `src/components/landing/data.ts`, `src/components/landing/shots.ts`
- Modify: `src/components/Landing.astro` (frontmatter only)

**Interfaces:**
- Produces:
  - `src/i18n/index.ts`: `type Lang = 'en' | 'fr'`, `copy(lang: Lang): typeof en`.
  - `data.ts`:
    - `RELEASES`, `APK` (string, values as today);
    - `type StepId = keyof typeof en.steps`;
    - `interface Step { id: StepId; shot: string; demo?: boolean; pose?: string }`;
    - `chapters: Step[][]` (same content and order);
    - `chapterLabel(t: typeof en, c: Step[]): string`;
    - `rail(t: typeof en): { id: string; label: string }[]`.
  - `shots.ts`:
    - `shot(lang: Lang, key: string): ImageMetadata | undefined`;
    - `mock(lang: Lang, key: string): ImageMetadata | undefined`;
    - `textures(lang: Lang): Promise<Record<string, string>>` (keys: `'reader'` plus every chapter shot that exists, WebP 1080 wide, as today).

- [ ] **Step 1: Move the frontmatter logic into these modules** with these signatures. `shots.ts` keeps its `import.meta.glob` calls, with paths relative to its new folder (`../../assets/...`). Keep the existing comments with the code they describe.
- [ ] **Step 2: Make `Landing.astro` import them.** Delete the moved code there.
- [ ] **Step 3: Run `node scratch/landing-check/check.ts compare`.** Expected: exit 0.
- [ ] **Step 4: Commit** `refactor(landing): move data and screenshot lookup out of Landing`

### Task 2: Global landing stylesheet

**Files:**
- Create: `src/styles/landing.css`
- Modify: `src/components/Landing.astro` (import it at the top of the frontmatter; remove the moved rules)

**Interfaces:**
- Produces: global classes that every later component relies on without redefining them:
  - `.page`;
  - all `.deck-on .page…` turn rules and the `wipe-*` keyframes;
  - `.stage`;
  - `.ink` / `.ink.inked`;
  - `.mark`;
  - `.more`;
  - `.step`, `.step-copy`, `.panel`, `.big-num`, `.kicker`, plus their `.alt`, `.private`, `.deck-on` and breakpoint variants;
  - landing `body` / `html` / `::selection` / scroll-snap / smooth scroll;
  - `a`, `a:focus-visible`, `input:focus-visible`, `h2`, `main`, `[tabindex='-1']:focus`.

- [ ] **Step 1: Move those rules out of the scoped `<style>`.**
  - Unwrap each `:global(x)` into plain `x`.
  - Keep each rule's comment above it.
  - Rewrite the dark overrides of `.ink` and `.more` (`.interlude .ink`, `.private .ink`, `.private .more`, `.download .more` and their `:hover`) as `[data-page][data-ground='dark'] .ink` and similar.
- [ ] **Step 2: Run `compare`.**
  - Expected: HTML identical.
  - If `a` / focus colors now lose to `global.css`, scope them as `main a`, `.top a`, `footer a`… until the screenshots match. Don't change `global.css`.
  - If a moved rule now loses to a scoped one, raise its specificity, not the scoped one's.
  - Expected: exit 0.
- [ ] **Step 3: Commit** `refactor(landing): page-wide styles to landing.css`

### Task 3: Shared pieces

**Files:**
- Create: `src/components/landing/Brand.astro`, `DownloadButton.astro`, `Verse.astro`, `Shot.astro`
- Modify: `src/components/Landing.astro` (use them; move their CSS)

**Interfaces:**
- Produces (props):
  - `Brand`: `{ href?: string; size: 28 | 32; label: string; class?: string }`.
    - With `href` it renders `<a class="brand …">`, as the header does today; without it, a `<div>`, as the footer does.
    - Pass the existing utility classes through `class` so the DOM stays identical.
  - `DownloadButton`: `{ href: string; label: string }`.
    - Renders today's `a.cta` with its arrow SVG.
    - It owns `.cta` CSS and the dark look (`:global([data-page][data-ground='dark']) .cta`, from today's `.download .cta`).
  - `Verse`: `{ verse: { before: string; mark: string; after: string; ref: string }; lang: Lang; size?: 'hero' | 'interlude' }`.
    - It owns `.verse` CSS.
    - `size="interlude"` adds class `large`; the `.interlude .verse …` size and weight rules become `.verse.large …`.
    - The colours key on the dark ground.
  - `Shot`: `{ lang: Lang; name: string; alt: string; sizes: string; loading?: 'eager' | 'lazy' }`.
    - Renders `figure.shot-inline` (plus `mockup` when a mockup exists) with the `<Image widths={[360, 720]}>`, or nothing when there's no screenshot.
    - It owns `.shot-inline` CSS, including `:global(.stage-on)`, `:global(.deck-on)` and the hero placement through `:global(.hero) .shot-inline`.

- [ ] **Step 1: Build the four components and use them at every place they appear.**
  - Brand: header and footer.
  - DownloadButton: hero and download.
  - Verse: hero and lamp.
  - Shot: hero and steps. The `div.panel` wrapper stays with the step.
- [ ] **Step 2: Run `compare`.** Expected: the only HTML difference is `class="verse large"` on the lamp's figure. PNGs identical. Fix anything else.
- [ ] **Step 3: Commit** `refactor(landing): shared Brand, DownloadButton, Verse, Shot`

### Task 4: Header, Rail, Footer

**Files:**
- Create: `src/components/landing/Header.astro`, `Rail.astro`, `Footer.astro`
- Modify: `src/components/Landing.astro`

**Interfaces:**
- Consumes: `Brand`, `copy`, `rail(t)`, `RELEASES`.
- Produces (props):
  - `Header`, `Rail`, `Footer`: `{ lang: Lang }`.
  - Header owns:
    - `.top`, `.brand`, `.switch`, `.pill`, `.dim`, `.dot` CSS, and every `html[data-ground='dark']` header rule;
    - the script part that loads the 3D phone (`phone()`, `off()`, `import('../../scripts/stage')`) and runs the 3D switch (`aria-pressed`, `localStorage['phone-3d']`, `resize` dispatch).
  - Rail owns `.rail`, `.rail-label` and the rail button CSS, including the phone-deck rail rules.
  - Footer owns `footer` CSS.

- [ ] **Step 1: Extract the three components with their CSS and the header script.** The script reads `canvas.stage` from the document; the canvas stays in Landing.
- [ ] **Step 2: Run `compare`.** Expected: exit 0 except the known `large` diff.
- [ ] **Step 3: Check the 3D switch by hand.**
  - Run `pnpm preview`, open it at 1440 wide and toggle 3D twice.
  - The phone appears, then hides.
  - `localStorage['phone-3d']` reads `on`, then `off`.
  - After a reload, the choice is kept.
- [ ] **Step 4: Commit** `refactor(landing): Header, Rail, Footer components`

### Task 5: Feature pages

**Files:**
- Create: `src/components/landing/Step.astro`, `SideNav.astro`, `GotoDemo.astro`, `Private.astro`
- Modify: `src/components/Landing.astro`

**Interfaces:**
- Consumes: `Shot`, `copy`, `Step`, `chapterLabel`.
- Produces (props):
  - `Step`: `{ lang: Lang; step: Step; chapter: Step[]; chapterIndex: number; index: number }`.
    - It renders the whole `section.page.step` as today: `num`, `pose`, `alt`, `data-shots`.
    - It owns the `h2 + p::first-letter` drop cap and `.shot-inline-row` CSS. The shared step layout is in `landing.css`.
  - `SideNav`: `{ lang: Lang; chapter: Step[]; index: number }`.
    - It owns `.sides`, `.turn`, `.side` CSS.
    - It owns the `evenSides()` script, run on `document.fonts.ready` and `resize`.
  - `GotoDemo`: `{ lang: Lang }`.
    - It owns `.goto`, `.field`, `.suggestions`, `.status` CSS.
    - Its script runs `document.querySelectorAll<HTMLElement>('.goto').forEach(startGoto)`.
  - `Private`: `{ lang: Lang }`. It owns only what's specific to `.private` (the `h2` and `p` colours, the panel tint).

- [ ] **Step 1: Extract the four components.** Landing's chapter loop becomes a `chapters.map` of `<Step>` plus, after `highlights`, the lamp page. The lamp page stays inline until Task 6.
- [ ] **Step 2: Run `compare`.** Expected: exit 0 except the known `large` diff.
- [ ] **Step 3: Check by hand at 1440 and at 390 wide.**
  - The go-to demo types samples, and stops when focused.
  - ←/→ and the side arrows turn the side pages.
  - Side pages keep the numeral and the arrows in place.
- [ ] **Step 4: Commit** `refactor(landing): Step, SideNav, GotoDemo, Private components`

### Task 6: Hero, Interlude, Download, final Landing

**Files:**
- Create: `src/components/landing/Hero.astro`, `Interlude.astro`, `Download.astro`
- Modify: `src/components/Landing.astro`, `CLAUDE.md`

**Interfaces:**
- Consumes: `Verse`, `DownloadButton`, `Shot`, `Footer`, `APK`, `RELEASES`.
- Produces: `Hero`, `Interlude`, `Download`: `{ lang: Lang }`.
  - `Download` builds the QR code itself (`qrcode`, same options) and renders `<Footer>` inside its section.
  - Landing keeps:
    - `<Base>` with the same props;
    - `canvas.stage` with `textures(lang)`;
    - the composition;
    - the script that runs `startDeck` when `deck-on`, or the `.ink` IntersectionObserver otherwise;
    - `import '../styles/landing.css'`.

- [ ] **Step 1: Extract the three components.** Landing is about 100 lines with no `<style>` block left. Any rule still in it moves to its owner or to `landing.css`.
- [ ] **Step 2: Run `compare`.** Expected: exit 0 except the known `large` diff.
- [ ] **Step 3: Update `CLAUDE.md` (Landing page section).**
  - Change "Chapters are listed in `chapters` in `Landing.astro`" to point at `src/components/landing/data.ts`.
  - Add one line: "`Landing.astro` composes the sections in `src/components/landing/`; each component owns its CSS and its dark look (keyed on `[data-page][data-ground='dark']`), and page-wide rules are in `src/styles/landing.css`."
- [ ] **Step 4: Commit** `refactor(landing): Hero, Interlude, Download; Landing only composes`

### Task 7: Final verification

- [ ] **Step 1: Run the project checks.**

Run: `pnpm build && pnpm check:uno && node src/scripts/books.test.ts`
Expected: all three pass.

- [ ] **Step 2: Run `node scratch/landing-check/check.ts compare`.** Expected: exit 0 except the known `large` diff. The selector lint passes.
- [ ] **Step 3: Test a missing screenshot.**
  - Move `src/assets/screenshots/widget.png` and `src/assets/mockups/widget.webp` aside, then `pnpm build`.
  - In `dist/index.html`, `#widget` has no `data-shots` and no `figure`, and `data-textures` has no `widget` key.
  - Restore both files. `git status` is clean.
- [ ] **Step 4: Manual pass with the 3D phone on**, at 1440×900 and 390×844, both languages:
  - the pose on each page;
  - the phone's back on the privacy page;
  - side-page turns;
  - the header turning paper-coloured over the lamp, privacy and download pages;
  - rail labels on hover;
  - no light page tinted dark during a turn into or out of a dark page.
- [ ] **Step 5: Remove `scratch/`** (keep the `.git/info/exclude` line, or drop it). Hand the branch over for review.
