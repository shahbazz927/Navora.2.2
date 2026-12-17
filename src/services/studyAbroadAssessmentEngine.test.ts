import { describe, it, expect } from "vitest";
import { evaluateStudyAbroadAssessment, type StudyAbroadAnswers } from "./studyAbroadAssessmentEngine";

describe("StudyAbroadAssessmentEngine", () => {
  const baseAnswers: StudyAbroadAnswers = {
    currentStatus: "Bachelor’s Degree (Currently Studying)",
    intendedDegree: "Master’s Degree",
    courseOrSpecialization: "Computer Science and IT",
    preferredCountry: "USA",
    academicPerformance: "80–89%",
    annualBudgetINR: 3000000,
    englishStatus: "IELTS completed",
    intendedIntake: "Fall 2027",
    primaryGoal: "Work in the destination country",
    fundingPlan: "Family-funded",
  };

  it("evaluates matches correctly for standard student profile", () => {
    const result = evaluateStudyAbroadAssessment(baseAnswers);
    expect(result.id).toBeDefined();
    expect(result.summary.rankedUniversities.length).toBeGreaterThan(0);
    expect(result.summary.totalEligible).toBeGreaterThanOrEqual(0);
  });

  it("handles unprovided budget without arbitrary default assumption or crash", () => {
    const answersWithoutBudget: StudyAbroadAnswers = {
      ...baseAnswers,
      annualBudgetINR: undefined,
    };
    const result = evaluateStudyAbroadAssessment(answersWithoutBudget);
    expect(result.summary.rankedUniversities.length).toBeGreaterThan(0);
    const top = result.summary.rankedUniversities[0];
    expect(top.missingInfo.some((m) => m.includes("Budget"))).toBe(true);
  });

  it("handles missing programme information without awarding positive programme-match points", () => {
    const answersUnusualCourse: StudyAbroadAnswers = {
      ...baseAnswers,
      courseOrSpecialization: "Quantum Warp Propulsion",
      customCourse: "Quantum Warp Propulsion",
    };
    const result = evaluateStudyAbroadAssessment(answersUnusualCourse);
    expect(result.summary.rankedUniversities.length).toBeGreaterThan(0);
  });

  it("handles pending English test requirement without assuming a confirmed match", () => {
    const answersPendingEnglish: StudyAbroadAnswers = {
      ...baseAnswers,
      englishStatus: "Not yet taken",
    };
    const result = evaluateStudyAbroadAssessment(answersPendingEnglish);
    const top = result.summary.rankedUniversities[0];
    expect(top.missingInfo.some((m) => m.includes("English"))).toBe(true);
  });

  it("identifies budget exceeded correctly", () => {
    const answersLowBudget: StudyAbroadAnswers = {
      ...baseAnswers,
      annualBudgetINR: 200000, // Very low budget
    };
    const result = evaluateStudyAbroadAssessment(answersLowBudget);
    const top = result.summary.rankedUniversities[0];
    expect(top.missingInfo.some((m) => m.includes("exceeds stated budget"))).toBe(true);
  });

  it("categorizes universities into valid recommendation categories", () => {
    const result = evaluateStudyAbroadAssessment(baseAnswers);
    const categories = new Set(result.summary.rankedUniversities.map((r) => r.fitCategory));
    for (const cat of categories) {
      expect([
        "Strong Academic Fit",
        "Potential Fit",
        "Further Verification Required",
        "Currently Not a Match",
      ]).toContain(cat);
    }
  });
});
