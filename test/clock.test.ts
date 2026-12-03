import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/themes";
import "../src/cards/clock";
import { hourOptions } from "../src/core/format";
import type { HomeAssistant } from "../src/core/types";

const hassWith = (time_format?: string, states: HomeAssistant["states"] = {}) =>
  ({ states, language: "en", locale: { language: "en", time_format }, themes: { darkMode: true } }) as unknown as HomeAssistant;

const mount = async (hass: HomeAssistant, config: Record<string, unknown> = {}) => {
  const el = document.createElement("glide-clock") as any;
  el.setConfig({ card_type: "clock", ...config });
  el.hass = hass;
  document.body.append(el);
  await el.updateComplete;
  return el;
};
const text = (el: any, sel: string) => el.shadowRoot.querySelector(sel)?.textContent.trim();

describe("clock", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 3, 15, 7, 0));
  });
  afterEach(() => {
    document.body.innerHTML = "";
    vi.useRealTimers();
  });

  it("follows the profile's 12/24-hour setting", async () => {
    expect(text(await mount(hassWith("24")), ".time")).toBe("15:07");
    expect(text(await mount(hassWith("12")), ".time")).toMatch(/^03:07\sPM$/);
    expect(hourOptions(hassWith("language"))).toEqual({});
  });

  it("shows the secondary entity formatted, and hides it when unavailable", async () => {
    const sensor = { entity_id: "sensor.temp", state: "22.5", attributes: {}, last_changed: "", last_updated: "" };
    const hass = Object.assign(hassWith("24", { "sensor.temp": sensor }), { formatEntityState: () => "22.5 °C" });
    expect(text(await mount(hass, { secondary_entity: "sensor.temp" }), ".date")).toContain("22.5 °C");
    hass.states["sensor.temp"] = { ...sensor, state: "unavailable" };
    expect(await mount(hass, { secondary_entity: "sensor.temp" }).then((el) => el.shadowRoot.querySelector(".dot"))).toBeNull();
  });

  it("switches to a per-second timer as soon as seconds are turned on", async () => {
    const el = await mount(hassWith("24"));
    el.setConfig({ card_type: "clock", seconds: true });
    await el.updateComplete;
    expect(text(el, ".time")).toBe("15:07:00");
    vi.advanceTimersByTime(1100);
    await el.updateComplete;
    expect(text(el, ".time")).toBe("15:07:01");
  });
});
