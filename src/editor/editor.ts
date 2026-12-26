import { LitElement, css, html, nothing } from "lit";
import { fire } from "../core/fire";
import { TAP_EFFECTS } from "../core/tap-fx";
import { isTemplate } from "../core/templates";
import type { ButtonCardConfig, CardType, GlideCardConfig, HomeAssistant, TitleCardConfig } from "../core/types";
import { PRESETS } from "../core/backdrops";
import { PICTURES, houseScene, pictureSvg, type PictureName } from "../cards/pictures";
import { listThemes } from "../themes";

const TYPES: { id: CardType; icon: string; label: string }[] = [
  { id: "button", icon: "mdi:gesture-tap-button", label: "Button" },
  { id: "popup", icon: "mdi:card-outline", label: "Pop-up" },
  { id: "nav", icon: "mdi:dock-bottom", label: "Nav bar" },
  { id: "climate", icon: "mdi:thermostat", label: "Climate" },
  { id: "media", icon: "mdi:play-circle-outline", label: "Media" },
  { id: "chips", icon: "mdi:label-multiple-outline", label: "Chips" },
  { id: "title", icon: "mdi:format-title", label: "Title" },
  { id: "heading", icon: "mdi:format-header-pound", label: "Heading" },
  { id: "background", icon: "mdi:image-filter-hdr", label: "Background" },
  { id: "search", icon: "mdi:magnify", label: "Search" },
  { id: "clock", icon: "mdi:clock-outline", label: "Clock" },
];
const ACCENTS = ["#ff9f43", "#d4ff00", "#006a60", "#4aa8ff", "#a78bfa", "#ff5c8a", "#34c759", "#ffd60a"];

const actions = {
  type: "expandable",
  title: "Interactions",
  icon: "mdi:gesture-tap",
  schema: [
    { name: "tap_action", selector: { ui_action: {} } },
    { name: "hold_action", selector: { ui_action: {} } },
    { name: "double_tap_action", selector: { ui_action: {} } },
  ],
};

// Card types with tappable parts; a pop-up passes its choice on to the Glide cards inside it.
const TAP_TYPES = new Set<CardType>(["button", "chips", "heading", "nav", "popup"]);
const TAP_FIELD = {
  name: "tap_animation",
  selector: { select: { mode: "dropdown", options: Object.entries(TAP_EFFECTS).map(([value, label]) => ({ value, label })) } },
};

// Button text, icon and colour can be HA templates (rendered live, like Mushroom's template card).
const TEMPLATE_FIELDS = ["name", "secondary", "badge", "icon", "color"] as const;
const templates = {
  type: "expandable",
  title: "Templates",
  icon: "mdi:code-braces",
  schema: TEMPLATE_FIELDS.map((name) => ({ name, selector: { template: {} } })),
};

/** Per-config schema: a main-grid picker is hidden while its value is a template, so it's edited in Templates only. */
function schemaFor(c: GlideCardConfig): unknown[] {
  if (c.card_type === "background") return backgroundSchema(c.background ?? "theme");
  let schema = SCHEMAS[c.card_type];
  if (c.card_type === "button") {
    const cfg = c as unknown as Record<string, unknown>;
    const hide = (f: { name?: string }) => !(f.name && ["name", "icon", "color"].includes(f.name) && isTemplate(cfg[f.name]));
    schema = schema.map((f: any) => (f.type === "grid" ? { ...f, schema: f.schema.filter(hide) } : f));
    schema = [...schema.slice(0, -1), templates, schema[schema.length - 1]]; // before Interactions
  }
  return TAP_TYPES.has(c.card_type) ? [...schema, TAP_FIELD] : schema;
}

const slider = (min: number, max: number, unit: string) => ({ number: { min, max, step: 1, mode: "slider", unit_of_measurement: unit } });

