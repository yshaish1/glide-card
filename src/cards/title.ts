import { css, html, nothing } from "lit";
import { GlideBase, surface } from "../core/base-card";
import { dayPart } from "../core/day-part";
import type { TitleCardConfig } from "../core/types";
import { hasPicture, houseScene, pictureFor } from "./pictures";

/** Page heading: large title with an optional subtitle, on the dashboard background or (with `picture`) on a banner. */
export class GlideTitle extends GlideBase<TitleCardConfig> {
  protected readonly cardType = "title" as const;
  private clock?: ReturnType<typeof setInterval>;

  connectedCallback() {
    super.connectedCallback();
    // The parts of the day also change between updates of the sun entity.
    this.clock = setInterval(() => this.config?.picture === "house" && this.requestUpdate(), 60_000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.clock);
  }

  setConfig(config: TitleCardConfig) {
    if (!config.title && !config.subtitle) throw new Error("Title card needs a `title` or `subtitle`");
    super.setConfig(config);
  }

  protected watched() {
    // The house banner follows the sun through the day.
    return this.config.picture === "house" ? ["sun.sun"] : [];
  }

  getGridOptions() {
    return { columns: 12 };
  }

  getCardSize() {
    return this.size === "full" ? 2 : 1;
  }

  private renderText(start: boolean) {
    const c = this.config;
    return html`
      <div class="wrap ${start ? "start" : ""}">
        ${c.title
          ? html`<h1>${c.icon ? html`<ha-icon .icon=${c.icon}></ha-icon>` : nothing}${c.title}</h1>`
          : nothing}
        ${c.subtitle ? html`<p>${c.subtitle}</p>` : nothing}
      </div>
    `;
  }

  protected render() {
    const p = this.config.picture;
    if (p !== "house" && !hasPicture(this.config)) return this.renderText(this.config.align === "start");
    const part = dayPart(this.stateOf("sun.sun"));
    return html`
      <div class="surface banner lit ${p === "house" ? `house ${part}` : ""}">
        ${p === "house" ? houseScene(part) : pictureFor(this.config, true)}
        ${this.renderText(true)}
      </div>
    `;
  }

  static styles = [surface, css`
    .wrap { padding: 12px 4px 4px; text-align: center; }
    .wrap.start { text-align: start; }
    h1 {
      margin: 0;
      font-size: clamp(26px, 6vw, 36px);
      font-weight: 800;
      letter-spacing: -0.02em;
      line-height: 1.15;
    }
    h1 ha-icon { --mdc-icon-size: 0.9em; margin-inline-end: 10px; vertical-align: -0.08em; color: var(--gc-accent-text); }
    p { margin: 8px 0 0; font-size: 15px; color: var(--gc-text-dim); }
    :host([size="compact"]) .wrap { padding: 8px 4px 2px; }
    :host([size="compact"]) h1 { font-size: clamp(22px, 5vw, 30px); }
    :host([size="compact"]) p { margin-top: 6px; font-size: 14px; }
    :host([size="slim"]) .wrap { padding: 4px 4px 0; }
    :host([size="slim"]) h1 { font-size: clamp(18px, 4.2vw, 24px); font-weight: 750; }
    :host([size="slim"]) h1 ha-icon { margin-inline-end: 8px; }
    :host([size="slim"]) p { margin-top: 4px; font-size: 13px; }

    /* Banner: text at the start over the sky, the picture at the end. */
    .banner {
      display: flex;
      align-items: center;
      min-height: 150px;
      background: linear-gradient(120deg, #26305c, #3f5d8f);
      color: #fff;
      --gc-text-dim: rgba(255, 255, 255, 0.86);
      --gc-accent-text: #fff;
    }
    .banner .wrap { position: relative; box-sizing: border-box; max-width: 58%; padding: 16px 20px; }
    .banner h1 { font-size: clamp(22px, 6vw, 32px); font-weight: 700; text-wrap: balance; }
    .banner p { font-size: 15px; line-height: 1.35; text-wrap: balance; }
    .banner .pic { position: absolute; inset-inline-end: 14px; bottom: 0; height: 88%; max-width: 46%; }
    .pic.own { object-fit: contain; object-position: bottom; }
    .pic .cone { opacity: 0.26; }
    .pic .shade { opacity: 0.7; }
    .pic .wash { opacity: 0.1; }
    .scene { position: absolute; inset: 0; width: 100%; height: 100%; }
    .scene:dir(ltr) { transform: scaleX(-1); }
    .house h1, .house p { text-shadow: 0 1px 8px rgba(20, 16, 50, 0.45); }
    .banner.morning { background: linear-gradient(to bottom, #4a5ca3, #a9709c 48%, #f0a27c 82%); }
    .banner.noon { background: linear-gradient(to bottom, #2d6c9f, #78b4cf); }
    .banner.afternoon { background: linear-gradient(to bottom, #4f7ea6, #b98a72 52%, #eba65c 85%); }
    .banner.evening { background: linear-gradient(to bottom, #2a2358, #6d3f7e 52%, #cf6f72 88%); }
    .banner.night { background: linear-gradient(to bottom, #171c42, #38407c); }
    .hill-back { fill: var(--far); } .hill { fill: var(--near); } .pine { fill: var(--tree); } .bush { fill: var(--tree); }
    .path { fill: var(--path); } .window { fill: var(--window); }
    .morning { --far: #7f7fa8; --near: #557c86; --tree: #38606c; --path: #f0cfae; --window: #ffe9bd; }
    .noon { --far: #5fa58b; --near: #3f8570; --tree: #2a6656; --path: #e8cda0; --window: #cfe8f2; }
    .afternoon { --far: #a08a5e; --near: #6f7d4c; --tree: #4d6340; --path: #f1cf97; --window: #ffe0a0; }
    .evening { --far: #5a3a70; --near: #3a2a58; --tree: #271f45; --path: #a07a8e; --window: #ffd56b; }
    .night { --far: #2b3868; --near: #1f2a52; --tree: #17203f; --path: #6d6a86; --window: #ffd56b; }
    .trunk { fill: #6b4a38; }
    :host([size="compact"]) .banner { min-height: 124px; }
    :host([size="slim"]) .banner { min-height: 84px; }
  `];
}

customElements.define("glide-title", GlideTitle);
