// Static export for GitHub Pages: `npm run build:pages` → ./out
// BASE_PATH defaults to /myrta (https://<user>.github.io/myrta). Use "" for a custom domain.
import { spawnSync } from "node:child_process";
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const basePath = process.env.BASE_PATH ?? "/myrta";
const env = {
  ...process.env,
  NEXT_PUBLIC_STATIC_EXPORT: "true",
  NEXT_PUBLIC_BASE_PATH: basePath,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? `https://costgior.github.io${basePath}`,
};
const r = spawnSync("npx next build", { stdio: "inherit", env, shell: true });
if (r.status !== 0) process.exit(r.status ?? 1);

// Next writes route-segment prefetch data as nested folders
// (e.g. shop/gynaika/__next.shop/$d$category/__PAGE__.txt) but the client
// requests flat names (shop/gynaika/__next.shop.$d$category.__PAGE__.txt).
// A static host cannot rewrite URLs, so copy each file to its flat name too.
let copied = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(dir, full);
    else walk(full);
  }
}
function flatten(routeDir, segDir) {
  const visit = (d) => {
    for (const name of readdirSync(d)) {
      const full = join(d, name);
      if (statSync(full).isDirectory()) visit(full);
      else {
        copyFileSync(full, join(routeDir, relative(routeDir, full).split(sep).join(".")));
        copied++;
      }
    }
  };
  visit(segDir);
}
walk("out");
console.log(`Flattened ${copied} prefetch segment files for static hosting.`);
