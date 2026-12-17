import type {
  AnswerValue,
  AssessmentProfile,
  CareerSkillGap,
  CareerSkillRequirement,
  Question,
  QuestionBank,
  QuestionPart,
  SkillDetail,
  SkillProfile,
  SkillEvidence,
  SkillEvidenceStatus,
  SkillGapPriority,
  SkillProgressEntry,
  SkillProgressStatus,
} from "../types";
import { normalise, unique } from "../lib/text";
import { questionBank } from "./questionBank";
import { ROLE_SKILL_BLUEPRINTS, SKILL_EXPANSIONS } from "./roleBlueprints";
import { ANSWER_SKILL_SIGNALS, SKILL_PROFILES } from "../data/skillTaxonomy";

const IGNORED_ANSWER_PATTERN =
  /^(none|none yet|not yet|not sure|not sure yet|not decided yet|not applicable|no experience|other|other branch|all equal|equal in all|still figuring out my learning style)/i;

const PROFILE_BY_ID = new Map(SKILL_PROFILES.map((profile) => [profile.id, profile]));

const ALIAS_INDEX = new Map<string, string[]>();
for (const profile of SKILL_PROFILES) {
  for (const alias of profile.aliases) {
    const key = normalise(alias);
    ALIAS_INDEX.set(key, unique([...(ALIAS_INDEX.get(key) ?? []), profile.id]));
  }
}

const ANSWER_INDEX = new Map<string, string[]>();
for (const [answer, ids] of Object.entries(ANSWER_SKILL_SIGNALS)) {
  ANSWER_INDEX.set(normalise(answer), unique(ids.filter((id) => PROFILE_BY_ID.has(id))));
}

const QUESTION_INDEX = new Map<string, Question | QuestionPart>();

function indexQuestions(questions: (Question | QuestionPart)[]): void {
  for (const question of questions) {
    QUESTION_INDEX.set(question.id, question);
    if ("parts" in question && question.parts?.length) indexQuestions(question.parts);
  }
}

indexQuestions(questionBank.tenthQuestions ?? []);
indexQuestions(questionBank.twelfthCoreQuestions ?? []);
indexQuestions(questionBank.twelfthConditionalQuestions ?? []);
for (const stream of questionBank.streams) {
  indexQuestions(stream.eleventh_questions);
  indexQuestions(stream.twelfth_questions);
}
for (const template of questionBank.stageTemplates) indexQuestions(template.questions);
for (const section of questionBank.parentSections) indexQuestions(section.questions);

const JOB_BY_ID = new Map(questionBank.jobLibrary.map((job) => [job.id, job]));

const LEARNING_STAGE_RANK: Record<string, number> = {
  Foundation: 0,
  Intermediate: 1,
  Advanced: 2,
};

const PRIORITY_RANK: Record<SkillGapPriority, number> = {
  "High Priority": 0,
  "Medium Priority": 1,
  "Low Priority": 2,
};

const PROGRESS_RANK: Record<SkillProgressStatus, number> = {
  "not-started": 0,
  exploring: 1,
  learning: 2,
  practising: 3,
  applied: 4,
};

function expandLegacySkillValue(value: string, seen = new Set<string>()): string[] {
  const key = normalise(value);
  if (!key || seen.has(key)) return [];
  seen.add(key);
  const expanded = SKILL_EXPANSIONS[value] ?? SKILL_EXPANSIONS[key] ?? [];
  return unique(expanded.flatMap((item) => canonicalSkillIds(item, seen)));
}

export function canonicalSkillIds(value: string, seen = new Set<string>()): string[] {
  const key = normalise(value);
  if (!key) return [];
  const direct = ALIAS_INDEX.get(key);
  if (direct?.length) return direct;
  return expandLegacySkillValue(value, seen);
}

export function displaySkillName(value: string): string {
  const id = canonicalSkillIds(value)[0];
  return (id ? PROFILE_BY_ID.get(id)?.name : undefined) ?? value;
}

