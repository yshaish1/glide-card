# v0.22.1 bug-fix release

## Context
The last release (v0.22.0) was on 2026-10-30, so HACS users see no recent activity. The goal is a small patch release: a few real bug fixes (no new features) published as v0.22.1, so it shows up as an update in HACS. There are no open GitHub issues, and typecheck and the 116 tests pass, so the fixes come from reading the newest code (the clock and search cards, added in 0.21/0.22).

## Fixes

### 1. Clock: secondary entity shows the raw state (`src/cards/clock.ts`)
`render()` prints `hass.states[id].state` as-is: no unit ("22.5", not "22.5 °C"), untranslated states ("sunny"), and ISO timestamps.
→ Use the existing `compactValue(hass, s)` from `src/core/format.ts` (the same formatter the chips use), keeping the unknown/unavailable guard via `isUnavailable` from `src/core/entity.ts`.

### 2. Clock: ignores the user's 12h/24h setting (`src/cards/clock.ts`, `src/core/types.ts`)
The time is formatted with a hard-coded `hourCycle: "h23"`, so users who chose 12-hour time in their HA profile still get 24-hour time.
→ Read `hass.locale.time_format` (`"12" | "24" | "language" | "system"`): `"12"` → `hour12: true`, `"24"` → `hourCycle: "h23"`, `"language"` / missing → the locale's default, `"system"` → the browser's default. Add `time_format?: string` to the `locale` type in `types.ts`. Use `hass.locale?.language ?? hass.language`, as `format.ts` does.

### 3. Clock: toggling `seconds` in the editor doesn't take effect until the next minute (`src/cards/clock.ts`)
The timer is only started in `connectedCallback`, so after a config change it keeps the old minute cadence.
→ Override `setConfig` to clear the timer and call `tick()` again when connected.

### 4. ~~Search: clearing the field can bring the old results back~~ — DROPPED: not a real bug (the debounce reads `this.query`, which clear() has already emptied); a test confirmed it (`src/cards/search.ts`)
`clear()` resets `query`/`shown` but leaves the 80 ms debounce timer from `onInput` running. If you type and then tap ✕ quickly, the timer fires and sets `shown` back to the old query.
→ `clearTimeout(this.timer)` in `clear()`, followed by `requestUpdate()`.

### 5. Search: result cards keep an old theme/size after a config edit (`src/cards/search.ts`)
`setConfig` resets `index` but keeps the `els` cache, so cards built with the previous `theme` / `size` / `tap_animation` stay on screen.
→ Clear `this.els` in `setConfig`.

### 6. Search: the card helpers are loaded again on every render (`src/cards/search.ts`)
`render()` calls `loadCardHelpers()` on every render until the first call has resolved.
→ Keep the pending promise in a field, so it is requested only once.

## Tests (`test/`)
- `format.test.ts` or a new `clock.test.ts`: clock time follows `time_format` "12"/"24", and the secondary line uses the formatted value (with its unit).
- `search.test.ts`: clear() after typing, then advance the fake timers → no results shown.

## Release steps
1. Copy this plan to `Plans/v0221-bug-fixes.md` (project rule).
2. Make the fixes above; run `npm run typecheck`, `npm test`, `npm run build` (this rebuilds `dist/glide-card.js`).
3. Bump the version to 0.22.1 in `package.json` and in `VERSION` in `src/glide-card.ts`, then rebuild.
4. Update `docs/cards/clock.md`: the time follows the HA profile's 12/24-hour setting.
5. Commit in the repo's one-line style ("Clock and search fixes: …, v0.22.1"), with **no** Claude co-author trailer (per memory).
6. `git push`, then `gh release create v0.22.1 dist/glide-card.js` with short notes listing the fixes. This makes it appear as an update in HACS.

## Verification
- typecheck, tests and build all pass.
- `npm run dev`: in the playground, the clock shows 12h when `time_format: "12"` is set on the mock hass, and the secondary line shows a unit; in the search, type then clear quickly → the results go away.
- After release: `gh release list` shows v0.22.1 as Latest, with `glide-card.js` attached.

## Status
- [x] Fixes 1, 2, 3, 5, 6 done, with tests in test/clock.test.ts (all fail on the old code)
- [x] Fix 4 dropped (not a real bug)
- [x] Version 0.22.1, docs, build
- [ ] Commit, push, GitHub release
