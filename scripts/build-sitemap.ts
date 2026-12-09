import fs from "node:fs";
import path from "node:path";
import { buildSitemapXml } from "../src/lib/sitemap";

const target = path.resolve(import.meta.dirname, "../public/sitemap.xml");
fs.writeFileSync(target, buildSitemapXml(), "utf8");
console.log(`Wrote ${target}`);
