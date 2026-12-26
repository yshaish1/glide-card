// Compositions for the README screenshots and GIFs; `scripts/screenshots.mjs` opens `shots.html?shot=<name>`.
import "./ha-icon";
import "../src/glide-card";
import { EN, HE_NAMES } from "./demo-data";
import { getHass, patchState, replaceStates, setLanguage, subscribe } from "./mock-hass";
import { getTheme } from "../src/themes";
import { resolveBackdrop } from "../src/core/backdrops";
import { SCENES } from "../src/cards/cover-scenes";

type Cfg = Record<string, any>;
type Mode = "dark" | "light";
interface Panel { theme: string; mode: Mode; cards: Cfg[]; label?: string; short?: boolean; width?: number; height?: number; span?: number; backdrop?: Cfg; sun?: Cfg }

const params = new URLSearchParams(location.search);
const shot = params.get("shot") ?? "hero-dark";
const lang = params.get("lang") ?? (shot === "rtl" ? "he" : "en");
replaceStates(lang === "he" ? EN.map((s) => (HE_NAMES[s.entity_id] ? { ...s, attributes: { ...s.attributes, friendly_name: HE_NAMES[s.entity_id] } } : s)) : EN);
setLanguage(lang);
if (lang === "he") { document.documentElement.lang = "he"; document.documentElement.dir = "rtl"; }
const night = params.get("sun") === "night";
if (night) patchState("sun.sun", "below_horizon");

const he = lang === "he";
const nav: Cfg = {
  card_type: "nav",
  items: [
    { name: he ? "בית" : "Home", icon: "mdi:home", navigation_path: location.pathname },
    { name: he ? "אורות" : "Lights", icon: "mdi:lightbulb-group", navigation_path: "#lights", entity: "light.ceiling" },
    { name: he ? "אקלים" : "Climate", icon: "mdi:thermostat", navigation_path: "#climate" },
    {
      name: he ? "עוד" : "More", icon: "mdi:dots-horizontal", pinned: true,
      items: [
        { name: he ? "מדיה" : "Media", icon: "mdi:play-circle", navigation_path: "#media", entity: "media_player.living" },
        { name: he ? "מצלמות" : "Cameras", icon: "mdi:cctv", navigation_path: "#cameras" },
        { name: he ? "הגדרות" : "Settings", icon: "mdi:cog", navigation_path: "#settings" },
      ],
    },
  ],
};
const STYLES = ["blind", "bottom_up", "roman", "venetian", "shutter", "curtain", "curtain_side", "vertical"];
/** One tile per cover style; fabric styles get a soft tint so they read as fabric. */
const styleTiles = (): Cfg[] =>
  STYLES.map((style) => ({
    card_type: "button", entity: `cover.style_${style}`, cover_style: style,
    ...(style === "roman" ? { color: "#c9b79c" } : style === "curtain_side" ? { color: "#8e9fb5" } : style === "curtain" ? { color: "#b38b6d" } : {}),
    ...(style === "vertical" ? { cover_side: "end" } : {}),
  }));
const viewTiles = (): Cfg[] =>
  SCENES.map((v) => ({ card_type: "button", entity: "cover.view", view: v, name: v[0].toUpperCase() + v.slice(1) }));
const chips: Cfg = {
  card_type: "chips",
  chips: [
    // The mock has no HA translations, so the condition is spelled out.
    { entity: "weather.home", icon: "mdi:weather-partly-cloudy", color: "light-blue", name: he ? "בחוץ" : "Outside", value: he ? "22° · מעונן" : "22° · Cloudy" },
    { entity: "sensor.sun_next_setting", icon: "mdi:weather-sunset-down", color: "deep-orange" },
    { entity: "sensor.lights_on", icon: "mdi:lightbulb-group", color: "amber", name: "" },
  ],
};
const popup: Cfg = {
  card_type: "popup", hash: "#lights", title: "Lights", icon: "mdi:lightbulb-group",
  cards: [
    { type: "custom:glide-card", card_type: "button", entity: "light.ceiling" },
    { type: "custom:glide-card", card_type: "button", entity: "light.kitchen" },
    { type: "custom:glide-card", card_type: "button", entity: "light.floor_lamp", layout: "pill" },
    { type: "custom:glide-card", card_type: "button", entity: "light.desk", layout: "pill" },
  ],
};

