import { describe, expect, it } from "vitest";
import questionBank from "../data/questionBank.json";
import { SKILL_PROFILES } from "../data/skillTaxonomy";
import { UNIVERSITIES } from "../data/studyAbroad.js";
import { DEGREE_CATALOG } from "./degreeCatalog";
import {
  buildCareerDetailSeo,
  buildCourseDetailSeo,
  buildRouteJsonLd,
  buildSkillDetailSeo,
  CANONICAL_ORIGIN,
  NOT_FOUND_SEO,
  PRIVATE_ROUTE_SEO,
  resolveStaticRouteSeo,
  STATIC_PUBLIC_SEO,
  universitySeoFromRecord,
} from "./seo";
import { buildSitemapXml } from "./sitemap";
import { classifyUniversity } from "./universityClassification";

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
    expect(STATIC_PUBLIC_SEO["/"]?.title).toBe(
      "NAVORA | Free Career Guidance & Study Abroad for Indian Students",
    );
    expect(STATIC_PUBLIC_SEO["/"]?.description).toContain("Free career guidance");
    expect(STATIC_PUBLIC_SEO["/study-abroad"]?.title).toContain("Indian Students");
    expect(STATIC_PUBLIC_SEO["/study-abroad"]?.description).toContain("admission requirements");
    expect(STATIC_PUBLIC_SEO["/assessment"]?.description).toContain("Class 10");
    expect(STATIC_PUBLIC_SEO["/skills"]?.description).toContain(`${SKILL_PROFILES.length}`);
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
    expect(resolveStaticRouteSeo("/careers/missing-role").robots).toBe("noindex, nofollow");
    expect(resolveStaticRouteSeo("/courses/missing-degree").robots).toBe("noindex, nofollow");
    expect(resolveStaticRouteSeo("/study-abroad/universities/missing-uni").robots).toBe("noindex, nofollow");
  });

  it("provides indexable metadata and Course JSON-LD for all 12 degree pages", () => {
    expect(DEGREE_CATALOG).toHaveLength(12);
    const urls = new Set<string>();
    for (const degree of DEGREE_CATALOG) {
      const meta = buildCourseDetailSeo(degree);
      expect(meta.robots).toBe("index, follow");
      expect(meta.title.length).toBeLessThanOrEqual(60);
      expect(meta.canonicalUrl).toBe(`${CANONICAL_ORIGIN}${degree.path}`);
      expect(resolveStaticRouteSeo(degree.path).canonicalUrl).toBe(meta.canonicalUrl);
      const jsonLd = buildRouteJsonLd(meta);
      expect(JSON.stringify(jsonLd)).toContain('"Course"');
      expect(JSON.stringify(jsonLd)).toContain("BreadcrumbList");
      urls.add(meta.canonicalUrl!);
    }
    expect(urls.size).toBe(12);
  });

  it("provides indexable metadata for the skills library and skill guides within title limits", () => {
    expect(resolveStaticRouteSeo("/skills").title).not.toBe(NOT_FOUND_SEO.title);
    expect(resolveStaticRouteSeo("/skills/programming").robots).toBe("index, follow");

    for (const skill of SKILL_PROFILES) {
      const meta = buildSkillDetailSeo(skill);
      expect(meta.canonicalUrl).toBe(`${CANONICAL_ORIGIN}/skills/${skill.id}`);
      expect(meta.title).toContain(skill.name);
      expect(meta.title.length).toBeLessThanOrEqual(60);
      expect(meta.ogType).toBe("article");
    }
  });

  it("includes trust pages, FAQ, and Disclaimer in static public metadata", () => {
    for (const pathname of [
      "/how-it-works",
      "/skills",
      "/contact",
      "/methodology",
      "/sources",
      "/faq",
      "/disclaimer",
    ]) {
      expect(STATIC_PUBLIC_SEO[pathname]?.robots).toBe("index, follow");
      expect(STATIC_PUBLIC_SEO[pathname]?.canonicalUrl).toBe(`${CANONICAL_ORIGIN}${pathname}`);
    }
    const faqJsonLd = buildRouteJsonLd(STATIC_PUBLIC_SEO["/faq"]);
    expect(JSON.stringify(faqJsonLd)).toContain('"FAQPage"');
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

  it("classifies 37 Batch 1 detailed universities as indexable and 561 pending directory records as noindex, follow excluded from sitemap", () => {
    const xml = buildSitemapXml();
    let detailedCount = 0;
    let sparseCount = 0;

    for (const uni of UNIVERSITIES) {
      const classification = classifyUniversity(uni);
      const meta = universitySeoFromRecord(uni);
      const url = `${CANONICAL_ORIGIN}/study-abroad/universities/${uni.id}`;
      expect(meta.title.length).toBeLessThanOrEqual(60);

      if (classification.indexable) {
        detailedCount += 1;
        expect(classification.richFieldCount).toBe(15);
        expect(meta.robots).toBe("index, follow");
        expect(meta.canonicalUrl).toBe(url);
        expect(xml).toContain(`<loc>${url}</loc>`);
      } else {
        sparseCount += 1;
        expect(meta.robots).toBe("noindex, follow");
        expect(meta.canonicalUrl).toBeUndefined();
        expect(meta.description).not.toContain("admission requirements");
        expect(buildRouteJsonLd(meta)).toBeNull();
        expect(xml).not.toContain(`<loc>${url}</loc>`);
      }
    }

    expect(detailedCount).toBe(37);
    expect(sparseCount).toBe(561);

    for (const targetId of [
      "malaysia-ucsi-university",
      "sweden-lund-university",
      "netherlands-utrecht-university-of-applied-sciences",
      "usa-dartmouth-college",
      "tum",
    ]) {
      const uni = UNIVERSITIES.find((entry) => entry.id === targetId);
      expect(uni).toBeDefined();
      const meta = universitySeoFromRecord(uni!);
      const jsonLd = JSON.stringify(buildRouteJsonLd(meta));
      expect(jsonLd).toContain("CollegeOrUniversity");
      expect(jsonLd).toContain("BreadcrumbList");
      expect(jsonLd).toContain("FAQPage");
      expect(jsonLd).not.toContain("vertexaisearch.cloud.google.com");
    }
  });

  it("generates a clean sitemap on https://www.navoraedu.com with all 12 degree pages and no private URLs", () => {
    const xml = buildSitemapXml();
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/`);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/how-it-works`);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/faq`);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/disclaimer`);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/courses/other-professional-programs`);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/skills/programming`);
    expect(xml).toContain(`${CANONICAL_ORIGIN}/methodology`);
    expect(xml).not.toContain("app.navoraedu.com");
    for (const privatePath of ["/dashboard", "/results", "/roadmap", "/saved"]) {
      expect(xml).not.toContain(`${CANONICAL_ORIGIN}${privatePath}`);
    }
  });

  it("builds unique metadata and unique titles for every career role", () => {
    const careerUrls = new Set<string>();
    const careerTitles = new Set<string>();
    const DEGREE_NAME_BY_ID = new Map(questionBank.degrees.map((d) => [d.id, d.name]));

    for (const job of questionBank.jobLibrary) {
      const meta = buildCareerDetailSeo(job, DEGREE_NAME_BY_ID.get(job.degree_id));
      expect(meta.canonicalUrl).toBe(`${CANONICAL_ORIGIN}/careers/${job.id}`);
      expect(meta.ogType).toBe("article");
      expect(meta.title).toContain(job.role);
      expect(meta.title.length).toBeLessThanOrEqual(60);
      expect(meta.description).not.toMatch(/final_year|first_year|second_year|third_year|recent_graduate/);
      careerUrls.add(meta.canonicalUrl!);
      careerTitles.add(meta.title);
    }
    expect(careerUrls.size).toBe(questionBank.jobLibrary.length);
    expect(careerTitles.size).toBe(questionBank.jobLibrary.length);

    // Verify duplicate roles received distinct qualifiers
    const prodMgrEng = buildCareerDetailSeo(
      questionBank.jobLibrary.find((j) => j.id === "eng_17")!,
      "Engineering",
    );
    const prodMgrBiz = buildCareerDetailSeo(
      questionBank.jobLibrary.find((j) => j.id === "biz_13")!,
      "Business and Management",
    );
    expect(prodMgrEng.title).toContain("(Engineering)");
    expect(prodMgrBiz.title).toContain("(Business)");
    expect(prodMgrEng.title).not.toBe(prodMgrBiz.title);

    // Verify unique role retains normal title without degree qualifier
    const sde = buildCareerDetailSeo(
      questionBank.jobLibrary.find((j) => j.id === "eng_01")!,
      "Engineering",
    );
    expect(sde.title).not.toContain("(Engineering)");
    expect(sde.title).toBe("Software Developer / SDE — Career Path & Salary | NAVORA");
  });
});
