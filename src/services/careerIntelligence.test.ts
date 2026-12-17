import { describe, expect, it } from "vitest";
import { questionBank } from "./questionBank";
import { getCareerIntelligence, resolveCareerTools } from "./careerIntelligence";

describe("career intelligence tool mapping", () => {
  it("assigns tiered tools to every job in the library", () => {
    const tierValues = new Set(["Essential", "Recommended", "Advanced"]);
    for (const job of questionBank.jobLibrary) {
      const intel = getCareerIntelligence(job);
      expect(intel.tools.length, `${job.id} ${job.role} has no tools`).toBeGreaterThan(0);
      expect(intel.tools.some((tool) => tool.tier === "Essential"), `${job.id} ${job.role} has no Essential tool`).toBe(true);
      for (const tool of intel.tools) {
        expect(tierValues.has(tool.tier)).toBe(true);
        expect(tool.name.length).toBeGreaterThan(0);
        expect(tool.purpose.length).toBeGreaterThan(0);
      }
      const names = intel.tools.map((tool) => tool.name.toLowerCase());
      expect(new Set(names).size).toBe(names.length);
    }
  });

  it("resolves job-specific tools rather than one sector-wide list", () => {
    const softwareJobs = questionBank.jobLibrary.filter((job) => job.degree_id === "engineering");
    const toolSignatures = new Set(
      softwareJobs.map((job) => resolveCareerTools(job).map((tool) => `${tool.tier}:${tool.name}`).join("|")),
    );
    expect(toolSignatures.size).toBeGreaterThan(3);
  });
});