const dashboard = (he = false): Cfg[] => [
  { card_type: "title", title: he ? "ערב טוב" : "Good evening", subtitle: he ? "3 אורות דולקים · 22°" : "3 lights on · 22° outside" },
  chips,
  { card_type: "heading", title: he ? "סלון" : "Living Room", icon: "mdi:sofa", color: "orange", badges: [{ entity: "sensor.living_temp", icon: "mdi:thermometer", color: "orange" }] },
  { card_type: "button", entity: "light.ceiling" },
  { card_type: "button", entity: "light.floor_lamp" },
  { card_type: "button", entity: "cover.blinds", cover_style: "venetian" },
  { card_type: "button", entity: "cover.curtains" },
  { card_type: "climate", entity: "climate.living", size: "slim" },
  { card_type: "media", entity: "media_player.living", size: "slim" },
  nav,
];

const pair = (cards: Cfg[], extra: Partial<Panel> = {}, theme = "glass"): Panel[] => [
  { theme, mode: "dark", cards, short: true, ...extra },
  { theme, mode: "light", cards, short: true, ...extra },
];

const trio = (mode: Mode): Panel[] =>
  [["glass", "Liquid Glass"], ["bubble", "Refined Bubble"], ["material", "Material You"]].map(([theme, label]) => ({ theme, mode, label, cards: dashboard() }));

/** Rooms and scenes with pictures: some on, some off. */
const pictureTiles = (): Cfg[] => [
  { card_type: "title", title: "Good evening", subtitle: "3 lights on · 22° outside", picture: "house" },
  { card_type: "button", entity: "scene.movie", picture: "lamps", color: "amber" },
  { card_type: "button", entity: "script.good_night", picture: "night", color: "indigo" },
  { card_type: "button", entity: "light.ceiling", name: "Living Room", picture: "living", color: "orange" },
  { card_type: "button", entity: "light.kitchen", picture: "kitchen", color: "teal" },
  { card_type: "button", entity: "light.floor_lamp", name: "Bedroom", picture: "bedroom", color: "purple" },
  { card_type: "button", entity: "light.desk", name: "Office", picture: "office", color: "light-blue" },
];
/** `sun.sun` attributes: sunrise and sunset, in hours from now. */
const sunIn = (rising: number, setting: number): Cfg => {
  const at = (h: number) => new Date(Date.now() + h * 3600_000).toISOString();
  return { next_rising: at(rising), next_setting: at(setting) };
};
const EVENING = sunIn(14, 0.2);

