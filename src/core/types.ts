// Minimal slice of Home Assistant's frontend types that Glide Card relies on.
import type { PictureName, TitlePicture } from "../cards/pictures";
import type { Condition } from "./conditions";

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  language: string;
  /** `time_format` is the profile's 12/24-hour choice: "12", "24", "language" or "system". */
  locale?: { language: string; time_format?: string };
  themes?: { darkMode?: boolean };
  user?: { name: string };
  /** HA websocket connection; used for server-rendered templates. */
  connection?: {
    subscribeMessage<T>(callback: (msg: T) => void, message: Record<string, unknown>): Promise<() => unknown>;
  };
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
  callWS?<T>(message: Record<string, unknown>): Promise<T>;
  /** Entity, device and area registries (search groups entities by area and skips hidden ones). */
  entities?: Record<string, { area_id?: string | null; device_id?: string | null; hidden?: boolean; entity_category?: string | null }>;
  devices?: Record<string, { area_id?: string | null }>;
  areas?: Record<string, { name: string }>;
}

export type ActionType =
  | "toggle" | "more-info" | "popup" | "navigate" | "call-service" | "perform-action" | "url" | "assist" | "fire-dom-event" | "none";

export interface ActionConfig {
  action: ActionType;
  navigation_path?: string; // navigate, or "#hash" to open a popup
  service?: string; // "domain.service"
  perform_action?: string;
  data?: Record<string, unknown>;
  target?: Record<string, unknown>;
  /** Same as HA: true or { text } asks before running. */
  confirmation?: boolean | { text?: string };
  [key: string]: unknown;
}

export type CardType = "button" | "popup" | "nav" | "climate" | "media" | "chips" | "title" | "heading" | "background" | "search" | "clock";
export type ThemeMode = "auto" | "dark" | "light";
/** How much room a card takes: today's look, tighter, or the minimum (some layouts change). */
export type CardSize = "full" | "compact" | "slim";

