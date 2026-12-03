# Growth step 5: GitHub discoverability

**Start a session with:** "Continue Plans/growth-5-discoverability.md"

## Goal
People searching GitHub for Home Assistant cards find Glide Card, and the link looks good when it's shared.

## Context / Constraints
- Current topics: `hacs`, `home-assistant`, `lovelace`, `lovelace-custom-card`. There's no homepage and no issue templates.
- Uploading the social preview image has no API: the owner does it in Settings → General → Social preview.

## Steps
- [x] Topics (12 now): `gh repo edit yshaish1/glide-card --add-topic home-assistant-frontend,custom-card,dashboard,lovelace-card,home-assistant-card,hacs-plugin` (max 20 topics)
- [ ] Homepage: the demo URL from step 2 (set in step 2)
- [x] Social preview image (`scripts/social.mjs` → `docs/images/social.png`). **Owner:** upload it in Settings → General → Social preview — no API for this, 1280×640: the hero with the name and pitch; generate it in `docs/images/social.png` (Playwright from a small HTML page, like `scripts/screenshots.mjs`); the owner uploads it
- [x] `.github/ISSUE_TEMPLATE/bug.yml` (HA version, Glide version from the console banner, card YAML, theme, browser/app) and `feature.yml`; `config.yml` pointing questions to Discussions
- [x] Turn on GitHub Discussions (`gh repo edit --enable-discussions`) for questions and "show your dashboard"
- [x] Description updated (adds covers, search, clock; 8 designs). Check that the description matches the current features (it doesn't mention search or clock)

## Status
Done 2026-12-03, except the social preview upload (owner) and the homepage (step 2).

## Open questions
- None (Discussions turned on).
