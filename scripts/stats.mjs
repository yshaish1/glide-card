// Prints the numbers for the monthly row in Plans/growth-roadmap.md: `npm run stats` (needs the gh CLI, signed in).
import { execSync } from "node:child_process";

const R = "yshaish1/glide-card";
const api = (path) => JSON.parse(execSync(`gh api "${path}"`, { encoding: "utf8" }));

const releases = api(`repos/${R}/releases?per_page=100`);
const downloads = releases.flatMap((r) => r.assets).reduce((n, a) => n + a.download_count, 0);
const repo = api(`repos/${R}`);
const views = api(`repos/${R}/traffic/views`);
const referrers = api(`repos/${R}/traffic/popular/referrers`);
const today = new Date().toISOString().slice(0, 10);

console.log(`| ${today} | ${downloads} | ${repo.stargazers_count} | ${views.count} (${views.uniques} people) | forks ${repo.forks_count}, open issues ${repo.open_issues_count} |`);
console.log("\nLatest releases:", releases.slice(0, 3).map((r) => `${r.tag_name} ${r.assets.reduce((n, a) => n + a.download_count, 0)}`).join(" · "));
if (referrers.length) console.log("Top referrers:", referrers.map((r) => `${r.referrer} ${r.count}`).join(" · "));
