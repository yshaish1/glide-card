# Growth step 4: Launch posts (drafts)

**Start a session with:** "Continue Plans/growth-4-launch-posts.md"

## Goal
Drafts the owner can post where Home Assistant users look for dashboard cards, in each place's own tone.

## Context / Constraints
- Do this **after steps 1–3**, so every link leads to a store install, a demo and a clear README.
- Claude writes the drafts into `Plans/launch/`; **the owner posts them**. Claude doesn't post, send or DM anything.
- Lead with the visuals: `docs/images/cover-styles.gif` is the strongest; then themes, search, pop-up.
- Be genuine: a personal "why I built this", a request for feedback, and answers to comments. No spam, and no cross-posting the same text everywhere.
- Check each place's current self-promotion rules before posting (r/homeassistant has some).

## Steps
- [x] `Plans/launch/ha-community.md`: HA Community forum thread (Share your Projects → Dashboards & Frontend)
- [x] `Plans/launch/reddit.md`: an r/homeassistant GIF post, title, body and a first comment with the links
- [x] `Plans/launch/hebrew.md`: a Hebrew post for Israeli HA groups (RTL, Hebrew search "מזגן", the demo's Hebrew switch)
- [x] `Plans/launch/youtubers.md`: a personal outreach note template
- [x] Every claim checked against the code (17 tap animations, 8 cover styles, 11 views, 8 designs, Hebrew search words)

**Launch day (the owner does these; they're public, so Claude doesn't):**
- [ ] Wait for the HACS PR (#15519) to merge, then drop the "(before the HACS merge …)" parts of each draft
- [ ] Release **v1.0.0** (decided 2026-12-03) using `docs/RELEASING.md`: full release notes with the hero image. A Claude session can prepare and publish it on request
- [ ] Post the forum thread, then Reddit (weekday morning, US time), then the Hebrew groups; send 3–5 YouTuber notes
- [ ] Answer every comment in the first few hours; turn the feedback into GitHub issues
- [ ] A week later: add a stats row in `growth-roadmap.md`

## Status
Drafts done 2026-12-03. Launch waits for the HACS merge and the owner.

## Open questions
- Which Hebrew groups does the owner want to post in?
