# Changelog

Every release of Glide Card, newest first. The same notes are on the [releases page](https://github.com/yshaish1/glide-card/releases).

## [v0.23.0](https://github.com/yshaish1/glide-card/releases/tag/v0.23.0) · 2026-12-26

Pictures and a new theme:
- Theme: **Lantern**, night blue with a colour for every tile, where whatever is on lights up. It has a light mode too.
- Button and title: `picture` adds a built-in room illustration (16 rooms and 14 scenes and devices, plus a `house` scene for titles that changes from morning to night with the real sunrise and sunset). On a button it lights up with the entity.
- Button and title: `picture_image` uses your own illustration; on a button, `picture_image_on` is shown while it is on.
- Button: `layout: picture` makes the picture itself the button, with the text under it.
- Editor: pick a picture from thumbnails, or upload your own. See docs/cards/button.md.

## [v0.22.3](https://github.com/yshaish1/glide-card/releases/tag/v0.22.3) · 2026-12-14

Bug fix:
- Pop-up: on short phones (such as iPhone Duo), a pop-up taller than the screen squeezed its rows so the cards drew over each other. The cards now keep their full height and scroll under the pop-up's title, which stays in place.

## [v0.22.2](https://github.com/yshaish1/glide-card/releases/tag/v0.22.2) · 2026-12-03

Housekeeping release: the repository is now validated by the HACS action, ahead of joining the HACS default store. No card changes since v0.22.1.

## [v0.22.1](https://github.com/yshaish1/glide-card/releases/tag/v0.22.1) · 2026-12-03

Bug fixes:
- Clock: shows 12- or 24-hour time as set in the user's Home Assistant profile (it was always 24-hour).
- Clock: the `secondary_entity` line is formatted like Home Assistant shows it, with its unit and translated state (it showed the raw state).
- Clock: turning `seconds` on or off takes effect right away, not at the next minute.
- Search: result cards pick up changes to `theme`, `size` and `tap_animation` without a page reload.
- Search: Home Assistant's card helpers are loaded once instead of on every render until ready.

## [v0.22.0](https://github.com/yshaish1/glide-card/releases/tag/v0.22.0) · 2026-10-30

Search page and clock: the `search` card can sit right on the dashboard (`inline: true`) and search another dashboard (`source: home-glass`), so a whole dashboard can be one big search box. A new `clock` card shows a large time and date with an optional second line, such as the Hebrew date. See docs/cards/search.md and docs/cards/clock.md.

## [v0.21.0](https://github.com/yshaish1/glide-card/releases/tag/v0.21.0) · 2026-10-30

Search: a new `search` card opens a sheet over your own dashboard. Type a word and the matching buttons appear, grouped by room and ready to tap. It also finds pages, pop-ups, device kinds ("ac" finds every AC) and entities that aren't on the dashboard, ordered by what this device taps most. See docs/cards/search.md.

## [v0.20.1](https://github.com/yshaish1/glide-card/releases/tag/v0.20.1) · 2026-10-29

Button: a line break in the secondary text (or its template output) starts a new line in the tile look.

## [v0.20.0](https://github.com/yshaish1/glide-card/releases/tag/v0.20.0) · 2026-10-29

#### One pop-up style: the bottom sheet

Pop-ups now slide up from the bottom edge on every screen:

- Full width on phones. On tablets and desktops they are centred and up to 600px wide, docked to the bottom.
- They close downward. Swipe the grabber down, tap outside, press X or Esc.

**Changed:** the centred dialog on wide screens and the morph out of the tapped tile are gone. The `position` option from v0.19 is removed too, and an existing `position` value is ignored, so no config changes are needed.

Includes the v0.19.x fixes: no stray panels from closed pop-ups, pop-ups stay open after a tap on phones, and no blurred ghost after closing on iOS.

## [v0.19.3](https://github.com/yshaish1/glide-card/releases/tag/v0.19.3) · 2026-10-29

On iPhone, closing some pop-ups left a blurred copy of the sheet on screen for about a second. A closed sheet is now taken out of rendering entirely once its close animation ends.

## [v0.19.2](https://github.com/yshaish1/glide-card/releases/tag/v0.19.2) · 2026-10-29

Fixes v0.19.0: on touch screens, a pop-up with `position: bottom` closed right after it opened. The click that follows the opening tap landed on the dimmed background. The background now closes the sheet only on a press that starts on it, so a real tap outside the sheet still closes it.

## [v0.19.1](https://github.com/yshaish1/glide-card/releases/tag/v0.19.1) · 2026-10-29

Fixes v0.19.0: with `position: bottom` on wide screens, closed pop-ups showed their grabber and glass panel at the bottom edge of the dashboard. They now stay hidden with the sheet.

## [v0.19.0](https://github.com/yshaish1/glide-card/releases/tag/v0.19.0) · 2026-10-29

#### Bottom-sheet pop-ups on every screen

Add `position: bottom` to a pop-up and it behaves like a bottom sheet on tablets and desktops too, not only on phones:

- It slides up from the bottom edge, centred, at the same 600px width as the modal.
- It closes downward, and you can drag the grabber down to dismiss it.
- `position: auto` (the default) is unchanged: a bottom sheet on phones and a centred modal that morphs out of its tile on wide screens.

The visual editor has a new **Opens as** select. [Pop-up docs](https://github.com/yshaish1/glide-card/blob/main/docs/cards/popup.md)

## [v0.18.0](https://github.com/yshaish1/glide-card/releases/tag/v0.18.0) · 2026-10-15

#### Dashboard backgrounds

![One dashboard on five backgrounds](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/backgrounds.webp)

A new card, `card_type: background`, paints the dashboard itself. It's invisible on the dashboard and shows a small label while you edit.

- **Match the theme:** each Glide theme now carries its own backdrop, in dark and light.
- **Ten presets:** aurora, sunset, ocean, forest, midnight, dusk, pastel, mint, rose and graphite.
- **Colour or gradient:** `color`, `color2` and `angle`.
- **Your photo:** `image`, plus an optional `image_night`, with `blur` and `dim`.
- **Slow drift:** `animate: true`. It stays off in lite mode and with reduced motion.
- **Scope:** by default the card paints only its own view. With `scope: dashboard` it paints every view without its own background card, including views with no Glide cards.

```yaml
type: custom:glide-card
card_type: background
background: preset
preset: aurora
scope: dashboard
```

[Background docs](https://github.com/yshaish1/glide-card/blob/main/docs/cards/background.md)

#### Seven new cover views

![Eleven cover views](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/views.webp)

The new views are mountains, beach, forest, desert, snow, field and pool, each with a night version (fireflies, a lit pool, a moon on the water). Use them with `view: pool`, for example. [Cover views](https://github.com/yshaish1/glide-card/blob/main/docs/cards/cover.md#views)

#### Fix

- Terminal theme: the scanlines from heading badges no longer spread across the whole page.

## [v0.17.0](https://github.com/yshaish1/glide-card/releases/tag/v0.17.0) · 2026-10-15

#### Five new themes

![Soft Clay, Terminal, Brutalist, Aurora and E-Ink](https://raw.githubusercontent.com/yshaish1/glide-card/main/docs/images/themes.webp)

Each theme has dark and light versions and works with every card, cover style and RTL.

| Theme | `theme:` | Look |
| --- | --- | --- |
| Soft Clay | `clay` | Neumorphic tiles pressed out of one matte colour; sunk in with a coral rim when on |
| Terminal | `terminal` | Green-screen CRT: phosphor green on black, monospace, scanlines, inverse when on, amber heat |
| Brutalist | `brutal` | Paper, thick black outlines, hard offset shadows, flat yellow, cyan, red and cobalt |
| Aurora | `aurora` | Night glass lit by violet, teal and pink; lit tiles glow in a gradient |
| E-Ink | `ink` | Monochrome paper and serif type, hairlines, no colour or blur; inverted when on, levels hatched |

Set `theme:` on a card, pick it in the editor, or set `glide-theme` in your HA theme for the whole dashboard.

The themes name fonts like Nunito Sans, JetBrains Mono, Space Grotesk, Outfit/Sora and Newsreader, and fall back to similar system fonts when those aren't installed. See [themes](https://github.com/yshaish1/glide-card/blob/main/docs/themes.md).

## [v0.16.1](https://github.com/yshaish1/glide-card/releases/tag/v0.16.1) · 2026-10-14

README and screenshots:
- A GIF of all eight cover styles opening and closing now sits at the top of the README (on GitHub and on the HACS page).
- New "What's new" section, and refreshed screenshots: every cover style, the hero with a Venetian tile and a More menu, and the nav with its menu open.

Nav bar:
- The More menu opens toward the middle of the bar, not toward the middle of the screen, so it never sticks out past the bar.
- It also lands in the right spot when the bar sits inside a transformed container.

## [v0.16.0](https://github.com/yshaish1/glide-card/releases/tag/v0.16.0) · 2026-10-14

Covers: **pick how your window opens** with `cover_style`:

| Style | Looks like |
| --- | --- |
| `blind` | Roller blind from the top (as before) |
| `bottom_up` | Shade rising from the sill |
| `roman` | Fabric Roman shade with soft folds |
| `venetian` | Horizontal slats that show the tilt (`current_tilt_position`) |
| `shutter` | Outdoor aluminium roller shutter with its box |
| `curtain` | Two drapes parting from the middle (as before) |
| `curtain_side` | One drape drawn to one side |
| `vertical` | Vertical blinds stacking to one side |

- `cover_side: start | end` picks where `curtain_side` and `vertical` gather. It follows the text direction, so `start` is the right side in Hebrew.
- You drag the way the cover opens. The plain fill (`view: color`) and the open and close button arrows follow the same direction.
- On fabric styles, `color` tints the fabric.
- When no style is set: device class `curtain` gets curtains and `shutter` gets the new roller shutter. Every other cover looks the same as before.

See [docs/cards/cover.md](https://github.com/yshaish1/glide-card/blob/main/docs/cards/cover.md#styles).

## [v0.15.2](https://github.com/yshaish1/glide-card/releases/tag/v0.15.2) · 2026-10-14

Nav bar:
- **One highlight:** a menu item (like "More") used to light up whenever you were on any page in its menu. If the menu also listed pages that are already in the bar, you got two highlights at once. Now the menu item lights up only for pages that aren't in the bar. On a page that is in the bar, only that page's item is highlighted.
- Inside the open menu, the current page is still marked.

## [v0.15.1](https://github.com/yshaish1/glide-card/releases/tag/v0.15.1) · 2026-10-14

Covers:
- **Smooth motion:** while a cover or curtain is opening or closing, the blind and drapes now move steadily instead of in steps. Home Assistant reports the position about once a second while the motor runs. Before, each report made the blind jump quickly and then wait for the next one. Now each step glides at a steady speed until the next report arrives, so the motion stays continuous.
- Dragging still follows your finger instantly, and the final settle when the cover stops is unchanged.
- Respects the reduced-motion setting.

## [v0.15.0](https://github.com/yshaish1/glide-card/releases/tag/v0.15.0) · 2026-10-14

Nav bar:
- **"More" menu:** give a nav item its own `items` list and tapping it opens a small glass menu just above it, instead of a full-screen pop-up. Each entry takes `name`, `icon`, `navigation_path` and `entity`, like a bar item.
- The menu item is highlighted while you are on one of its pages, and shows a dot while any entry's entity is on.
- The menu closes when you pick an entry, tap outside it, or press Escape. It lines up with the screen edge in both left-to-right and Hebrew right-to-left layouts.
- Items without `items` work exactly as before. See [docs/cards/nav.md](https://github.com/yshaish1/glide-card/blob/main/docs/cards/nav.md).

## [v0.14.5](https://github.com/yshaish1/glide-card/releases/tag/v0.14.5) · 2026-10-13

Covers:
- **Text chip shape:** the frosted chip behind a cover's name now has a softer 12px corner that matches the card's own corner, instead of a full pill. It also has more room at the sides, so the text no longer crowds the rounded ends. Slim cards keep their tight fit, and no card's height changes.

## [v0.14.4](https://github.com/yshaish1/glide-card/releases/tag/v0.14.4) · 2026-10-13

Covers:
- **Readable text over the view:** the name and the "40% Open" line now sit on a frosted glass chip that blurs what's behind it, so they stay readable over blinds, drapes, the built-in scenes and your own photos. It works in tile, pill and slim, follows the theme, and doesn't change any card's height. Plain-colour covers are unchanged.

## [v0.14.3](https://github.com/yshaish1/glide-card/releases/tag/v0.14.3) · 2026-10-13

All README images now show on the HACS page in Home Assistant. No card changes.

## [v0.14.2](https://github.com/yshaish1/glide-card/releases/tag/v0.14.2) · 2026-10-13

The README screenshots now show on the HACS page in Home Assistant (image links are absolute). No card changes.

## [v0.14.1](https://github.com/yshaish1/glide-card/releases/tag/v0.14.1) · 2026-10-13

Covers:
- **Open, stop and close buttons:** `cover_buttons: true` puts small round buttons where the badge was. Each one shows only when the cover supports it. Open greys out when fully open, close greys out when closed, and stop lights up while the cover moves. Works on covers without a position too, such as garage doors.
- **Sheer curtains:** the drapes are slightly see-through like real fabric. The creases stay dense and the view shows softly through the crests.

Docs:
- New README with fresh screenshots and GIFs of all three themes in light and dark, plus Hebrew RTL.
- A page per card under `docs/cards/` with options tables and examples.

## [v0.13.0](https://github.com/yshaish1/glide-card/releases/tag/v0.13.0) · 2026-10-13

Covers: curtains now look like curtains. Two folded drapes on a rod part from the centre, with the outdoor view in the gap, and you drag them sideways. Covers with the HA device class `curtain` switch automatically; `cover_style: curtain` or `cover_style: blind` forces either look (also in the visual editor). The fabric follows the theme, and `color` tints it (e.g. `color: "#b38b6d"`). Scenes, photo and day/night work the same as for blinds.

## [v0.12.0](https://github.com/yshaish1/glide-card/releases/tag/v0.12.0) · 2026-10-13

Covers: the tile is now a window. An outdoor scene sits behind a slatted blind that drops from the top, so a half-open cover shows half blind and half view. Pick `view: garden` (default), `sky`, `city` or `sea`, or use your own photo with `view_image: /local/yard.jpg`. The view turns to night (moon, stars, lit windows) when `sun.sun` is below the horizon, and clouds drift slowly (off under reduced motion). `view: color` keeps the old plain fill. Both options are in the visual editor.

## [v0.11.1](https://github.com/yshaish1/glide-card/releases/tag/v0.11.1) · 2026-10-10

Buttons: new `fill: false` option keeps the soft glass gradient (the button's color fading to white) instead of a solid fill when on. Light (pastel) custom colors now use a darker shade of themselves for the icon and the line under the name, so they stay readable.

## [v0.11.0](https://github.com/yshaish1/glide-card/releases/tag/v0.11.0) · 2026-10-10

New: card sizes. Every Glide widget now comes in `full` (today's look), `compact` (same layouts, tighter) or `slim` (the minimum).

- **Slim:** one-row tiles with the icon beside the name, one-line chips, a one-line media player, a small climate dial with −/+ beside it, and an icon-only nav that names only the active item.
- **Sections dashboards:** tiles, media and climate shrink by whole grid rows.
- **Set it per card** with `size: slim` (or the new Size switch in the editor), **or for the whole dashboard** with `glide-size: slim` in your HA theme. A card's own setting wins, and a pop-up passes its size on to the cards inside it.

## [v0.10.2](https://github.com/yshaish1/glide-card/releases/tag/v0.10.2) · 2026-10-10

Nav: slimmer bottom bar. Buttons are about 41px tall instead of about 54px (20px icon, 10px label, tighter padding), so the whole bar drops from about 66px to about 49px.

## [v0.10.1](https://github.com/yshaish1/glide-card/releases/tag/v0.10.1) · 2026-10-09

Pop-up: HA tile features inside a pop-up (for example the climate fan-speed buttons) now show their options. They were empty because the pop-up lived outside Home Assistant's page, where the features couldn't get their entity.

## [v0.10.0](https://github.com/yshaish1/glide-card/releases/tag/v0.10.0) · 2026-10-09

Chips: a chip can now show or hide on its own with `visibility`, in the same format as Home Assistant's card visibility (state, numeric_state, and, or). Hidden chips leave no gap, and the row updates live.

## [v0.9.4](https://github.com/yshaish1/glide-card/releases/tag/v0.9.4) · 2026-10-09

Nav: the bar now glides smoothly to the selected item on iPhone too. iOS ignored the browser's smooth scroll here, so the bar paused and then jumped. It now runs its own animation, moving together with the sliding pill. Touching the bar stops it, and it stays instant on page load and with reduced motion.

## [v0.9.3](https://github.com/yshaish1/glide-card/releases/tag/v0.9.3) · 2026-10-09

Nav: switching views now always animates. When the next view's bar is laid out a moment late (common on phones), it scrolls smoothly from where the bar you tapped was, and the selected pill slides over from the item you tapped instead of jumping. Size changes during the scroll adjust it smoothly. Reduced-motion settings are still respected.

## [v0.9.2](https://github.com/yshaish1/glide-card/releases/tag/v0.9.2) · 2026-10-09

Nav: fixes the selected item being left cut off after a view change (the bar stopped one item short of the end). The bar now re-checks whenever it or its items change size and scrolls the selected item fully into view, and checks again after a smooth scroll. It never overrides your own scrolling once you touch the bar. Also uses a scroll setting older iOS Safari accepts.

## [v0.9.1](https://github.com/yshaish1/glide-card/releases/tag/v0.9.1) · 2026-10-09

Nav: the item you tap is always shown in a scrolling bar. It is centred when possible; near either end the bar scrolls to that end so the item is fully visible. Fixes the selected item staying off-screen after switching views (the new view's nav was drawn before it had a width), and end items no longer sit under the edge fade.

## [v0.9.0](https://github.com/yshaish1/glide-card/releases/tag/v0.9.0) · 2026-10-09

New tap animation `random`: plays a different effect on each tap. It only picks effects the widget can show and never repeats one twice in a row. Set it per card (`tap_animation: random` or the editor dropdown) or dashboard-wide (`glide-tap-animation: random` in your HA theme).

## [v0.8.1](https://github.com/yshaish1/glide-card/releases/tag/v0.8.1) · 2026-10-09

Heading: the link chevron now sits on the middle of the title text.

## [v0.8.0](https://github.com/yshaish1/glide-card/releases/tag/v0.8.0) · 2026-10-09

#### Templates on buttons
Glide buttons can show live template text, like a Mushroom template card (e.g. "3 of 7 on").

- `name`, `secondary` (new line under the name), `badge` (corner pill), `icon` and `color` accept Home Assistant templates. Home Assistant renders them and updates them live.
- `secondary` replaces the automatic brightness/position text; `badge` replaces the state.
- A button with no `entity` works as a summary tile; on/off still follows `entity` when it's set.
- In the visual editor, the new **Templates** section holds these fields.
- Text that mixes Hebrew and English now reads in the right order on both Hebrew and English dashboards.

```yaml
secondary: >-
  {% set lights = area_entities('living_room') | select('match', 'light.') | list %}
  {{ lights | select('is_state', 'on') | list | count }} of {{ lights | count }} on
```

## [v0.7.1](https://github.com/yshaish1/glide-card/releases/tag/v0.7.1) · 2026-10-09

#### Liquid Glass
- **Dark cards are readable on a light dashboard:** in dark mode, Liquid Glass cards are now smoky dark glass instead of a thin white layer. Before, text and icons disappeared when the page behind them was light.
- On dark wallpapers they look about the same as before, just slightly deeper.

## [v0.7.0](https://github.com/yshaish1/glide-card/releases/tag/v0.7.0) · 2026-10-09

#### Tap animations
Tapping a button, chip, heading badge or nav bar item now plays an animation. The default is **Glass shine**: a light streak sweeps across the glass.

- **Choose per card:** a new "Tap animation" dropdown in the card editor, or `tap_animation:` in YAML. A pop-up passes its choice to the cards inside it.
- **Choose for the whole dashboard:** add `glide-tap-animation: ripple` to your HA theme. A card's own setting wins.
- **Options:** `shine`, `press`, `spring`, `ripple`, `glow`, `jelly`, `tilt`, `icon-pop`, `ring`, `deep-press`, `bloom`, `breathe`, `sparks`, `icon-flip`, `border-trace`, `nudge`, `badge-pop`, `none`
- Animations don't play while dragging a slider or holding a cover, and they turn off when the device asks for reduced motion

## [v0.6.5](https://github.com/yshaish1/glide-card/releases/tag/v0.6.5) · 2026-10-09

#### Buttons
- **Long names are readable:** on tile buttons, a long name now wraps onto a second line instead of being cut off with "…". Only names longer than two lines are shortened.
- On narrow tiles (e.g. 4 per row on a tablet) the padding, icon and text get slightly smaller so two lines plus the brightness/position line still fit in the standard 2-row tile
- Pill buttons are unchanged

## [v0.6.4](https://github.com/yshaish1/glide-card/releases/tag/v0.6.4) · 2026-10-09

#### Hebrew font
- **Hebrew text now uses Rubik** on every card and theme, so it looks the same on iPhone, Android and desktop instead of falling back to each device's system font
- English text and numbers keep each theme's own font, including in mixed text like "Netflix בסלון"
- The font is built into the card (about 13 KB): it works offline, makes no request to Google Fonts, and there's nothing to add in Home Assistant

## [v0.6.3](https://github.com/yshaish1/glide-card/releases/tag/v0.6.3) · 2026-10-09

#### Climate card
- **Room temperature on the ring:** a small dot marks the current room temperature, while the coloured arc and knob show the set temperature
- **Clear off state:** when the thermostat is off, the dial and ± buttons turn grey and are locked (the label reads "Off" / "כבוי"). Turn it on from the mode buttons.
- The temperature stays centred in the arc on short cards, and the default height is 8 rows (v0.6.2)

#### Pop-ups
- Fixed a pop-up (e.g. "עוד") sometimes not opening after switching views, which could also leave the page unable to scroll until refresh (v0.6.1)

## [v0.6.0](https://github.com/yshaish1/glide-card/releases/tag/v0.6.0) · 2026-10-09

#### Soft tinted glass (Glass theme)
- Each card gets its own soft glass tint (mint, sky, lilac, peach or sand) with one gentle corner glow. The tint is picked from the entity, so it stays the same on every device and neighbouring cards differ.
- Tiles that are on glow in their device's color
- The climate card keeps a calm tint (its mode color already shows in the strip and arc), and a row of chips shares one faint tint
- Dark mode uses the same idea at a much lower strength
- Bubble and Material are unchanged

#### Blinds tile redesign (v0.5.0)
- The fill rises from the bottom, matching how far the blind is open
- A soft "67%" badge, and "67% Open" / "67% פתוח" under the name
- Drag up to open and down to close. On a phone, hold still for a moment before dragging, so a quick swipe still scrolls the page.

## [v0.4.0](https://github.com/yshaish1/glide-card/releases/tag/v0.4.0) · 2026-10-09

#### Climate card redesign
- Rounded square icon, clear subtitle ("Heating to 21.5°", "Idle · 25.0°", "Off") and an "Active" chip while running
- Accent strip on the top edge, gradient arc, "Current" temperature pill and a "Step" label between larger -/+ buttons
- All modes on one row, with a divider above them
- Works in every theme; `theme: material` matches the mockup
- Hebrew: the degree sign stays after the number

#### Nav bar fix (v0.3.1)
- When switching views, the bar no longer highlights the wrong item. HA keeps each view's bar in memory, and a bar coming back from memory showed the item tapped last time.
- The highlight now sits inside the selected button and slides smoothly from one view's bar to the next.

## [v0.3.0](https://github.com/yshaish1/glide-card/releases/tag/v0.3.0) · 2026-10-08

- New `card_type: heading`: section title with a fading divider, plus optional icon, subtitle, entity badges and a link chevron. Replaces HA's plain heading cards.
- Tiles show the state once (in the badge), and scenes/scripts no longer show an off badge.
- Hebrew/Arabic status text uses the body font instead of letter-spaced monospace.

## [v0.2.0](https://github.com/yshaish1/glide-card/releases/tag/v0.2.0) · 2026-10-08

New card types:
- `card_type: chips`: a row of small info chips (icon, label, value) that scrolls sideways when it doesn't fit. Weather shows condition · temperature, timestamp sensors show HH:mm, and colors use HA names like `light-green`.
- `card_type: title`: a page title with a subtitle.

Includes the nav fixes from 0.1.3-0.1.5.

## [v0.1.5](https://github.com/yshaish1/glide-card/releases/tag/v0.1.5) · 2026-10-08

Nav bar: the active indicator appears in place on page load instead of sliding in from the edge.

## [v0.1.4](https://github.com/yshaish1/glide-card/releases/tag/v0.1.4) · 2026-10-08

Nav bar: tighter buttons under 600px wide, so about five items fit on a phone.

## [v0.1.3](https://github.com/yshaish1/glide-card/releases/tag/v0.1.3) · 2026-10-08

Nav bar: items that don't fit scroll sideways and the current page is centred; `pinned: true` keeps an item (e.g. a "more" pop-up) at the end.

## [v0.1.2](https://github.com/yshaish1/glide-card/releases/tag/v0.1.2) · 2026-10-08

Actions: call-service, perform-action, url, assist and fire-dom-event now go through Home Assistant's own action handler, so `target`, `data` and `confirmation` work like in built-in cards.

## [v0.1.1](https://github.com/yshaish1/glide-card/releases/tag/v0.1.1) · 2026-10-08

Buttons: new `color` option. An HA color name (`cyan`, `light-blue`, `amber`...) or any CSS color; replaces the per-domain color.

## [v0.1.0](https://github.com/yshaish1/glide-card/releases/tag/v0.1.0) · 2026-10-08

First test build: button, pop-up sheet, nav, climate and media cards with Liquid Glass, Refined Bubble and Material You themes.
