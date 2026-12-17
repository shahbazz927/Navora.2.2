import { describe, expect, it } from "vitest";
import { questionBank } from "./questionBank";
import { getMappedJobsForCourse } from "./class12CareerMapping";

describe("class 12 course career mapping", () => {
  it("maps every degree family to its existing jobs without inventing roles", () => {
    const allJobIds = new Set(questionBank.jobLibrary.map((job) => job.id));
    for (const degree of questionBank.degrees) {
      const jobs = getMappedJobsForCourse({ degreeId: degree.id, courseName: degree.name });
      expect(jobs.length).toBeGreaterThan(0);
      for (const job of jobs) {
        expect(job.degree_id).toBe(degree.id);
        expect(allJobIds.has(job.id)).toBe(true);
      }
    }
  });

  it("prioritizes jobs that match the course name", () => {
    const btechCse = getMappedJobsForCourse({
      degreeId: "computer_applications",
      courseName: "BCA / B.Sc Computer Science",
    });
    expect(btechCse[0].role.toLowerCase()).toMatch(/software|developer|data|computer/);
  });
});
