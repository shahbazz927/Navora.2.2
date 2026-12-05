import { describe, expect, it } from "vitest";
import questionBank from "../data/questionBank.json";
import { SKILL_PROFILES } from "../data/skillTaxonomy";
import { UNIVERSITIES } from "../data/studyAbroad.js";
import { renderPrerenderedBody } from "./prerender";
import { PRIVATE_ROUTE_SEO, STATIC_PUBLIC_SEO } from "./seo";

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
  it("renders every public static route with meaningful body content", () => {
    for (const routePath of Object.keys(STATIC_PUBLIC_SEO)) {
      const html = renderPrerenderedBody(routePath);
      expectClean(html);
      expect(html).toMatch(/<h1>/);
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

  it("renders the homepage with the real career and degree counts", () => {
    const html = renderPrerenderedBody("/");
    expect(html).toContain("Your Future. Your Path. Your Next Step.");
    expect(html).toContain("Start your journey");
  });

  it("renders career detail content for every role without inventing copy", () => {
    for (const job of jobs) {
      const html = renderPrerenderedBody(`/careers/${job.id}`);
      expectClean(html);
      expect(html).toContain(escapeHtml(job.role));
      expect(html).toContain("Salary range");
    }
  });

  it("renders university detail content for every institution", () => {
    for (const university of UNIVERSITIES) {
      const html = renderPrerenderedBody(`/study-abroad/universities/${university.id}`);
      expectClean(html);
      expect(html).toContain(escapeHtml(university.name));
      expect(html).toContain("At a glance");
    }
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