const SHOTS: Record<string, () => Panel[]> = {
  "hero-dark": () => trio("dark"),
  "hero-light": () => trio("light"),
  // The five newer themes, each in the mode that shows it best.
  themes: () =>
    ([["clay", "light", "Soft Clay"], ["terminal", "dark", "Terminal"], ["brutal", "light", "Brutalist"], ["aurora", "dark", "Aurora"], ["ink", "light", "E-Ink"]] as const)
      .map(([theme, mode, label]) => ({ theme, mode, label, cards: dashboard() })),
  // Built-in pictures, in the theme made for them and in two others.
  pictures: () =>
    ([["lantern", "dark", "Lantern"], ["lantern", "light", "Lantern · light"], ["glass", "dark", "Liquid Glass"]] as const)
      .map(([theme, mode, label]) => ({ theme, mode, label, short: true, sun: EVENING, cards: pictureTiles() })),
  // The house banner through the day.
  "house-day": () =>
    ([["Morning", sunIn(23, 9)], ["Noon", sunIn(20, 6)], ["Afternoon", sunIn(16, 2)], ["Evening", EVENING], ["Night", {}]] as const)
      .map(([title, sun]) => ({
        theme: "lantern", mode: "dark", short: true, width: 360, sun,
        cards: [{ card_type: "title", title: title === "Noon" ? "Hello" : title === "Night" ? "Good night" : `Good ${title.toLowerCase()}`, subtitle: title, picture: "house" }],
      })),
  rtl: () => [
    { theme: "glass", mode: "dark", cards: dashboard(true) },
    { theme: "material", mode: "light", cards: dashboard(true) },
  ],
  button: () => pair([
    { card_type: "button", entity: "light.ceiling" },
    { card_type: "button", entity: "light.floor_lamp" },
    { card_type: "button", entity: "fan.ceiling" },
    { card_type: "button", entity: "lock.front", color: "teal" },
    { card_type: "button", entity: "light.kitchen", layout: "pill" },
    { card_type: "button", entity: "script.good_night", layout: "pill" },
  ]),
  covers: () => pair(styleTiles(), { width: 440 }),
  "covers-night": () => pair([
    { card_type: "button", entity: "cover.blinds" },
    { card_type: "button", entity: "cover.curtains" },
    { card_type: "button", entity: "cover.office", view: "city", cover_style: "shutter" },
    { card_type: "button", entity: "cover.bedroom", color: "#b38b6d", view: "sea", cover_style: "curtain_side" },
  ]),
  climate: () => pair([{ card_type: "climate", entity: "climate.living" }]),
  media: () => pair([{ card_type: "media", entity: "media_player.living" }]),
  chips: () => pair([
    { card_type: "title", title: "Good evening", subtitle: "3 lights on · 22° outside" },
    chips,
    { card_type: "heading", title: "Living Room", icon: "mdi:sofa", color: "orange", badges: [{ entity: "sensor.living_temp", icon: "mdi:thermometer", color: "orange" }, { entity: "sensor.humidity", icon: "mdi:water-percent", color: "light-blue" }] },
    { card_type: "heading", title: "Blinds", subtitle: "1 open", icon: "mdi:blinds", color: "purple", style: "subtitle", tap_action: { action: "navigate", navigation_path: "#blinds" } },
  ]),
  nav: () => pair([{ card_type: "button", entity: "light.ceiling" }, { card_type: "button", entity: "cover.blinds" }, nav], { short: false, height: 300 }),
  sizes: () =>
    (["full", "compact", "slim"] as const).map((size) => ({
      theme: "glass", mode: "dark" as Mode, label: size, short: true,
      cards: [
        { card_type: "button", entity: "light.ceiling", size },
        { card_type: "button", entity: "light.desk", size },
        { card_type: "button", entity: "fan.ceiling", layout: "pill", size },
        { card_type: "media", entity: "media_player.living", size },
      ],
    })),
  // The first light tile opens the sheet, so the GIF shows the tile morphing into it.
  popup: () => [{ theme: "glass", mode: "dark", cards: [...dashboard().map((c) => (c.entity === "light.ceiling" ? { ...c, tap_action: { action: "navigate", navigation_path: "#lights" } } : c)), popup], width: 390, height: 800 }],
  "popup-light": () => [{ theme: "glass", mode: "light", cards: [...dashboard(), popup], width: 390, height: 800 }],
  "gif-covers": () => [{
    theme: "glass", mode: "light", short: true, width: 440,
    cards: [{ card_type: "button", entity: "cover.blinds" }, { card_type: "button", entity: "cover.curtains" }],
  }],
  // Every outdoor view, one tile each.
  views: () => [{ theme: "glass", mode: "dark", short: true, width: 1180, span: 3, cards: viewTiles() }],
  // One dashboard on different background-card settings.
  backgrounds: () =>
    ([
      ["Preset · Aurora", "dark", { background: "preset", preset: "aurora" }],
      ["Preset · Sunset", "light", { background: "preset", preset: "sunset" }],
      ["Preset · Ocean", "dark", { background: "preset", preset: "ocean" }],
      ["Gradient", "dark", { background: "color", color: "#0f172a", color2: "#7c3aed", angle: 150 }],
      ["Photo · blur + dim", "dark", { background: "image", image: "/playground/bg-sample.jpg", blur: 14, dim: 45 }],
    ] as const).map(([label, mode, backdrop]) => ({ theme: "glass", mode, label, backdrop, cards: dashboard() })),
  "gif-styles": () => [{ theme: "glass", mode: "dark", short: true, width: 860, span: 3, cards: styleTiles() }],
  "gif-tap": () => [{
    theme: "glass", mode: "dark", short: true, width: 440,
    cards: (["shine", "ripple", "jelly", "sparks"] as const).map((fx, i) => ({
      card_type: "button", entity: ["light.ceiling", "fan.ceiling", "light.kitchen", "switch.coffee"][i], name: fx[0].toUpperCase() + fx.slice(1), tap_animation: fx,
      tap_action: { action: "none" },
    })),
  }],
};