/** Background card: only the fields for the chosen kind (presets get a swatch grid above the form). */
function backgroundSchema(kind: string): unknown[] {
  const head = [
    {
      type: "grid",
      name: "",
      schema: [
        {
          name: "background",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "theme", label: "Match the Glide theme" },
                { value: "preset", label: "Preset" },
                { value: "color", label: "Colour / gradient" },
                { value: "image", label: "Image" },
              ],
            },
          },
        },
        {
          name: "scope",
          selector: { select: { mode: "dropdown", options: [{ value: "view", label: "This view" }, { value: "dashboard", label: "Whole dashboard" }] } },
        },
      ],
    },
  ];
  const byKind: Record<string, unknown[]> = {
    color: [
      { type: "grid", name: "", schema: [{ name: "color", selector: { text: {} } }, { name: "color2", selector: { text: {} } }] },
      { name: "angle", selector: slider(0, 360, "°") },
    ],
    image: [
      { name: "image", selector: { text: {} } },
      { name: "image_night", selector: { text: {} } },
      { type: "grid", name: "", schema: [{ name: "blur", selector: slider(0, 40, "px") }, { name: "dim", selector: slider(0, 90, "%") }] },
    ],
  };
  const motion = kind === "image" ? [] : [{ name: "animate", selector: { boolean: {} } }];
  return [...head, ...(byKind[kind] ?? []), ...motion];
}

const ALIGN = { select: { mode: "dropdown", options: [{ value: "center", label: "Center" }, { value: "start", label: "Start" }] } };

/** Upload or link your own; the built-in ones are picked from the thumbnails above the form. */
const ownPicture = (...names: string[]) => names.map((name) => ({ name, selector: { image: {} } }));

const BADGE_FIELDS = {
  entity: { selector: { entity: {} } },
  icon: { selector: { icon: {} } },
  color: { selector: { ui_color: {} } },
  attribute: { selector: { text: {} } },
  tap_action: { selector: { ui_action: {} } },
};

