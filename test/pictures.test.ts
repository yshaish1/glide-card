import { afterEach, describe, expect, it } from "vitest";
import "../src/glide-card";
import { PICTURES } from "../src/cards/pictures";
import { dayPart } from "../src/core/day-part";

const hass = (states: Record<string, string>) => ({
  states: Object.fromEntries(Object.entries(states).map(([id, state]) => [id, { entity_id: id, state, attributes: {}, last_changed: "", last_updated: "" }])),
  language: "en", themes: { darkMode: true }, callService: async () => undefined,
});
async function card(config: Record<string, unknown>, states: Record<string, string> = {}) {
  const el = document.createElement("glide-card") as any;
  el.setConfig({ type: "custom:glide-card", ...config });
  el.hass = hass(states);
  document.body.appendChild(el);
  await el.firstElementChild.updateComplete;
  return { el, root: el.firstElementChild.shadowRoot as ShadowRoot };
}
afterEach(() => document.body.replaceChildren());

describe("picture", () => {
  it("draws every picture without ids that could collide", async () => {
    for (const picture of Object.keys(PICTURES)) {
      const { root } = await card({ card_type: "button", name: "x", picture });
      expect(root.querySelector("svg.pic")!.children.length, picture).toBeGreaterThan(3);
      expect(root.querySelector("svg.pic [id]")).toBeNull();
    }
  });
  it("lights the room only while the entity is on", async () => {
    const cfg = { card_type: "button", entity: "light.a", picture: "living" };
    expect((await card(cfg, { "light.a": "on" })).root.querySelector(".surface.lit")).not.toBeNull();
    expect((await card(cfg, { "light.a": "off" })).root.querySelector(".surface.lit")).toBeNull();
  });
  it("is ignored on pills and for unknown names", async () => {
    expect((await card({ card_type: "button", name: "x", picture: "living", layout: "pill" })).root.querySelector(".pic")).toBeNull();
    const { el, root } = await card({ card_type: "button", name: "x", picture: "toString" });
    expect(root.querySelector(".pic")).toBeNull();
    expect(el.getGridOptions().rows).toBe(2);
  });
  it("shows the user's own picture, and fades to the lit version", async () => {
    const own = { card_type: "button", entity: "light.a", picture_image: "/local/a.png" };
    expect((await card(own, { "light.a": "off" })).root.querySelectorAll("img.pic").length).toBe(1);
    const both = { ...own, picture_image_on: "/local/a-on.png" };
    const shown = (root: ShadowRoot) => root.querySelector("img.pic:not(.out)")!.getAttribute("src");
    expect(shown((await card(both, { "light.a": "off" })).root)).toBe("/local/a.png");
    expect(shown((await card(both, { "light.a": "on" })).root)).toBe("/local/a-on.png");
    // A built-in picture wins, so a leftover image never hides the choice.
    expect((await card({ ...both, picture: "living" })).root.querySelector("img")).toBeNull();
  });
  it("makes the picture the button, with live text under it", async () => {
    const { el, root } = await card({ card_type: "button", entity: "light.a", name: "Salon", layout: "picture", picture_image: "/local/a.png" }, { "light.a": "on" });
    expect(root.querySelector(".face.on img.pic")).not.toBeNull();
    expect(root.querySelector(".face .text")).toBeNull();
    expect(root.querySelector(".text .name")!.textContent).toBe("Salon");
    expect(el.getGridOptions().columns).toBe(4);
    // Nothing to show: back to the theme's normal look.
    expect((await card({ card_type: "button", entity: "light.a", layout: "picture" })).root.querySelector(".surface.tile")).not.toBeNull();
  });
  it("turns the title into a banner that follows the sun", async () => {
    const cfg = { card_type: "title", title: "Home", picture: "house" };
    expect((await card(cfg, { "sun.sun": "below_horizon" })).root.querySelector(".banner.night")).not.toBeNull();
    expect((await card(cfg, { "sun.sun": "above_horizon" })).root.querySelector(".banner.noon")).not.toBeNull();
    expect((await card({ card_type: "title", title: "Home" })).root.querySelector(".banner")).toBeNull();
  });
});

describe("dayPart", () => {
  const at = (day: string, time: string) => new Date(`${day}T${time}:00`);
  // HA's sun entity as it reads at that moment, for a day with this sunrise and sunset.
  const part = (time: string, rise: string, set: string) => {
    const now = at("2026-06-10", time);
    const next = (t: string) => (at("2026-06-10", t) > now ? at("2026-06-10", t) : at("2026-06-11", t)).toISOString();
    return dayPart({ state: "", attributes: { next_rising: next(rise), next_setting: next(set) } }, now);
  };

  it("follows a short winter day", () => {
    const winter = (t: string) => part(t, "06:39", "16:43");
    expect(["05:30", "06:15", "09:00", "11:30", "14:30", "16:20", "18:00", "20:59", "21:01", "01:00"].map(winter)).toEqual(
      ["night", "morning", "morning", "noon", "afternoon", "evening", "evening", "evening", "night", "night"]);
  });

  it("follows a long summer day", () => {
    const summer = (t: string) => part(t, "05:34", "20:30");
    expect(["05:10", "09:30", "13:00", "17:00", "20:05", "21:20", "21:40"].map(summer)).toEqual(
      ["morning", "morning", "noon", "afternoon", "evening", "evening", "night"]);
  });
});
