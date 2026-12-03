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
- [ ] Read the playground pages and decide what the demo shows: theme switcher, light/dark, a sample dashboard of every card type, search
- [ ] Check `playground/data-local` and anything else the pages load for private data (real entity names, photos); swap in generic sample data
- [ ] Add `vite.demo.config.ts`: root `playground/`, `base: "/glide-card/"`, multi-page `rollupOptions.input` (index + search), `outDir: demo-dist`; add the `demo-dist` folder to `.gitignore`
- [ ] Add the `npm run demo:build` script
- [ ] Add `.github/workflows/pages.yml`: on push to main → npm ci → demo build → `actions/upload-pages-artifact` → `actions/deploy-pages`
- [ ] Turn on Pages with the source "GitHub Actions" (`gh api -X POST repos/yshaish1/glide-card/pages -f build_type=workflow`, or the owner does it in Settings)
- [ ] Make the demo work well on a phone (most HA users will open it there); add a small "Install with HACS" banner that links to the repo
- [ ] README: a "▶ Try the live demo" link next to the HACS badge; `gh repo edit yshaish1/glide-card --homepage https://yshaish1.github.io/glide-card/`
- [ ] Check the deployed site in a browser (desktop + a phone-sized window)

## Status
Not started.

## Open questions
- Should the demo be a single "showcase" page or keep the separate playground pages? Recommended: one showcase page plus the search page.