const SCHEMAS: Record<CardType, unknown[]> = {
  background: [],
  heading: [
    { name: "title", required: true, selector: { text: {} } },
    {
      type: "grid",
      name: "",
      schema: [
        { name: "subtitle", selector: { text: {} } },
        { name: "style", selector: { select: { mode: "dropdown", options: [{ value: "title", label: "Title" }, { value: "subtitle", label: "Subtitle (smaller)" }] } } },
        { name: "icon", selector: { icon: {} } },
        { name: "color", selector: { ui_color: {} } },
      ],
    },
    { name: "badges", selector: { object: { multiple: true, label_field: "entity", fields: BADGE_FIELDS } } },
    { name: "tap_action", selector: { ui_action: {} } },
  ],
  chips: [
    {
      name: "chips",
      selector: {
        object: {
          multiple: true,
          label_field: "name",
          fields: {
            entity: { selector: { entity: {} } },
            name: { selector: { text: {} } },
            icon: { selector: { icon: {} } },
            color: { selector: { ui_color: {} } },
            attribute: { selector: { text: {} } },
            tap_action: { selector: { ui_action: {} } },
          },
        },
      },
    },
    { name: "align", selector: ALIGN },
  ],
  title: [
    { name: "title", selector: { text: {} } },
    { name: "subtitle", selector: { text: {} } },
    { type: "grid", name: "", schema: [{ name: "icon", selector: { icon: {} } }, { name: "align", selector: ALIGN }] },
    ...ownPicture("picture_image"),
  ],
  button: [
    { name: "entity", required: true, selector: { entity: {} } },
    {
      type: "grid",
      name: "",
      schema: [
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } },
        { name: "layout", selector: { select: { mode: "dropdown", options: [{ value: "tile", label: "Tile" }, { value: "pill", label: "Pill row" }, { value: "picture", label: "Picture with text under it" }] } } },
        { name: "slider", default: true, selector: { boolean: {} } },
        { name: "color", selector: { ui_color: {} } },
      ],
    },
    {
      type: "grid",
      name: "",
      schema: [
        {
          name: "view",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "garden", label: "Garden" },
                { value: "sky", label: "Sky" },
                { value: "city", label: "City" },
                { value: "sea", label: "Sea" },
                { value: "mountains", label: "Mountains" },
                { value: "beach", label: "Beach" },
                { value: "forest", label: "Forest" },
                { value: "desert", label: "Desert" },
                { value: "snow", label: "Snow" },
                { value: "field", label: "Field" },
                { value: "pool", label: "Pool" },
                { value: "color", label: "Plain colour" },
              ],
            },
          },
        },
        { name: "view_image", selector: { text: {} } },
        {
          name: "cover_style",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "blind", label: "Blind (top down)" },
                { value: "bottom_up", label: "Shade (bottom up)" },
                { value: "roman", label: "Roman shade" },
                { value: "venetian", label: "Venetian blind" },
                { value: "shutter", label: "Roller shutter" },
                { value: "curtain", label: "Curtain (from the middle)" },
                { value: "curtain_side", label: "Curtain (one side)" },
                { value: "vertical", label: "Vertical blinds" },
              ],
            },
          },
        },
        {
          name: "cover_side",
          selector: { select: { mode: "dropdown", options: [{ value: "start", label: "Start" }, { value: "end", label: "End" }] } },
        },
        { name: "cover_buttons", selector: { boolean: {} } },
      ],
    },
    ...ownPicture("picture_image", "picture_image_on"),
    actions,
  ],
  popup: [
    { name: "hash", required: true, selector: { text: {} } },
    {
      type: "grid",
      name: "",
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "icon", selector: { icon: {} } },
      ],
    },
    { name: "entity", selector: { entity: {} } },
  ],
  nav: [
    {
      name: "items",
      selector: {
        object: {
          multiple: true,
          label_field: "name",
          fields: {
            name: { required: true, selector: { text: {} } },
            icon: { required: true, selector: { icon: {} } },
            navigation_path: { selector: { text: {} } },
            entity: { selector: { entity: {} } },
            pinned: { selector: { boolean: {} } },
            // A menu instead of a path (e.g. "more")
            items: {
              selector: {
                object: {
                  multiple: true,
                  label_field: "name",
                  fields: {
                    name: { required: true, selector: { text: {} } },
                    icon: { required: true, selector: { icon: {} } },
                    navigation_path: { required: true, selector: { text: {} } },
                    entity: { selector: { entity: {} } },
                  },
                },
              },
            },
          },
        },
      },
    },
  ],
  climate: [
    { name: "entity", required: true, selector: { entity: { filter: { domain: "climate" } } } },
    { name: "name", selector: { text: {} } },
  ],
  media: [
    { name: "entity", required: true, selector: { entity: { filter: { domain: "media_player" } } } },
    { name: "name", selector: { text: {} } },
  ],
  search: [
    {
      type: "grid",
      name: "",
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "hash", selector: { text: {} } },
      ],
    },
    { name: "placeholder", selector: { text: {} } },
    { name: "inline", selector: { boolean: {} } },
    { name: "source", selector: { text: {} } },
    { name: "include_sensors", selector: { boolean: {} } },
    { name: "frequent", selector: { number: { min: 0, max: 24, mode: "box" } } },
  ],
  clock: [
    { name: "secondary_entity", selector: { entity: {} } },
    { name: "seconds", selector: { boolean: {} } },
  ],
};