(window as any).loadCardHelpers = async () => ({
  createCardElement(config: Cfg) {
    const el = document.createElement(config.type.replace("custom:", "")) as any;
    el.setConfig(config);
    return el;
  },
});

const stage = document.getElementById("stage")!;
const els: { el: any; sun?: Cfg }[] = [];
/** The mock home, with this panel's own sun if it has one; no times means it's night. */
const hassFor = (sun?: Cfg) => {
  const hass = getHass() as any;
  if (!sun) return hass;
  return { ...hass, states: { ...hass.states, "sun.sun": { entity_id: "sun.sun", state: sun.next_rising ? "above_horizon" : "below_horizon", attributes: sun } } };
};
const panels = (SHOTS[shot] ?? SHOTS["hero-dark"])();
if (panels.length === 1 && panels[0].height) stage.style.padding = "0";
for (const p of panels) {
  const phone = document.createElement("div");
  phone.className = `phone${p.short ? " short" : ""}`;
  phone.dataset.bg = `${p.theme}-${p.mode}`;
  // Same resolution as the background card in HA; photos get their own blurred layer.
  const bd = resolveBackdrop(p.backdrop ?? { background: "theme" }, { dark: p.mode === "dark", night, themeBackground: getTheme(p.theme).background, still: true });
  phone.style.background = bd.background;
  if (bd.image) {
    const img = document.createElement("div");
    img.style.cssText = `position:absolute;inset:-${bd.blur * 2}px;z-index:-1;background:url("${bd.image}") center/cover;filter:blur(${bd.blur}px)`;
    const veil = document.createElement("div");
    veil.style.cssText = `position:absolute;inset:0;z-index:-1;background:${bd.dark ? "#000" : "#fff"};opacity:${bd.dim}`;
    phone.append(img, veil);
  }
  phone.dataset.mode = p.mode;
  if (p.width) phone.style.setProperty("--w", `${p.width}px`);
  if (p.height) phone.style.setProperty("--h", `${p.height}px`);
  if (p.label) phone.insertAdjacentHTML("beforeend", `<p class="label">${p.label}</p>`);
  const grid = document.createElement("div");
  grid.className = "grid";
  phone.append(grid);
  stage.append(phone);
  for (const cfg of p.cards) {
    const el = document.createElement("glide-card") as any;
    el.setConfig({ type: "custom:glide-card", ...cfg, theme: p.theme, mode: p.mode });
    el.hass = hassFor(p.sun);
    grid.append(el);
    const g = el.getGridOptions?.() ?? { columns: 12, rows: 1 };
    el.style.setProperty("--cols", p.span && cfg.card_type === "button" ? p.span : g.columns);
    if (typeof g.rows === "number") el.style.setProperty("--rows", g.rows);
    else el.style.gridRow = "auto";
    els.push({ el, sun: p.sun });
  }
}
subscribe(() => els.forEach(({ el, sun }) => (el.hass = hassFor(sun))));

// Hooks for the capture script.
Object.assign(window, {
  setCover: (id: string, pos: number) => patchState(id, pos ? "open" : "closed", { current_position: pos }),
  /** A position report from a moving cover (`moving` false for the last one), so the smooth glide shows. */
  moveCover: (id: string, pos: number, opening: boolean, moving = true) =>
    patchState(id, moving ? (opening ? "opening" : "closing") : pos ? "open" : "closed", { current_position: pos }),
  /** Opens every nav bar's pinned menu, for the nav still. */
  openMenus: () =>
    document.querySelectorAll("glide-card").forEach((c: any) => {
      const nav = c.shadowRoot?.querySelector("glide-nav") ?? c.querySelector?.("glide-nav");
      // A pointer click (detail 1), so the menu doesn't treat it as a key press and focus a row
      nav?.shadowRoot?.querySelector(".pinned button")?.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true, detail: 1 }));
    }),
  openPopup: (hash: string) => { history.pushState({}, "", hash); window.dispatchEvent(new HashChangeEvent("hashchange")); },
  closePopup: () => { history.pushState({}, "", location.pathname + location.search); window.dispatchEvent(new HashChangeEvent("hashchange")); },
});
Promise.all([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(() => ((window as any).__ready = true));