export interface BaseCardConfig {
  type: string;
  card_type: CardType;
  theme?: string;
  mode?: ThemeMode;
  accent?: string;
  /** Drop blur/glow effects for slow wall tablets. Default: auto-detect. */
  lite?: boolean;
  /** Animation played on tap (see TAP_EFFECTS). Default: HA theme variable `glide-tap-animation`, else "shine". */
  tap_animation?: string;
  /** Card size. Default: HA theme variable `glide-size`, else "full". */
  size?: CardSize;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

/** Top-down: blind, roman, venetian, shutter; bottom_up rises from the sill; the rest open sideways. */
export type CoverStyle = "blind" | "bottom_up" | "roman" | "venetian" | "shutter" | "curtain" | "curtain_side" | "vertical";

export interface ButtonCardConfig extends BaseCardConfig {
  card_type: "button";
  entity?: string;
  name?: string;
  icon?: string;
  /** `picture`: the picture is the button itself, with the text under it (needs `picture` or `picture_image`). */
  layout?: "tile" | "pill" | "picture";
  slider?: boolean;
  /** Covers: the outdoor view behind the blind (`garden` by default), or `color` for the plain fill. */
  view?: "garden" | "sky" | "city" | "sea" | "mountains" | "beach" | "forest" | "desert" | "snow" | "field" | "pool" | "color";
  /** Covers: your own photo for the view (e.g. `/local/yard.jpg`), used when `view` is not set. */
  view_image?: string;
  /**
   * Covers: how the window opens; unset follows the device class (curtain → `curtain`,
   * shutter → `shutter`, anything else → `blind`).
   */
  cover_style?: CoverStyle;
  /** Covers: where a one-sided cover (`curtain_side`, `vertical`) stacks when open; `start` by default. */
  cover_side?: "start" | "end";
  /** Covers: open, stop and close buttons on the card (each only when the cover supports it). */
  cover_buttons?: boolean;
  /** Tile look: a room illustration in the corner whose lamps light up while the entity is on. */
  picture?: PictureName;
  /** Your own illustration (e.g. `/local/rooms/salon.png`), used when `picture` is not set. */
  picture_image?: string;
  /** The same illustration with the lights on. Without it, `picture_image` is dimmed while the entity is off. */
  picture_image_on?: string;
  /** `false`: no solid colour fill when on; the glass gradient takes the colour instead. */
  fill?: boolean;
  /** Overrides the domain colour: an HA colour name (`cyan`, `light-blue`, ...) or any CSS colour. */
  color?: string;
  /** Line under the name, replacing the automatic brightness/position text. */
  secondary?: string;
  /** Text for the corner badge, replacing the state. */
  badge?: string;
  // name, icon, color, secondary and badge also accept HA templates ({{ ... }}).
}

export interface PopupCardConfig extends BaseCardConfig {
  card_type: "popup";
  hash: string; // e.g. "#living-room"
  title?: string;
  icon?: string;
  entity?: string; // optional header entity
  cards: Record<string, unknown>[];
}

/** A search sheet over the dashboard's own cards (plus other entities), opened by its hash. */
export interface SearchCardConfig extends BaseCardConfig {
  card_type: "search";
  /** Default "#search". */
  hash?: string;
  title?: string;
  placeholder?: string;
  /** Domains searched beyond the dashboard; default: everything that does something when tapped. */
  extra_domains?: string[];
  /** Also list sensors (read-only, last). Default true. */
  include_sensors?: boolean;
  /** Entity ids to leave out; `*` matches anything (`sensor.*_battery`). */
  exclude?: string[];
  /** How many most-used buttons show before you type. Default 8 (0 when inline); 0 hides them. */
  frequent?: number;
  /** Show the field and results right on the dashboard instead of in a pop-up sheet. */
  inline?: boolean;
  /** Search another dashboard (its url_path, e.g. "home-glass"); places and pop-ups open there. */
  source?: string;
}

/** A large clock with the date, and an optional second line from an entity (a Hebrew date, say). */
export interface ClockCardConfig extends BaseCardConfig {
  card_type: "clock";
  /** Entity whose state is shown under the date. */
  secondary_entity?: string;
  /** Show seconds. Default false. */
  seconds?: boolean;
}

export interface NavMenuItem {
  name: string;
  icon: string;
  navigation_path: string;
  entity?: string; // shows an "active" dot when on
}

export interface NavItem extends Omit<NavMenuItem, "navigation_path"> {
  /** Where the item goes. Not needed when it has `items`. */
  navigation_path?: string;
  /** Opens a small menu of these instead of navigating (e.g. "more"). */
  items?: NavMenuItem[];
  /** Kept at the end of the bar, outside the scrolling list (e.g. "more"). */
  pinned?: boolean;
}

export interface NavCardConfig extends BaseCardConfig {
  card_type: "nav";
  items: NavItem[];
}

export interface ClimateCardConfig extends BaseCardConfig {
  card_type: "climate";
  entity: string;
  name?: string;
}

export interface MediaCardConfig extends BaseCardConfig {
  card_type: "media";
  entity: string;
  name?: string;
}

export interface ChipConfig {
  entity?: string;
  name?: string; // "" hides the label
  icon?: string;
  /** HA colour name (`light-green`, `amber`...) or any CSS colour for the icon. */
  color?: string;
  /** Show this attribute instead of the state. */
  attribute?: string;
  /** Static text instead of the entity value. */
  value?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  /** Show the chip only while every condition passes (HA card `visibility` format). */
  visibility?: Condition[];
}

export interface ChipsCardConfig extends BaseCardConfig {
  card_type: "chips";
  chips: ChipConfig[];
  align?: "center" | "start";
}

export interface TitleCardConfig extends BaseCardConfig {
  card_type: "title";
  title?: string;
  subtitle?: string;
  icon?: string;
  align?: "center" | "start";
  /** Turns the title into a banner: `house` (day or night, following the sun) or a room illustration. */
  picture?: TitlePicture;
  /** Your own illustration for the banner, used when `picture` is not set. */
  picture_image?: string;
}

export interface HeadingCardConfig extends BaseCardConfig {
  card_type: "heading";
  title: string;
  subtitle?: string;
  icon?: string;
  /** Icon colour: HA colour name or CSS colour. */
  color?: string;
  style?: "title" | "subtitle";
  /** Small entity badges at the end of the heading (same options as chips). */
  badges?: ChipConfig[];
}

/** Paints the dashboard behind the cards; invisible outside edit mode. */
export interface BackgroundCardConfig extends BaseCardConfig {
  card_type: "background";
  /** `theme` (the Glide theme's own backdrop), a built-in `preset`, a `color`/gradient, or an `image`. */
  background?: "theme" | "preset" | "color" | "image";
  preset?: string;
  color?: string;
  /** With `color`, makes a gradient. */
  color2?: string;
  angle?: number;
  image?: string;
  /** Used while `sun.sun` is below the horizon. */
  image_night?: string;
  /** Photo blur in px (0-40). */
  blur?: number;
  /** Photo veil in % (0-90): darkens in dark mode, lightens in light mode. */
  dim?: number;
  /** Slow drift for theme, preset and gradient backgrounds. Off in lite mode and with reduced motion. */
  animate?: boolean;
  /** `view` (default): only the view it's on. `dashboard`: every view without its own background card. */
  scope?: "view" | "dashboard";
}

export type GlideCardConfig =
  | ClockCardConfig
  | ButtonCardConfig
  | PopupCardConfig
  | NavCardConfig
  | ClimateCardConfig
  | MediaCardConfig
  | ChipsCardConfig
  | TitleCardConfig
  | HeadingCardConfig
  | BackgroundCardConfig
  | SearchCardConfig;
