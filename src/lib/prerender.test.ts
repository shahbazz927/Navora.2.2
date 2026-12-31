import { describe, expect, it } from "vitest";
import questionBank from "../data/questionBank.json";
import { SKILL_PROFILES } from "../data/skillTaxonomy";
import { UNIVERSITIES } from "../data/studyAbroad.js";
import { DEGREE_CATALOG } from "./degreeCatalog";
import { renderPrerenderedBody } from "./prerender";
import { PRIVATE_ROUTE_SEO, STATIC_PUBLIC_SEO } from "./seo";
import { getDetailedProfile } from "./universityProfileResolver";

const jobs = questionBank.jobLibrary as Array<{ id: string; role: string; degree_id: string }>;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function expectClean(html: string) {
  expect(html.length).toBeGreaterThan(200);
  expect(html).toContain("<main>");
  expect(html).not.toContain("undefined");
  expect(html).not.toContain("NaN");
  expect(html).not.toContain("[object Object]");
}

describe("static prerendered route HTML", () => {
  it("renders every public static route with meaningful body content and single H1", () => {
    for (const routePath of Object.keys(STATIC_PUBLIC_SEO)) {
      const html = renderPrerenderedBody(routePath);
      expectClean(html);
      const h1Matches = html.match(/<h1>/g) ?? [];
      expect(h1Matches).toHaveLength(1);
    }
  });

  it("renders only a generic private shell for private routes", () => {
    for (const routePath of Object.keys(PRIVATE_ROUTE_SEO)) {
      const html = renderPrerenderedBody(routePath);
      expectClean(html);
      expect(html).toContain("Private NAVORA workspace");
      expect(html).not.toContain("access_token");
      expect(html).not.toContain("Bearer ");
    }
  });

  it("renders the homepage with updated H1, tagline, India focus, and key section links", () => {
    const html = renderPrerenderedBody("/");
    expect(html).toContain("<h1>Free Career Guidance &amp; Study Abroad for Indian Students</h1>");
    expect(html).toContain("Your Future. Your Path. Your Next Step.");
    expect(html).toContain("free and transparent for Indian students and parents");
    expect(html).toContain("India");
    expect(html).not.toMatch(/AI-powered/i);
    for (const path of [
      "/assessment",
      "/careers",
      "/courses",
      "/compare",
      "/skills",
      "/study-abroad",
      "/mentor",
      "/about",
      "/how-it-works",
    ]) {
      expect(html).toContain(`href="${path}"`);
    }
  });

  it("renders all 12 dedicated degree pages with courses, skills, and careers", () => {
    for (const degree of DEGREE_CATALOG) {
      const html = renderPrerenderedBody(degree.path);
      expectClean(html);
      expect(html).toContain(`<h1>${escapeHtml(degree.name)}</h1>`);
      expect(html).toContain("Courses &amp; Typical Durations");
      expect(html).toContain(`Career Roles Linked to ${escapeHtml(degree.name)}`);
      expect(html).toContain(`Compare ${escapeHtml(degree.name)} with other degree families`);
      expect(html).toContain("Which stream or subjects after Class 10 help");
    }
    const sb = renderPrerenderedBody("/study-abroad");
    expect(sb).toContain("<h2>Frequently asked questions</h2>");
    expect(sb).toContain("Study Abroad Guide for Indian Students");
    expect(sb).toContain("Are scholarships available for Indian students studying abroad?");
    expect(sb).toContain("What are the admission requirements for Indian students?");
  });

  it("renders career detail content with public skill links and degree links", () => {
    for (const job of jobs) {
      const html = renderPrerenderedBody(`/careers/${job.id}`);
      expectClean(html);
      expect(html).toContain(escapeHtml(job.role));
      expect(html).toContain("Salary range");
      expect(html).toContain("/courses/");
    }
  });

  it("renders the 15-section architecture cleanly for all 598 institutions and separates country context", () => {
    const sectionIds = [
      "overview",
      "courses",
      "tuition",
      "admissions",
      "english",
      "scholarships",
      "accommodation",
      "careers",
      "rankings",
      "campus-life",
      "support",
      "visa-work",
      "application",
      "advantages",
      "faqs",
    ];

    expect(UNIVERSITIES).toHaveLength(598);
    for (const university of UNIVERSITIES) {
      const html = renderPrerenderedBody(`/study-abroad/universities/${university.id}`);
      expectClean(html);
      const expectedHeadingName = getDetailedProfile(university.id)?.overview.fullName ?? university.name;
      expect(html).toContain(escapeHtml(expectedHeadingName));
      expect(html).toContain("At a glance");
      for (const sectionId of sectionIds) {
        expect(html).toContain(`id="${sectionId}"`);
      }
      expect(html).toContain("01.");
      expect(html).toContain("15.");
    }

    const ucsiHtml = renderPrerenderedBody("/study-abroad/universities/malaysia-ucsi-university");
    expect(ucsiHtml).toContain("Verified Institutional Research Dossier");
    expect(ucsiHtml).toContain("UCSI University");

    const lundHtml = renderPrerenderedBody("/study-abroad/universities/sweden-lund-university");
    expect(lundHtml).toContain("Lund University");
    expect(lundHtml).toContain("Country-Level Policy Benchmark");

    const tumHtml = renderPrerenderedBody("/study-abroad/universities/tum");
    expect(tumHtml).toContain("2,000");

    const dukeHtml = renderPrerenderedBody("/study-abroad/universities/usa-duke-university");
    expectClean(dukeHtml);
    expect(dukeHtml).toContain("Official Source Profile");
    expect(dukeHtml).toContain("1838");
    expect(dukeHtml).toContain("ROR Registry ID");
    expect(dukeHtml).toContain("Automated source extraction checked on");

    const alphacrucisUni = UNIVERSITIES.find(
      (entry) => entry.id === "australia-alphacrucis-university-college",
    )!;
    expect(alphacrucisUni).toBeDefined();
    const alphacrucisHtml = renderPrerenderedBody(`/study-abroad/universities/${alphacrucisUni.id}`);
    expectClean(alphacrucisHtml);
    expect(alphacrucisHtml).toContain("Official Source Profile");
    expect(alphacrucisHtml).toContain("Automated source extraction checked on");
    expect(alphacrucisHtml).not.toContain("pending verification");
  });

  it("renders skill guide content for every skill", () => {
    for (const skill of SKILL_PROFILES) {
      const html = renderPrerenderedBody(`/skills/${skill.id}`);
      expectClean(html);
      expect(html).toContain(escapeHtml(skill.name));
      expect(html).toContain("Why it matters");
    }
  });

  it("falls back to a 404 body for unknown paths", () => {
    const html = renderPrerenderedBody("/definitely-not-a-real-page");
    expectClean(html);
    expect(html).toContain("Page not found");
  });
});
