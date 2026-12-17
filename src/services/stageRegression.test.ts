import { describe, expect, it } from "vitest";
import { runAssessment } from "./assessment";
import { questionBank, getJob } from "./questionBank";

describe("NAVORA Stage 6 Regression Verification (All Modules & Historical Class 12 Compatibility)", () => {
  it("preserves Class 10 stream discovery flow and maths guidance", () => {
    const outcome = runAssessment({
      stage: "tenth",
      answers: {
        c10_q1: ["Mathematics", "Science (Physics, Chemistry, Biology)"],
        c10_q2: "Science (Physics, Chemistry, Maths / Biology)",
        c10_q3: "I enjoy Maths and want to keep it in Class 11–12",
        c10_q4: ["Solving logical puzzles, coding, or working with technology"],
        c10_q5: "Step-by-step problem solving and numerical reasoning",
        c10_q6: ["Engineering, Software, or Technology"],
      },
    });
    expect(outcome.kind).toBe("stream");
    if (outcome.kind !== "stream") return;
    expect(outcome.result.guidance.isClass10StreamDiscovery).toBe(true);
    expect(outcome.result.guidance.streamDirections?.length).toBeGreaterThanOrEqual(2);
    expect(outcome.result.guidance.mathsGuidance).toBeTruthy();
  });

  it("preserves Class 11 stream guidance", () => {
    const outcome = runAssessment({
      stage: "eleventh",
      streamId: "commerce",
      answers: {
        com11_q1: "Interest in business and finance",
        com11_q2: "Yes",
        com11_q3: "CA",
        com11_q4: "No",
        com11_q5: "Accountancy",
      },
    });
    expect(outcome.kind).toBe("stream");
    if (outcome.kind !== "stream") return;
    expect(outcome.result.profile.stage).toBe("eleventh");
    expect(outcome.result.guidance.degreeDirections.length).toBeGreaterThanOrEqual(2);
  });

  it("preserves historical Class 12 v1-v3 legacy answer keys cleanly without crashing", () => {
    const legacyOutcome = runAssessment({
      stage: "twelfth",
      streamId: "commerce",
      answers: {
        com12_q1: "CA Foundation",
        com12_q2: "Yes",
        com12_q3: "Accountancy",
        com12_q4: "Yes",
      },
    });
    expect(legacyOutcome.kind).toBe("stream");
    if (legacyOutcome.kind !== "stream") return;
    expect(legacyOutcome.result.profile.stage).toBe("twelfth");
    expect(legacyOutcome.result.guidance.degreeDirections.length).toBeGreaterThan(0);
  });

  it("preserves Graduation and Recent Graduate degree assessment engines", () => {
    const gradOutcome = runAssessment({
      stage: "graduation",
      degreeId: "engineering",
      course: "B.Tech / B.E. Computer Science",
      durationYears: 4,
      yearStage: "third_year",
      answers: {
        ty_q1: "Software & Systems",
        ty_q2: ["Backend / APIs", "AI & Data"],
        ty_q3: "Placement / Full-time Job",
        ty_q4: ["Python", "SQL", "Git"],
      },
    });
    expect(gradOutcome.kind).toBe("degree");
    if (gradOutcome.kind !== "degree") return;
    expect(gradOutcome.result.recommendations.totalRoles).toBeGreaterThan(0);
    expect(
      gradOutcome.result.recommendations.ranked.length +
        gradOutcome.result.recommendations.futureRoles.length,
    ).toBeGreaterThan(0);

    const rgOutcome = runAssessment({
      stage: "recent_graduate",
      degreeId: "commerce_finance",
      course: "B.Com (Honours)",
      durationYears: 3,
      answers: {
        rg_q1: "Financial Accounting & Audit",
        rg_q2: "CA / Finance Career",
        rg_q5: ["Financial Modelling", "Excel / Spreadsheets"],
      },
    });
    expect(rgOutcome.kind).toBe("degree");
    if (rgOutcome.kind !== "degree") return;
    expect(rgOutcome.result.recommendations.ranked.length).toBeGreaterThan(0);
  });

  it("keeps Career Library job entries valid across all 12 degrees", () => {
    expect(questionBank.degrees).toHaveLength(12);
    expect(questionBank.jobLibrary.length).toBeGreaterThan(50);
    const firstJob = questionBank.jobLibrary[0];
    expect(getJob(firstJob.id)?.role).toBe(firstJob.role);
  });
});
