import questionBank from "../data/questionBank.json";
import { SKILL_PROFILES } from "../data/skillTaxonomy";
import { UNIVERSITIES } from "../data/studyAbroad.js";
import { DEGREE_CATALOG } from "./degreeCatalog";
import { CANONICAL_ORIGIN, STATIC_PUBLIC_SEO } from "./seo";
import { classifyUniversity } from "./universityClassification";

interface SitemapEntry {
  loc: string;
  changefreq: string;
  priority: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function staticEntry(pathname: string): SitemapEntry {
  let priority = "0.7";
  let changefreq = "monthly";
  if (pathname === "/") {
    priority = "1.0";
    changefreq = "weekly";
  } else if (["/assessment", "/careers", "/skills", "/courses", "/study-abroad"].includes(pathname)) {
    priority = "0.9";
    changefreq = "weekly";
  } else if (["/how-it-works", "/compare", "/mentor", "/blog", "/faq"].includes(pathname)) {
    priority = "0.8";
  } else if (["/privacy", "/terms", "/disclaimer"].includes(pathname)) {
    priority = "0.4";
    changefreq = "yearly";
  } else if (["/contact", "/methodology", "/sources"].includes(pathname)) {
    priority = "0.6";
  }

  return {
    loc: pathname === "/" ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${pathname}`,
    changefreq,
    priority,
  };
}

export function buildSitemapXml(): string {
  const entries = new Map<string, SitemapEntry>();

  for (const pathname of Object.keys(STATIC_PUBLIC_SEO)) {
    const entry = staticEntry(pathname);
    entries.set(entry.loc, entry);
  }

  for (const degree of DEGREE_CATALOG) {
    const loc = `${CANONICAL_ORIGIN}${degree.path}`;
    entries.set(loc, { loc, changefreq: "monthly", priority: "0.8" });
  }

  for (const job of questionBank.jobLibrary) {
    const loc = `${CANONICAL_ORIGIN}/careers/${job.id}`;
    entries.set(loc, { loc, changefreq: "monthly", priority: "0.7" });
  }

  for (const skill of SKILL_PROFILES) {
    const loc = `${CANONICAL_ORIGIN}/skills/${skill.id}`;
    entries.set(loc, { loc, changefreq: "monthly", priority: "0.6" });
  }

  for (const university of UNIVERSITIES) {
    if (!classifyUniversity(university).includeInSitemap) continue;
    const loc = `${CANONICAL_ORIGIN}/study-abroad/universities/${university.id}`;
    entries.set(loc, { loc, changefreq: "monthly", priority: "0.6" });
  }

  const urls = [...entries.values()]
    .sort((left, right) => left.loc.localeCompare(right.loc))
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
