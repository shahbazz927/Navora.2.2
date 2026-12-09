import type {
  AssessmentProfile,
  CareerRecommendation,
  ConfidenceAssessment,
  ConfidenceLevel,
  EducationEligibilityStatus,
  ImmediateReadinessStatus,
  MatchCategory,
  QuestionBank,
  RecommendationResult,
  ScoreContribution,
  SkillGapItem,
  SkillGapPriority,
  YearStageId,
} from "../types";
import { anyMatch, clamp, matches, normalise, unique } from "../lib/text.ts";
import {
  getRoleBlueprint,
  ROLE_INTEREST_SIGNALS,
  scoreExamRelevanceForRole,
  SIGNAL_EXPANSIONS,
  SKILL_EXPANSIONS,
} from "./roleBlueprints.ts";
import { displaySkillName } from "./skillIntelligence.ts";

const FULL_YEAR_ORDER: YearStageId[] = [
  "first_year",
  "second_year",
  "third_year",
  "fourth_year",
  "final_year",
  "recent_graduate",
];

function effectiveYearOrder(durationYears?: number): YearStageId[] {
  if (durationYears === 2) {
    return ["first_year", "final_year", "recent_graduate"];
  }
  if (durationYears === 3) {
    return ["first_year", "second_year", "final_year", "recent_graduate"];
  }
  if (durationYears === 4) {
    return ["first_year", "second_year", "third_year", "final_year", "recent_graduate"];
  }
  return FULL_YEAR_ORDER;
}

function yearPosition(stage?: YearStageId, durationYears?: number): number {
  if (!stage) return -1;
  const order = effectiveYearOrder(durationYears);
  const idx = order.indexOf(stage);
  if (idx >= 0) return idx;
  return FULL_YEAR_ORDER.indexOf(stage);
}

function stageName(stage: string): string {
  return stage.replace(/_/g, " ");
}

const WILDCARD_SPEC_PATTERNS = [
  "all",
  "all branches",
  "all specializations",
  "all subjects",
  "all sciences",
  "all teaching areas",
  "all agri",
  "all agri and environment",
];

function isWildcardSpec(tags: string[]): boolean {
  return tags.some((tag) => WILDCARD_SPEC_PATTERNS.includes(normalise(tag)));
}

function expandTerms(values: string[], map: Record<string, string[]> = SIGNAL_EXPANSIONS): string[] {
  const expanded: string[] = [];
  for (const val of values) {
    expanded.push(val);
    const norm = normalise(val);
    if (map[norm]) {
      expanded.push(...map[norm]);
      continue;
    }
    const lower = val.toLowerCase().trim();
    if (map[lower]) {
      expanded.push(...map[lower]);
    }
  }
  return unique(expanded);
}

function userSignalsMatchSkill(expandedUserSignals: string[], targetSkill: string): boolean {
  return expandedUserSignals.some(
    (userSkill) => matches(userSkill, targetSkill) || matches(targetSkill, userSkill),
  );
}

/**
 * Derive clean course tokens for licensed or specialized degree paths (medicine_healthcare, other_professional).
 */
function courseSpecializationTokens(degreeId: string, course?: string): string[] {
  if (!course) return [];
  const lower = course.toLowerCase();
  const tokens: string[] = [];

  if (degreeId === "medicine_healthcare") {
    if (lower.includes("mbbs")) tokens.push("MBBS", "General clinical", "Surgery");
    if (lower.includes("bds")) tokens.push("BDS", "Dentist");
    if (lower.includes("bams") || lower.includes("bhms") || lower.includes("ayush")) tokens.push("BAMS", "BHMS");
    if (lower.includes("b.pharm") || lower.includes("pharm")) tokens.push("B.Pharm", "Pharmacist");
    if (lower.includes("nursing")) tokens.push("Nursing", "Nurse");
    if (lower.includes("bpt") || lower.includes("physio")) tokens.push("BPT", "Physiotherapist", "Rehab");
    if (lower.includes("bmlt") || lower.includes("allied")) tokens.push("BMLT", "Allied health", "Diagnostics");
  } else if (degreeId === "other_professional") {
    if (lower.includes("bhm") || lower.includes("hotel")) tokens.push("Hospitality");
    if (lower.includes("aviation")) tokens.push("Aviation");
    if (lower.includes("tourism")) tokens.push("Tourism and travel");
    if (lower.includes("event")) tokens.push("Event management");
    if (lower.includes("bsw") || lower.includes("social work")) tokens.push("Social work");
    if (lower.includes("b.p.ed") || lower.includes("sports")) tokens.push("Sports management");
    if (lower.includes("culinary")) tokens.push("Culinary arts");
  }

  return tokens;
}

/**
 * Guard mutually exclusive licensed medical degrees (e.g. an MBBS student should not get BDS Dentist or Staff Nurse ranked ahead of clinical medicine).
 */
function isWrongMedicalLicenseTrack(course: string | undefined, job: QuestionBank["jobLibrary"][number]): boolean {
  if (!course || job.degree_id !== "medicine_healthcare") return false;
  const c = course.toLowerCase();
  const jobSpecs = job.spec_tags.map((t) => t.toLowerCase());
  const jobHay = `${job.role} ${job.spec_tags.join(" ")}`.toLowerCase();
  const EXCLUSIVE = ["mbbs", "bds", "b.pharm", "bpt", "nursing", "bams", "bhms", "bmlt"];

  if (isWildcardSpec(job.spec_tags) || jobSpecs.some((s) => s.includes("public health") || s.includes("hospital management"))) {
    return false;
  }

  const courseExclusive = EXCLUSIVE.filter((tag) => c.includes(tag) || (tag === "bams" && c.includes("ayush")));
  if (!courseExclusive.length) return false;

  const jobExclusive = EXCLUSIVE.filter((tag) => jobHay.includes(tag));
  if (!jobExclusive.length) return false;

  return !jobExclusive.some((tag) => courseExclusive.includes(tag));
}

