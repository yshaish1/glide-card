// Renders the GitHub link preview (1280×640) to docs/images/social.png: `node scripts/social.mjs`.
// Upload it in the repo's Settings → General → Social preview.
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const hero = readFileSync("docs/images/hero-dark.webp").toString("base64");
const html = `<!doctype html><html><head><style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1280px; height: 640px; overflow: hidden; font-family: -apple-system, "SF Pro Display", "Inter", system-ui, sans-serif;
    background: radial-gradient(1200px 600px at 80% 110%, #3b2a6b 0%, transparent 60%), radial-gradient(900px 500px at 0% 0%, #12324a 0%, transparent 55%), #0b0d12;
    color: #fff; display: grid; grid-template-rows: auto 1fr; padding: 56px 64px 0; }
  h1 { font-size: 84px; font-weight: 800; letter-spacing: -0.04em; line-height: 1; }
  h1 span { color: #ff9f43; }
  p { margin-top: 16px; font-size: 30px; color: #b9c0cf; letter-spacing: -0.01em; }
  .tags { margin-top: 22px; display: flex; gap: 10px; }
  .tags b { font-weight: 600; font-size: 20px; padding: 8px 16px; border-radius: 999px; background: #ffffff14; border: 1px solid #ffffff22; color: #e6e9f0; }
  .shot { align-self: end; margin: 28px -24px 0; height: 300px; background: url(data:image/webp;base64,${hero}) center top / cover no-repeat;
    border-radius: 24px 24px 0 0; -webkit-mask-image: linear-gradient(#000 70%, transparent); }
</style></head><body>
  <div><h1>Glide <span>Card</span></h1>
  <p>Home Assistant cards that feel like a native app</p>
  <div class="tags"><b>8 designs</b><b>Pop-up sheets</b><b>Real-motion covers</b><b>Search</b><b>RTL</b><b>HACS</b></div></div>
  <div class="shot"></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 640 } });
await page.setContent(html);
await page.screenshot({ path: "docs/images/social.png" });
await browser.close();
console.log("docs/images/social.png");
