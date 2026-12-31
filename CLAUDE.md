# CLAUDE.md

@AGENTS.md

## Overview

Static Astro site for the Bible Android app: a landing page in English (`/`) and French (`/fr/`) with Google Play and GitHub download buttons, and the two legal pages, `/privacy-policy` and `/terms-of-service` (English only). The privacy policy URL is the one given to Google (OAuth consent screen), so keep these routes stable.

## Commands

```bash
pnpm install
pnpm dev        # dev server
pnpm build      # static build to dist/
pnpm preview    # serve dist/
pnpm check:uno  # proves the UnoCSS blocklist keeps utilities to layout
```

## Landing page

- `src/components/Landing.astro` renders both languages. It only composes the sections in `src/components/landing/` (`Header`, `Hero`, `Step`, `Interlude`, `Download`, `Rail`, plus shared `Verse`, `DownloadButton`, `Shot`, `Brand`); each owns its markup, scoped CSS and script, and its dark look is keyed on `[data-page][data-ground='dark']`. Page-wide rules (deck, stage, brush) are in `src/styles/landing.css`, imported last by `Landing.astro` so they win ties. All copy lives in `src/i18n/en.ts` and `src/i18n/fr.ts`, which have the same keys. Every claim must be a shipped feature (the app's CHANGELOG) or stated in the legal docs; the Tout est accompli interlude carries the publisher's own statement, given in `PRODUCT.md`. No testimonials, ratings or download counts. Product facts are in `PRODUCT.md`, the visual system in `DESIGN.md`.
- Screenshots in `src/assets/screenshots/*.png` are real captures made by the app's screenshot test (`just screenshots <device> --out <this folder>` in the app repo). A `<name>-fr.png` replaces `<name>.png` on `/fr/`. A missing shot just leaves its section without an image.
- `src/assets/mockups/phone-skin.webp` is the 3D phone captured straight on with an empty screen. The inline figures (phones, reduced motion, no WebGL; `Shot.astro`) lay each screenshot in its screen and draw the camera pill on top, and the live demo (`DemoApp.astro`) runs in the same hole; both use screen insets measured on it. A new screenshot needs nothing else. Run `pnpm mockups` only when the phone model changes, then remeasure the insets. It needs a Chromium: Playwright's, or `CHROME=/path/to/chrome`.
- The landing is a deck of full-screen pages (`src/scripts/deck.ts`): one wheel notch, key or swipe turns one page with an ink-wipe mask. It runs from 960px when an inline script in `Base.astro` sets `deck-on` (motion allowed); under reduced motion the same pages scroll with CSS scroll-snap. Below 960px there is no deck and no snap: the pages scroll as one plain page with 2D screenshots (crossing 960px reloads the page), and a chapter's side pages show one at a time, swapped in place by their arrows (`SideNav.astro`). Each page is a `[data-page]` section with one screenshot. Pages sharing a `data-chapter` are side pages: they also turn sideways (←/→, horizontal swipe, their arrows), and scrolling walks through them. The chapter rail has one mark per chapter. Chapters are listed in `chapters` in `src/components/landing/data.ts`.
- The 3D phone (`src/scripts/stage.ts`, three.js + GSAP, bundled from npm) needs WebGL2 (`gl-ok`) and shows when `stage-on`: only from 960px (never on phones), on by default there, and the header's 3D switch saves the visitor's choice in `localStorage` (`phone-3d`, never sent anywhere). It is only downloaded once switched on. Otherwise the same screenshots show inline. The "Try the app" button rides on the phone everywhere: `.try-app` (`Hero.astro`) follows the 3D phone, and each inline phone has its own (`Step.astro`). Each page names its pose in `data-pose` (table in `stage.ts`) and its screenshot in `data-shots`.
- The Quick go-to demo (`src/scripts/goto.ts`) types sample references until the visitor focuses it. Its suggestions come from the app's own go-to engine, the wasm build in `public/app/quick-go-to/` (part of the web demo submodule), linked in `package.json` as `bible-quick-go-to-wasm` and loaded only when the page runs.
- Two download buttons (`GetApp.astro`): Google Play, and the latest APK on GitHub. The `EARLY_ACCESS` build variable (set in Cloudflare Pages, then redeploy) picks the Google Play one: early access with a contact link by default, the listing itself with `EARLY_ACCESS=false`. `?is-early-access=true` or `false` in the landing's address overrides it for that visit. Both states are in the HTML (`data-early`, `data-store`), and the `early-access` class on `<html>` shows one.
- The Google Play button and the QR code (hidden in early access) point at the listing (`PLAY_STORE` in `src/components/landing/data.ts`). The QR code is a static image, `src/assets/play-store-qr.svg`, made on qrcode-monkey.com with the logo and palette: remake it if the listing's address changes, and check that it scans. The release notes links point at the public `bible-db` repo's releases. No version number is shown.
- `public/og.png` and `public/og-fr.png` are the 1200×630 link-preview cards (Open Graph tags in `Base.astro`). They are static renders of the site's type and palette with `reader.png` / `reader-fr.png`, so remake them if the hero copy or the reader shot changes.
- The site's address is written once, as `site` in `astro.config.mjs`; the `SITE_URL` build variable overrides it. Never hardcode it elsewhere: use `Astro.site`, or `{site}` in `src/llms.txt`.
- `src/llms.txt` (served at `/llms.txt`) is the plain Markdown summary for AI agents: what the app does, and links to the pages, the downloads and the legal docs. Its download lines follow `EARLY_ACCESS` (`src/pages/llms.txt.ts`). Update it whenever a feature ships, a page or route is added, moved or removed, or the download link changes. Same rule as the landing: shipped facts only.
- `src/pages/404.astro` must stay: without it Cloudflare Pages serves the landing's HTML with a 200 for every unknown path (including `/.well-known/*`).
- SEO lives in `Base.astro`: canonical URL, absolute `hreflang` links (the page itself, the other language, `x-default` English), and the landing's `MobileApplication` JSON-LD built in `Landing.astro` (facts only: never add a rating or review). `src/pages/sitemap.xml.ts` lists the same alternates.

## Legal pages

- `src/content/legal/*.md` are copied from the app's source repo on each app release (and on manual runs of its sync workflow). **Never edit them here**: the next sync overwrites them. Change them in the app repo.
- `src/pages/[slug].astro` renders every file of the `legal` collection (`src/content.config.ts`). The page `<title>` is the doc's first heading, so no title is hardcoded.

## Styling

- UnoCSS with `@unocss/preset-wind4` is for **layout only**: display, flex, grid, gap, padding, margin, sizes, alignment, position, breakpoints. The `blocklist` in `uno.config.ts` makes color, typography, border, radius and shadow utilities generate nothing. Don't loosen it. After any change to it, run `pnpm check:uno` and add the new cases to `scripts/check-uno.ts`.
- Everything else is CSS: the tokens and element styles in `src/styles/global.css`, or a component's scoped `<style>`. Use the tokens (`--surface`, `--on-surface`, `--on-surface-variant`, `--primary`, `--primary-container`, `--outline-variant`), never raw colors.
- The tokens mirror the app's Classic theme, light and dark (`prefers-color-scheme`). If the app's palette changes, update them to match.
- Fonts: DM Sans (the app's face) for reading, and Bricolage Grotesque for display, both self-hosted with `@fontsource-variable/*`.
- The landing page ignores the system theme: light paper with two fixed dark bands, wine and ink (the `--paper`, `--blush`, `--wine*`, `--peach*`, `--terracotta`, `--ink*`, `--hairline` tokens, from the app's full palette). The legal pages follow light/dark.

## Deploy

Cloudflare Pages builds from GitHub on every push to `main` (build `pnpm build`, output `dist`). There are no GitHub Actions in this repo.

## Remotes

`origin` fetches from GitHub and pushes to both GitHub and GitLab, over SSH. The legal sync pushes to GitHub only: `git pull` before pushing, so GitLab gets those commits too.

## Rules

- Never name or link the app's source repo anywhere (code, docs, commits). It is private. Links to the public `bible-db` repo inside the legal docs are fine.
- No third-party requests from the site except PostHog's data (EU): no CDNs, no Google Fonts. PostHog's code is bundled (`src/scripts/analytics.ts`), because the pages with the demo are cross-origin isolated. It runs without cookies or recordings until the visitor accepts them (`CookieBanner.astro`), and never sees inside the demo (`ph-no-capture`) or `/app/`. The privacy policy describes this: change them together.
