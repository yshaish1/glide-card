# Growth step 6: Release cadence and notes

**Start a session with:** "Continue Plans/growth-6-release-cadence.md"

## Goal
Releases that HACS users are glad to see: steady, meaningful and clearly explained, instead of many small updates on the same day.

## Context / Constraints
- History: 8 releases on 2026-10-09 and 5 on 2026-10-29. Every release is an update prompt for every HACS user.
- Release process today: bump `package.json` + `VERSION` in `src/glide-card.ts`, `npm run build` (commits `dist/glide-card.js`), commit, push, `gh release create vX.Y.Z dist/glide-card.js`.
- The HACS validation workflow runs daily; a red run should be fixed before releasing.

## Steps
- [ ] Write `docs/RELEASING.md`: a checklist (typecheck, tests, build, validation green, version in both places, CHANGELOG, release notes with an image, attach `dist/glide-card.js`)
- [ ] Release notes template: **New** / **Fixed** / **Changed**, written for users (what they'll notice), with 1 image or GIF for anything visual
- [ ] Cadence rule: collect fixes on `main` and release every 1–2 weeks; only security or "card is broken" fixes go out at once
- [ ] Optional: `scripts/release.mjs` that bumps both version places, builds, runs the tests and prints the `gh release create` command
- [ ] Add a monthly reminder to fill in the stats row in `growth-roadmap.md` (a `/schedule` routine, if the owner wants one)

## Status
Not started.

## Open questions
- Should a release script be added, or is the checklist enough?