/**
 * Approved DEC-05 Tie-Breaker Order:
 * 1. Higher overall score
 * 2. Higher combined Interest + Skill score
 * 3. Fewer missing core skills
 * 4. Higher Education Stage Fit
 * 5. Alphabetical role name
 */
function byScore(a: CareerRecommendation, b: CareerRecommendation): number {
  if (b.score !== a.score) return b.score - a.score;

  const aCombined = (a.interestPoints ?? 0) + (a.skillPoints ?? 0);
  const bCombined = (b.interestPoints ?? 0) + (b.skillPoints ?? 0);
  if (bCombined !== aCombined) return bCombined - aCombined;

  const aMissingCore = (a.coreSkillCoverage?.total ?? 0) - (a.coreSkillCoverage?.matched ?? 0);
  const bMissingCore = (b.coreSkillCoverage?.total ?? 0) - (b.coreSkillCoverage?.matched ?? 0);
  if (aMissingCore !== bMissingCore) return aMissingCore - bMissingCore;

  const aStage = a.stagePoints ?? 0;
  const bStage = b.stagePoints ?? 0;
  if (bStage !== aStage) return bStage - aStage;

  return a.job.role.localeCompare(b.job.role);
}

function recommendedLearningAction(skill: string, jobRole: string, yearStage?: YearStageId): string {
  const stagePrefix =
    yearStage === "first_year" || yearStage === "second_year"
      ? "Use 3–5 hrs/week this semester to"
      : yearStage === "final_year" || yearStage === "recent_graduate"
        ? "Over the next 2–3 weeks, prioritize"
        : "Schedule structured practice to";

  const lower = skill.toLowerCase();
  if (/excel|data analysis/.test(lower)) {
    return `${stagePrefix} master PivotTables, lookups, and build one clean analytical workbook relevant to ${jobRole}.`;
  }
  if (/financial modeling|valuation/.test(lower)) {
    return `${stagePrefix} build a 3-statement financial model and valuation template for one real company.`;
  }
  if (/accounting|tally|tax|gst/.test(lower)) {
    return `${stagePrefix} practice journal-to-balance-sheet workflows and compliance reconciliations using sample ledgers.`;
  }
  if (/programming|c, java|html, css|python/.test(lower)) {
    return `${stagePrefix} solve 25–30 structured problems and push 1 cleanly documented project repository on GitHub.`;
  }
  if (/sql/.test(lower)) {
    return `${stagePrefix} complete hands-on SQL joins, aggregations, and query exercises using public datasets.`;
  }
  if (/git|github|portfolio/.test(lower)) {
    return `${stagePrefix} publish a clean GitHub or portfolio project with problem statement, artifacts, and outcome metrics.`;
  }
  if (/figma|adobe|cad|sketch|3d/.test(lower)) {
    return `${stagePrefix} create one end-to-end portfolio piece demonstrating process, iterations, and final deliverable.`;
  }
  if (/communication|speaking|leadership|sales|customer/.test(lower)) {
    return `${stagePrefix} practice 3 structured case/interview answers aloud and present one project to a mentor or peer group.`;
  }
  return `${stagePrefix} complete a focused practical exercise or proof project demonstrating ${displaySkillName(skill)} for ${jobRole}.`;
}

function buildRoleSkillGaps(
  job: QuestionBank["jobLibrary"][number],
  profile: AssessmentProfile,
  degreeKeySkills: string[],
): {
  matchingSkills: string[];
  missingSkills: string[];
  skillsToDevelop: SkillGapItem[];
  coreMatched: string[];
  supportingMatched: string[];
  missingCoreCount: number;
  coreSkillCoverage: { matched: number; total: number; ratio: number };
} {
  const blueprint = getRoleBlueprint(job, degreeKeySkills);
  const allRelevant = unique([...blueprint.core, ...blueprint.supporting]).filter(
    (s) => normalise(s) !== "none yet",
  );
  const expandedUserSignals = expandTerms(
    unique([...profile.skills, ...profile.experience].filter((x) => normalise(x) !== "none yet")),
    SKILL_EXPANSIONS,
  );

  const coreMatched = blueprint.core.filter((skill) =>
    userSignalsMatchSkill(expandedUserSignals, skill),
  );
  const supportingMatched = blueprint.supporting.filter((skill) =>
    userSignalsMatchSkill(expandedUserSignals, skill),
  );
  const matchingSkills = unique([...coreMatched, ...supportingMatched]).filter((s) =>
    allRelevant.some((rel) => normalise(rel) === normalise(s)),
  );

  const missingCore = blueprint.core.filter(
    (skill) => !coreMatched.some((m) => normalise(m) === normalise(skill)),
  );
  const missingSupport = blueprint.supporting.filter(
    (skill) => !supportingMatched.some((m) => normalise(m) === normalise(skill)),
  );
  const missingSkills = unique([...missingCore, ...missingSupport]);

  const coreTotal = blueprint.core.length;
  const coreRatio = coreTotal > 0 ? coreMatched.length / coreTotal : 0;

  const skillsToDevelop: SkillGapItem[] = missingSkills.slice(0, 4).map((skill, idx) => {
    const isCore = missingCore.includes(skill);
    const priority: SkillGapPriority =
      isCore && idx < 2 ? "High Priority" : isCore || idx < 3 ? "Medium Priority" : "Low Priority";
    return {
      skill: displaySkillName(skill),
      priority,
      currentGap: matchingSkills.length
        ? `Not yet evidenced alongside your current strengths (${matchingSkills.slice(0, 2).map(displaySkillName).join(", ")}).`
        : `Not currently selected in your active skill set for ${job.role}.`,
      whyMatters: `${blueprint.whyPrefix} (${job.role} · ${job.sector}).`,
      recommendedAction: recommendedLearningAction(skill, job.role, profile.yearStage),
      relatedRoles: [job.role],
    };
  });

  return {
    matchingSkills,
    missingSkills,
    skillsToDevelop,
    coreMatched,
    supportingMatched,
    missingCoreCount: missingCore.length,
    coreSkillCoverage: {
      matched: coreMatched.length,
      total: coreTotal,
      ratio: Number(coreRatio.toFixed(4)),
    },
  };
}

