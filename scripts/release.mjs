// Prepares a release: `npm run release -- 0.23.0`. Bumps the version in package.json and src/glide-card.ts,
// runs the typecheck, tests and build, and prints the commands to commit and publish. It never pushes or publishes.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) {
  console.error("Usage: npm run release -- <x.y.z>");
  process.exit(1);
}
const run = (cmd) => execSync(cmd, { stdio: "inherit" });

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const from = pkg.version;
pkg.version = version;
writeFileSync("package.json", JSON.stringify(pkg, null, 2) + "\n");

const entry = "src/glide-card.ts";
const src = readFileSync(entry, "utf8");
if (!/const VERSION = "[^"]+";/.test(src)) throw new Error(`No VERSION constant in ${entry}`);
writeFileSync(entry, src.replace(/const VERSION = "[^"]+";/, `const VERSION = "${version}";`));

run("npm run typecheck");
run("npm test");
run("npm run build");

if (!readFileSync("CHANGELOG.md", "utf8").includes(`v${version}`)) {
  console.warn(`\n⚠ CHANGELOG.md has no entry for v${version} yet.`);
}
console.log(`
${from} → ${version}: typecheck, tests and build passed. Next:
  git add -A && git commit -m "<Area>: <what users notice>, v${version}"
  git push
  gh release create v${version} dist/glide-card.js --title v${version} --notes-file notes.md
(Release notes template: docs/RELEASING.md)`);