const LABELS: Record<string, string> = {
  hash: "Hash (e.g. #living-room)",
  slider: "Swipe to adjust (brightness / position)",
  picture_image: "Your own picture (transparent background)",
  picture_image_on: "Your own picture with the lights on (optional)",
  layout: "Layout (empty = theme default)",
  color: "Colour (empty = by entity type)",
  items: "Nav items (path or #popup-hash)",
  entity: "Entity",
  tap_animation: "Tap animation (empty = dashboard default)",
  secondary: "Secondary line, e.g. {{ states.light | selectattr('state','eq','on') | list | count }} of 7 on",
  badge: "Badge text (empty = entity state)",
  view: "Cover view (covers only, empty = garden)",
  view_image: "Cover view photo, e.g. /local/yard.jpg",
  cover_style: "Cover style (empty = auto from device class)",
  cover_side: "One-sided covers stack at (empty = start)",
  cover_buttons: "Open / stop / close buttons (covers)",
  background: "Background",
  scope: "Applies to",
  color2: "Second colour (makes a gradient)",
  angle: "Gradient angle",
  image: "Image, e.g. /local/wall.jpg",
  image_night: "Night image (optional, while the sun is down)",
  blur: "Blur",
  dim: "Dim",
  animate: "Slow drift",
  placeholder: "Search field hint",
  include_sensors: "Also search sensors (default on)",
  frequent: "Most-used buttons shown before typing (default 8, inline 0)",
  inline: "Inline: the field sits on the dashboard (no pop-up)",
  source: "Search another dashboard (its url, e.g. home-glass)",
  secondary_entity: "Second line (e.g. the Hebrew date sensor)",
  seconds: "Show seconds",
};

/** Loads HA's lazy form components (ha-form etc.) by asking a built-in card for its editor. */
async function ensureHaForm() {
  if (customElements.get("ha-form")) return;
  const helpers = await (window as any).loadCardHelpers?.();
  const card = await helpers?.createCardElement({ type: "entities", entities: [] });
  await card?.constructor?.getConfigElement?.();
}

export class GlideCardEditor extends LitElement {
  static properties = { hass: { attribute: false }, config: { state: true }, ready: { state: true } };
  hass?: HomeAssistant;
  config!: GlideCardConfig;
  ready = false;

  setConfig(config: GlideCardConfig) {
    this.config = { ...config, card_type: config.card_type ?? "button" } as GlideCardConfig;
  }

  connectedCallback() {
    super.connectedCallback();
    ensureHaForm().finally(() => (this.ready = true));
  }

  private update_(patch: Record<string, unknown>) {
    const next: Record<string, unknown> = { ...this.config, ...patch };
    for (const [k, v] of Object.entries(next)) if (v === "" || v === undefined || v === null) delete next[k];
    this.config = next as unknown as GlideCardConfig;
    fire(this, "config-changed", { config: this.config });
  }

  private setType(type: CardType) {
    if (type === this.config.card_type) return;
    // Keep only the shared style fields when switching type.
    const { type: t, theme, mode, accent, tap_animation, size } = this.config;
    const base: Record<string, unknown> = { type: t, card_type: type, theme, mode, accent, tap_animation, size };
    if (type === "popup") Object.assign(base, { hash: "#room", title: "Room", cards: [] });
    if (type === "chips") Object.assign(base, { chips: [] });
    if (type === "title") Object.assign(base, { title: "Home" });
    if (type === "heading") Object.assign(base, { title: "Section" });
    if (type === "background") Object.assign(base, { background: "theme" });
    if (type === "search") Object.assign(base, { hash: "#search" });
    if (type === "nav") Object.assign(base, { items: [{ name: "Home", icon: "mdi:home", navigation_path: "#home" }] });
    this.config = {} as GlideCardConfig;
    this.update_(base);
  }

  /** Picking a built-in picture drops the user's own one, so the choice always shows. */
  private renderPictures(c: ButtonCardConfig | TitleCardConfig) {
    const pick = (picture?: string) => () => this.update_({ picture, picture_image: undefined, picture_image_on: undefined });
    const item = (id: string, label: string, art: unknown) => html`
      <button class="theme ${c.picture === id ? "sel" : ""}" aria-pressed=${c.picture === id} @click=${pick(id)}>
        <div class="swatch picture">${art}</div><span>${label}</span>
      </button>`;
    const none = !c.picture && !c.picture_image;
    return html`
      <div class="section">
        <div class="label">Picture</div>
        <div class="themes pictures">
          <button class="theme ${none ? "sel" : ""}" aria-pressed=${none} @click=${pick()}>
            <div class="swatch auto"><ha-icon icon="mdi:image-off-outline" .icon=${"mdi:image-off-outline"}></ha-icon></div><span>None</span>
          </button>
          ${c.card_type === "title" ? item("house", "House (follows the time of day)", houseScene("noon")) : nothing}
          ${(Object.keys(PICTURES) as PictureName[]).map((id) => item(id, PICTURES[id].label, pictureSvg(id)))}
        </div>
      </div>
    `;
  }

