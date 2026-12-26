# Button

[← Back to README](../../README.md)

![Button](../images/button.webp)

A tile or a pill for any entity. Tap toggles it, hold opens more-info, and swiping sideways sets brightness, fan speed or cover position. The fill shows the level as you swipe, and HA updates when you let go.

![Tap animations](../images/tap.gif)

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `entity` | entity | | The entity to control. Leave it out for a summary tile driven by templates. |
| `name` | string / template | friendly name | Name on the tile. |
| `icon` | icon / template | entity icon | For example `mdi:lamp`. |
| `layout` | `tile` \| `pill` \| `picture` | theme default | A tile is 2 grid rows. A pill is one full-width row. `picture` makes the [picture](#pictures) itself the button, with the text under it. |
| `slider` | boolean | `true` | Swipe to set brightness, speed or position. |
| `color` | color / template | per domain | An HA color name (`amber`, `light-blue`, ...) or any CSS color. |
| `fill` | boolean | `true` | `false` keeps the soft glass gradient instead of a solid fill when on. |
| `secondary` | string / template | brightness / position | The line under the name. A line break in the text starts a new line (tile look). |
| `badge` | string / template | state | The corner pill. |
| `picture` | see [Pictures](#pictures) | | A room illustration in the corner of a tile. Its lamps light up while the entity is on. |
| `picture_image` | path | | Your own illustration, for example `/local/rooms/salon.png`, used when `picture` is not set. |
| `picture_image_on` | path | | The same illustration with the lights on. Without it, `picture_image` is dimmed while the entity is off. |
| `size` | `full` \| `compact` \| `slim` | `full` | See [sizes](../options.md#sizes). |
| `tap_action` / `hold_action` / `double_tap_action` | action | toggle / more-info / none | Standard HA actions. `navigate` to a `#hash` opens a [pop-up](popup.md). |

### Pictures

`living`, `dining`, `kitchen`, `office`, `entrance`, `bedroom`, `rocket`, `teddy`, `study`, `bath`, `laundry`, `washroom`, `boiler`, `basement`, `gym`, `pool`. More, for scenes and devices: `night`, `leaving`, `sunrise`, `lamps`, `ac`, `ac_kids`, `ac_off`, `shutters`, `floor_basement`, `floor_entrance`, `floor_bedrooms`, `garden`, `heater`, `towels`. They work with every theme, on tiles in the `full` and `compact` sizes; pills, slim tiles and cover windows ignore them. A tile with a picture is 3 grid rows and hides the state pill unless you set a `badge`. Without an `entity`, or with a script or scene, the picture is always lit. On a tile narrower than 150px it moves up next to the icon.

For your own art, use `picture_image` (PNG, WebP or SVG with a transparent background, about 480px high, standing on the bottom edge). Add `picture_image_on`, drawn on the same canvas size, to fade to a lit version. With `layout: picture`, draw a square that fills the image edge to edge; the card rounds the corners and adds the shadow, the press and the glow.

![Buttons with pictures in Lantern dark, Lantern light and Liquid Glass](../images/pictures.webp)

In the visual editor, pick a built-in picture from the thumbnails or upload your own.

The title card takes `picture_image` and the same names, and `house` for a banner that changes through the day: morning, noon, afternoon, evening and night, by the real sunrise and sunset (`sun.sun`).

Covers have a few more options; see [Cover](cover.md).

## Examples

<details>
<summary>Light tile</summary>

```yaml
type: custom:glide-card
card_type: button
entity: light.ceiling
```
</details>

<details>
<summary>Pill row with a custom color</summary>

```yaml
type: custom:glide-card
card_type: button
entity: lock.front
layout: pill
color: teal
```
</details>

<details>
<summary>Summary tile with templates ("3 of 7 on")</summary>

`name`, `secondary`, `badge`, `icon` and `color` accept Home Assistant templates, like a Mushroom template card. HA renders them and keeps them updated live.

```yaml
type: custom:glide-card
card_type: button
name: Lights
icon: mdi:lightbulb-group
secondary: >-
  {% set lights = area_entities('living_room') | select('match', 'light.') | list %}
  {{ lights | select('is_state', 'on') | list | count }} of {{ lights | count }} on
badge: "{{ states('sensor.outdoor_lights_on') }} outside"
color: "{{ 'amber' if is_state('light.living_room', 'on') else 'grey' }}"
tap_action:
  action: navigate
  navigation_path: "#lights"
```
</details>

<details>
<summary>Soft (pastel) button</summary>

`fill: false` keeps the glass gradient in the button's color instead of a solid fill. A light custom color is also used in a darker shade for the icon and the meta line, so they stay readable.

```yaml
type: custom:glide-card
card_type: button
entity: light.bedroom
color: "#F3D9A4"
fill: false
```
</details>

> [!TIP]
> The tap animation can be set per card (`tap_animation: ripple`) or for the whole dashboard. See [tap animations](../options.md#tap-animations).