export function skillSignalsForAnswer(answer: string): string[] {
  const key = normalise(answer);
  const signalIds = ANSWER_INDEX.get(key) ?? [];
  return unique([...canonicalSkillIds(answer), ...signalIds]);
}

function answerList(value: AnswerValue | undefined): string[] {
  if (value === undefined) return [];
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string");
  return Object.values(value).flatMap((item) => (Array.isArray(item) ? item : [item])).filter(
    (item): item is string => typeof item === "string",
  );
}

function evidenceKindFor(
  question: Question | QuestionPart | undefined,
  questionId: string,
): SkillEvidence["kind"] | null {
  if (questionId === "c12_core_05") return "interest";
  if (questionId === "c12_core_06") return "self-reported-skill";
  if (questionId.startsWith("c12_")) return null;
  if (question?.bank === "K") return "self-reported-skill";
  if (question?.bank === "E") return "self-reported-experience";
  if (question?.bank === "S" || question?.bank === "I" || question?.bank === "G") {
    return "interest";
  }
  if (question?.bank) return null;
  if (/^(p10|p11|p12|pg)_/.test(questionId)) return null;
  if (questionId === "c10_q1" || questionId.endsWith("_skills")) {
    return "self-reported-skill";
  }
  const text = question && "text" in question ? question.text : question?.label ?? "";
  if (/strongest (subject|area)|school subjects.*strongest/i.test(text)) {
    return "self-reported-skill";
  }
  if (/experience|apprenticeship|internship|certification/i.test(text)) {
    return "self-reported-experience";
  }
  if (/enjoy|interested|curious|sound interesting/i.test(text)) return "interest";
  return null;
}

export function buildSkillEvidence(profile: AssessmentProfile): SkillEvidence[] {
  const evidence: SkillEvidence[] = [];
  for (const [questionId, value] of Object.entries(profile.raw ?? {})) {
    const question = QUESTION_INDEX.get(questionId);
    const kind = evidenceKindFor(question, questionId);
    if (!kind) continue;
    for (const answer of answerList(value)) {
      if (!answer.trim() || IGNORED_ANSWER_PATTERN.test(answer.trim())) continue;
      for (const skillId of skillSignalsForAnswer(answer)) {
        evidence.push({ skillId, kind, sourceQuestionId: questionId, answer });
      }
    }
  }
  return evidence;
}

function expectedLevelFor(
  requirement: "core" | "supporting",
  role: string,
  job: QuestionBank["jobLibrary"][number] | undefined,
): { level: CareerSkillRequirement["expectedLevel"]; basis: string } {
  if (/senior|lead|principal|manager|head|architect|specialist|consultant/i.test(role)) {
    return {
      level: requirement === "core" ? "Advanced" : "Intermediate",
      basis: "Senior or lead role title needs advanced core skill depth.",
    };
  }
  if (job?.min_year === "final_year" || job?.min_year === "recent_graduate") {
    return {
      level: requirement === "core" ? "Intermediate" : "Beginner",
      basis: "Role is mapped to final-year or graduate entry in the existing career library.",
    };
  }
  return {
    level: "Beginner",
    basis: "Role is mapped to an earlier study stage in the existing career library.",
  };
}

function buildRoleRequirements(): CareerSkillRequirement[] {
  const result: CareerSkillRequirement[] = [];
  const seen = new Set<string>();
  for (const [roleId, blueprint] of Object.entries(ROLE_SKILL_BLUEPRINTS)) {
    const job = JOB_BY_ID.get(roleId);
    const role = job?.role ?? roleId;
    for (const requirement of ["core", "supporting"] as const) {
      for (const rawSkill of blueprint[requirement]) {
        const { level, basis } = expectedLevelFor(requirement, role, job);
        for (const skillId of canonicalSkillIds(rawSkill)) {
          const key = `${roleId}:${skillId}`;
          if (seen.has(key)) continue;
          seen.add(key);
          result.push({ roleId, role, skillId, requirement, expectedLevel: level, levelBasis: basis });
        }
      }
    }
  }
  return result;
}

