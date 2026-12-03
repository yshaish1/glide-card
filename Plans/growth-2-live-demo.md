# Growth step 2: Live demo on GitHub Pages

**Start a session with:** "Continue Plans/growth-2-live-demo.md"

## Goal
A page anyone can open to try Glide Card in the browser without Home Assistant, linked at the top of the README and as the repo homepage. "Looks nice" becomes "I just used it".

## Context / Constraints
- `playground/` already runs the cards against a mock Home Assistant (`playground/mock-hass.ts`, `playground/ha-icon.ts`) with `npm run dev` (`vite --open playground/`). Pages: `index.html`, `search.html`, `home-search.html`, `shots.html` (screenshots only, leave it out of the demo).
- `vite.config.ts` currently builds only the library (`build.lib`). The demo needs its own build so it doesn't change `dist/glide-card.js`.
- The site is served at `https://yshaish1.github.io/glide-card/`, so it needs `base: "/glide-card/"`.
- `playground/data-local` may hold private data: check what's in it and keep it out of the public site.

## Steps
- [x] A separate public page, `playground/demo.html` + `demo.ts`. The personal playground (`index.html`, with the family title, and `data-local/` with real HA exports) is **not** published
- [x] Sample data moved into `playground/demo-data.ts` (generic English names + Hebrew names), shared with `shots.ts`; album art drawn locally (no picsum)
- [x] `vite.demo.config.ts` (root `playground/`, base `/glide-card/`, only demo.html → `demo-dist/index.html`); scripts `npm run demo` / `npm run demo:build`; `demo-dist` in `.gitignore`
- [x] MDI icons load as their own chunk (`playground/ha-icon.ts`): the page JS is 73 KB gzip, and the icons follow
- [x] `.github/workflows/pages.yml` (on push to main when src/playground change; current action versions) → Pages turned on (build_type workflow)
- [x] Checked in headless Chromium, local and live: desktop + phone, Lights pop-up, inline search ("lamp"), Hebrew RTL + Bubble theme; no console errors
- [x] Repo homepage = https://yshaish1.github.io/glide-card/
- [x] README link ("▶ Try the live demo" under the pitch)

## Status
Live at https://yshaish1.github.io/glide-card/ since 2026-12-03.

## Open questions
- None.