function stageScoreAndNote(
  profile: AssessmentProfile,
  jobMinYear: string,
  eligible: boolean,
  stageMax: number,
): { points: number; note: string; suitabilityText: string } {
  const studentStage = profile.yearStage ?? (profile.stage === "recent_graduate" ? "recent_graduate" : undefined);
  const studentPos = yearPosition(studentStage, profile.durationYears);
  const jobPos = yearPosition(jobMinYear as YearStageId, profile.durationYears);

  if (studentPos < 0 || jobPos < 0) {
    return {
      points: Math.round(stageMax * 0.4),
      note: "Exploratory direction from your degree library.",
      suitabilityText: "Matches your degree direction; confirm year prerequisites before applying.",
    };
  }

  const diff = studentPos - jobPos;

  if (eligible) {
    if (studentStage === "recent_graduate" && jobMinYear === "recent_graduate") {
      return {
        points: stageMax,
        note: "Open now · tailored for recent graduates.",
        suitabilityText: "Strong stage fit: this role expects graduate-level readiness and is open for immediate applications.",
      };
    }
    if (studentStage === "recent_graduate") {
      return {
        points: Math.round(stageMax * 0.8),
        note: "Open now · entry-level graduate eligibility met.",
        suitabilityText: "Stage ready: you meet all academic prerequisites and can apply directly with proof of skills.",
      };
    }
    if (diff === 0) {
      return {
        points: stageMax,
        note: "Open at your current stage.",
        suitabilityText: `Optimal timing for ${stageName(studentStage ?? "")}: you have reached the exact entry stage for this role.`,
      };
    }
    return {
      points: Math.round(stageMax * 0.8),
      note: "Open at your current stage.",
      suitabilityText: `Eligible in ${stageName(studentStage ?? "")}: you exceed the minimum ${stageName(jobMinYear)} threshold.`,
    };
  }

  const stepsAway = jobPos - studentPos;
  if (stepsAway <= 1) {
    return {
      points: Math.round(stageMax * 0.6),
      note: `Opens in your next stage (${stageName(jobMinYear)}) — build skills & internships now.`,
      suitabilityText: `One stage ahead (${stageName(jobMinYear)}): ideal target to prepare skills, projects, and internships for right now.`,
    };
  }
  return {
    points: Math.round(stageMax * 0.2),
    note: `Relevant from ${stageName(jobMinYear)}.`,
    suitabilityText: `Longer-horizon role (opens from ${stageName(jobMinYear)}): focus on foundational skills and early exposure first.`,
  };
}

/**
 * Approved P6-TECH-01 Career Suitability Classification:
 * 1. Strong Match: eligible === true && confidence !== "Exploratory" && score >= 75 && coreSkillCoverage.ratio >= 0.50
 * 2. Skills to Develop: score >= 55 && coreSkillCoverage.ratio < 0.50 && ((interestNorm + goalSpecNorm) / 2) >= 0.60
 * 3. Good Match: score >= 60
 * 4. Worth Exploring: all remaining roles
 */
function classifyRecommendation(params: {
  score: number;
  eligible: boolean;
  confidence: ConfidenceLevel;
  coreSkillRatio: number;
  interestNorm: number;
  goalSpecNorm: number;
}): { matchCategory: MatchCategory; categoryReason: string } {
  const { score, eligible, confidence, coreSkillRatio, interestNorm, goalSpecNorm } = params;

  if (eligible && confidence !== "Exploratory" && score >= 75 && coreSkillRatio >= 0.5) {
    return {
      matchCategory: "Strong Match",
      categoryReason:
        "Meets stage eligibility, achieves >=75% overall fit, has confident profile evidence, and covers >=50% of role-specific core skills.",
    };
  }

  const intentAlignment = (interestNorm + goalSpecNorm) / 2;
  if (score >= 55 && coreSkillRatio < 0.5 && intentAlignment >= 0.6) {
    return {
      matchCategory: "Skills to Develop",
      categoryReason: `Strong Interest and Goal + Specialization alignment (${Math.round(intentAlignment * 100)}%), while core role skills covered are currently ${Math.round(coreSkillRatio * 100)}% (below 50%). Closing 1–2 missing core skills is the main step toward Strong Match.`,
    };
  }

  if (score >= 60) {
    return {
      matchCategory: "Good Match",
      categoryReason: !eligible
        ? "Strong fit (>=60%) currently classified as Good Match until you reach the minimum academic stage."
        : confidence === "Exploratory"
          ? "Fit score >=60%, currently held at Good Match until exploratory/uncertain answers are clarified."
          : "Solid overall alignment (>=60%); build additional core skills or role alignment to reach Strong Match.",
    };
  }

  return {
    matchCategory: "Worth Exploring",
    categoryReason: "Partial signal overlap inside your degree library; treat as an option to compare or clarify further.",
  };
}

