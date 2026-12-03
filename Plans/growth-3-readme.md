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
- [ ] New order: title + one-line pitch → cover GIF → badges + "Try the demo" (step 2) → **Install** → **Quick start** → a feature tour with images → card list linking to docs → What's new (latest 2 only) → Contributing/License
- [ ] Quick start: install, then a 3-line YAML (`type: custom:glide-card`, `card_type: button`, `entity: light.living_room`), plus a picture of the result
- [ ] Starter dashboard: `docs/starter-dashboard.yaml`, a full sections view (title, chips, buttons, cover, climate, media, nav, a pop-up) with entity ids that are easy to find and replace; link it from the Quick start
- [ ] Add `CHANGELOG.md` with every release (build it from the README's "What's new" and `gh release list`/release notes); the README keeps the latest 2 and a link
- [ ] "How it's different" — 3–4 honest bullets (8 cover styles moving with the motor, 10 themes dark+light, full RTL/Hebrew, search across the dashboard, pop-up sheets built in), written without knocking other cards
- [ ] After the HACS PR is merged: install = "search for Glide Card in HACS"; keep the custom-repository way as a fallback in a collapsed section
- [ ] Check every link and image in the rendered README on GitHub

## Status
Not started.

## Open questions
- Keep the hero image light or dark by default? (Today it's dark; GitHub can switch by colour scheme with `<picture>`.)