  protected render() {
    if (!this.config) return nothing;
    const c = this.config;
    const themes = listThemes();
    return html`
      <div class="section">
        <div class="label">Card type</div>
        <div class="types">
          ${TYPES.map(
            (t) => html`<button class=${c.card_type === t.id ? "sel" : ""} @click=${() => this.setType(t.id)}>
              <ha-icon .icon=${t.icon}></ha-icon><span>${t.label}</span>
            </button>`,
          )}
        </div>
      </div>

      <div class="section">
        <div class="label">Design</div>
        <div class="themes">
          <button class="theme ${!c.theme ? "sel" : ""}" @click=${() => this.update_({ theme: undefined })}>
            <div class="swatch auto"><ha-icon icon="mdi:auto-fix" .icon=${"mdi:auto-fix"}></ha-icon></div>
            <span>Dashboard default</span>
          </button>
          ${themes.map(
            (t) => html`<button class="theme ${c.theme === t.id ? "sel" : ""}" title=${t.description ?? ""} @click=${() => this.update_({ theme: t.id })}>
              <div class="swatch" style="background:${t.preview.background}">
                <i style="background:${t.preview.surface}"></i><b style="background:${t.preview.accent}"></b>
              </div>
              <span>${t.name}</span>
            </button>`,
          )}
        </div>
        <div class="row">
          <div class="seg">
            ${(["auto", "dark", "light"] as const).map(
              (m) => html`<button class=${(c.mode ?? "auto") === m ? "sel" : ""} @click=${() => this.update_({ mode: m === "auto" ? undefined : m })}>${m}</button>`,
            )}
          </div>
          <div class="accents">
            <button class="dot none ${!c.accent ? "sel" : ""}" title="Theme accent" @click=${() => this.update_({ accent: undefined })}></button>
            ${ACCENTS.map(
              (a) => html`<button class="dot ${c.accent === a ? "sel" : ""}" style="background:${a}" title=${a} @click=${() => this.update_({ accent: a })}></button>`,
            )}
            <label class="dot custom" title="Custom color">
              <input type="color" .value=${c.accent ?? "#ff9f43"} @input=${(e: Event) => this.update_({ accent: (e.target as HTMLInputElement).value })} />
            </label>
          </div>
        </div>
        <div class="row">
          <span class="hint">Size</span>
          <div class="seg" title="Empty = dashboard default (glide-size in your theme), else full">
            ${(["auto", "full", "compact", "slim"] as const).map(
              (z) => html`<button class=${(c.size ?? "auto") === z ? "sel" : ""} @click=${() => this.update_({ size: z === "auto" ? undefined : z })}>${z === "auto" ? "dashboard" : z}</button>`,
            )}
          </div>
        </div>
      </div>

      ${c.card_type === "background" && (c.background ?? "theme") === "preset"
        ? html`<div class="section">
            <div class="label">Preset</div>
            <div class="themes">
              ${Object.entries(PRESETS).map(
                ([id, p]) => html`<button class="theme ${(c.preset ?? "aurora") === id ? "sel" : ""}" @click=${() => this.update_({ preset: id })}>
                  <div class="swatch" style="background:${c.mode === "light" ? p.light : p.dark}"></div>
                  <span>${p.name}</span>
                </button>`,
              )}
            </div>
          </div>`
        : nothing}
      ${c.card_type === "button" || c.card_type === "title" ? this.renderPictures(c) : nothing}
      ${this.ready
        ? html`<ha-form
            .hass=${this.hass}
            .data=${c}
            .schema=${schemaFor(c)}
            .computeLabel=${(s: { name: string }) => LABELS[s.name]}
            @value-changed=${(e: CustomEvent) => {
              e.stopPropagation();
              const next = e.detail.value;
              // A newly added picture of your own replaces the built-in one, which would win otherwise.
              const own = next.picture_image && next.picture_image !== (c as ButtonCardConfig).picture_image;
              this.update_(own ? { ...next, picture: undefined } : next);
            }}
          ></ha-form>`
        : nothing}
      ${c.card_type === "popup" && this.ready
        ? html`<div class="section">
            <div class="label">Cards inside the pop-up (YAML)</div>
            <ha-yaml-editor
              .hass=${this.hass}
              .defaultValue=${(c as { cards?: unknown[] }).cards ?? []}
              @value-changed=${(e: CustomEvent) => {
                e.stopPropagation();
                if (e.detail.isValid !== false && Array.isArray(e.detail.value)) this.update_({ cards: e.detail.value });
              }}
            ></ha-yaml-editor>
          </div>`
        : nothing}
    `;
  }

