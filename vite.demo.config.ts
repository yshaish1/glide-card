import { resolve } from "node:path";
import { defineConfig } from "vite";

// The public live demo on GitHub Pages: `npm run demo:build` writes demo-dist/ (served at /glide-card/).
// Only the demo page is built; the personal playground pages stay local.
export default defineConfig({
  root: "playground",
  base: "/glide-card/",
  build: {
    outDir: resolve(import.meta.dirname, "demo-dist"),
    emptyOutDir: true,
    target: "es2022",
    rollupOptions: { input: { index: resolve(import.meta.dirname, "playground/demo.html") } },
  },
});
