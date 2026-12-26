import type { GlideTheme } from "../types";

// Lantern: a night-blue house where every tile has its own colour, and what is on lights up like a lamp.
export const lantern: GlideTheme = {
  id: "lantern",
  name: "Lantern",
  version: "1.0.0",
  description: "Night blue with a colour for every tile; things that are on light up",
  preview: { background: "#10121f", surface: "linear-gradient(135deg,#1f3a4a,#2f6a68)", accent: "#bdb0fa" },
  background: {
    dark: "radial-gradient(90% 50% at 100% 0%, #1d2140 0%, transparent 70%), #10121f",
    light: "radial-gradient(90% 50% at 100% 0%, #ffe9d2 0%, transparent 70%), #f8f5ee",
  },
  tokens: {
    base: {
      "--gc-font": "Rubik, system-ui, -apple-system, 'Segoe UI', sans-serif",
      "--gc-radius": "22px",
      "--gc-fill-strength": "26%",
    },
    dark: {
      "--gc-text": "#f6f4fc",
      "--gc-text-dim": "#c3c0d8",
      "--gc-accent": "#bdb0fa",
      "--gc-on-accent": "#1b1838",
      "--gc-surface": "#1c1f35",
      "--gc-surface-on": "#262a46",
      "--gc-surface-solid": "#232743",
      "--gc-border": "rgba(255,255,255,.09)",
      "--gc-sheet-bg": "#171a2d",
      "--gc-scrim": "rgba(6,7,16,.62)",
      "--gc-light": "#ffc45e",
      "--gc-fan": "#5fd0c5",
      "--gc-heat": "#ff9364",
      "--gc-cool": "#7cc0ff",
      "--gc-cover": "#7fd3c0",
      "--gc-media": "#f08fb4",
      "--gc-base": "#17151f",
      "--gc-wash": "24%",
      "--gc-wash-end": "44%",
      "--gc-lit": "40%",
      "--gc-lit-end": "66%",
      "--gc-ring": "rgba(255,255,255,.045)",
    },
    light: {
      "--gc-text": "#2b2740",
      "--gc-text-dim": "#5c5976",
      "--gc-accent": "#6b57d6",
      "--gc-on-accent": "#ffffff",
      "--gc-surface": "#ffffff",
      "--gc-surface-on": "#ffffff",
      "--gc-surface-solid": "#ffffff",
      "--gc-border": "rgba(50,40,110,.1)",
      "--gc-shadow": "0 6px 18px rgba(50,40,110,.08)",
      "--gc-sheet-bg": "#fbf9f4",
      "--gc-scrim": "rgba(30,25,70,.35)",
      "--gc-light": "#f2a21e",
      "--gc-fan": "#1fa395",
      "--gc-heat": "#e8663a",
      "--gc-cool": "#2f86dc",
      "--gc-cover": "#2a9d88",
      "--gc-media": "#d64c80",
      "--gc-base": "#ffffff",
      "--gc-wash": "10%",
      "--gc-wash-end": "26%",
      "--gc-lit": "30%",
      "--gc-lit-end": "58%",
      "--gc-ring": "rgba(255,255,255,.35)",
    },
  },
  styles: {
    all: `.name,.title{font-weight:650}`,
    // Off: the tile's own colour, deep. On: the same colour lit, with a solid icon.
    button:
      `.surface:not(.window){background:` +
      `radial-gradient(circle at 0% 115%,var(--gc-ring) 0 34%,transparent 34.5%),radial-gradient(circle at 0% 115%,var(--gc-ring) 0 52%,transparent 52.5%),` +
      `linear-gradient(135deg,color-mix(in oklab,var(--domain) var(--gc-wash),var(--gc-base)),color-mix(in oklab,var(--domain) var(--gc-wash-end),var(--gc-base)))}` +
      `.surface.on:not(.window){background:` +
      `radial-gradient(circle at 0% 115%,var(--gc-ring) 0 34%,transparent 34.5%),radial-gradient(circle at 0% 115%,var(--gc-ring) 0 52%,transparent 52.5%),` +
      `linear-gradient(135deg,color-mix(in oklab,var(--domain) var(--gc-lit),var(--gc-base)),color-mix(in oklab,var(--domain) var(--gc-lit-end),var(--gc-base)));` +
      `border-color:color-mix(in srgb,var(--domain) 55%,transparent)}` +
      `.icon{border-radius:14px;border-color:transparent;background:color-mix(in srgb,var(--domain) 20%,transparent);color:color-mix(in oklab,var(--domain) 70%,var(--gc-text))}` +
      `.on .icon{background:var(--domain);border-color:transparent;color:#1b1838}` +
      `.pill .icon{border-radius:50%}` +
      `.on .meta:not(.badge){color:var(--gc-text)}` +
      `.badge{background:color-mix(in srgb,var(--gc-text) 9%,transparent);border-color:transparent;color:var(--gc-text)}` +
      `.on .badge{background:var(--domain);color:#1b1838}`,
    title: `.banner{border-color:transparent}`,
    heading:
      `.icon{border-radius:10px}` +
      `.line{background:linear-gradient(to var(--gc-line-dir,right),color-mix(in srgb,var(--gc-accent) 45%,transparent),transparent)}`,
    chips: `.chip{border-radius:18px;background:linear-gradient(135deg,color-mix(in oklab,var(--chip) 14%,var(--gc-base)),color-mix(in oklab,var(--chip) 30%,var(--gc-base)))}`,
    climate: `.surface{background:linear-gradient(150deg,color-mix(in oklab,var(--mode) 26%,var(--gc-base)),var(--gc-base) 70%)}`,
    media: `.surface{background:linear-gradient(135deg,color-mix(in oklab,var(--gc-media) 22%,var(--gc-base)),color-mix(in oklab,var(--gc-media) 40%,var(--gc-base)))}`,
    nav: `.ind{background:var(--gc-accent);border-color:transparent}button.active:has(.ind){color:var(--gc-on-accent)}`,
  },
  defaults: { buttonLayout: "tile" },
};
