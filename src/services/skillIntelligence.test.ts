import { describe, expect, it } from "vitest";
import type { AssessmentProfile } from "../types";
import { ANSWER_SKILL_SIGNALS, SKILL_PROFILES } from "../data/skillTaxonomy";
import { ROLE_SKILL_BLUEPRINTS } from "./roleBlueprints";
import {
  ROLE_SKILL_REQUIREMENTS,
  buildCareerSkillGaps,
  buildCareerSkillRoadmap,
  buildSkillEvidence,
  canonicalSkillIds,
  getCareerSkillRequirements,
  getSkillDetail,
  skillEvidenceStatus,
  skillSignalsForAnswer,
} from "./skillIntelligence";

const PROFILE_IDS = new Set(SKILL_PROFILES.map((skill) => skill.id));

const baseProfile: AssessmentProfile = {
  stage: "graduation",
  stageLabel: "Graduation",
  degreeId: "engineering",
  degreeName: "Engineering",
  course: "B.Tech Computer Science",
  durationYears: 4,
  yearStage: "final_year",
  specialization: [],
  goals: [],
  interests: [],
  skills: [],
  experience: [],
  exams: [],
  raw: {},
};

const requiredTextFields = [
  "name",
  "definition",
  "detailedExplanation",
  "whyItMatters",
  "learningOutcome",
  "evaluation",
  "careerGrowth",
] as const;
const requiredListFields = [
  "whereUsed",
  "realWorldApplications",
  "howToDevelop",
  "practicalExercises",
  "tools",
  "aliases",
] as const;