export const ROLE_SKILL_REQUIREMENTS = buildRoleRequirements();

const REQUIREMENTS_BY_ROLE = new Map<string, CareerSkillRequirement[]>();
for (const requirement of ROLE_SKILL_REQUIREMENTS) {
  REQUIREMENTS_BY_ROLE.set(
    requirement.roleId,
    [...(REQUIREMENTS_BY_ROLE.get(requirement.roleId) ?? []), requirement],
  );
}

export function getCareerSkillRequirements(roleId: string): CareerSkillRequirement[] {
  return REQUIREMENTS_BY_ROLE.get(roleId) ?? [];
}

export function getAllSkills(): SkillProfile[] {
  return [...SKILL_PROFILES].sort((a, b) => {
    const category = a.category.localeCompare(b.category);
    return category || a.name.localeCompare(b.name);
  });
}

export function getSkillProfile(skillId: string): SkillProfile | null {
  return PROFILE_BY_ID.get(skillId) ?? null;
}

export function getSkillDetail(skillId: string): SkillDetail | null {
  const profile = PROFILE_BY_ID.get(skillId);
  if (!profile) return null;

  const roles = ROLE_SKILL_REQUIREMENTS.filter((requirement) => requirement.skillId === skillId);
  const rolesByName = new Map<string, { id: string; role: string; requirement: "core" | "supporting" }>();
  for (const requirement of roles) {
    const key = normalise(requirement.role);
    const existing = rolesByName.get(key);
    if (!existing || (requirement.requirement === "core" && existing.requirement !== "core")) {
      rolesByName.set(key, {
        id: requirement.roleId,
        role: requirement.role,
        requirement: requirement.requirement,
      });
    }
  }
  const relatedRoles = [...rolesByName.values()].sort(
    (a, b) =>
      Number(b.requirement === "core") - Number(a.requirement === "core") ||
      a.role.localeCompare(b.role),
  );

  const relatedDegrees: string[] = [];
  const relatedCourses: string[] = [];
  for (const degree of questionBank.degrees) {
    const options = [...degree.banks.K, ...degree.banks.E];
    if (!options.some((option) => canonicalSkillIds(option).includes(skillId))) continue;
    relatedDegrees.push(degree.name);
    for (const course of degree.courses) relatedCourses.push(`${course.name} · ${degree.name}`);
  }

  return {
    ...profile,
    relatedRoles,
    relatedDegrees: unique(relatedDegrees),
    relatedCourses: unique(relatedCourses),
  };
}

export function getSkillsByCategory(category: SkillDetail["category"]): SkillProfile[] {
  return getAllSkills().filter((profile) => profile.category === category);
}

export function getRoleName(roleId: string): string {
  return JOB_BY_ID.get(roleId)?.role ?? roleId;
}

function evidenceForSkill(evidence: SkillEvidence[], skillId: string): SkillEvidence[] {
  return evidence.filter((item) => item.skillId === skillId);
}

export function skillEvidenceStatus(
  skillId: string,
  evidence: SkillEvidence[],
  progress?: SkillProgressEntry,
): SkillEvidenceStatus {
  const skillEvidence = evidenceForSkill(evidence, skillId);
  if (
    skillEvidence.some(
      (item) => item.kind === "self-reported-skill" || item.kind === "self-reported-experience",
    )
  ) {
    return "Evidenced by self-report";
  }
  if (progress && PROGRESS_RANK[progress.status] >= PROGRESS_RANK.learning) {
    return "Active learning";
  }
  if (skillEvidence.some((item) => item.kind === "interest")) return "Interest only";
  return "No evidence";
}

function priorityFor(
  status: SkillEvidenceStatus,
  requirement: "core" | "supporting",
): SkillGapPriority {
  if (requirement === "core" && status !== "Evidenced by self-report") return "High Priority";
  if (status === "No evidence" || status === "Interest only") return "Medium Priority";
  return "Low Priority";
}

