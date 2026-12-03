# Growth step 1: HACS default store submission

**Start a session with:** "Continue Plans/growth-1-hacs-store.md"

## Goal
Get `yshaish1/glide-card` into the HACS default store, so users find it by searching in HACS instead of adding a custom repository.

## Context / Constraints
- Copied from what worked for `yshaish1/ha-google-fonts` (hacs/default PR #7311, merged 2026-04-28).
- HACS's PR template warns that a PR gets closed if you request reviewers, or if the checklist and links are incomplete.
- hacs/default has 200+ open PRs, so a review can take weeks. HACS's bot also runs its own checks on the PR.
- The `plugin` file is a JSON list sorted case-insensitively. `yshaish1/glide-card` goes right before `yshaish1/ha-google-fonts`.

## Steps
- [x] Add `.github/workflows/validate.yml` (`hacs/action@main`, `category: plugin`, runs daily as well as on push)
- [x] Validation green: "All (8) checks passed" (https://github.com/yshaish1/glide-card/actions/runs/47058698592)
- [x] Release v0.22.2 after validation passed (https://github.com/yshaish1/glide-card/releases/tag/v0.22.2)
- [x] Fork `hacs/default`, branch `add-glide-card`, line added
- [x] PR opened 2026-12-03: https://github.com/hacs/default/pull/15519 (diff: `plugin +1`)
- [x] HACS bot checks on the PR are green (HACS action, Owner, Releases, Sorted, JSON schema, …; hassfest/core-domain skipped as they're integration-only)
- [ ] Waiting for a HACS maintainer review (don't request reviewers; check with `gh pr view 15519 -R hacs/default`)
- [ ] PR merged → update the README install steps (no "custom repository"), see step 3

## Commands used to open the PR (for reference)
If the scratchpad clone is gone, start from a fresh clone:
```sh
cd /tmp && gh repo fork hacs/default --clone --default-branch-only && cd default   # or: gh repo clone yshaish1/default
git checkout -b add-glide-card
# add the line  "yshaish1/glide-card",  just before  "yshaish1/ha-google-fonts",  in ./plugin
python3 -m json.tool plugin >/dev/null && git commit -am "Adds new plugin [yshaish1/glide-card]"
git push -u origin add-glide-card
gh pr create -R hacs/default --base master --head yshaish1:add-glide-card \
  --title "Adds new plugin [yshaish1/glide-card]" --body-file pr-body.md
```
`pr-body.md` = HACS's PR template, filled in as follows (don't add reviewers or attribution lines):
- Ticked: read the docs, added the HACS action, actions passing, link added, new release after validation.
- Left unticked: "(For integrations only) hassfest".
- Current release: https://github.com/yshaish1/glide-card/releases/tag/v0.22.2
- Successful HACS action: https://github.com/yshaish1/glide-card/actions/runs/47058698592
- hassfest: N/A — this is a plugin, not an integration
- Keep the template's hidden `<!-- tid:... -->` line at the end.

## Status
PR #15519 is open with all checks green, waiting for review (2026-12-03). Keep the daily validation workflow green while it waits.

## Open questions
- If HACS asks for changes on the PR, handle them in a new session using this file.