/**
 * Approved DEC-07 Standalone 3-Tier Confidence Indicator.
 * Evaluates completeness, clarity, and coherence without subtracting points from match scores.
 */
export function computeConfidence(
  profile: AssessmentProfile,
  degreeJobs: QuestionBank["jobLibrary"],
  courseSpecs: string[],
): ConfidenceAssessment {
  const reasons: string[] = [];
  const improvementTips: string[] = [];

  const goalEmptyOrUncertain =
    profile.goals.length === 0 ||
    Boolean(profile.confirmedEmptyBuckets?.goal) ||
    Boolean(profile.unansweredBuckets?.goal) ||
    Boolean(profile.uncertainBuckets?.goal);

  const specExplicitMissing =
    profile.specialization.length === 0 ||
    Boolean(profile.confirmedEmptyBuckets?.specialization) ||
    Boolean(profile.unansweredBuckets?.specialization) ||
    Boolean(profile.uncertainBuckets?.specialization);

  const interestMissingOrUncertain =
    profile.interests.length === 0 ||
    Boolean(profile.confirmedEmptyBuckets?.interest) ||
    Boolean(profile.unansweredBuckets?.interest) ||
    Boolean(profile.uncertainBuckets?.interest);

  const skillEmpty =
    profile.skills.length === 0 ||
    Boolean(profile.confirmedEmptyBuckets?.skill) ||
    Boolean(profile.unansweredBuckets?.skill);

  const lowCertaintyFlag = /low certainty|not sure|not clear/i.test(profile.certainty ?? "");
  const somewhatSureFlag = /somewhat sure/i.test(profile.certainty ?? "");

  if (goalEmptyOrUncertain) {
    reasons.push("Career goal was left undecided or unanswered.");
    improvementTips.push("Pick a concrete post-degree goal (e.g., corporate role, higher studies, or startup) to sharpen Goal alignment.");
  }
  if (specExplicitMissing) {
    reasons.push("Academic specialization or branch was marked 'Not sure' or left blank.");
    improvementTips.push("Select your closest academic branch or specialization so open-track and branch-specific roles rank accurately.");
  }
  if (interestMissingOrUncertain) {
    reasons.push("Work-area interests were undecided or omitted.");
    improvementTips.push("Select up to 3 work-area interests that reflect what tasks you actually enjoy doing.");
  }
  if (skillEmpty) {
    reasons.push("Active skills were marked 'None yet' or omitted.");
    improvementTips.push("Build and log at least 1–2 practical skills or college projects to move matches out of skill-gap exploration.");
  }

  // Check Goal + Specialization consistency across degree jobs
  let hasMixedGoalSpec = false;
  if (profile.goals.length > 0 && (profile.specialization.length > 0 || courseSpecs.length > 0)) {
    const expandedGoals = expandTerms(profile.goals, SIGNAL_EXPANSIONS);
    const expandedSpecs = expandTerms(unique([...profile.specialization, ...courseSpecs]), SIGNAL_EXPANSIONS);
    const dualAligned = degreeJobs.some((job) => {
      const gHit =
        anyMatch(profile.goals, job.goal_tags).length > 0 ||
        anyMatch(expandedGoals, unique([...job.goal_tags, job.role])).length > 0;
      const sHit =
        anyMatch(profile.specialization, job.spec_tags).length > 0 ||
        anyMatch(expandedSpecs, unique([...job.spec_tags, job.role])).length > 0 ||
        isWildcardSpec(job.spec_tags);
      return gHit && sHit;
    });
    if (!dualAligned) {
      hasMixedGoalSpec = true;
      reasons.push("Selected Goal and Specialization point in slightly different directions across roles in this degree.");
      improvementTips.push("Review whether you want a specialization pivot or a core-branch career so your roadmap prioritizes the right transition skills.");
    }
  }

  const uncertainCoreCount = [
    goalEmptyOrUncertain,
    specExplicitMissing,
    interestMissingOrUncertain,
  ].filter(Boolean).length;

  let level: ConfidenceLevel;
  if (
    uncertainCoreCount >= 2 ||
    (uncertainCoreCount >= 1 && skillEmpty) ||
    (lowCertaintyFlag && (uncertainCoreCount >= 1 || skillEmpty))
  ) {
    level = "Exploratory";
  } else if (uncertainCoreCount === 1 || skillEmpty || hasMixedGoalSpec || somewhatSureFlag) {
    level = "Medium Confidence";
  } else {
    level = "High Confidence";
    reasons.push("Clear Goal, Specialization, Interest, and active Skill signals point consistently toward these matches.");
  }

  if (level === "High Confidence" && improvementTips.length === 0) {
    improvementTips.push("Keep validating your top 1–2 targets with live job descriptions and portfolio projects.");
  }

  return {
    level,
    reasons: unique(reasons),
    improvementTips: unique(improvementTips),
  };
}

