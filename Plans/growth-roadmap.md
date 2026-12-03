# Growth roadmap

## Goal
Get Glide Card found and used: into the HACS default store first, then easy to try (live demo), easy to start (README), and announced where Home Assistant users look.

## Context / Constraints
- Baseline on 2026-12-03: **33** release downloads in total (almost all the owner's own), **1** star, 0 forks, **0** page views and 19 clones in the last 14 days, 0 open issues.
- Not in the HACS default store, so users can only add it as a custom repository. This is the main blocker.
- HACS doesn't publish install counts for dashboard cards. Release downloads of `glide-card.js` are the closest measure (HACS downloads the release asset on every install and update).
- Commits have no Claude co-author/session trailers (see memory).
- Claude never posts on forums, Reddit or social media. It drafts, and the owner posts.

## Steps (one session each, in this order)
| # | Step | Plan | Status |
|---|---|---|---|
| 1 | HACS default store submission | [growth-1-hacs-store.md](growth-1-hacs-store.md) | Waiting for review: [hacs/default#15519](https://github.com/hacs/default/pull/15519), checks green |
| 2 | Live demo on GitHub Pages | [growth-2-live-demo.md](growth-2-live-demo.md) | Done: https://yshaish1.github.io/glide-card/ |
| 3 | README: quick start, starter dashboard, changelog | [growth-3-readme.md](growth-3-readme.md) | Done (install wording changes after the HACS merge) |
| 4 | Launch post drafts | [growth-4-launch-posts.md](growth-4-launch-posts.md) | Not started (after 1–3) |
| 5 | GitHub discoverability | [growth-5-discoverability.md](growth-5-discoverability.md) | Done (owner uploads the social preview); homepage set |
| 6 | Release cadence and notes | [growth-6-release-cadence.md](growth-6-release-cadence.md) | Not started |

Steps 2, 3 and 5 don't depend on step 1 being merged, so they can go ahead while the HACS PR waits for review.

## How to measure (run each month; add a row below)
```sh
R=yshaish1/glide-card
gh api "repos/$R/releases?per_page=100" -q '[.[].assets[].download_count]|add'   # total downloads
gh api repos/$R -q '{stars:.stargazers_count,forks:.forks_count}'
gh api repos/$R/traffic/views -q '{count,uniques}'        # last 14 days
gh api repos/$R/traffic/popular/referrers                  # where visitors come from
```

| Date | Downloads (total) | Stars | Views (14 d) | Notes |
|---|---|---|---|---|
| 2026-12-03 | 33 | 1 | 0 | Baseline, before the store submission |

## Targets
First milestone: in the HACS store, then about 100 downloads and 50 stars after the launch posts.

## Decisions
- 2026-12-03: HACS doesn't need 1.0. The PR went in on v0.22.2; **1.0.0 is released at launch** (step 4), once the demo and README are ready.

## Open questions
- None yet.
