// Stand-in for HA's <ha-icon> so the playground renders real MDI icons.
// The icon set (~3 MB) loads as its own chunk, so the cards show first and the icons fill in.
type Paths = Record<string, string>;
let paths: Paths | undefined;
const loading = import("@mdi/js").then((m) => (paths = m as unknown as Paths));

const toKey = (icon: string) =>
  "mdi" + icon.replace(/^mdi:/, "").split("-").map((p) => p[0].toUpperCase() + p.slice(1)).join("");

class MockHaIcon extends HTMLElement {
  #icon = "";
  set icon(v: string) {
    this.#icon = v;
    if (paths) this.draw();
    else loading.then(() => this.#icon === v && this.draw());
  }
  get icon() {
    return this.#icon;
  }
  private draw() {
    const path = paths![toKey(this.#icon)] ?? paths!.mdiHelpCircleOutline;
    this.innerHTML = `<svg viewBox="0 0 24 24" style="width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);fill:currentColor;display:block"><path d="${path}"/></svg>`;
  }
}
if (!customElements.get("ha-icon")) customElements.define("ha-icon", MockHaIcon);