function statusExplanation(
  status: SkillEvidenceStatus,
  requirement: "core" | "supporting",
  evidence: SkillEvidence[],
): string {
  const sources = unique(evidence.map((item) => item.sourceQuestionId)).slice(0, 2);
  const sourceText = sources.length ? ` from your answer${sources.length > 1 ? "s" : ""}` : "";
  if (status === "Evidenced by self-report") {
    return `You selected this skill or related experience${sourceText}. This is self-reported evidence, not a verified proficiency rating.`;
  }
  if (status === "Active learning") {
    return "You marked this skill as active learning. No assessment answer currently demonstrates it.";
  }
  if (status === "Interest only") {
    return `You showed interest in this area${sourceText}. Interest is kept separate from demonstrated ability.`;
  }
  return "None of your answers show this skill yet.";
}

export interface SkillRoadmapStep {
  stage: "Foundation" | "Intermediate" | "Advanced";
  skillId: string;
  skillName: string;
  requirement: "core" | "supporting";
  expectedLevel: "Beginner" | "Intermediate" | "Advanced";
  status: SkillEvidenceStatus;
  priority: SkillGapPriority;
  explanation: string;
  whatToLearn: string;
  whyToLearn: string;
  expectedOutcome: string;
  practicalExercises: string[];
  tools: string[];
  evaluation: string;
}

export function buildCareerSkillRoadmap(
  roleId: string,
  profile: AssessmentProfile,
  progress: Record<string, SkillProgressEntry> = {},
): SkillRoadmapStep[] {
  const requirements = getCareerSkillRequirements(roleId);
  if (!requirements.length) return [];
  const evidence = buildSkillEvidence(profile);
  const role = getRoleName(roleId);

  return requirements
    .map((requirement) => {
      const skill = PROFILE_BY_ID.get(requirement.skillId);
      if (!skill) return null;
      const status = skillEvidenceStatus(requirement.skillId, evidence, progress[requirement.skillId]);
      return {
        stage: skill.learningStage,
        skillId: skill.id,
        skillName: skill.name,
        requirement: requirement.requirement,
        expectedLevel: requirement.expectedLevel,
        status,
        priority: priorityFor(status, requirement.requirement),
        explanation: statusExplanation(status, requirement.requirement, evidenceForSkill(evidence, skill.id)),
        whatToLearn: skill.definition,
        whyToLearn: `${skill.whyItMatters} ${requirement.levelBasis}`,
        expectedOutcome: skill.learningOutcome,
        practicalExercises: skill.practicalExercises,
        tools: skill.tools,
        evaluation: skill.evaluation,
      } satisfies SkillRoadmapStep;
    })
    .filter((step): step is SkillRoadmapStep => step !== null)
    .sort((a, b) => {
      const stage = LEARNING_STAGE_RANK[a.stage] - LEARNING_STAGE_RANK[b.stage];
      if (stage) return stage;
      const priority = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      if (priority) return priority;
      return a.skillName.localeCompare(b.skillName);
    });
}

export function buildCareerSkillGaps(
  roleId: string,
  profile: AssessmentProfile,
  progress: Record<string, SkillProgressEntry> = {},
): CareerSkillGap[] {
  const roadmap = buildCareerSkillRoadmap(roleId, profile, progress);
  const evidence = buildSkillEvidence(profile);
  return roadmap
    .filter((step) => step.status !== "Evidenced by self-report")
    .map((step) => {
      const skill = PROFILE_BY_ID.get(step.skillId);
      const clean = (text: string) => text.replace(/[.!?]+$/, "");
      return {
        roleId,
        role: getRoleName(roleId),
        skillId: step.skillId,
        skillName: step.skillName,
        requirement: step.requirement,
        expectedLevel: step.expectedLevel,
        status: step.status,
        priority: step.priority,
        explanation: statusExplanation(
          step.status,
          step.requirement,
          evidenceForSkill(evidence, step.skillId),
        ),
        nextAction: `${clean(skill?.howToDevelop[0] ?? "Practise this skill")}. Check progress with: ${clean(skill?.evaluation ?? "a completed practical task")}.`,
      };
    });
}
