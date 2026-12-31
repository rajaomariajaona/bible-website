# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Anyone, worldwide, who reads the Bible on an Android phone (Android 7.0 or later). English and French speakers are served equally. They arrive on this site to learn what the app does and to install it from Google Play or GitHub.

## Product Purpose
Bible is a free Android Bible reader published by Tout est accompli. This site presents what the app really does and sends visitors to Google Play or GitHub to install it. Success is a visitor who understands the app's distinct features and installs it.

## Positioning
- **Tabs:** several passages and versions are open at once, like browser tabs.
- **Quick go-to:** type a short reference (`jn 3 16`) and jump straight to the verse, with fuzzy suggestions. Few Bible apps work this way.
- **Highlight brush:** highlights are painted with ink-like strokes, not flat boxes.
- **Free and private:** no account, no ads, no analytics, no tracking in the app. The website measures its visits (PostHog).
- **Configurable:** styles (Classic, Crayon), light and dark, type settings, copy formatting.
- **Semi-offline:** Bibles are downloaded once from apt-like repositories, then read fully offline.

## Operating Context
- The app is on Google Play (package `mg.toutestaccompli.bible`), in early access until `EARLY_ACCESS=false` is set: people contact the publisher to join. The APK is also on GitHub. Release notes are on the public `rajaomariajaona/bible-db` GitHub releases.
- The site is static Astro on Cloudflare Pages and makes no third-party requests.

## Capabilities and Constraints
Shipped features, from the app's CHANGELOG:
- Reading: tabs, Quick go-to, and parallel reading (a compared verse opens a second version in a split panel; both scroll together, verse by verse).
- Search: full-text search.
- Study: highlight brush, bookmarks with colors, notes, and a Library that gathers them.
- Daily verse: a page, a notification and a home-screen widget.
- Data: Google Drive sync across devices (optional), plus backup export and import.
- Bibles: downloadable from repositories, and users can add their own repositories.
- Appearance: Classic and Crayon (hand-drawn) styles, light and dark.
- Copy: configurable copy formatting.
- Interface languages: English and French.

Constraints:
- Android only.
- No version number is shown on the site.
- Legal pages (`/privacy-policy`, `/terms-of-service`) are synced from the app repo, stay English only, and keep their routes.
- The private app source repo is never named or linked.

## Brand Commitments
- Name: "Bible", published by "Tout est accompli". Shown as "Bible, by Tout est accompli".
- Tout est accompli describes itself as a group of co-labourers with Christ (1 Corinthians 3:9), called to proclaim the Gospel, manifest the power of the Kingdom of God and equip the saints for the work of the ministry until they reach maturity in Christ. The landing's wine interlude carries this statement and their link.
- Logo: `public/logo.svg` (terracotta spine, wine cover, peach flame).
- Colors come from the app palette (`app_colors.dart` in the app): primary wine `#7F0032`, secondary terracotta `#CC5B36` / peach `#FFC4AD`, tertiary teal `#0081A0`, neutrals `#FFF9FA` to `#131010`.

## Evidence on Hand
- Real app screenshots, captured by a Patrol test against real Bible text (KJV, French), in `src/assets/screenshots/`.
- Legal docs back these claims about the app: free, no account, no ads, no analytics, no tracking.
- There are no testimonials, reviews, ratings, download counts, press or partners. Never fabricate any of these.

## Product Principles
- Show the real app; claim only what has shipped.
- Privacy is a feature of the app: never claim that the website does not track.
- Reading comes first: the Bible text is the hero, the tools serve it.
- Equal care for English and French.
