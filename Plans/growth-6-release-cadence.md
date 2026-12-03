# Growth step 6: Release cadence and notes

**Start a session with:** "Continue Plans/growth-6-release-cadence.md"

## Goal
Releases that HACS users are glad to see: steady, meaningful and clearly explained, instead of many small updates on the same day.

## Context / Constraints
- History: 8 releases on 2026-10-09 and 5 on 2026-10-29. Every release is an update prompt for every HACS user.
- Release process today: bump `package.json` + `VERSION` in `src/glide-card.ts`, `npm run build` (commits `dist/glide-card.js`), commit, push, `gh release create vX.Y.Z dist/glide-card.js`.
- The HACS validation workflow runs daily; a red run should be fixed before releasing.

## Steps
- [x] `docs/RELEASING.md`: cadence rule, checklist, release-notes template (New / Fixed / Changed + one image), when to bump patch/minor/major
- [x] `scripts/release.mjs` (`npm run release -- x.y.z`): bumps both version places, runs typecheck + tests + build, warns if CHANGELOG has no entry, prints the commit/push/`gh release` commands. It never pushes or publishes
- [x] `scripts/stats.mjs` (`npm run stats`): prints the monthly row for `growth-roadmap.md` (downloads, stars, views, referrers)
- [ ] Optional: a monthly reminder (a `/schedule` routine) to run `npm run stats`. Only if the owner wants one

## Status
Done 2026-12-03.

## Open questions
- Does the owner want a monthly reminder?
