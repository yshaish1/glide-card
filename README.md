# Glide Card

[![HACS][hacs-badge]][hacs-url]
[![Release][release-badge]][release-url]
[![License][license-badge]](https://github.com/yshaish1/glide-card/blob/main/LICENSE)

**Themeable Home Assistant cards that feel like a native app.** Swipe-to-dim buttons, covers that look like your real blinds and curtains, pop-up sheets, a floating nav bar, search, climate, media and more. Pictures that light up with the room, and nine designs, dark and light, with full RTL support.

**[▶ Try the live demo](https://yshaish1.github.io/glide-card/)**: every card and theme in your browser, no install needed.

![Eight cover styles opening and closing: blind, bottom-up shade, Roman shade, Venetian, roller shutter, curtains, one-side curtain and vertical blinds](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/cover-styles.gif)

*Your covers, the way they really open. Eight styles, moving smoothly while the motor runs. [See them all →](https://github.com/yshaish1/glide-card/blob/main/docs/cards/cover.md#styles)*

![Glide Card in Liquid Glass, Refined Bubble and Material You](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/hero-dark.webp)

## Installation

[![Open your Home Assistant instance and open this repository in HACS.][my-hacs-badge]][my-hacs-url]

<details open>
<summary><b>HACS (recommended)</b></summary>

1. In HACS, search for **Glide Card** (or click the **Open in HACS** button above).
2. Install **Glide Card**.
3. Reload the browser.

If it doesn't show up in the search (an older HACS, or a filtered list), add it by hand: in HACS go to the menu (⋮) → **Custom repositories**, add `https://github.com/yshaish1/glide-card` with the type **Dashboard**, then install it.

</details>

<details>
<summary><b>Manual</b></summary>

1. Download [`dist/glide-card.js`](https://raw.githubusercontent.com/yshaish1/glide-card/main/dist/glide-card.js) from this repo.
2. Copy it to `/config/www/`.
3. In **Settings → Dashboards → ⋮ → Resources**, add `/local/glide-card.js?v=1` as a **JavaScript module**.
4. Reload the browser. After each update, bump `?v=` so browsers don't keep the old file.

</details>

> [!TIP]
> If a new version doesn't show up, clear the browser cache. In the Companion app, use **Settings → Companion app → Debugging → Reset frontend cache**.

## Quick start

Add a card, pick **Glide Card** in the card picker, and choose a type. Or in YAML:

```yaml
type: custom:glide-card
card_type: button
entity: light.living_room
theme: glass      # glass | bubble | material | clay | terminal | brutal | aurora | ink | lantern
```

**Want a whole dashboard?** Paste the [starter dashboard](https://github.com/yshaish1/glide-card/blob/main/docs/starter-dashboard.yaml) into a new dashboard's raw configuration editor and swap in your entities. It has a clock, chips, inline search, buttons, covers, climate, media, a pop-up and the nav bar.

## Why Glide

- **One card, eleven widgets.** Button, pop-up, nav bar, search, clock, climate, media, chips, title, heading and background, all as `custom:glide-card`, all in the visual editor.
- **Covers that match your windows.** Eight open styles over eleven outdoor views (or your photo), with day and night following the sun. They move smoothly while the motor runs.
- **Pictures on your buttons.** 30 built-in illustrations of rooms, scenes and devices that light up with the entity, or upload your own. A title can show a house whose sky follows your real sunrise and sunset.
- **Nine designs.** Liquid Glass, Refined Bubble, Material You, Soft Clay, Terminal, Brutalist, Aurora, E-Ink and Lantern, each in dark and light. Switch per card or for the whole dashboard.
- **Made for touch.** Swipe a tile to set brightness or position, hold for more-info, drag the climate dial. Haptics, plus 17 tap animations (or a random one each tap).
- **Real pop-ups.** A bottom sheet that slides up on every screen and swipes away, and any HA card works inside.
- **Search your home.** Type a word and the matching buttons appear, grouped by room and ordered by what you use most.
- **A floating nav bar.** A sliding indicator, items that scroll, and a "More" menu for everything else.
- **Your dashboard background.** Match the theme, pick a preset, set a gradient or a blurred photo, per view or for every view.
- **Templates.** Name, icon, color, badge and secondary line accept HA templates.
- **Three sizes.** Full, compact and slim, per card or dashboard-wide.
- **Fast.** One small file with no dependencies at runtime. A lite mode drops the blur on slow wall tablets.
- **RTL.** Hebrew and Arabic dashboards mirror correctly, gestures included, with a built-in Hebrew font.

![Buttons with room and scene pictures, in Lantern dark, Lantern light and Liquid Glass](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/pictures.webp)

![The house banner in the morning, at noon, in the afternoon, in the evening and at night](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/house-day.webp)

![Light themes](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/hero-light.webp)

![Blinds and curtains](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/covers.gif) ![Pop-up sheet](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/popup.gif)

![Soft Clay, Terminal, Brutalist, Aurora and E-Ink themes](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/themes.webp)

![Search sheet](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/search.webp)

![Nav bar with the More menu open](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/nav.webp)

## Cards

| Card | What it does |
| --- | --- |
| **[Button](https://github.com/yshaish1/glide-card/blob/main/docs/cards/button.md)** | Tile or pill. Tap to toggle, hold for more-info, swipe to set brightness, speed or position. Templates, soft colors and [pictures](https://github.com/yshaish1/glide-card/blob/main/docs/cards/button.md#pictures). |
| **[Cover](https://github.com/yshaish1/glide-card/blob/main/docs/cards/cover.md)** | A window over one of eleven outdoor views (garden, sky, city, sea, mountains, beach, forest, desert, snow, field, pool) or your own photo, with night following the sun. 8 styles that match how your cover opens (blind, bottom-up shade, Roman, Venetian, roller shutter, curtains from the middle or to one side, vertical blinds). Optional open, stop and close buttons. |
| **[Pop-up](https://github.com/yshaish1/glide-card/blob/main/docs/cards/popup.md)** | A sheet opened by a `#hash`, holding any cards. |
| **[Search](https://github.com/yshaish1/glide-card/blob/main/docs/cards/search.md)** | A sheet that searches your dashboard's own buttons, pages and other entities as you type, ordered by what you use most. Also inline, over another dashboard. |
| **[Clock](https://github.com/yshaish1/glide-card/blob/main/docs/cards/clock.md)** | A large time and date with an optional entity line (a Hebrew date, say). |
| **[Nav bar](https://github.com/yshaish1/glide-card/blob/main/docs/cards/nav.md)** | A floating bar with a sliding indicator, scrolling items, pinned items and a "More" menu. |
| **[Climate](https://github.com/yshaish1/glide-card/blob/main/docs/cards/climate.md)** | A drag dial with −/+, and mode buttons. |
| **[Media](https://github.com/yshaish1/glide-card/blob/main/docs/cards/media.md)** | Artwork, progress, transport and volume. |
| **[Title and chips](https://github.com/yshaish1/glide-card/blob/main/docs/cards/chips.md)** | A page greeting, with an optional picture banner that changes through the day, and a row of info pills, with per-chip visibility conditions. |
| **[Heading](https://github.com/yshaish1/glide-card/blob/main/docs/cards/heading.md)** | A section heading with an icon, badges and an optional link. |
| **[Background](https://github.com/yshaish1/glide-card/blob/main/docs/cards/background.md)** | Paints the dashboard: theme, presets, gradient or a blurred photo, per view or for all views. |

![Cards](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/button.webp)

**More:** [shared options, sizes and tap animations](https://github.com/yshaish1/glide-card/blob/main/docs/options.md) · [themes](https://github.com/yshaish1/glide-card/blob/main/docs/themes.md)

## What's new

- **v0.23: Pictures and Lantern.** Buttons and titles can show an illustration: 30 built-in rooms, scenes and devices, or your own image, picked from thumbnails in the visual editor. On a button it lights up with the entity. `picture: house` turns the title into a banner that goes from morning to night with the sun. The new `lantern` theme is night blue with a colour for every tile. [Picture docs](https://github.com/yshaish1/glide-card/blob/main/docs/cards/button.md#pictures) · [Themes](https://github.com/yshaish1/glide-card/blob/main/docs/themes.md)
- **v0.22: Search page and clock.** The `search` card can sit right on the dashboard (`inline: true`) and search another dashboard (`source: home-glass`), so a whole dashboard can be one big search box. A new `clock` card shows a large time and date, plus an optional second line such as the Hebrew date. [Search docs](https://github.com/yshaish1/glide-card/blob/main/docs/cards/search.md) · [Clock docs](https://github.com/yshaish1/glide-card/blob/main/docs/cards/clock.md)

Every release is in the [changelog](https://github.com/yshaish1/glide-card/blob/main/CHANGELOG.md).

## Help and ideas

Questions and "show your dashboard" go in [Discussions](https://github.com/yshaish1/glide-card/discussions); bugs and feature ideas in [issues](https://github.com/yshaish1/glide-card/issues/new/choose).

## Develop

```bash
npm install
npm run dev     # playground with a mock HA: themes, dark/light, Hebrew RTL, phone/tablet/desktop
npm run demo    # the public live demo page
npm test
npm run build   # -> dist/glide-card.js
npm run shots   # regenerate the README images in docs/images (needs ffmpeg)
```

## License

[MIT](https://github.com/yshaish1/glide-card/blob/main/LICENSE)

[hacs-badge]: https://img.shields.io/badge/HACS-Default-41BDF5.svg?style=flat-square
[hacs-url]: https://hacs.xyz/
[release-badge]: https://img.shields.io/github/v/release/yshaish1/glide-card?style=flat-square
[release-url]: https://github.com/yshaish1/glide-card/releases/latest
[license-badge]: https://img.shields.io/github/license/yshaish1/glide-card?style=flat-square
[my-hacs-badge]: https://my.home-assistant.io/badges/hacs_repository.svg
[my-hacs-url]: https://my.home-assistant.io/redirect/hacs_repository/?owner=yshaish1&repository=glide-card&category=plugin
