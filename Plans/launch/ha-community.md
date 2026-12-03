# HA Community forum thread (draft)

**Where:** community.home-assistant.io → *Share your Projects* → *Dashboards & Frontend*
**Title:** Glide Card: themeable cards that feel like a native app (covers that move like real blinds, pop-up sheets, search, 8 designs)

---

Hi everyone,

I wanted my wall tablet and phone dashboards to feel like a native app, not a grid of boxes, so I built **Glide Card**: one custom card with eleven widgets that all share one look.

![cover styles](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/cover-styles.gif)

**▶ Try it in your browser first, no install needed:** https://yshaish1.github.io/glide-card/

**What's in it**
- **Buttons** you swipe to dim, set fan speed or cover position; hold for more-info. 17 tap animations.
- **Covers that look like your real windows:** blind, bottom-up shade, Roman, Venetian (slats follow the tilt), roller shutter, curtains, one-side curtain, vertical blinds, over 11 outdoor views (or your photo) that turn to night with the sun. They glide smoothly while the motor runs.
- **Pop-ups:** a bottom sheet on every screen size that swipes away. Any HA card works inside.
- **Search:** type "lamp" and the matching buttons appear, grouped by room and ordered by what you tap most. It can also sit right on the dashboard.
- **Nav bar** with a sliding indicator and a "More" menu; **climate** dial; **media** player; **chips**, **title**, **heading**, **clock** and a **background** card that paints the dashboard.
- **8 designs** (Liquid Glass, Refined Bubble, Material You, Soft Clay, Terminal, Brutalist, Aurora, E-Ink), each dark and light; three sizes.
- **Full RTL** (Hebrew/Arabic), gestures included.
- All in the visual editor. One small JS file, no runtime dependencies.

![themes](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/hero-dark.webp)

**Install:** HACS → search "Glide Card" *(before the HACS merge: add `https://github.com/yshaish1/glide-card` as a custom repository, type Dashboard)*.

**Quick start**
```yaml
type: custom:glide-card
card_type: button
entity: light.living_room
theme: glass
```
Or paste the [starter dashboard](https://github.com/yshaish1/glide-card/blob/main/docs/starter-dashboard.yaml) and swap in your entities.

GitHub: https://github.com/yshaish1/glide-card

I'd love feedback, especially on what's missing for your setup. Bugs go to GitHub issues, and screenshots of your dashboards are very welcome here!
