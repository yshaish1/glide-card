// The public live demo (GitHub Pages): a pretend home on the mock Home Assistant, with theme, mode, language,
// size, tap animation and background switches. Build: `npm run demo:build`.
import "./ha-icon";
import "../src/glide-card";
import { EN, HE_NAMES } from "./demo-data";
import { getHass, replaceStates, setDark, setLanguage, subscribe } from "./mock-hass";
import { listThemes } from "../src/themes";
import { TAP_EFFECTS } from "../src/core/tap-fx";
import { paintBackdrop } from "../src/core/backdrop";
import { PRESETS } from "../src/core/backdrops";
import bgSample from "./bg-sample.jpg";

type Cfg = Record<string, any>;
const G = "custom:glide-card";

// Album art drawn locally, so the demo loads nothing from image services.
const ART = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9f43"/><stop offset=".55" stop-color="#c2417a"/><stop offset="1" stop-color="#2b1b5a"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><circle cx="150" cy="170" r="70" fill="#ffd28a" opacity=".85"/><rect y="200" width="300" height="100" fill="#1b1030" opacity=".55"/></svg>`,
)}`;

const state = { theme: "glass", mode: "dark", lang: "en" };

function loadStates() {
  const he = state.lang === "he";
  replaceStates(
    EN.map((s) => {
      const attrs = { ...s.attributes };
      if (s.entity_id === "media_player.living") attrs.entity_picture = ART;
      if (he && HE_NAMES[s.entity_id]) attrs.friendly_name = HE_NAMES[s.entity_id];
      return { ...s, attributes: attrs };
    }),
  );
}

const STYLES = ["blind", "bottom_up", "roman", "venetian", "shutter", "curtain", "curtain_side", "vertical"];
const STYLE_TINT: Record<string, string> = { roman: "#c9b79c", curtain_side: "#8e9fb5", curtain: "#b38b6d" };

function sections(): { title: string; cards: Cfg[] }[] {
  const he = state.lang === "he";
  const tr = (en: string, hebrew: string) => (he ? hebrew : en);
  return [
    {
      title: tr("Home", "בית"),
      cards: [
        { card_type: "clock" },
        {
          card_type: "chips",
          chips: [
            { entity: "weather.home", icon: "mdi:weather-partly-cloudy", color: "light-blue", name: tr("Outside", "בחוץ"), value: tr("22° · Cloudy", "22° · מעונן") },
            { entity: "sensor.sun_next_setting", icon: "mdi:weather-sunset-down", color: "deep-orange" },
            { entity: "sensor.lights_on", icon: "mdi:lightbulb-group", color: "amber", name: "", tap_action: { action: "navigate", navigation_path: "#lights" } },
          ],
        },
        { card_type: "heading", title: tr("Living Room", "סלון"), icon: "mdi:sofa", color: "orange", badges: [{ entity: "sensor.living_temp", icon: "mdi:thermometer", color: "orange" }, { entity: "sensor.humidity", icon: "mdi:water-percent", color: "light-blue" }] },
        { card_type: "button", entity: "light.ceiling" },
        { card_type: "button", entity: "light.floor_lamp" },
        { card_type: "button", entity: "cover.blinds", cover_style: "venetian" },
        { card_type: "button", entity: "cover.curtains" },
        { card_type: "button", entity: "fan.ceiling", layout: "pill" },
        { card_type: "button", entity: "lock.front", layout: "pill", color: "teal" },
        { card_type: "climate", entity: "climate.living" },
        { card_type: "media", entity: "media_player.living" },
      ],
    },
    {
      title: tr("Covers: 8 styles, try dragging", "תריסים: 8 סגנונות, נסו לגרור"),
      cards: [
        ...STYLES.map((style) => ({
          card_type: "button", entity: `cover.style_${style}`, cover_style: style,
          ...(STYLE_TINT[style] ? { color: STYLE_TINT[style] } : {}),
          ...(style === "vertical" ? { cover_side: "end" } : {}),
        })),
        { card_type: "button", entity: "cover.office", view: "city", cover_style: "shutter", cover_buttons: true },
        { card_type: "button", entity: "cover.bedroom", view: "sea", cover_style: "curtain_side", color: "#b38b6d" },
      ],
    },
    {
      title: tr("Pop-ups, search and the nav bar", "חלונות קופצים, חיפוש וסרגל ניווט"),
      cards: [
        { card_type: "heading", title: tr("Open a sheet", "פתחו חלון"), icon: "mdi:gesture-tap", color: "purple", style: "subtitle" },
        { card_type: "button", entity: "light.kitchen", name: tr("All lights", "כל האורות"), icon: "mdi:lightbulb-group", tap_action: { action: "navigate", navigation_path: "#lights" } },
        { card_type: "button", entity: "climate.bedroom", name: tr("Bedroom", "חדר שינה"), icon: "mdi:bed", tap_action: { action: "navigate", navigation_path: "#bedroom" } },
        { card_type: "button", entity: "script.good_night", layout: "pill" },
        { card_type: "button", entity: "switch.coffee", layout: "pill" },
        { card_type: "search", inline: true, frequent: 0, placeholder: tr("Search this home: try “lamp” or “blind”", "חפשו בבית: נסו „מנורה” או „תריס”") },
        {
          card_type: "popup", hash: "#lights", title: tr("Lights", "אורות"), icon: "mdi:lightbulb-group",
          cards: ["light.ceiling", "light.kitchen", "light.floor_lamp", "light.desk"].map((entity, i) => ({ type: G, card_type: "button", entity, ...(i > 1 ? { layout: "pill" } : {}) })),
        },
        {
          card_type: "popup", hash: "#bedroom", title: tr("Bedroom", "חדר שינה"), icon: "mdi:bed",
          cards: [
            { type: G, card_type: "climate", entity: "climate.bedroom" },
            { type: G, card_type: "button", entity: "cover.bedroom" },
            { type: G, card_type: "button", entity: "light.desk" },
          ],
        },
        { card_type: "search" },
        {
          card_type: "nav",
          items: [
            { name: tr("Home", "בית"), icon: "mdi:home", navigation_path: location.pathname },
            { name: tr("Lights", "אורות"), icon: "mdi:lightbulb-group", navigation_path: "#lights", entity: "light.ceiling" },
            { name: tr("Bedroom", "חדר שינה"), icon: "mdi:bed", navigation_path: "#bedroom" },
            { name: tr("Search", "חיפוש"), icon: "mdi:magnify", navigation_path: "#search", pinned: true },
          ],
        },
      ],
    },
  ];
}

// HA's card helpers, which pop-ups and search use to build their cards.
(window as any).loadCardHelpers = async () => ({
  createCardElement(config: Cfg) {
    const el = document.createElement(config.type.replace("custom:", "")) as any;
    el.setConfig({ ...config, theme: config.theme ?? state.theme, mode: state.mode });
    return el;
  },
});

const stage = document.getElementById("stage")!;
const els: any[] = [];

function build() {
  stage.replaceChildren();
  els.length = 0;
  const all = sections();
  // Search reads the dashboard config from the nearest element that holds HA's `lovelace` object.
  (document.body as any).lovelace = {
    config: { views: [{ title: state.lang === "he" ? "בית" : "Home", path: "demo", cards: all.flatMap((s) => s.cards.map((c) => ({ type: G, ...c }))) }] },
  };
  for (const sec of all) {
    const wrap = document.createElement("section");
    wrap.className = "section";
    wrap.innerHTML = `<h2></h2>`;
    wrap.querySelector("h2")!.textContent = sec.title;
    const grid = document.createElement("div");
    grid.className = "grid";
    wrap.append(grid);
    stage.append(wrap);
    for (const cfg of sec.cards) {
      const el = document.createElement("glide-card") as any;
      el.setConfig({ type: G, ...cfg, theme: state.theme, mode: state.mode });
      el.hass = getHass();
      grid.append(el);
      const g = el.getGridOptions?.() ?? { columns: 12 };
      el.style.setProperty("--cols", g.columns);
      if (typeof g.rows === "number") el.style.setProperty("--rows", g.rows);
      else el.style.gridRow = "auto";
      els.push(el);
    }
  }
  document.body.dataset.mode = state.mode;
  paintBg();
}

// Dashboard background, painted the same way the background card does in HA.
const BACKDROPS: Record<string, [label: string, cfg: Cfg]> = {
  theme: ["Match theme", { background: "theme" }],
  ...Object.fromEntries(Object.entries(PRESETS).map(([id, p]) => [`preset:${id}`, [p.name, { background: "preset", preset: id }]])),
  drift: ["Aurora (drift)", { background: "preset", preset: "aurora", animate: true }],
  gradient: ["Gradient", { background: "color", color: "#0f172a", color2: "#7c3aed", angle: 150 }],
  image: ["Photo, blurred", { background: "image", image: bgSample, blur: 14, dim: 35 }],
};
const bgSel = document.getElementById("backdrop") as HTMLSelectElement;
bgSel.innerHTML = Object.entries(BACKDROPS).map(([k, [label]]) => `<option value="${k}">${label}</option>`).join("");
function paintBg() {
  const cfg = { type: G, card_type: "background", ...BACKDROPS[bgSel.value][1], theme: state.theme, mode: state.mode } as any;
  paintBackdrop(cfg, getHass() as any, { parent: document.body });
}
bgSel.onchange = paintBg;

const themeSel = document.getElementById("theme") as HTMLSelectElement;
themeSel.innerHTML = listThemes().map((t) => `<option value="${t.id}">${t.name}</option>`).join("");
themeSel.onchange = () => ((state.theme = themeSel.value), build());

(document.getElementById("mode") as HTMLSelectElement).onchange = (e) => {
  state.mode = (e.target as HTMLSelectElement).value;
  setDark(state.mode === "dark");
  build();
};

(document.getElementById("lang") as HTMLSelectElement).onchange = (e) => {
  state.lang = (e.target as HTMLSelectElement).value;
  const he = state.lang === "he";
  document.documentElement.lang = state.lang;
  document.documentElement.dir = he ? "rtl" : "ltr";
  document.getElementById("note")!.textContent = he
    ? "הדגמה חיה עם בית מדומה: לחצו, גררו והחליקו את הכרטיסים. שום דבר כאן לא מחובר ל-Home Assistant אמיתי."
    : "A live demo with a pretend home: tap, drag and swipe the cards. Nothing here is connected to a real Home Assistant.";
  loadStates();
  setLanguage(state.lang);
  build();
};

// Dashboard-wide size and tap animation, the way an HA theme sets `glide-size` and `glide-tap-animation`.
(document.getElementById("size") as HTMLSelectElement).onchange = (e) => {
  document.documentElement.style.setProperty("--glide-size", (e.target as HTMLSelectElement).value);
  build();
};
const tapSel = document.getElementById("tap") as HTMLSelectElement;
tapSel.innerHTML = Object.entries(TAP_EFFECTS).map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
tapSel.onchange = () => {
  document.documentElement.style.setProperty("--glide-tap-animation", tapSel.value);
  build();
};

// A sheet left open in the address bar (#lights) would cover the page on load.
if (location.hash) history.replaceState(null, "", location.pathname + location.search);

loadStates();
subscribe((h) => els.forEach((el) => (el.hass = h)));
build();