describe("skill taxonomy", () => {
  it("uses unique stable ids and completes every profile field", () => {
    expect(PROFILE_IDS.size).toBe(SKILL_PROFILES.length);
    for (const skill of SKILL_PROFILES) {
      expect(skill.id).toMatch(/^[a-z0-9-]+$/);
      for (const field of requiredTextFields) expect(skill[field].trim().length).toBeGreaterThan(0);
      for (const field of requiredListFields) expect(skill[field].length).toBeGreaterThan(0);
      expect(skill.expectedProficiency.beginner.length).toBeGreaterThan(0);
      expect(skill.expectedProficiency.intermediate.length).toBeGreaterThan(0);
      expect(skill.expectedProficiency.advanced.length).toBeGreaterThan(0);
    }
  });

  it("maps every skill label used by the role blueprints", () => {
    const labels = new Set(
      Object.values(ROLE_SKILL_BLUEPRINTS).flatMap((blueprint) => [
        ...blueprint.core,
        ...blueprint.supporting,
      ]),
    );
    const unmapped = [...labels].filter((label) => canonicalSkillIds(label).length === 0);
    expect(unmapped).toEqual([]);
  });

  it("keeps all answer signal targets valid and supports multi-skill answers", () => {
    for (const ids of Object.values(ANSWER_SKILL_SIGNALS)) {
      for (const id of ids) expect(PROFILE_IDS.has(id)).toBe(true);
    }
    expect(ANSWER_SKILL_SIGNALS["financial analysis"].length).toBeGreaterThan(1);
  });

  it("connects every career role and enriches profiles with career and degree links", () => {
    const roleIds = Object.keys(ROLE_SKILL_BLUEPRINTS);
    expect(roleIds.length).toBe(162);
    for (const roleId of roleIds) expect(getCareerSkillRequirements(roleId).length).toBeGreaterThan(0);
    expect(new Set(ROLE_SKILL_REQUIREMENTS.map((item) => item.roleId)).size).toBe(roleIds.length);

    const detail = getSkillDetail("programming");
    expect(detail?.relatedRoles.length).toBeGreaterThan(0);
    expect(detail?.relatedDegrees.length).toBeGreaterThan(0);
    expect(detail?.relatedCourses.length).toBeGreaterThan(0);
  });

  it("uses domain skills for chefs and sports coaches without mapping them to programming", () => {
    for (const roleId of ["oth_08", "oth_09"]) {
      const skills = getCareerSkillRequirements(roleId).map((item) => item.skillId);
      expect(skills).not.toContain("programming");
    }
    expect(getCareerSkillRequirements("oth_08").map((item) => item.skillId)).toContain(
      "coaching-practice",
    );
    expect(getCareerSkillRequirements("oth_09").map((item) => item.skillId)).toContain(
      "culinary-practice",
    );
    expect(getCareerSkillRequirements("eng_01").map((item) => item.skillId)).toContain(
      "programming",
    );
  });

  it("maps cybersecurity specialisation signals to technical evidence", () => {
    expect(skillSignalsForAnswer("Cybersecurity")).toContain("programming");
    expect(ANSWER_SKILL_SIGNALS.cybersecurity).toContain("programming");
    expect(getCareerSkillRequirements("eng_07").map((item) => item.skillId)).toContain(
      "programming",
    );
  });

  it("deduplicates display roles without removing their underlying ids", () => {
    const related = getSkillDetail("data-analysis")?.relatedRoles ?? [];
    const names = related.map((role) => role.role.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
    expect(ROLE_SKILL_REQUIREMENTS.some((item) => item.roleId === "eng_02")).toBe(true);
    expect(ROLE_SKILL_REQUIREMENTS.some((item) => item.roleId === "ca_04")).toBe(true);
  });
});

describe("assessment evidence and skill gaps", () => {
  it("keeps interest separate from self-reported skill", () => {
    const interestProfile = { ...baseProfile, raw: { fy_q4: ["Coding"] } };
    const interestEvidence = buildSkillEvidence(interestProfile);
    expect(interestEvidence.some((item) => item.skillId === "programming" && item.kind === "interest")).toBe(true);
    expect(skillEvidenceStatus("programming", interestEvidence)).toBe("Interest only");

    const skillProfile = { ...baseProfile, raw: { fy_q5: ["Programming"] } };
    const skillEvidence = buildSkillEvidence(skillProfile);
    expect(
      skillEvidence.some(
        (item) => item.skillId === "programming" && item.kind === "self-reported-skill",
      ),
    ).toBe(true);
    expect(skillEvidenceStatus("programming", skillEvidence)).toBe("Evidenced by self-report");
  });

  it("treats missing answers as no evidence, not negative evidence", () => {
    expect(buildSkillEvidence(baseProfile)).toEqual([]);
    expect(skillEvidenceStatus("programming", [])).toBe("No evidence");
  });

  it("does not turn context-only goal or parent answers into skill evidence", () => {
    expect(buildSkillEvidence({ ...baseProfile, raw: { pcm11_q2: ["Architecture"] } })).toEqual([]);
    expect(buildSkillEvidence({ ...baseProfile, raw: { p10_q3: ["English"] } })).toEqual([]);
  });

  it("treats strongest-subject answers as self-reported skill, not interest", () => {
    const evidence = buildSkillEvidence({ ...baseProfile, raw: { pcm11_q5: ["Physics"] } });
    expect(evidence).toContainEqual({
      skillId: "subject-expertise",
      kind: "self-reported-skill",
      sourceQuestionId: "pcm11_q5",
      answer: "Physics",
    });
    expect(skillEvidenceStatus("subject-expertise", evidence)).toBe("Evidenced by self-report");
  });

  it("builds an ordered, explainable roadmap and excludes self-reported skills from gaps", () => {
    const profile = { ...baseProfile, raw: { fy_q5: ["Programming"] } };
    const roadmap = buildCareerSkillRoadmap("eng_01", profile);
    expect(roadmap.length).toBeGreaterThan(0);
    expect(roadmap[0].stage).toBe("Foundation");
    expect(roadmap.some((step) => step.skillId === "programming")).toBe(true);
    expect(roadmap.find((step) => step.skillId === "programming")?.status).toBe(
      "Evidenced by self-report",
    );

    const gaps = buildCareerSkillGaps("eng_01", profile);
    expect(gaps.length).toBeGreaterThan(0);
    expect(gaps.some((gap) => gap.skillId === "programming")).toBe(false);
    expect(gaps.every((gap) => gap.explanation.length > 0 && gap.nextAction.length > 0)).toBe(true);
    expect(gaps.every((gap) => !/[.!?]{2,}/.test(`${gap.explanation} ${gap.nextAction}`))).toBe(true);
  });
});
