import { describe, expect, it } from "vitest";
import questionBank from "../data/questionBank.json";
import { UNIVERSITIES } from "../data/studyAbroad.js";
import {
  buildCareerDetailSeo,
  buildRouteJsonLd,
  buildSkillDetailSeo,
  buildUniversityDetailSeo,
  CANONICAL_ORIGIN,
  NOT_FOUND_SEO,
  PRIVATE_ROUTE_SEO,
  resolveStaticRouteSeo,
  STATIC_PUBLIC_SEO,
} from "./seo";
import { buildSitemapXml } from "./sitemap";

describe("NAVORA Technical SEO configuration", () => {
  it("uses canonical https://www.navoraedu.com URLs across all static public routes", () => {
    expect(CANONICAL_ORIGIN).toBe("https://www.navoraedu.com");
    for (const [routePath, meta] of Object.entries(STATIC_PUBLIC_SEO)) {
      const expected = routePath === "/" ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${routePath}`;
      expect(meta.canonicalUrl).toBe(expected);
      expect(meta.ogUrl).toBe(expected);
      expect(meta.robots).toBe("index, follow");
      expect(meta.title.length).toBeGreaterThan(10);
      expect(meta.description.length).toBeGreaterThan(30);
    }
  });

  it("enforces noindex, nofollow and omits canonicalUrl on private and 404 routes", () => {
    for (const [routePath, meta] of Object.entries(PRIVATE_ROUTE_SEO)) {
      expect(meta.robots).toBe("noindex, nofollow");
      expect(meta.canonicalUrl).toBeUndefined();
      expect(resolveStaticRouteSeo(routePath).robots).toBe("noindex, nofollow");
    }
    expect(NOT_FOUND_SEO.robots).toBe("noindex, nofollow");
    expect(NOT_FOUND_SEO.canonicalUrl).toBeUndefined();
    expect(resolveStaticRouteSeo("/non-existent-route").robots).toBe("noindex, nofollow");
  });

  it("provides indexable metadata for the skills library and skill guides", () => {
    expect(resolveStaticRouteSeo("/skills").title).not.toBe(NOT_FOUND_SEO.title);
    expect(resolveStaticRouteSeo("/skills/programming").robots).toBe("index, follow");

    const meta = buildSkillDetailSeo({
      id: "programming",
      name: "Programming",
      category: "Technical Skills",
      definition: "Writing instructions that a computer can execute.",
    });
    expect(meta.canonicalUrl).toBe(`${CANONICAL_ORIGIN}/skills/programming`);
    expect(meta.title).toContain("Programming");
    expect(meta.ogType).toBe("article");
  });

  it("includes trust pages and skills in the static public metadata set", () => {
    for (const pathname of ["/skills", "/contact", "/methodology", "/sources"]) {
      expect(STATIC_PUBLIC_SEO[pathname]?.robots).toBe("index, follow");
      expect(STATIC_PUBLIC_SEO[pathname]?.canonicalUrl).toBe(`${CANONICAL_ORIGIN}${pathname}`);
    }
  });

  it("emits valid route JSON-LD with breadcrumbs and no schema for private pages", () => {
    const home = buildRouteJsonLd(STATIC_PUBLIC_SEO["/"]);
    expect(home).not.toBeNull();
    expect(JSON.stringify(home)).toContain("WebApplication");

    const career = buildRouteJsonLd(
      buildCareerDetailSeo(questionBank.jobLibrary[0], questionBank.degrees[0].name),
    );
    expect(JSON.stringify(career)).toContain("BreadcrumbList");
    expect(JSON.stringify(career)).not.toContain("app.navoraedu.com");
    expect(buildRouteJsonLd(PRIVATE_ROUTE_SEO["/results"])).toBeNull();
  });

  it("generates a sitemap on the primary domain with no private or old-domain URLs", () => {
    const xml = buildSitemapXml();
    expect(xml.startsWith("<?xml version=\"1.0\" encoding=\"UTF-8\"?>")).toBe(true);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/`);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/skills/programming`);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/methodology`);
    expect(xml).not.toContain("app.navoraedu.com");
    for (const privatePath of ["/dashboard", "/results", "/roadmap", "/saved"]) {
      expect(xml).not.toContain(`${CANONICAL_ORIGIN}${privatePath}`);
    }
  });

  it("builds unique metadata for every career role and university profile", () => {
    const careerUrls = new Set<string>();
    for (const job of questionBank.jobLibrary) {
      const meta = buildCareerDetailSeo(job, job.degree_id);
      expect(meta.canonicalUrl).toBe(`${CANONICAL_ORIGIN}/careers/${job.id}`);
      expect(meta.ogType).toBe("article");
      expect(meta.title).toContain(job.role);
      careerUrls.add(meta.canonicalUrl!);
    }
    expect(careerUrls.size).toBe(questionBank.jobLibrary.length);

    const firstUni = UNIVERSITIES[0];
    const uniMeta = buildUniversityDetailSeo({
      id: firstUni.id,
      name: firstUni.name,
      city: firstUni.city,
      countryName: "United States",
    });
    expect(uniMeta.canonicalUrl).toBe(
      `${CANONICAL_ORIGIN}/study-abroad/universities/${firstUni.id}`,
    );
    expect(uniMeta.title).toContain(firstUni.name);
  });
});