function aggregatePrioritySkillGaps(primaryList: CareerRecommendation[]): SkillGapItem[] {
  if (!primaryList.length) return [];

  const topScore = primaryList[0].score;
  const focusedRoles =
    topScore >= 75
      ? primaryList.filter((r, idx) => idx === 0 || r.score >= topScore - 18).slice(0, 3)
      : primaryList.slice(0, 3);

  const bySkill = new Map<string, { item: SkillGapItem; weight: number }>();

  focusedRoles.forEach((rec, idx) => {
    const rankFactor = focusedRoles.length - idx;
    const roleWeight = rankFactor * Math.max(20, rec.score);
    for (const item of rec.skillsToDevelop) {
      const key = normalise(item.skill);
      const priorityScore =
        item.priority === "High Priority" ? 3 : item.priority === "Medium Priority" ? 2 : 1;
      const contribution = roleWeight * priorityScore;
      const existing = bySkill.get(key);
      if (!existing) {
        bySkill.set(key, {
          item: { ...item, relatedRoles: [...item.relatedRoles] },
          weight: contribution,
        });
      } else {
        const mergedRoles = unique([...existing.item.relatedRoles, ...item.relatedRoles]);
        const betterPriority: SkillGapPriority =
          existing.item.priority === "High Priority" || item.priority === "High Priority"
            ? "High Priority"
            : existing.item.priority === "Medium Priority" || item.priority === "Medium Priority"
              ? "Medium Priority"
              : "Low Priority";
        bySkill.set(key, {
          item: {
            ...existing.item,
            priority: betterPriority,
            relatedRoles: mergedRoles,
          },
          weight: existing.weight + contribution,
        });
      }
    }
  });

  const order: Record<SkillGapPriority, number> = {
    "High Priority": 0,
    "Medium Priority": 1,
    "Low Priority": 2,
  };

  return [...bySkill.values()]
    .sort((a, b) => b.weight - a.weight || order[a.item.priority] - order[b.item.priority])
    .map((entry) => entry.item);
}

function withNextSteps(profile: AssessmentProfile) {
  const selectedExams = unique(profile.exams.filter((e) => normalise(e) !== "none yet"));
  return (rec: CareerRecommendation): CareerRecommendation => {
    const steps: string[] = [];
    if (rec.eligible) {
      steps.push(`Shortlist ${rec.job.role} and inspect 3 live entry-level job descriptions.`);
    } else if (profile.yearStage === "first_year" || profile.yearStage === "second_year") {
      steps.push(
        `Prepare toward ${rec.job.role} (opens in ${stageName(rec.job.min_year)}) by building one portfolio project or internship lead.`,
      );
    } else {
      steps.push(`Keep ${rec.job.role} on your roadmap target list for ${stageName(rec.job.min_year)}.`);
    }

    const gaps = rec.missingSkills.slice(0, 2).map(displaySkillName);
    if (gaps.length) steps.push(`Build ${gaps.join(" and ")} through one structured proof project.`);

    if (selectedExams.length) {
      const roleMatchedExams = rec.contributions.find((c) => c.key === "exam")?.matched ?? [];
      if (roleMatchedExams.length > 0 && selectedExams.length > roleMatchedExams.length) {
        steps.push(
          `Track ${selectedExams.join(", ")} eligibility and deadlines (${roleMatchedExams.join(", ")} directly supports this role).`,
        );
      } else {
        steps.push(`Track ${selectedExams.join(", ")} eligibility and upcoming deadlines.`);
      }
    }
    return { ...rec, nextSteps: steps };
  };
}

