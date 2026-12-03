# Growth step 3: README that gets people started

**Start a session with:** "Continue Plans/growth-3-readme.md"

## Goal
Someone landing on the repo understands what it is in 5 seconds and has a working card in 2 minutes.

## Context / Constraints
- `README.md` today: badges → cover GIF → hero image → a long "What's new" list (v0.15–v0.22) → Installation at line ~61. The install steps are hard to find.
- Install step 1 currently says to add a custom repository. Change it once the HACS PR (step 1) is merged.
- Images already in `docs/images/` (hero-dark/light, cover-styles.gif, themes, search, popup.gif, tap.gif, …). Reuse them; regenerate with `npm run shots` if needed.
- Card docs are in `docs/cards/*.md`; options in `docs/options.md`; themes in `docs/themes.md`.

## Steps
- [x] New order: pitch → "▶ Try the live demo" → cover GIF → hero → **Installation** (now line 17, was 61) → **Quick start** → Why Glide → image tour → Cards → What's new (latest 2) → Help and ideas → Develop → License
- [x] Quick start keeps the 3-line YAML and links the starter dashboard
- [x] `docs/starter-dashboard.yaml`: a sections dashboard (background, clock, chips, inline search, living room buttons/covers/fan/climate/media, bedroom pop-up, nav bar with search); every card's config checked against `setConfig`
- [x] `CHANGELOG.md` with all 51 releases (generated from the GitHub release notes)
- [x] "Why Glide" (was Features): eleven widgets, covers, designs, touch, pop-ups, search, nav, backgrounds, templates, sizes, speed, RTL. No comparisons with other cards
- [x] Every image and doc link checked to exist
- [ ] **After the HACS PR is merged:** HACS badge → "Default" (`https://img.shields.io/badge/HACS-Default-41BDF5.svg?style=flat-square`, link `https://hacs.xyz`); install step 1 → "Search for **Glide Card** in HACS" (keep the custom-repository way only as a fallback)

## Status
Done 2026-12-03, except the post-merge install wording.

## Open questions
- None (the hero stays dark; the light one is shown under "Why Glide").
