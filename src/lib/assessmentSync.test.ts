import { describe, expect, it } from "vitest";
import {
  latestDegreeAssessment,
  latestSkillAssessment,
  mergeSkillProgress,
} from "./assessmentSync";
import type { AssessmentOutcome, SkillProgressMap } from "../types";

function outcome(id: string, kind: AssessmentOutcome["kind"], createdAt: string): AssessmentOutcome {
  return {
    kind,
    result: {
      id,
      createdAt,
      profile: { stageLabel: kind },
    },
  } as unknown as AssessmentOutcome;
}

describe("mergeSkillProgress", () => {
  it("keeps the newest entry for each skill and preserves saved state", () => {
    const older: SkillProgressMap = {
      programming: {
        status: "exploring",
        saved: true,
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
    };
    const newer: SkillProgressMap = {
      programming: {
        status: "learning",
        saved: false,
        updatedAt: "2026-02-01T00:00:00.000Z",
      },
      communication: {
        status: "applied",
        saved: true,
        updatedAt: "2026-02-01T00:00:00.000Z",
      },
    };

    const merged = mergeSkillProgress(older, newer);
    expect(merged.programming.status).toBe("learning");
    expect(merged.programming.saved).toBe(false);
    expect(merged.communication.status).toBe("applied");
  });
});

describe("latest assessment selection", () => {
  it("keeps parent results from replacing degree evidence", () => {
    const degree = outcome("degree-1", "degree", "2026-01-01T00:00:00.000Z");
    const parent = outcome("parent-1", "parent", "2026-03-01T00:00:00.000Z");

    expect(latestSkillAssessment([parent, degree])?.result.id).toBe("degree-1");
    expect(latestDegreeAssessment([parent, degree])?.result.id).toBe("degree-1");
  });

  it("uses the newest relevant skill assessment and prefers the newest degree", () => {
    const oldDegree = outcome("degree-old", "degree", "2026-01-01T00:00:00.000Z");
    const stream = outcome("stream-1", "stream", "2026-02-01T00:00:00.000Z");
    const newDegree = outcome("degree-new", "degree", "2026-03-01T00:00:00.000Z");

    expect(latestSkillAssessment([oldDegree, stream])?.result.id).toBe("stream-1");
    expect(latestSkillAssessment([stream, oldDegree, newDegree])?.result.id).toBe("degree-new");
    expect(latestDegreeAssessment([stream, oldDegree, newDegree])?.result.id).toBe("degree-new");
  });
});
