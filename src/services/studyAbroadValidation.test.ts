import { describe, expect, it } from "vitest";
import { validateStudyAbroadAnswer } from "./studyAbroadValidation";
import type { StudyAbroadAnswers } from "./studyAbroadAssessmentEngine";

const dummyAnswers: StudyAbroadAnswers = {
  currentStatus: "",
  intendedDegree: "",
  courseOrSpecialization: "",
  preferredCountry: "",
  academicPerformance: "",
  englishStatus: "",
  intendedIntake: "",
  primaryGoal: "",
  fundingPlan: "",
};

describe("Study Abroad Chat Validation Engine", () => {
  describe("currentStatus validation", () => {
    it("validates and normalizes 10th and Class 10 variations", () => {
      expect(validateStudyAbroadAnswer("currentStatus", "10th", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Class 10",
      });
      expect(validateStudyAbroadAnswer("currentStatus", "Class 10", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Class 10",
      });
      expect(validateStudyAbroadAnswer("currentStatus", "ssc", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Class 10",
      });
    });

    it("validates and normalizes 12th and Class 12 variations", () => {
      expect(validateStudyAbroadAnswer("currentStatus", "12th", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Class 12",
      });
      expect(validateStudyAbroadAnswer("currentStatus", "hsc", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Class 12",
      });
      expect(validateStudyAbroadAnswer("currentStatus", "intermediate", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Class 12",
      });
    });

    it("validates higher qualifications", () => {
      expect(validateStudyAbroadAnswer("currentStatus", "Diploma", dummyAnswers).isValid).toBe(true);
      expect(validateStudyAbroadAnswer("currentStatus", "BTech", dummyAnswers).isValid).toBe(true);
      expect(validateStudyAbroadAnswer("currentStatus", "Working Professional", dummyAnswers).isValid).toBe(true);
    });

    it("rejects invalid, off-topic, or gibberish input", () => {
      const resWrong = validateStudyAbroadAnswer("currentStatus", "wrong", dummyAnswers);
      expect(resWrong.isValid).toBe(false);
      expect(resWrong.feedbackMessage).toContain("I didn't recognize that educational status");

      const resGibberish = validateStudyAbroadAnswer("currentStatus", "pizza", dummyAnswers);
      expect(resGibberish.isValid).toBe(false);

      const resHello = validateStudyAbroadAnswer("currentStatus", "hello", dummyAnswers);
      expect(resHello.isValid).toBe(false);
    });
  });

  describe("intendedDegree validation", () => {
    it("prevents high school students from jumping directly to MBA/PhD", () => {
      const highSchoolAnswers = { ...dummyAnswers, currentStatus: "Class 10" };
      const res = validateStudyAbroadAnswer("intendedDegree", "MBA", highSchoolAnswers);
      expect(res.isValid).toBe(false);
      expect(res.feedbackMessage).toContain("high school");
    });

    it("allows Bachelor's degree for high school students", () => {
      const highSchoolAnswers = { ...dummyAnswers, currentStatus: "Class 12" };
      const res = validateStudyAbroadAnswer("intendedDegree", "Bachelor's Degree", highSchoolAnswers);
      expect(res.isValid).toBe(true);
    });

    it("rejects non-degree inputs", () => {
      const res = validateStudyAbroadAnswer("intendedDegree", "xyz", dummyAnswers);
      expect(res.isValid).toBe(false);
    });
  });

  describe("courseOrSpecialization validation", () => {
    it("accepts recognized academic subjects", () => {
      expect(validateStudyAbroadAnswer("courseOrSpecialization", "Computer Science", dummyAnswers).isValid).toBe(true);
      expect(validateStudyAbroadAnswer("courseOrSpecialization", "Data Science and AI", dummyAnswers).isValid).toBe(true);
      expect(validateStudyAbroadAnswer("courseOrSpecialization", "Mechanical Engineering", dummyAnswers).isValid).toBe(true);
      expect(validateStudyAbroadAnswer("courseOrSpecialization", "Finance", dummyAnswers).isValid).toBe(true);
    });

    it("rejects gibberish and off-topic subjects", () => {
      expect(validateStudyAbroadAnswer("courseOrSpecialization", "wrong", dummyAnswers).isValid).toBe(false);
      expect(validateStudyAbroadAnswer("courseOrSpecialization", "123", dummyAnswers).isValid).toBe(false);
      expect(validateStudyAbroadAnswer("courseOrSpecialization", "pizza", dummyAnswers).isValid).toBe(false);
    });
  });

  describe("preferredCountry validation", () => {
    it("accepts real destination countries and aliases", () => {
      expect(validateStudyAbroadAnswer("preferredCountry", "USA", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "United States",
      });
      expect(validateStudyAbroadAnswer("preferredCountry", "Germany", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Germany",
      });
      expect(validateStudyAbroadAnswer("preferredCountry", "UK", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "United Kingdom",
      });
      expect(validateStudyAbroadAnswer("preferredCountry", "Any Country", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Any Country",
      });
    });

    it("rejects invalid countries", () => {
      const res = validateStudyAbroadAnswer("preferredCountry", "Mars", dummyAnswers);
      expect(res.isValid).toBe(false);
      expect(res.feedbackMessage).toContain("I couldn't recognize that destination");
    });
  });

  describe("budget validation", () => {
    it("accepts numbers in lakhs and scholarship requirements", () => {
      expect(validateStudyAbroadAnswer("annualBudgetINR", "25 Lakhs", dummyAnswers).isValid).toBe(true);
      expect(validateStudyAbroadAnswer("annualBudgetINR", "Full Scholarship Required", dummyAnswers).isValid).toBe(true);
    });

    it("rejects non-financial inputs", () => {
      expect(validateStudyAbroadAnswer("annualBudgetINR", "abc", dummyAnswers).isValid).toBe(false);
    });
  });

  describe("intendedIntake validation", () => {
    it("accepts upcoming active intakes", () => {
      expect(validateStudyAbroadAnswer("intendedIntake", "Spring 2027", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Spring 2027 (January / February)",
      });
      expect(validateStudyAbroadAnswer("intendedIntake", "Fall 2027", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Fall 2027 (August / September)",
      });
      expect(validateStudyAbroadAnswer("intendedIntake", "Spring 2028", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Spring 2028 (January / February)",
      });
      expect(validateStudyAbroadAnswer("intendedIntake", "Fall 2028", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Fall 2028 (August / September)",
      });
      expect(validateStudyAbroadAnswer("intendedIntake", "Flexible", dummyAnswers)).toEqual({
        isValid: true,
        normalizedValue: "Flexible / Exploring",
      });
    });

    it("rejects expired intakes like Fall 2026 or 2025", () => {
      const res = validateStudyAbroadAnswer("intendedIntake", "Fall 2026", dummyAnswers);
      expect(res.isValid).toBe(false);
      expect(res.feedbackMessage).toContain("Admissions for 2026 and earlier have already closed");
    });
  });
});