  static styles = css`
    :host { display: block; }
    .section { margin-bottom: 16px; }
    .label { font-weight: 500; margin-bottom: 8px; color: var(--primary-text-color); }
    button { font: inherit; cursor: pointer; color: var(--primary-text-color); }
    .types { display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); gap: 6px; }
    .types button, .theme {
      display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 4px;
      border-radius: 12px; border: 1px solid var(--divider-color); background: var(--card-background-color); font-size: 12px;
    }
    .sel { border-color: var(--primary-color) !important; box-shadow: 0 0 0 1px var(--primary-color); }
    .themes { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; }
    .swatch {
      position: relative; width: 100%; height: 52px; border-radius: 8px; overflow: hidden; display: grid; place-items: center;
    }
    .swatch.auto { background: var(--secondary-background-color); color: var(--secondary-text-color); }
    .pictures { max-height: 264px; overflow-y: auto; }
    .swatch.picture { background: linear-gradient(135deg, #26305c, #3f5d8f); }
    .swatch.picture svg { width: 100%; height: 46px; align-self: end; }
    .swatch.picture :is(.cone, .wash) { opacity: 0.2; }
    .swatch.picture .shade { opacity: 0.7; }
    .swatch.picture .scene :is(.hill, .hill-back) { fill: #3f8570; }
    .swatch.picture .scene .window { fill: #ffe6a6; }
    .swatch i { position: absolute; inset: 10px 30% 10px 10px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.2); }
    .swatch b { position: absolute; right: 10px; bottom: 10px; width: 16px; height: 16px; border-radius: 50%; }
    .row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-top: 10px; }
    .seg { display: flex; border: 1px solid var(--divider-color); border-radius: 999px; overflow: hidden; }
    .seg button { border: 0; background: none; padding: 6px 12px; text-transform: capitalize; }
    .seg button.sel { background: var(--primary-color); color: var(--text-primary-color, #fff); box-shadow: none; }
    .accents { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
    .hint { font-size: 13px; color: var(--secondary-text-color); }
    .dot { width: 24px; height: 24px; border-radius: 50%; border: 2px solid transparent; padding: 0; position: relative; }
    .dot.sel { border-color: var(--primary-text-color); box-shadow: none; }
    .dot.none { background: conic-gradient(#ff9f43, #d4ff00, #006a60, #ff9f43); opacity: 0.6; }
    .dot.custom { overflow: hidden; background: conic-gradient(red, yellow, lime, aqua, blue, magenta, red); cursor: pointer; }
    .dot.custom input { opacity: 0; width: 100%; height: 100%; cursor: pointer; }
  `;
}

customElements.define("glide-card-editor", GlideCardEditor);
