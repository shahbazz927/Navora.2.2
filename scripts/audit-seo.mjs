import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve(process.argv.includes("--dist")
  ? process.argv[process.argv.indexOf("--dist") + 1]
  : "dist");
const ORIGIN = "https://www.navoraedu.com";
const ORIGIN_HOST = "www.navoraedu.com";

const failures = [];
const warnings = [];
const fail = (message) => failures.push(message);
const warn = (message) => warnings.push(message);

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === "index.html") htmlFiles.push(full);
  }
}
walk(distDir);

const routes = new Map();
for (const file of htmlFiles) {
  const rel = path.relative(distDir, path.dirname(file)).replace(/\\/g, "/");
  const route = rel === "." ? "/" : `/${rel}`;
  routes.set(route, fs.readFileSync(file, "utf8"));
}

const sitemapXml = fs.readFileSync(path.join(distDir, "sitemap.xml"), "utf8");
const sitemapRoutes = new Set(
  [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
    const url = new URL(match[1]);
    const clean = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
    return clean;
  }),
);

function attr(html, pattern) {
  return html.match(pattern)?.[1]?.trim();
}

function jsonLdBlocks(html) {
  return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
}

let maxTitle = { route: "", length: 0 };
for (const [route, html] of routes.entries()) {
  const robots = attr(html, /<meta\s+name="robots"\s+content="([^"]+)"/i) ?? "";
  const canonical = attr(html, /<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const title = attr(html, /<title>([^<]+)<\/title>/i) ?? "";
  const description = attr(html, /<meta\s+name="description"\s+content="([^"]+)"/i) ?? "";
  const noindex = robots.includes("noindex");
  const withoutScripts = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const h1Matches = withoutScripts.match(/<h1[\s>]/g) ?? [];
  const blocks = jsonLdBlocks(html);
  const routeJsonLd = blocks.find((block) => block[0].includes("navora-route-jsonld"))?.[1];
  const parsedJsonLd = [];

  if (!title) fail(`${route}: missing <title>`);
  if (title.length > maxTitle.length) maxTitle = { route, length: title.length };
  if (title.length > 65) warn(`${route}: title is ${title.length} chars`);
  if (!description) fail(`${route}: missing meta description`);
  if (!robots) fail(`${route}: missing meta robots`);
  if (h1Matches.length !== 1) fail(`${route}: expected 1 <h1>, found ${h1Matches.length}`);

  for (const block of blocks) {
    try {
      parsedJsonLd.push(JSON.parse(block[1]));
    } catch {
      fail(`${route}: invalid JSON-LD block`);
    }
  }

  if (noindex) {
    if (canonical) fail(`${route}: noindex page must not declare a canonical`);
    if (sitemapRoutes.has(route)) fail(`${route}: noindex page listed in sitemap`);
    if (robots === "noindex, nofollow" && blocks.length > 0) {
      fail(`${route}: noindex,nofollow page must not emit JSON-LD (found ${blocks.length})`);
    }
  } else {
    if (!robots.includes("index, follow")) fail(`${route}: unexpected robots "${robots}"`);
    if (!canonical) fail(`${route}: indexable page missing canonical`);
    else {
      const expected = `${ORIGIN}${route === "/" ? "/" : route}`;
      if (canonical !== expected) fail(`${route}: canonical ${canonical} != ${expected}`);
      if (new URL(canonical).host !== ORIGIN_HOST) fail(`${route}: canonical host mismatch`);
    }
    if (!sitemapRoutes.has(route)) fail(`${route}: indexable page missing from sitemap`);
    if (!routeJsonLd) fail(`${route}: indexable page missing route JSON-LD`);
  }

  const graph = parsedJsonLd.flatMap((item) => (Array.isArray(item?.["@graph"]) ? item["@graph"] : [item]));
  const types = graph.map((node) => node?.["@type"]);

  if (route.startsWith("/courses/")) {
    if (!types.includes("FAQPage")) fail(`${route}: missing FAQPage JSON-LD`);
    if (!withoutScripts.includes("Frequently asked questions")) fail(`${route}: missing visible FAQ`);
    if (!withoutScripts.includes("Content reviewed")) fail(`${route}: missing review trust line`);
  }
  if (route.startsWith("/careers/")) {
    if (!types.includes("FAQPage")) fail(`${route}: missing FAQPage JSON-LD`);
    if (!withoutScripts.includes("Frequently asked questions")) fail(`${route}: missing visible FAQ`);
    if (withoutScripts.includes("Demand: High")) fail(`${route}: contains fabricated "Demand: High"`);
  }
  if (route.startsWith("/skills/")) {
    if (!types.includes("FAQPage")) fail(`${route}: missing FAQPage JSON-LD`);
    if (!withoutScripts.includes("Frequently asked questions")) fail(`${route}: missing visible FAQ`);
  }
  if (route === "/courses") {
    if (!withoutScripts.includes("Compare degree families")) fail("/courses: missing degree comparison table");
    if (!withoutScripts.includes("<caption>")) fail("/courses: table missing caption");
  }
  if (route === "/compare") {
    if (!withoutScripts.includes("Sample comparison table")) fail("/compare: missing sample table");
    if (!withoutScripts.includes('scope="row"')) fail("/compare: missing row scope attributes");
  }
  if (route === "/study-abroad") {
    if (!withoutScripts.includes("Compare destinations")) fail("/study-abroad: missing comparison table");
    const sourceLinks = (withoutScripts.match(/>Official source</g) ?? []).length;
    if (sourceLinks < 18) fail(`/study-abroad: expected 18 official source links, found ${sourceLinks}`);
  }
  if (route === "/blog") {
    if (!types.includes("Blog")) fail("/blog: missing Blog JSON-LD");
    if ((withoutScripts.match(/<article id="/g) ?? []).length < 4) fail("/blog: missing prerendered articles");
    if (html.split("BlogPosting").length - 1 < 4) fail("/blog: BlogPosting entries missing");
  }
  if (route === "/faq") {
    if (!types.includes("FAQPage")) fail("/faq: missing FAQPage JSON-LD");
    const mainEntity = graph.find((node) => node?.["@type"] === "FAQPage")?.["mainEntity"] ?? [];
    if (mainEntity.length < 12) fail(`/faq: expected expanded FAQ list, found ${mainEntity.length}`);
  }
  if (route === "/sources") {
    if (!withoutScripts.includes("What NAVORA covers")) fail("/sources: missing data coverage section");
    if (!withoutScripts.includes("How to cite NAVORA")) fail("/sources: missing citation guidance");
  }
  if (route === "/methodology" && !withoutScripts.includes("Last reviewed")) {
    fail("/methodology: missing last reviewed date");
  }

  const mainStart = html.indexOf("<main>");
  const mainEnd = html.indexOf("</main>");
  if (mainStart >= 0 && mainEnd > mainStart) {
    const main = html.slice(mainStart, mainEnd);
    for (const match of main.matchAll(/href="([^"]+)"/g)) {
      const href = match[1];
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      const targetPath = href.split("#")[0].split("?")[0];
      if (!targetPath) continue;
      let decoded = targetPath;
      try {
        decoded = decodeURIComponent(targetPath);
      } catch {
        // keep raw
      }
      const hasExtension = /\.[a-z0-9]+$/i.test(decoded);
      const targetFile = hasExtension
        ? path.join(distDir, decoded)
        : path.join(distDir, decoded, "index.html");
      const targetFileAlt = hasExtension ? targetFile : path.join(distDir, decoded);
      if (!fs.existsSync(targetFile) && !fs.existsSync(targetFileAlt)) {
        fail(`${route}: broken internal link ${href}`);
      }
    }
  }
}

for (const loc of sitemapRoutes) {
  if (!routes.has(loc)) fail(`sitemap: route ${loc} has no prerendered HTML`);
}

const notFound = fs.readFileSync(path.join(distDir, "404.html"), "utf8");
if (!/noindex, nofollow/.test(notFound)) fail("404.html: must be noindex, nofollow");
if (/rel="canonical"/.test(notFound)) fail("404.html: must not declare canonical");
if (jsonLdBlocks(notFound).length > 0) fail("404.html: must not contain JSON-LD");

const robotsTxt = fs.readFileSync(path.join(distDir, "robots.txt"), "utf8");
for (const token of ["Sitemap:", "GPTBot", "ClaudeBot", "PerplexityBot", "Disallow: /dashboard", "Disallow: /results"]) {
  if (!robotsTxt.includes(token)) fail(`robots.txt: missing ${token}`);
}

const llmsTxt = fs.readFileSync(path.join(distDir, "llms.txt"), "utf8");
if (llmsTxt.includes("33 core")) fail("llms.txt: stale '33 core' count still present");
for (const token of ["37 detailed", "598", "162", "45 documented skills", "How to Cite NAVORA"]) {
  if (!llmsTxt.includes(token)) fail(`llms.txt: missing ${token}`);
}

const homeHtml = routes.get("/") ?? "";
if (!/<html lang="en-IN">/.test(homeHtml)) fail("/: html lang should be en-IN");
const siteScripts = jsonLdBlocks(homeHtml).map((block) => block[1]).join("");
for (const token of ['"ContactPoint"', '"publishingPrinciples"', '"founder"']) {
  if (!siteScripts.includes(token)) fail(`/: site JSON-LD missing ${token}`);
}

const indexable = [...routes.keys()].filter((route) => {
  const robots = attr(routes.get(route), /<meta\s+name="robots"\s+content="([^"]+)"/i) ?? "";
  return !robots.includes("noindex");
});

console.log(`Audited ${routes.size} prerendered HTML pages (${indexable.length} indexable, ${sitemapRoutes.size} sitemap URLs).`);
console.log(`Longest title: ${maxTitle.length} chars (${maxTitle.route}).`);
if (warnings.length) {
  console.log(`Warnings (${warnings.length}):`);
  for (const warning of warnings.slice(0, 20)) console.log(`  - ${warning}`);
}
if (failures.length) {
  console.error(`FAILED with ${failures.length} issue(s):`);
  for (const failure of failures.slice(0, 60)) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log("SEO/AEO/GEO audit passed.");
