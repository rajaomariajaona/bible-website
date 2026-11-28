# CLAUDE.md

@AGENTS.md

## Overview

Static Astro site for the Bible Android app: a homepage (logo + links) and the two legal pages, `/privacy-policy` and `/terms-of-service`. The privacy policy URL is the one given to Google (OAuth consent screen), so keep these routes stable.

## Commands

```bash
pnpm install
pnpm dev        # dev server
pnpm build      # static build to dist/
pnpm preview    # serve dist/
pnpm check:uno  # proves the UnoCSS blocklist keeps utilities to layout
```

## Legal pages

- `src/content/legal/*.md` are copied from the app's source repo on each app release (and on manual runs of its sync workflow). **Never edit them here**: the next sync overwrites them. Change them in the app repo.
- `src/pages/[slug].astro` renders every file of the `legal` collection (`src/content.config.ts`). The page `<title>` is the doc's first heading, so no title is hardcoded.

## Styling

- UnoCSS with `@unocss/preset-wind4` is for **layout only**: display, flex, grid, gap, padding, margin, sizes, alignment, position, breakpoints. The `blocklist` in `uno.config.ts` makes color, typography, border, radius and shadow utilities generate nothing. Don't loosen it. After any change to it, run `pnpm check:uno` and add the new cases to `scripts/check-uno.ts`.
- Everything else is CSS: the tokens and element styles in `src/styles/global.css`, or a component's scoped `<style>`. Use the tokens (`--surface`, `--on-surface`, `--on-surface-variant`, `--primary`, `--primary-container`, `--outline-variant`), never raw colors.
- The tokens mirror the app's Classic theme, light and dark (`prefers-color-scheme`). If the app's palette changes, update them to match.
- Font: DM Sans, self-hosted with `@fontsource-variable/dm-sans`.

## Deploy

Cloudflare Pages builds from GitHub on every push to `main` (build `pnpm build`, output `dist`). There are no GitHub Actions in this repo.

## Remotes

`origin` fetches from GitHub and pushes to both GitHub and GitLab, over SSH. The legal sync pushes to GitHub only: `git pull` before pushing, so GitLab gets those commits too.

## Rules

- Never name or link the app's source repo anywhere (code, docs, commits). It is private. Links to the public `bible-db` repo inside the legal docs are fine.
- No third-party requests from the site: no CDNs, no Google Fonts, no analytics. The privacy policy promises no tracking.
