// Generates public/sitemap.xml from the real routes declared in src/App.tsx.
// Guarantees: no trailing slash (except root), no www, no legacy /services/* paths,
// one entry per route that the SSG prerenders to a 200 OK static HTML file.

import { execSync } from "child_process";
import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://gf-nuisibles.fr";

const app = readFileSync(resolve("src/App.tsx"), "utf-8");

const routes = Array.from(app.matchAll(/<Route\s+path="([^"]+)"/g))
  .map((m) => m[1])
  .filter((p) => p !== "*" && !p.includes(":") && p.startsWith("/"))
  .map((p) => (p !== "/" ? p.replace(/\/+$/, "") : p));

const unique = Array.from(new Set(routes));

// lastmod: date of the last commit that touched the page's own file (Google ignores priority and changefreq).
const fileOf = new Map(
  Array.from(app.matchAll(/import (\w+) from "\.\/pages\/([\w-]+)\.tsx";/g)).map((m) => [m[1], `src/pages/${m[2]}.tsx`]),
);
const componentOf = new Map(
  Array.from(app.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<(\w+)\s*\/>\}/g)).map((m) => [m[1], m[2]]),
);
const lastmodOf = (p: string) => {
  const file = fileOf.get(componentOf.get(p) ?? "");
  if (!file) return null;
  try {
    const date = execSync(`git log -1 --format=%cs -- "${file}"`, { encoding: "utf-8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
  } catch {
    return null;
  }
};

const urls = unique.map((p) => {
  const lastmod = lastmodOf(p);
  return ["  <url>", `    <loc>${BASE_URL}${p}</loc>`, ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []), "  </url>"].join("\n");
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  "</urlset>",
  "",
].join("\n");

writeFileSync(resolve("public/sitemap.xml"), xml);
console.log(`sitemap.xml written (${unique.length} entries)`);