export function recommend(bank: QuestionBank, profile: AssessmentProfile): RecommendationResult {
  const degree = bank.degrees.find((d) => d.id === profile.degreeId);
  if (!degree) throw new Error(`Unknown degree: ${profile.degreeId ?? "none"}`);

  const weights = bank.scoringLogic.weights;
  const interestWeight = weights.interest_match;
  const skillWeight = weights.skill_match;
  const goalWeight = weights.goal_match;
  const specWeight = weights.specialization_match;
  const stageWeight = weights.stage_fit ?? 10;
  const expWeight = weights.experience_bonus;
  const examWeight = weights.exam_match ?? 5;

  const jobs = bank.jobLibrary.filter((job) => job.degree_id === degree.id);
  const keySkills = unique(degree.banks.K.filter((skill) => normalise(skill) !== "none yet"));
  const effectiveYearStage =
    profile.yearStage ?? (profile.stage === "recent_graduate" ? "recent_graduate" : undefined);
  const studentPos = yearPosition(effectiveYearStage, profile.durationYears);

  const shown = new Set(profile.shownQuestionIds ?? []);
  const hasShownLog = shown.size > 0;

  const experienceAsked = hasShownLog
    ? ["sy_q2", "ty_q2_exp", "fry_q2_exp", "finy_q2_exp", "rg_q4_exp"].some((id) => shown.has(id)) ||
      Boolean(profile.confirmedEmptyBuckets?.experience) ||
      Boolean(profile.unansweredBuckets?.experience) ||
      profile.experience.length > 0
    : effectiveYearStage !== "first_year" ||
      profile.experience.length > 0 ||
      Boolean(profile.confirmedEmptyBuckets?.experience);

  const examAsked = hasShownLog
    ? shown.has("ty_q5") ||
      shown.has("fu_college_exams") ||
      Boolean(profile.confirmedEmptyBuckets?.exam) ||
      Boolean(profile.unansweredBuckets?.exam) ||
      profile.exams.length > 0
    : effectiveYearStage === "third_year" ||
      profile.exams.length > 0 ||
      Boolean(profile.confirmedEmptyBuckets?.exam);

  const activeMax =
    interestWeight +
    skillWeight +
    goalWeight +
    specWeight +
    stageWeight +
    (experienceAsked ? expWeight : 0) +
    (examAsked ? examWeight : 0);

  const excludedBuckets: string[] = [];
  if (!experienceAsked) excludedBuckets.push("Experience (not asked in First Year)");
  if (!examAsked) excludedBuckets.push("Entrance Exams (skipped because your answers did not indicate an exam track)");
  const normalizationNote = excludedBuckets.length
    ? `Only the questions you were shown are counted. ${excludedBuckets.join(" and ")} were skipped, so they do not lower your score. If you chose "None yet" or "Not sure", that answer scores 0 but the question still counts.`
    : `All seven scoring areas were asked. If you chose "None yet" or "Not sure", that answer scores 0 but the question still counts.`;

  const courseSpecs = courseSpecializationTokens(degree.id, profile.course);
  const expandedGoals = expandTerms(profile.goals, SIGNAL_EXPANSIONS);
  const expandedSpecs = expandTerms(unique([...profile.specialization, ...courseSpecs]), SIGNAL_EXPANSIONS);
  const confidenceAssessment = computeConfidence(profile, jobs, courseSpecs);

  const scored = jobs.map((job) => {
    // 1. Goal matching (15 pts)
    const rawGoalMatched = anyMatch(profile.goals, job.goal_tags);
    const expandedGoalHit =
      rawGoalMatched.length === 0 &&
      anyMatch(expandedGoals, unique([...job.goal_tags, job.role])).length > 0;
    const goalMatched = rawGoalMatched.length
      ? rawGoalMatched
      : expandedGoalHit
        ? profile.goals.slice(0, 1)
        : [];
    const goalPoints = goalMatched.length ? goalWeight : 0;

    // 2. Specialization matching (10 pts)
    const rawSpecMatched = anyMatch(profile.specialization, job.spec_tags);
    const expandedSpecMatched =
      rawSpecMatched.length > 0
        ? rawSpecMatched
        : anyMatch(expandedSpecs, unique([...job.spec_tags, job.role])).length > 0
          ? unique([...profile.specialization, ...courseSpecs]).slice(0, 2)
          : [];
    const wildcardSpec = expandedSpecMatched.length === 0 && isWildcardSpec(job.spec_tags);
    const wrongLicense = isWrongMedicalLicenseTrack(profile.course, job);

    let specPoints = 0;
    let specDisplayMatched = expandedSpecMatched;
    if (wrongLicense) {
      specPoints = 0;
      specDisplayMatched = [];
    } else if (expandedSpecMatched.length > 0) {
      specPoints = specWeight;
    } else if (wildcardSpec) {
      if (profile.specialization.length > 0) {
        specPoints = Math.round(specWeight * 0.6);
        specDisplayMatched = ["Open across specializations"];
      } else {
        specPoints = 0;
        specDisplayMatched = [];
      }
    }

    const goalSpecPoints = goalPoints + specPoints;
    const goalSpecMax = goalWeight + specWeight;

    // 3. Explicit Interest matching (30 pts) using curated ROLE_INTEREST_SIGNALS
    const roleInterest = ROLE_INTEREST_SIGNALS[job.id];
    const primaryTargets = roleInterest?.primary ?? job.spec_tags;
    const adjacentTargets = roleInterest?.adjacent ?? job.goal_tags;

    const primaryMatchedInterests: string[] = [];
    const adjacentMatchedInterests: string[] = [];
    const cleanInterests = profile.interests.filter((i) => normalise(i) !== "not sure yet");

    for (const selected of cleanInterests) {
      const expanded = expandTerms([selected], SIGNAL_EXPANSIONS);
      if (
        anyMatch([selected], primaryTargets).length > 0 ||
        anyMatch(expanded, primaryTargets).length > 0
      ) {
        primaryMatchedInterests.push(selected);
      } else if (
        anyMatch([selected], adjacentTargets).length > 0 ||
        anyMatch(expanded, adjacentTargets).length > 0 ||
        anyMatch(expanded, unique([...job.spec_tags, ...job.goal_tags, job.role])).length > 0
      ) {
        adjacentMatchedInterests.push(selected);
      }
    }

    const interestMatched = unique([...primaryMatchedInterests, ...adjacentMatchedInterests]);
    let interestPoints = 0;
    if (primaryMatchedInterests.length > 0) {
      if (cleanInterests.length <= 1) {
        interestPoints = interestWeight;
      } else {
        const density =
          (primaryMatchedInterests.length + 0.5 * adjacentMatchedInterests.length) /
          cleanInterests.length;
        interestPoints = Math.min(
          interestWeight,
          Math.round(interestWeight * (0.8 + 0.2 * clamp(density, 0, 1))),
        );
      }
    } else if (adjacentMatchedInterests.length > 0) {
      interestPoints = Math.round(
        interestWeight * (adjacentMatchedInterests.length >= 2 ? 0.65 : 0.6),
      );
    }

    // 4. Skill readiness matching (25 pts = 80% core + 20% supporting)
    const {
      matchingSkills,
      missingSkills,
      skillsToDevelop,
      coreMatched,
      supportingMatched,
      missingCoreCount,
      coreSkillCoverage,
    } = buildRoleSkillGaps(job, profile, keySkills);

    const blueprint = getRoleBlueprint(job, keySkills);
    const supportTotal = blueprint.supporting.length;
    const supportingRatio = supportTotal > 0 ? supportingMatched.length / supportTotal : 0;
    const skillPoints = matchingSkills.length
      ? clamp(
          Math.round(skillWeight * (0.8 * coreSkillCoverage.ratio + 0.2 * supportingRatio)),
          0,
          skillWeight,
        )
      : 0;

    // 5. Experience bonus (5 pts when asked)
    const experienceMatched = profile.experience.filter((entry) => normalise(entry) !== "none yet");
    const experiencePoints = experienceAsked && experienceMatched.length > 0 ? expWeight : 0;

    // 6. Stage fit & eligibility (10 pts)
    const jobPos = yearPosition(job.min_year as YearStageId, profile.durationYears);
    const yearEligible = studentPos >= 0 && jobPos >= 0 && studentPos >= jobPos;
    const eligible = yearEligible && !wrongLicense;
    const stageFit = wrongLicense
      ? {
          points: 0,
          note: `Requires a ${job.spec_tags.join(" / ")} license qualification rather than ${profile.course}.`,
          suitabilityText: `Requires a different clinical qualification (${job.spec_tags.join(" / ")}) than your ${profile.course} degree.`,
        }
      : stageScoreAndNote(profile, job.min_year, eligible, stageWeight);

    // 7. Role-relevant Entrance Exam scoring (5 pts direct / 2 pts adjacent / 0 pts unrelated when asked)
    const examScore = examAsked
      ? scoreExamRelevanceForRole(job, profile.exams)
      : { points: 0, matched: [] as string[], relevanceLevel: "none" as const };
    const examPoints = Math.min(examWeight, examScore.points);

    // Build exact 6 visible breakdown bars (P6-TECH-02)
    const contributions: ScoreContribution[] = [
      {
        key: "interest",
        label: "Interest match",
        points: interestPoints,
        max: interestWeight,
        matched: interestMatched,
        detail: profile.confirmedEmptyBuckets?.interest
          ? `Selected "Not sure yet" — 0/${interestWeight} counted in your score`
          : primaryMatchedInterests.length
            ? `Primary interest alignment (${interestPoints}/${interestWeight})`
            : adjacentMatchedInterests.length
              ? `Adjacent interest alignment (${interestPoints}/${interestWeight})`
              : `No direct interest overlap (${interestPoints}/${interestWeight})`,
      },
      {
        key: "skill",
        label: "Skill readiness",
        points: skillPoints,
        max: skillWeight,
        matched: matchingSkills,
        detail: profile.confirmedEmptyBuckets?.skill
          ? `Selected "None yet" — 0/${skillWeight} counted in your score`
          : `${coreMatched.length}/${coreSkillCoverage.total} core skills · ${supportingMatched.length}/${supportTotal} supporting`,
      },
      {
        key: "goal_specialization",
        label: "Goal + Specialization",
        points: goalSpecPoints,
        max: goalSpecMax,
        matched: unique([...goalMatched, ...specDisplayMatched]),
        detail: `Goal ${goalPoints}/${goalWeight} · Specialization ${specPoints}/${specWeight}`,
      },
      {
        key: "stage",
        label: "Education-stage fit",
        points: stageFit.points,
        max: stageWeight,
        matched: effectiveYearStage && !wrongLicense ? [stageName(effectiveYearStage)] : [],
        detail: stageFit.note,
      },
      {
        key: "experience",
        label: "Experience bonus",
        points: experiencePoints,
        max: expWeight,
        matched: experienceMatched,
        detail: !experienceAsked
          ? "Not asked at this stage — not counted in your score"
          : profile.confirmedEmptyBuckets?.experience
            ? `Selected "None yet" — 0/${expWeight} counted in your score`
            : experienceMatched.length
              ? `Evidenced by ${experienceMatched.slice(0, 2).join(", ")}`
              : `No practical proof recorded yet (0/${expWeight})`,
      },
      {
        key: "exam",
        label: "Entrance exam alignment",
        points: examPoints,
        max: examWeight,
        matched: examScore.matched,
        detail: !examAsked
          ? "Not asked for your current goal — not counted in your score"
          : profile.confirmedEmptyBuckets?.exam
            ? `Selected "None yet" — 0/${examWeight} counted in your score`
            : examScore.relevanceLevel === "direct"
              ? `Direct exam match: ${examScore.matched.join(", ")} (${examPoints}/${examWeight})`
              : examScore.relevanceLevel === "adjacent"
                ? `Adjacent / general prep: ${examScore.matched.join(", ")} (${examPoints}/${examWeight})`
                : `Selected exams target other pathways (0/${examWeight})`,
      },
    ];

    let rawPoints =
      interestPoints +
      skillPoints +
      goalPoints +
      specPoints +
      stageFit.points +
      experiencePoints +
      examPoints;
    if (wrongLicense) rawPoints = Math.max(0, rawPoints - 25);

    const score = clamp(activeMax > 0 ? Math.round((rawPoints / activeMax) * 100) : 0, 0, 100);

    const { matchCategory, categoryReason } = classifyRecommendation({
      score,
      eligible,
      confidence: confidenceAssessment.level,
      coreSkillRatio: coreSkillCoverage.ratio,
      interestNorm: interestWeight > 0 ? interestPoints / interestWeight : 0,
      goalSpecNorm: goalSpecMax > 0 ? goalSpecPoints / goalSpecMax : 0,
    });

    const whyParts: string[] = [];
    if (interestMatched.length) whyParts.push(`fits your interests (${interestMatched.slice(0, 2).join(", ")})`);
    if (goalMatched.length) whyParts.push(`aligns with your goal (${goalMatched.join(", ")})`);
    if (expandedSpecMatched.length) {
      whyParts.push(`matches your specialization (${expandedSpecMatched.join(", ")})`);
    } else if (wildcardSpec) {
      whyParts.push(
        profile.specialization.length > 0
          ? "is open across specializations inside your degree"
          : "is an open-track role inside your degree (no specialization selected yet)",
      );
    }
    if (coreMatched.length) {
      whyParts.push(`uses ${coreMatched.length} of ${coreSkillCoverage.total} core skills you already have`);
    }

    const certaintyCaveat =
      confidenceAssessment.level === "Exploratory"
        ? " Confidence is Exploratory because core signals are still undecided or minimal — review the confidence tips above to sharpen this ranking."
        : "";
    const licenseCaveat = wrongLicense
      ? ` Note: This role typically requires a different clinical license track than ${profile.course}.`
      : "";

    const whyMatches =
      (whyParts.length
        ? `${job.role} ${whyParts.join(", and ")}.`
        : `${job.role} sits within your ${degree.name} degree pathway as an option worth exploring.`) +
      certaintyCaveat +
      licenseCaveat;

    const strengths = unique([
      ...matchingSkills.map((s) => `Active skill: ${displaySkillName(s)}`),
      ...experienceMatched.slice(0, 2).map((e) => `Practical proof: ${e}`),
      ...expandedSpecMatched.slice(0, 1).map((sp) => `Track alignment: ${sp}`),
    ]);

    const educationEligibilityStatus: EducationEligibilityStatus = eligible
      ? "Eligible Now"
      : "Future Target";
    const readinessStatus: ImmediateReadinessStatus = !eligible
      ? "Future Target — Complete Required Stage"
      : missingCoreCount === 0
        ? "Job-Ready Match"
        : "Eligible — Build Missing Skills";

    const missingQualifications: string[] = [];
    if (wrongLicense) {
      missingQualifications.push(
        `Requires ${job.spec_tags.join(" / ")} license qualification (not ${profile.course})`,
      );
    } else if (!yearEligible) {
      missingQualifications.push(
        `Complete ${stageName(effectiveYearStage ?? "current stage")} and reach ${stageName(job.min_year)}`,
      );
    }
    if (missingSkills.length) {
      missingQualifications.push(
        `Build core skills: ${missingSkills.slice(0, 3).map(displaySkillName).join(", ")}`,
      );
    }

    const readinessSummary = wrongLicense
      ? `Not eligible from ${profile.course}: requires a dedicated ${job.spec_tags.join(" / ")} clinical qualification.`
      : !eligible
        ? `Opens from ${stageName(job.min_year)} while you are in ${stageName(effectiveYearStage ?? "an earlier stage")}.${missingSkills.length ? ` Build ${missingSkills.slice(0, 2).map(displaySkillName).join(" and ")} in the meantime.` : ""}`
        : missingCoreCount === 0
          ? "Education stage and core role skills are covered; focus on applications and interview proof. Fit % reflects profile alignment, not guaranteed hiring."
          : `You meet the ${stageName(effectiveYearStage ?? "")} education stage requirement. Complete proof in ${missingSkills.slice(0, 2).map(displaySkillName).join(" and ")} to strengthen application readiness.`;

    const futurePotentialNote = wrongLicense
      ? `Better suited only if you pursue an accredited ${job.spec_tags.join(" / ")} qualification.`
      : !eligible
        ? `${score >= 75 ? "High" : "Solid"} future career target once you reach ${stageName(job.min_year)}${missingSkills.length ? ` and build ${missingSkills.slice(0, 2).map(displaySkillName).join(", ")}` : ""}.`
        : `${score >= 75 ? "Strong" : "Viable"} current-stage direction based on your answers (scores measure alignment, not guaranteed offers).`;

    return {
      job,
      score,
      matchCategory,
      contributions,
      matchingSkills,
      missingSkills,
      skillsToDevelop,
      whyMatches,
      relevantInterests: interestMatched.length ? interestMatched : primaryTargets.slice(0, 2),
      relevantSkills: unique([...matchingSkills, ...missingSkills.slice(0, 3)].map(displaySkillName)),
      stageSuitability: stageFit.suitabilityText,
      strengths,
      eligible,
      eligibilityNote: stageFit.note,
      educationEligibilityStatus,
      readinessStatus,
      readinessSummary,
      futurePotentialNote,
      missingQualifications,
      nextSteps: [],
      coreSkillCoverage,
      goalPoints,
      specializationPoints: specPoints,
      interestPoints,
      skillPoints,
      stagePoints: stageFit.points,
      experiencePoints,
      examPoints,
      activeMax,
      rawPoints,
      confidence: confidenceAssessment.level,
      categoryReason,
    } satisfies CareerRecommendation;
  });

  const eligible = scored.filter((entry) => entry.eligible).sort(byScore);
  const futureRoles = scored.filter((entry) => !entry.eligible).sort(byScore);
  const expandedPickedSkills = expandTerms(
    profile.skills.filter((s) => normalise(s) !== "none yet"),
    SKILL_EXPANSIONS,
  );
  const skillGaps = keySkills.filter(
    (skill) => !userSignalsMatchSkill(expandedPickedSkills, skill),
  );

  const decorate = withNextSteps(profile);
  const rankedDecorated = eligible.map(decorate);
  const futureDecorated = futureRoles.map(decorate);
  const prioritySkillGaps = aggregatePrioritySkillGaps(
    rankedDecorated.length ? rankedDecorated : futureDecorated,
  );

  return {
    degreeId: degree.id,
    degreeName: degree.name,
    ranked: rankedDecorated,
    futureRoles: futureDecorated,
    totalEligible: rankedDecorated.length,
    totalRoles: scored.length,
    skillGaps: skillGaps.map(displaySkillName),
    prioritySkillGaps,
    keySkills: keySkills.map(displaySkillName),
    confidence: confidenceAssessment,
    activeMax,
    normalizationNote,
  };
}
