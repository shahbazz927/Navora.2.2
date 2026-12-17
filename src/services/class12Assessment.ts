import type {
  AnswerValue,
  AssessmentAnswers,
  AssessmentInput,
  AssessmentProfile,
  Class12AssessmentReport,
  Class12CourseRecommendation,
  Class12EligibilityEntry,
  Class12EligibilityStatus,
  ConfidenceAssessment,
  ConfidenceLevel,
  Question,
  QuestionBank,
  StreamGuidance,
} from "../types";
import { normalise, unique } from "../lib/text.ts";

export const CLASS12_QUESTION_BANK_VERSION = "class12-v4";
export const MAX_CLASS12_QUESTIONS = 20;

const CONDITIONAL_ANSWER_IDS = new Set([
  "c12_cond_target_clusters",
  "c12_cond_discovery_drivers",
  "c12_cond_undecided_comfort",
  "c12_cond_specific_exams",
  "c12_cond_exam_readiness",
  "c12_cond_creative_law_focus",
  "c12_cond_abroad_readiness",
  "c12_cond_maths_bridge",
  "c12_cond_backup_strategy",
  "pcm_fu_nda",
  "pcm_fu_arch",
  "pcm_fu_cs",
  "pcb_fu_bio_alt",
  "comm_fu_prof",
  "fu_academic_support",
]);

export interface Class12SharedFollowUps {
  nda: Question;
  arch: Question;
  cs: Question;
  bioAlt: Question;
  commProf: Question;
  academicSupport: Question;
}

function toList(value: AnswerValue | undefined): string[] {
  if (value === undefined || value === null) return [];
  if (typeof value === "string") return value.trim() ? [value.trim()] : [];
  if (Array.isArray(value)) {
    return value.filter((v): v is string => typeof v === "string" && v.trim().length > 0);
  }
  return Object.values(value)
    .flatMap((v) => (Array.isArray(v) ? v : [v]))
    .filter((v): v is string => typeof v === "string" && v.trim().length > 0);
}

function first(value: AnswerValue | undefined): string | undefined {
  return toList(value)[0];
}

export function isV4Class12Answers(answers: AssessmentAnswers | undefined): boolean {
  if (!answers) return false;
  return Object.keys(answers).some((key) => key.startsWith("c12_"));
}

function parseMathsAnswer(raw: string | undefined, streamId?: string): {
  hasMaths?: boolean;
  mathsLevel?: "core" | "applied" | "none";
} {
  if (raw) {
    if (/core mathematics/i.test(raw)) return { hasMaths: true, mathsLevel: "core" };
    if (/applied mathematics/i.test(raw)) return { hasMaths: true, mathsLevel: "applied" };
    if (/no\s*—|not in my class 12/i.test(raw)) return { hasMaths: false, mathsLevel: "none" };
  }
  if (streamId === "science_pcm" || streamId === "science_pcmb") {
    return { hasMaths: true, mathsLevel: "core" };
  }
  return {};
}

function parseMarksAnswer(raw: string | undefined): {
  marksStatus?: "declared" | "expected" | "awaited";
  academicBand?: "85_plus" | "70_84" | "55_69" | "below_55" | "unknown";
} {
  if (!raw) return {};
  const marksStatus: "declared" | "expected" | "awaited" = /results declared/i.test(raw)
    ? "declared"
    : /not declared yet/i.test(raw)
      ? /unsure/i.test(raw)
        ? "awaited"
        : "expected"
      : "awaited";

  const academicBand: "85_plus" | "70_84" | "55_69" | "below_55" | "unknown" = /85%\s*or\s*above/i.test(raw)
    ? "85_plus"
    : /70%\s*to\s*84%/i.test(raw)
      ? "70_84"
      : /55%\s*to\s*69%/i.test(raw)
        ? "55_69"
        : /below\s*55%/i.test(raw)
          ? "below_55"
          : "unknown";

  return { marksStatus, academicBand };
}

function parseClarityAnswer(raw: string | undefined): AssessmentProfile["careerClarity"] {
  if (!raw) return undefined;
  if (/very clear/i.test(raw)) return "very_clear";
  if (/considering\s*2/i.test(raw)) return "comparing";
  if (/no specific career/i.test(raw)) return "broad_interest";
  if (/completely undecided/i.test(raw)) return "undecided";
  return undefined;
}

function parseDestinationAnswer(raw: string | undefined): AssessmentProfile["studyDestination"] {
  if (!raw) return undefined;
  if (/primarily government/i.test(raw)) return "india_govt";
  if (/both government and private/i.test(raw)) return "india_flexible";
  if (/study abroad directly/i.test(raw)) return "abroad";
  if (/open to india or abroad/i.test(raw)) return "open_both";
  if (/home-city|flexible\/online/i.test(raw)) return "local";
  return undefined;
}

function parseBudgetAnswer(raw: string | undefined): AssessmentProfile["annualBudgetTier"] {
  if (!raw) return undefined;
  if (/up to ₹?2 lakhs/i.test(raw)) return "under_2l";
  if (/₹?2 to ₹?5 lakhs/i.test(raw)) return "2_to_5l";
  if (/₹?5 to ₹?12 lakhs/i.test(raw)) return "5_to_12l";
  if (/above ₹?12 lakhs/i.test(raw)) return "above_12l";
  if (/not sure/i.test(raw)) return "unsure";
  return undefined;
}

function extractClass12ExamsFromCore(
  examTracks: string[],
  specificExams: string[],
  targetClusters: string[],
  followUpAnswers: AssessmentAnswers,
): string[] {
  const out: string[] = [];

  for (const track of examTracks) {
    if (/jee main/i.test(track)) out.push("JEE Main");
    if (/neet ug/i.test(track)) out.push("NEET UG");
    if (/cuet ug/i.test(track)) out.push("CUET");
  }

  for (const ex of specificExams) {
    if (/ca foundation/i.test(ex)) out.push("CA Foundation");
    if (/cseet|cma/i.test(ex)) out.push("CS (CSEET) / CMA Foundation");
    if (/ipmat|jipmat/i.test(ex)) out.push("IPMAT / JIPMAT");
    if (/clat|ailet/i.test(ex)) out.push("CLAT / AILET");
    if (/nid|nift|uceed/i.test(ex)) out.push("NID / NIFT / UCEED");
    if (/nata|paper 2/i.test(ex)) out.push("NATA / JEE Paper 2");
    if (/^nda\b/i.test(ex)) out.push("NDA");
  }

  for (const cluster of targetClusters) {
    if (/b\.tech/i.test(cluster) && !out.includes("JEE Main")) out.push("JEE Main");
    if (/mbbs/i.test(cluster) && !out.includes("NEET UG")) out.push("NEET UG");
    if (/integrated law/i.test(cluster) && !out.some((e) => /clat/i.test(e))) out.push("CLAT / AILET");
    if (/architecture/i.test(cluster) && !out.some((e) => /nata/i.test(e))) out.push("NATA / JEE Paper 2");
    if (/design/i.test(cluster) && !out.some((e) => /nid/i.test(e))) out.push("NID / NIFT / UCEED");
    if (/defence services/i.test(cluster) && !out.includes("NDA")) out.push("NDA");
  }

  const archAns = toList(followUpAnswers.pcm_fu_arch);
  for (const a of archAns) {
    if (/nata/i.test(a) && !out.some((e) => /nata/i.test(e))) out.push("NATA / JEE Paper 2");
    if (/uceed|nid/i.test(a) && !out.some((e) => /nid/i.test(e))) out.push("NID / NIFT / UCEED");
  }

  const commAns = toList(followUpAnswers.comm_fu_prof);
  for (const c of commAns) {
    if (/ca foundation/i.test(c) && !out.includes("CA Foundation")) out.push("CA Foundation");
    if (/cs\b|cseet/i.test(c) && !out.some((e) => /cs/i.test(e))) out.push("CS (CSEET)");
    if (/cma/i.test(c) && !out.some((e) => /cma/i.test(e))) out.push("CMA Foundation");
  }

  if (toList(followUpAnswers.pcm_fu_nda).length > 0 && !out.includes("NDA")) {
    out.push("NDA");
  }

  return unique(out);
}

interface ScheduledSlot {
  question: Question;
  priority: number;
  anchorOrder: number;
}

/**
 * Priority-based adaptive scheduler for Class 12 (target ~15-20 questions).
 * Evaluates 12 common core questions + 1 stream-specific question + dynamic multi-level conditionals.
 */
export function evaluateClass12Flow(
  bank: QuestionBank,
  streamId: string | undefined,
  answers: AssessmentAnswers,
  shared: Class12SharedFollowUps,
): Question[] {
  const core = bank.twelfthCoreQuestions ?? [];
  const condPool = bank.twelfthConditionalQuestions ?? [];
  const stream = bank.streams.find((s) => s.id === streamId);
  const streamQuestions = stream?.twelfth_questions ?? [];

  if (!core.length) {
    return streamQuestions;
  }

  const findCore = (id: string) => core.find((q) => q.id === id);
  const findCond = (id: string) => condPool.find((q) => q.id === id);

  const rawMaths = first(answers.c12_core_01);
  const { hasMaths } = parseMathsAnswer(rawMaths, undefined);
  const marksRaw = first(answers.c12_core_02);
  const { academicBand } = parseMarksAnswer(marksRaw);
  const abilityRaw = first(answers.c12_core_03) ?? "";
  const challengeRaw = first(answers.c12_core_04) ?? "";
  const interests = toList(answers.c12_core_05);
  const clarity = parseClarityAnswer(first(answers.c12_core_08));
  const examTracks = toList(answers.c12_core_09);
  const destination = parseDestinationAnswer(first(answers.c12_core_10));

  const targetClustersActive = clarity === "very_clear" || clarity === "comparing";
  const targetClusters = targetClustersActive ? toList(answers.c12_cond_target_clusters) : [];

  const hasCompetitiveExamTrack = examTracks.some(
    (e) => !/merit-based|not started/i.test(e),
  );
  const selectedOtherEntrances = examTracks.some((e) =>
    /commerce \/ law \/ management \/ design \/ defence/i.test(e),
  );
  const specificExams = selectedOtherEntrances ? toList(answers.c12_cond_specific_exams) : [];

  const wantsTechOrQuantWithoutMaths =
    hasMaths === false &&
    interests.some((i) =>
      /software|coding|engineering|finance, accounting, markets & economics/i.test(i),
    );

  // Exact option matching for Level-2 domain follow-ups (never triggers NDA from "CA Foundation"!)
  const wantsCommerceProf =
    targetClusters.some((c) => /ca \/ cs \/ cma/i.test(c)) ||
    specificExams.some((e) => /ca foundation|cseet|cma/i.test(e));
  const wantsDefenceNda =
    targetClusters.some((c) => /defence services \(nda/i.test(c)) ||
    specificExams.some((e) => /^nda\b/i.test(e));
  const wantsArchitecture =
    targetClusters.some((c) => /architecture \(b\.arch/i.test(c)) ||
    specificExams.some((e) => /nata \/ jee main paper 2/i.test(e));
  const wantsCSFocus =
    targetClusters.some((c) => /bca \/ b\.sc computer science/i.test(c)) ||
    ((streamId === "science_pcm" || streamId === "science_pcmb") &&
      interests.some((i) => /software, coding/i.test(i)) &&
      (clarity === "very_clear" || clarity === "comparing"));
  const wantsBioAlt =
    (streamId === "science_pcb" || streamId === "science_pcmb") &&
    (targetClusters.some((c) => /pharmacy \/ nursing|allied health/i.test(c)) ||
      examTracks.some((e) => /neet ug/i.test(e)));
  const wantsCreativeOrLaw =
    targetClusters.some((c) => /integrated law|design \/ fashion/i.test(c)) ||
    specificExams.some((e) => /clat|nid \/ nift/i.test(e));

  const needsAcademicSupport =
    /mixed or struggling/i.test(abilityRaw) ||
    academicBand === "below_55" ||
    academicBand === "55_69" ||
    (Boolean(challengeRaw) && !/none\s*—/i.test(challengeRaw));

  const needsAbroadFollowUp = destination === "abroad" || destination === "open_both";
  const needsBackupStrategy =
    hasCompetitiveExamTrack || clarity === "comparing" || clarity === "undecided" || clarity === "broad_interest";

  // Assemble slots with natural conversational order + priority scores (1 = highest)
  const slots: ScheduledSlot[] = [];
  let order = 0;
  const push = (question: Question | undefined, priority: number) => {
    if (!question) return;
    slots.push({ question, priority, anchorOrder: order++ });
  };

  // Block 1: Academic Subjects & Marks
  push(findCore("c12_core_01"), 0);
  for (const sq of streamQuestions) {
    push(sq, 0);
  }
  push(findCore("c12_core_02"), 0);
  push(findCore("c12_core_03"), 0);
  push(findCore("c12_core_04"), 0);

  // Block 2: Interests, Skills, Learning Style & Clarity
  push(findCore("c12_core_05"), 0);
  push(findCore("c12_core_06"), 0);
  push(findCore("c12_core_07"), 0);
  push(findCore("c12_core_08"), 0);

  if (clarity === "very_clear" || clarity === "comparing") {
    push(findCond("c12_cond_target_clusters"), 1);
  } else if (clarity === "broad_interest" || clarity === "undecided") {
    push(findCond("c12_cond_discovery_drivers"), 1);
    push(findCond("c12_cond_undecided_comfort"), 2);
  }

  // Block 3: Entrance Exams & Domain Deep-Dives (Level 2)
  push(findCore("c12_core_09"), 0);
  if (selectedOtherEntrances) {
    push(findCond("c12_cond_specific_exams"), 1);
  }
  if (hasCompetitiveExamTrack) {
    push(findCond("c12_cond_exam_readiness"), 2);
  }
  if (wantsCommerceProf) push(shared.commProf, 2);
  if (wantsDefenceNda) push(shared.nda, 2);
  if (wantsArchitecture) push(shared.arch, 2);
  if (wantsCSFocus) push(shared.cs, 2);
  if (wantsBioAlt) push(shared.bioAlt, 2);
  if (wantsCreativeOrLaw) push(findCond("c12_cond_creative_law_focus"), 2);

  // Block 4: Destination, Budget, Bridges & Study Access
  push(findCore("c12_core_10"), 0);
  if (needsAbroadFollowUp) {
    push(findCond("c12_cond_abroad_readiness"), 2);
  }
  push(findCore("c12_core_11"), 0);
  if (wantsTechOrQuantWithoutMaths) {
    push(findCond("c12_cond_maths_bridge"), 2);
  }
  if (needsAcademicSupport) {
    push(shared.academicSupport, 3);
  }
  if (needsBackupStrategy) {
    push(findCond("c12_cond_backup_strategy"), 3);
  }
  push(findCore("c12_core_12"), 0);

  // Enforce max 20 question cap using priority scheduler (always keep priority 0 & 1)
  if (slots.length <= MAX_CLASS12_QUESTIONS) {
    return slots.map((s) => s.question);
  }

  const kept = [...slots];
  for (let p = 3; p >= 1 && kept.length > MAX_CLASS12_QUESTIONS; p -= 1) {
    for (let idx = kept.length - 1; idx >= 0 && kept.length > MAX_CLASS12_QUESTIONS; idx -= 1) {
      if (kept[idx].priority === p) {
        kept.splice(idx, 1);
      }
    }
  }

  return kept.sort((a, b) => a.anchorOrder - b.anchorOrder).map((s) => s.question);
}

/**
 * Removes stale conditional answers that are no longer part of the active Class 12 flow.
 */
export function pruneInactiveClass12Answers(
  activeQuestions: Question[],
  answers: AssessmentAnswers,
): AssessmentAnswers {
  const activeIds = new Set<string>();
  for (const q of activeQuestions) {
    activeIds.add(q.id);
    for (const part of q.parts ?? []) {
      activeIds.add(part.id);
    }
  }

  let changed = false;
  const next: AssessmentAnswers = {};
  for (const [key, val] of Object.entries(answers)) {
    if (CONDITIONAL_ANSWER_IDS.has(key) && !activeIds.has(key)) {
      changed = true;
      continue;
    }
    next[key] = val;
  }
  return changed ? next : answers;
}

const IGNORED_C12 = /^(none yet|not sure|not sure yet|not sure yet — still exploring|none — fairly balanced across subjects|performance is mixed or struggling across most subjects|merit-based|not started|not applicable)$/i;

function cleanSignals(items: string[]): string[] {
  return items.filter((item) => Boolean(item.trim()) && !IGNORED_C12.test(item.trim()));
}

export function deriveClass12Profile(
  bank: QuestionBank,
  input: AssessmentInput,
  questions: Question[],
): AssessmentProfile {
  const answers = input.answers ?? {};
  const stream = bank.streams.find((s) => s.id === input.streamId);
  const shownQuestionIds: string[] = [];
  for (const q of questions) {
    shownQuestionIds.push(q.id);
    for (const p of q.parts ?? []) shownQuestionIds.push(p.id);
  }

  const mathsParsed = parseMathsAnswer(first(answers.c12_core_01), input.streamId);
  const marksParsed = parseMarksAnswer(first(answers.c12_core_02));
  const abilityRaw = first(answers.c12_core_03);
  const challengeRaw = first(answers.c12_core_04);
  const rawInterests = toList(answers.c12_core_05);
  const rawSkills = toList(answers.c12_core_06);
  const learningStyle = first(answers.c12_core_07);
  const clarity = parseClarityAnswer(first(answers.c12_core_08));
  const rawExamTracks = toList(answers.c12_core_09);
  const destination = parseDestinationAnswer(first(answers.c12_core_10));
  const budgetTier = parseBudgetAnswer(first(answers.c12_core_11));
  const hoursPerWeek = first(answers.c12_core_12_hours);
  const device = first(answers.c12_core_12_device);

  const targetClusters = toList(answers.c12_cond_target_clusters);
  const discoveryDrivers = toList(answers.c12_cond_discovery_drivers);
  const undecidedComfort = toList(answers.c12_cond_undecided_comfort);
  const specificExams = toList(answers.c12_cond_specific_exams);
  const examReadiness = first(answers.c12_cond_exam_readiness);

  // Stream-specific signals
  const electiveSubjects = unique([
    ...toList(answers.c12_pcm_elective),
    ...toList(answers.c12_pcb_subjects),
    ...toList(answers.c12_pcmb_leaning),
    ...toList(answers.c12_com_subjects),
    ...toList(answers.c12_arts_subjects),
  ]);
  const vocationalDomain = first(answers.c12_voc_domain);

  // If PCB student explicitly reported Maths/Applied Maths in c12_pcb_subjects, honor that if c12_core_01 wasn't set to yes
  let hasMaths = mathsParsed.hasMaths;
  let mathsLevel = mathsParsed.mathsLevel;
  if (
    hasMaths === false &&
    electiveSubjects.some((e) => /with mathematics \/ applied maths/i.test(e))
  ) {
    hasMaths = true;
    mathsLevel = "applied";
  }

  // Strictly separate Interests, Demonstrated Ability, and Self-Reported Skills
  const interests = cleanSignals(rawInterests);
  const skills = cleanSignals(rawSkills);
  const abilitySignals = abilityRaw && !/mixed or struggling/i.test(abilityRaw) ? [abilityRaw] : [];
  const goals = cleanSignals([...targetClusters, ...discoveryDrivers, ...undecidedComfort]);
  const exams = extractClass12ExamsFromCore(rawExamTracks, specificExams, targetClusters, answers);

  const uncertainBuckets: AssessmentProfile["uncertainBuckets"] = {};
  const confirmedEmptyBuckets: AssessmentProfile["confirmedEmptyBuckets"] = {};
  if (rawInterests.length > 0 && interests.length === 0) {
    confirmedEmptyBuckets.interest = true;
    uncertainBuckets.interest = true;
  }
  if (rawSkills.length > 0 && skills.length === 0) {
    confirmedEmptyBuckets.skill = true;
  }
  if (clarity === "undecided" || clarity === "broad_interest") {
    uncertainBuckets.goal = true;
  }

  let certainty = "Medium certainty";
  if (clarity === "very_clear" && interests.length > 0 && abilitySignals.length > 0) {
    certainty = "High clarity";
  } else if (clarity === "undecided" || (interests.length === 0 && targetClusters.length === 0)) {
    certainty = "Low certainty / exploring";
  }

  const target =
    targetClusters[0] ??
    (clarity === "undecided" ? "Exploring suitable UG degrees" : discoveryDrivers[0]);

  return {
    stage: input.stage,
    stageLabel: bank.stages.find((s) => s.id === input.stage)?.label ?? "In 12th",
    streamId: input.streamId,
    streamLabel: stream?.label,
    specialization: unique([...electiveSubjects, ...(vocationalDomain ? [vocationalDomain] : [])]),
    goals,
    interests,
    skills,
    abilitySignals,
    experience: [],
    exams,
    hoursPerWeek,
    device,
    certainty,
    target,
    preparation: examReadiness,
    strongestSubject: abilityRaw,
    difficultSubject: challengeRaw,
    boardStatus: first(answers.c12_core_02),
    worry: first(answers.fu_academic_support) ?? (challengeRaw && !/none/i.test(challengeRaw) ? challengeRaw : undefined),
    hasMaths,
    mathsLevel,
    marksStatus: marksParsed.marksStatus,
    academicBand: marksParsed.academicBand,
    careerClarity: clarity,
    studyDestination: destination,
    annualBudgetTier: budgetTier,
    targetCourses: targetClusters,
    vocationalDomain,
    electiveSubjects,
    learningStyle: learningStyle && !/not sure/i.test(learningStyle) ? learningStyle : undefined,
    shownQuestionIds,
    confirmedEmptyBuckets,
    uncertainBuckets,
    raw: answers,
  };
}

interface CourseBlueprint {
  id: string;
  degreeId: string;
  degreeName: string;
  courseName: string;
  requiresScienceStream?: boolean;
  requiresPCM?: boolean;
  requiresPCB?: boolean;
  requiresPCMOrPCB?: boolean;
  requiresMaths?: boolean;
  requiresCoreMaths?: boolean;
  recommendsMaths?: boolean;
  interestKeys: string[];
  abilityKeys: string[];
  skillKeys: string[];
  goalKeys: string[];
  examKeys: string[];
  lowFeeFriendly: boolean;
  abroadFriendly: boolean;
  prereqText: string;
}

const CLASS12_COURSE_BLUEPRINTS: CourseBlueprint[] = [
  {
    id: "c12_btech_cs",
    degreeId: "engineering",
    degreeName: "Engineering",
    courseName: "B.Tech / B.E. (CSE, AI/Data, ECE & Core)",
    requiresPCM: true,
    requiresMaths: true,
    requiresCoreMaths: true,
    interestKeys: ["software", "coding", "engineering", "machines"],
    abilityKeys: ["mathematics", "physics, chemistry"],
    skillKeys: ["coding", "analytical"],
    goalKeys: ["b.tech", "building technical", "structured professional degree"],
    examKeys: ["JEE Main", "BITSAT", "State Engineering CETs"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Class 12 Physics, Chemistry & Core Mathematics (041) (Applied Maths 241 is not accepted for JoSAA IIT/NIT B.Tech)",
  },
  {
    id: "c12_bca_bsc_cs",
    degreeId: "computer_applications",
    degreeName: "Computer Applications",
    courseName: "BCA / B.Sc Computer Science & IT",
    recommendsMaths: true,
    interestKeys: ["software", "coding", "ai & technology"],
    abilityKeys: ["mathematics", "physics", "practical", "accountancy"],
    skillKeys: ["coding", "analytical", "digital"],
    goalKeys: ["bca", "building technical", "applied skill-oriented", "it, software"],
    examKeys: ["CUET", "University / State BCA Entrance"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Open across Class 12 streams for AICTE-approved BCA (bridge maths where needed); B.Sc (Hons) CS requires Mathematics",
  },
  {
    id: "c12_mbbs_bds",
    degreeId: "medicine_healthcare",
    degreeName: "Medicine and Healthcare",
    courseName: "MBBS / BDS / AYUSH (Clinical Medicine)",
    requiresPCB: true,
    interestKeys: ["medicine", "healthcare"],
    abilityKeys: ["biology"],
    skillKeys: ["lab work", "communication"],
    goalKeys: ["mbbs", "helping people directly", "structured professional degree"],
    examKeys: ["NEET UG"],
    lowFeeFriendly: true,
    abroadFriendly: false,
    prereqText: "Class 12 Physics, Chemistry, Biology (with practicals) & English (50% PCB UR / 40% OBC-SC-ST) + NEET UG",
  },
  {
    id: "c12_bpharm",
    degreeId: "medicine_healthcare",
    degreeName: "Medicine and Healthcare",
    courseName: "B.Pharm (Bachelor of Pharmacy)",
    requiresPCMOrPCB: true,
    interestKeys: ["medicine", "healthcare", "life sciences", "core sciences"],
    abilityKeys: ["biology", "physics, chemistry", "mathematics"],
    skillKeys: ["lab work", "analytical", "communication"],
    goalKeys: ["pharmacy / nursing", "helping people directly", "healthcare"],
    examKeys: ["CUET", "State Pharmacy CETs", "NEET UG (select institutes)"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Class 12 Physics & Chemistry with Biology or Mathematics (PCB / PCM / PCMB per PCI rules)",
  },
  {
    id: "c12_allied_health",
    degreeId: "medicine_healthcare",
    degreeName: "Medicine and Healthcare",
    courseName: "B.Sc Nursing / BPT / Allied Health Sciences",
    requiresPCB: true,
    interestKeys: ["medicine", "healthcare", "life sciences"],
    abilityKeys: ["biology", "physics, chemistry"],
    skillKeys: ["lab work", "communication"],
    goalKeys: ["pharmacy / nursing", "helping people directly", "healthcare"],
    examKeys: ["NEET UG", "CUET", "State Allied Health / Nursing CETs"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Class 12 Physics, Chemistry & Biology (PCB / PCMB) + English",
  },
  {
    id: "c12_bsc_biotech",
    degreeId: "science",
    degreeName: "Science",
    courseName: "B.Sc Biotechnology / Life Sciences / Microbiology",
    requiresPCB: true,
    interestKeys: ["medicine", "life sciences", "core sciences"],
    abilityKeys: ["biology", "physics, chemistry"],
    skillKeys: ["lab work", "analytical"],
    goalKeys: ["pharmacy / nursing", "b.sc honours", "flexible 3–4 year"],
    examKeys: ["CUET", "University Entrance / Merit"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Class 12 Science with Biology (PCB / PCMB)",
  },
  {
    id: "c12_bsc_quant",
    degreeId: "science",
    degreeName: "Science",
    courseName: "B.Sc Honours (Mathematics / Statistics / Physics / Data)",
    requiresMaths: true,
    interestKeys: ["engineering", "core sciences", "software"],
    abilityKeys: ["mathematics", "physics, chemistry"],
    skillKeys: ["analytical", "coding"],
    goalKeys: ["b.sc honours", "bca", "flexible 3–4 year"],
    examKeys: ["CUET", "IISER IAT / NEST (Research)"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Class 12 Core/Applied Mathematics (Statistics & Math Hons open across streams via CUET; Physics Hons requires PCM)",
  },
  {
    id: "c12_commerce_prof",
    degreeId: "commerce_finance",
    degreeName: "Commerce and Finance",
    courseName: "B.Com (Honours / General) + CA / CS / CMA",
    interestKeys: ["finance", "accounting", "markets", "business"],
    abilityKeys: ["accountancy", "mathematics"],
    skillKeys: ["analytical", "working with numbers", "spreadsheets"],
    goalKeys: ["ca / cs / cma", "b.com", "structured professional stability"],
    examKeys: ["CUET", "CA Foundation", "CS (CSEET) / CMA Foundation"],
    lowFeeFriendly: true,
    abroadFriendly: false,
    prereqText: "Open across streams for B.Com/CA/CS/CMA; DU B.Com (Hons) accepts Accountancy or Maths/Applied Maths",
  },
  {
    id: "c12_econ_quant",
    degreeId: "commerce_finance",
    degreeName: "Commerce and Finance",
    courseName: "BA / B.Sc Economics Honours & Quantitative Finance",
    requiresMaths: true,
    interestKeys: ["finance", "markets & economics", "business"],
    abilityKeys: ["mathematics", "accountancy, economics"],
    skillKeys: ["analytical", "working with numbers"],
    goalKeys: ["ba economics", "ca / cs / cma", "flexible 3–4 year"],
    examKeys: ["CUET", "University Economics Entrances"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Class 12 Core or Applied Mathematics (mandated by DU & leading Economics Hons programs)",
  },
  {
    id: "c12_bba_ipm",
    degreeId: "business_management",
    degreeName: "Business and Management",
    courseName: "BBA / BMS / Integrated MBA (IPM)",
    interestKeys: ["business", "management", "entrepreneurship", "finance"],
    abilityKeys: ["accountancy", "languages, humanities", "mathematics", "practical"],
    skillKeys: ["organizing", "leadership", "communication", "analytical"],
    goalKeys: ["b.com / bba", "applied skill-oriented", "keeping multiple degree doors"],
    examKeys: ["CUET", "IPMAT / JIPMAT"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Open to all Class 12 streams for general BBA & IPMAT (DU BMS / BBA FIA mandate Maths or Applied Maths)",
  },
  {
    id: "c12_law_integrated",
    degreeId: "law",
    degreeName: "Law",
    courseName: "5-Year Integrated Law (BA LL.B / BBA LL.B)",
    interestKeys: ["law", "public policy", "civil services", "business"],
    abilityKeys: ["languages, humanities", "accountancy"],
    skillKeys: ["communication", "writing", "debating", "analytical"],
    goalKeys: ["integrated law", "structured professional degree", "structured professional stability"],
    examKeys: ["CLAT / AILET", "CUET"],
    lowFeeFriendly: true,
    abroadFriendly: false,
    prereqText: "Open to all Class 12 streams (CLAT UG: 45% General/OBC/EWS, 40% SC/ST; appearing students eligible)",
  },
  {
    id: "c12_barch",
    degreeId: "design_craft",
    degreeName: "Design and Craft",
    courseName: "B.Arch (Architecture)",
    requiresPCM: true,
    requiresMaths: true,
    requiresCoreMaths: true,
    interestKeys: ["design, architecture", "engineering"],
    abilityKeys: ["design", "mathematics", "physics"],
    skillKeys: ["visual design", "sketching", "analytical"],
    goalKeys: ["architecture (b.arch)", "structured professional degree"],
    examKeys: ["NATA / JEE Paper 2"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Class 12 Physics & Core Mathematics + Chemistry/Bio/CS/Vocational (min 45% aggregate per CoA) + NATA / JEE Paper 2",
  },
  {
    id: "c12_bdes_media",
    degreeId: "design_craft",
    degreeName: "Design and Craft",
    courseName: "B.Des / Communication Design / Visual Media",
    interestKeys: ["design", "creative arts", "media"],
    abilityKeys: ["design", "languages, humanities", "practical"],
    skillKeys: ["visual design", "sketching", "communication"],
    goalKeys: ["design / fashion", "creative design", "applied skill-oriented"],
    examKeys: ["NID / NIFT / UCEED", "CUET"],
    lowFeeFriendly: false,
    abroadFriendly: true,
    prereqText: "Open to all Class 12 streams (some IIT UCEED tracks vary; NID/NIFT open to all)",
  },
  {
    id: "c12_ba_honours",
    degreeId: "arts_humanities",
    degreeName: "Arts and Humanities",
    courseName: "BA Honours (Psychology / Pol. Sci / Journalism / Social Sciences)",
    interestKeys: ["psychology", "law, public policy", "journalism", "helping people"],
    abilityKeys: ["languages, humanities", "biology"],
    skillKeys: ["communication", "writing", "organizing"],
    goalKeys: ["b.sc honours", "keeping multiple degree doors", "flexible 3–4 year", "helping people"],
    examKeys: ["CUET"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Open to all Class 12 streams (CUET domain rules vary by university)",
  },
  {
    id: "c12_agri_env",
    degreeId: "agriculture_environment",
    degreeName: "Agriculture and Environment",
    courseName: "B.Sc Agriculture / Environmental & Food Sciences",
    requiresScienceStream: true,
    interestKeys: ["life sciences", "core sciences", "applied trades"],
    abilityKeys: ["biology", "physics, chemistry"],
    skillKeys: ["lab work", "hands-on"],
    goalKeys: ["b.sc honours", "agriculture"],
    examKeys: ["ICAR / CUET", "State Agri CETs"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Class 12 Science (PCB / PCM / PCMB or Agriculture stream)",
  },
  {
    id: "c12_education_bed",
    degreeId: "education",
    degreeName: "Education",
    courseName: "4-Year Integrated B.A./B.Sc B.Ed (ITEP) & Teaching",
    interestKeys: ["psychology, education", "helping people"],
    abilityKeys: ["languages, humanities", "mathematics", "biology", "physics"],
    skillKeys: ["communication", "presenting", "organizing"],
    goalKeys: ["helping people directly", "structured professional stability"],
    examKeys: ["NCET (ITEP)", "CUET"],
    lowFeeFriendly: true,
    abroadFriendly: false,
    prereqText: "Open to all Class 12 streams (NCET ITEP: 50% UR / 45% reserved; B.Sc B.Ed requires Science subjects)",
  },
  {
    id: "c12_bvoc_hospitality",
    degreeId: "other_professional",
    degreeName: "Other Professional Programs",
    courseName: "B.Voc / BHM (Hospitality, Aviation, Trades & Applied Degrees)",
    interestKeys: ["applied trades", "hospitality", "business"],
    abilityKeys: ["practical, hands-on", "accountancy", "languages"],
    skillKeys: ["hands-on repair", "organizing", "communication"],
    goalKeys: ["vocational b.voc", "starting practical work", "applied skill-oriented"],
    examKeys: ["CUET", "NCHMCT JEE (Hospitality)", "State Polytechnic / Skill Counselling"],
    lowFeeFriendly: true,
    abroadFriendly: true,
    prereqText: "Open to Vocational and all Class 12 streams",
  },
];

function evaluateEligibility(
  bp: CourseBlueprint,
  profile: AssessmentProfile,
): { status: Class12EligibilityStatus; note: string } {
  const s = profile.streamId ?? "";
  const hasAdditionalMaths =
    s === "science_pcb" &&
    profile.hasMaths === true &&
    (profile.electiveSubjects ?? []).some((e) => /mathematics/i.test(e));
  const isPCM = s === "science_pcm" || s === "science_pcmb" || hasAdditionalMaths;
  const isPCB = s === "science_pcb" || s === "science_pcmb";
  const isScience = isPCM || isPCB;
  const hasMaths = profile.hasMaths;
  const resultsAwaited = profile.marksStatus === "awaited" || profile.marksStatus === "expected";

  if (bp.requiresPCM && !isPCM) {
    return {
      status: "Prerequisite Missing",
      note: "Requires Class 12 Physics, Chemistry, and Mathematics (PCM / PCMB).",
    };
  }
  if (bp.requiresPCB && !isPCB) {
    return {
      status: "Prerequisite Missing",
      note: "Requires Class 12 Physics, Chemistry, and Biology (PCB / PCMB).",
    };
  }
  if (bp.requiresPCMOrPCB && !isPCM && !isPCB) {
    return {
      status: "Prerequisite Missing",
      note: "Requires Class 12 Physics & Chemistry with Biology or Mathematics (PCB / PCM / PCMB per PCI rules).",
    };
  }
  if (
    bp.requiresScienceStream &&
    !isScience &&
    !(bp.degreeId === "agriculture_environment" && /agriculture/i.test(profile.vocationalDomain ?? ""))
  ) {
    return {
      status: "Prerequisite Missing",
      note: "Requires a Class 12 Science subject combination (or recognized Agriculture vocational stream).",
    };
  }
  if (bp.requiresMaths && hasMaths === false) {
    return {
      status: "Prerequisite Missing",
      note: "Requires Class 12 Mathematics (Core or Applied). Consider non-Maths alternatives unless taking a recognized bridge exam.",
    };
  }
  if (bp.requiresCoreMaths && profile.mathsLevel === "applied") {
    return {
      status: "Conditionally Eligible",
      note: "JoSAA/IITs/NITs and CoA B.Arch verification generally require Core Mathematics (041); CBSE Applied Mathematics (241) is geared toward Commerce/Economics. Verify private/state university rules.",
    };
  }
  if (bp.id === "c12_bsc_quant" && !isScience && hasMaths === true) {
    return {
      status: "Conditionally Eligible",
      note: "Eligible for B.Sc (Hons) Mathematics / Statistics / Data Science (DU CUET accepts Core or Applied Maths across streams); B.Sc Physics/Chemistry tracks require Science (PCM/PCB).",
    };
  }
  if (bp.recommendsMaths && hasMaths === false) {
    return {
      status: "Conditionally Eligible",
      note: "Eligible at many universities (including AICTE-approved BCA with bridge courses) without Class 12 Maths; B.Sc (Hons) CS at select universities like DU mandates Mathematics.",
    };
  }
  if (bp.id === "c12_commerce_prof" && hasMaths === false && s !== "commerce") {
    return {
      status: "Conditionally Eligible",
      note: "Eligible for B.Com General, CA Foundation, CS (CSEET) & CMA across streams; select B.Com (Hons) programs (such as DU) mandate Accountancy or Mathematics.",
    };
  }
  if (profile.academicBand === "below_55") {
    return {
      status: "Conditionally Eligible",
      note: "Meets subject stream, though scores below 55% can restrict competitive national cutoffs (e.g., 50% UR norm for B.Pharm/NEET/NCET or 45% for CLAT/B.Arch). Verify category-wise rules on official portals.",
    };
  }
  if (resultsAwaited) {
    return {
      status: "Provisional (Results Awaited)",
      note: "Subject prerequisites satisfied; final admission depends on declared Class 12 board marks and entrance scores.",
    };
  }
  if (bp.id === "c12_commerce_prof" && hasMaths === false && s === "commerce") {
    return {
      status: "Eligible",
      note: "Accountancy keeps B.Com (Hons via DU Combination II), B.Com General, CA Foundation, CS & CMA open without Maths.",
    };
  }
  if (bp.id === "c12_bba_ipm" && hasMaths === false) {
    return {
      status: "Eligible",
      note: "General BBA & IPMAT/JIPMAT are open to all streams without Maths (note: DU BMS / BBA FIA require Class 12 Mathematics).",
    };
  }
  return {
    status: "Eligible",
    note: "All subject and stream prerequisites met. Confirm college-specific cutoffs on official admission portals.",
  };
}

function anyKeywordHit(values: string[], keywords: string[]): boolean {
  const hay = values.map((v) => normalise(v)).join(" | ");
  if (!hay) return false;
  return keywords.some((kw) => hay.includes(normalise(kw)));
}

function countKeywordHits(values: string[], keywords: string[]): number {
  const hay = values.map((v) => normalise(v)).join(" | ");
  if (!hay) return 0;
  return keywords.filter((kw) => hay.includes(normalise(kw))).length;
}

function isDifficultSubjectFriction(bp: CourseBlueprint, difficult?: string): boolean {
  if (!difficult || /none/i.test(difficult)) return false;
  const d = difficult.toLowerCase();
  if (/mathematics/.test(d) && (bp.requiresMaths || bp.id === "c12_btech_cs" || bp.id === "c12_econ_quant" || bp.id === "c12_bsc_quant")) {
    return true;
  }
  if (/physics or chemistry/.test(d) && (bp.requiresPCM || bp.requiresPCB)) return true;
  if (/biology/.test(d) && bp.requiresPCB) return true;
  if (/accountancy/.test(d) && (bp.id === "c12_commerce_prof" || bp.id === "c12_econ_quant")) return true;
  if (/theory writing/.test(d) && (bp.id === "c12_law_integrated" || bp.id === "c12_ba_honours")) return true;
  return false;
}

function computeClass12Confidence(profile: AssessmentProfile): ConfidenceAssessment {
  const reasons: string[] = [];
  const improvementTips: string[] = [];

  const noInterests = profile.interests.length === 0;
  const noSkills = profile.skills.length === 0;
  const isUndecided = profile.careerClarity === "undecided" || profile.careerClarity === "broad_interest";
  const isMixedPerformance = /mixed or struggling/i.test(profile.strongestSubject ?? "");
  const hasMarksPending = profile.marksStatus === "awaited" || profile.academicBand === "unknown";

  if (noInterests) {
    reasons.push("Broad interest areas were marked as 'Not sure yet'.");
    improvementTips.push("Pick 1–3 domains you enjoy exploring to narrow degree comparisons.");
  }
  if (noSkills) {
    reasons.push("Practical self-reported skills were marked 'None yet'.");
    improvementTips.push("Note everyday analytical, communication, digital, or creative activities you do comfortably.");
  }
  if (isUndecided) {
    reasons.push("Post-12th career target is intentionally kept open for degree discovery.");
    improvementTips.push("Compare the Primary Fit and Parallel Option degree cards below before entrance deadlines close.");
  }
  if (isMixedPerformance) {
    reasons.push("Current school exam performance was reported as mixed/struggling across subjects.");
    improvementTips.push("Prioritize stabilizing board marks alongside realistic backup degrees.");
  }
  if (hasMarksPending) {
    reasons.push("Board marks are not yet declared; eligibility statuses remain provisional.");
    improvementTips.push("Re-verify cutoff eligibility once final Class 12 marks are published.");
  }

  let level: ConfidenceLevel = "High Confidence";
  if ((noInterests && (isUndecided || noSkills)) || (isUndecided && isMixedPerformance)) {
    level = "Exploratory";
  } else if (noInterests || noSkills || isUndecided || isMixedPerformance || hasMarksPending) {
    level = "Medium Confidence";
  } else {
    reasons.push("Subject stream, Maths status, interests, skills, and exam goals provide coherent Class 12 evidence.");
    improvementTips.push("Shortlist 3 target colleges and 2 backup courses and verify deadlines on official portals.");
  }

  return { level, reasons, improvementTips };
}

function buildInterestVsAbilityNote(profile: AssessmentProfile): string {
  const difficult = profile.difficultSubject ?? "";
  const interests = profile.interests;
  const hasMaths = profile.hasMaths;

  if (
    hasMaths === false &&
    interests.some((i) => /software|coding|engineering|finance, accounting, markets & economics/i.test(i))
  ) {
    return "Interest vs. Subject Check: You expressed strong interest in technology or quantitative finance, while Class 12 Mathematics is not in your subjects. We prioritized eligible non-Maths routes (such as BCA/IT, B.Com, BBA, or Design) alongside clear Maths prerequisite flags.";
  }
  if (
    /mathematics/i.test(difficult) &&
    interests.some((i) => /software|engineering|finance/i.test(i))
  ) {
    return "Interest vs. Ability Note: Your interests lean quantitative/technical, while Maths currently pulls your marks down. Consider applied tracks (BCA, BBA, Design, or Product roles) in parallel with heavy-Maths degrees so admission pressure stays balanced.";
  }
  if (
    /physics or chemistry/i.test(difficult) &&
    interests.some((i) => /medicine|engineering/i.test(i))
  ) {
    return "Interest vs. Ability Note: Physics/Chemistry is flagged as your toughest area while targeting competitive STEM/Medical fields. Pair JEE/NEET prep with CUET and allied degree backups that lean more on your strongest area.";
  }
  if (profile.abilitySignals?.length && interests.length) {
    return `Clear Separation Maintained: Your strongest academic ability (${profile.abilitySignals[0]}) is balanced independently alongside your personal interests (${interests.slice(0, 2).join(", ")}) and practical skills so strong school marks in one subject never trap you—and unassessed interest never hides subject gaps.`;
  }
  return "Your academic performance, personal interests, and practical skills were evaluated separately so recommendations reflect both what you enjoy and where your Class 12 subjects qualify you.";
}

const DESTINATION_LABELS: Record<NonNullable<AssessmentProfile["studyDestination"]>, string> = {
  india_govt: "India (Government / Merit Colleges)",
  india_flexible: "India (Government & Private)",
  abroad: "Study Abroad after 12th",
  open_both: "India or Abroad (Scholarship & Fit)",
  local: "Home City / Flexible Degree",
};

const BUDGET_LABELS: Record<NonNullable<AssessmentProfile["annualBudgetTier"]>, string> = {
  under_2l: "Up to ₹2 Lakhs/year",
  "2_to_5l": "₹2–5 Lakhs/year",
  "5_to_12l": "₹5–12 Lakhs/year",
  above_12l: "Above ₹12 Lakhs/year",
  unsure: "Scholarship & Budget-Safe Guidance",
};

const CLARITY_LABELS: Record<NonNullable<AssessmentProfile["careerClarity"]>, string> = {
  very_clear: "Clear Target",
  comparing: "Comparing 2–3 Options",
  broad_interest: "Broad Interest, Career Open",
  undecided: "Undecided / Discovering Degrees",
};

export function deriveClass12Guidance(
  bank: QuestionBank,
  profile: AssessmentProfile,
): StreamGuidance {
  // 1. Evaluate academic eligibility across all 12 degrees
  const eligibilityByDegree = new Map<string, Class12EligibilityEntry>();
  for (const degree of bank.degrees) {
    const matchingBlueprints = CLASS12_COURSE_BLUEPRINTS.filter((bp) => bp.degreeId === degree.id);
    if (!matchingBlueprints.length) {
      eligibilityByDegree.set(degree.id, {
        degreeId: degree.id,
        degreeName: degree.name,
        status: profile.marksStatus === "awaited" ? "Provisional (Results Awaited)" : "Eligible",
        prerequisiteSummary: "General Class 12 pass criteria",
        note: "Verify specific university criteria on official portals.",
      });
      continue;
    }

    const evals = matchingBlueprints.map((bp) => ({ bp, ...evaluateEligibility(bp, profile) }));
    const openEvals = evals.filter((e) => e.status !== "Prerequisite Missing");
    const blockedEvals = evals.filter((e) => e.status === "Prerequisite Missing");

    const best =
      evals.find((e) => e.status === "Eligible") ??
      evals.find((e) => e.status === "Provisional (Results Awaited)") ??
      evals.find((e) => e.status === "Conditionally Eligible") ??
      evals[0];

    let aggStatus = best.status;
    let aggNote = best.note;

    if (degree.id === "medicine_healthcare" && openEvals.length > 0 && blockedEvals.length > 0) {
      aggStatus = "Conditionally Eligible";
      aggNote =
        "Eligible for B.Pharm (PCI accepts both PCM and PCB); MBBS, BDS, B.Sc Nursing & Allied Health require Biology (PCB / PCMB).";
    } else if (degree.id === "design_craft" && openEvals.length > 0 && blockedEvals.length > 0) {
      aggStatus = "Conditionally Eligible";
      aggNote =
        "Eligible for B.Des / Visual Media (NID, NIFT, UCEED open across streams); B.Arch requires Physics, Chemistry & Core Mathematics (NATA / JEE Paper 2).";
    }

    eligibilityByDegree.set(degree.id, {
      degreeId: degree.id,
      degreeName: degree.name,
      status: aggStatus,
      prerequisiteSummary: best.bp.prereqText,
      note: aggNote,
    });
  }

  // 2. Score each concrete UG course pathway across 5 transparent dimensions (100 points)
  const isUndecided =
    profile.careerClarity === "undecided" || profile.careerClarity === "broad_interest";
  const scoredCourses = CLASS12_COURSE_BLUEPRINTS.map((bp) => {
    const elig = evaluateEligibility(bp, profile);
    const isBlocked = elig.status === "Prerequisite Missing";

    // Dimension 1: Interest Fit (0..30)
    const interestHits = countKeywordHits(profile.interests, bp.interestKeys);
    const interestScore = profile.interests.length
      ? Math.min(30, interestHits > 0 ? 18 + interestHits * 6 : 4)
      : 15; // neutral baseline when "Not sure yet"

    // Dimension 2: Academic Ability & Subject Fit (0..30)
    const abilityHit = anyKeywordHit(profile.abilitySignals ?? [], bp.abilityKeys);
    const streamBoost =
      (profile.streamId === "science_pcm" && (bp.requiresPCM || bp.requiresPCMOrPCB || bp.id === "c12_bca_bsc_cs" || bp.id === "c12_bsc_quant")) ||
      (profile.streamId === "science_pcb" && (bp.requiresPCB || bp.requiresPCMOrPCB)) ||
      (profile.streamId === "science_pcmb" && (bp.requiresPCM || bp.requiresPCB || bp.requiresPCMOrPCB)) ||
      (profile.streamId === "commerce" && (bp.degreeId === "commerce_finance" || bp.degreeId === "business_management" || bp.degreeId === "law")) ||
      (profile.streamId === "arts_humanities" && (bp.degreeId === "arts_humanities" || bp.degreeId === "law" || bp.id === "c12_bdes_media")) ||
      (profile.streamId === "vocational" && (bp.degreeId === "other_professional" || bp.id === "c12_bca_bsc_cs" || bp.id === "c12_bba_ipm"))
        ? 10
        : 4;
    let abilityScore = isBlocked ? 0 : Math.min(30, streamBoost + (abilityHit ? 16 : 6));
    const friction = isDifficultSubjectFriction(bp, profile.difficultSubject);
    if (friction && abilityScore > 8) abilityScore -= 6;

    // Dimension 3: Self-Reported Skills & Learning Style (0..15)
    const skillHits = countKeywordHits(profile.skills, bp.skillKeys);
    const styleBonus = profile.learningStyle && anyKeywordHit([profile.learningStyle], bp.skillKeys) ? 3 : 0;
    const skillScore = Math.min(15, (profile.skills.length ? (skillHits > 0 ? 7 + skillHits * 3 : 3) : 6) + styleBonus);

    // Dimension 4: Goal / Clarity / Entrance Fit (0..15)
    const goalHit = anyKeywordHit(profile.goals, bp.goalKeys);
    const examHit = anyKeywordHit(profile.exams, bp.examKeys);
    const practicalScore = isUndecided
      ? 10 + (examHit ? 3 : 0) // Never penalize undecided students
      : Math.min(15, (goalHit ? 10 : 3) + (examHit ? 5 : 0));

    // Dimension 5: Budget & Destination Feasibility (0..10)
    const budgetNeedLow = profile.annualBudgetTier === "under_2l" || profile.annualBudgetTier === "unsure";
    const abroadWant = profile.studyDestination === "abroad" || profile.studyDestination === "open_both";
    let feasibilityScore = 6;
    if (budgetNeedLow) feasibilityScore = bp.lowFeeFriendly ? 10 : 4;
    else if (abroadWant) feasibilityScore = bp.abroadFriendly ? 10 : 5;
    else feasibilityScore = 8;

    const total = isBlocked
      ? Math.min(35, interestScore)
      : Math.min(100, interestScore + abilityScore + skillScore + practicalScore + feasibilityScore);

    const reasons: string[] = [];
    if (interestHits > 0) reasons.push("aligns with your chosen interest areas");
    if (abilityHit) reasons.push(`backed by your academic strength (${profile.strongestSubject})`);
    if (skillHits > 0) reasons.push("uses your practical skills");
    if (goalHit && !isUndecided) reasons.push("matches your active post-12th direction");
    if (budgetNeedLow && bp.lowFeeFriendly) reasons.push("offers strong government/low-fee routes");

    const sampleCareers = bank.jobLibrary
      .filter((j) => j.degree_id === bp.degreeId)
      .slice(0, 2)
      .map((j) => ({ role: j.role, salaryLpa: j.salary_lpa }));

    return {
      bp,
      elig,
      isBlocked,
      friction,
      total,
      breakdown: {
        interest: interestScore,
        ability: abilityScore,
        skills: skillScore,
        practical: practicalScore,
        feasibility: feasibilityScore,
      },
      whyFits: reasons.length
        ? `${bp.courseName} ${reasons.join(", and ")}.`
        : `${bp.courseName} is an eligible pathway for your ${profile.streamLabel ?? "Class 12"} profile.`,
      cautionNote: isBlocked
        ? elig.note
        : friction
          ? `Note: Your flagged difficult area (${profile.difficultSubject}) plays an important role in this track — pair it with a steady backup.`
          : elig.status !== "Eligible"
            ? elig.note
            : undefined,
      sampleCareers,
    };
  });

  // Sort eligible/conditional courses first, never letting Prerequisite Missing enter top recommendations
  const eligibleCourses = scoredCourses
    .filter((c) => !c.isBlocked)
    .sort((a, b) => b.total - a.total || a.bp.courseName.localeCompare(b.bp.courseName));

  // Ensure diverse backup path (at least 1 different degreeId in top 4)
  const chosen: typeof eligibleCourses = [];
  const seenDegrees = new Set<string>();
  for (const item of eligibleCourses) {
    if (chosen.length < 3) {
      chosen.push(item);
      seenDegrees.add(item.bp.degreeId);
    } else if (!seenDegrees.has(item.bp.degreeId) && chosen.length < 5) {
      chosen.push(item);
      seenDegrees.add(item.bp.degreeId);
    }
  }
  for (const item of eligibleCourses) {
    if (chosen.length >= 4) break;
    if (!chosen.some((c) => c.bp.id === item.bp.id)) chosen.push(item);
  }

  const courseRecommendations: Class12CourseRecommendation[] = chosen.map((item, idx) => ({
    id: item.bp.id,
    degreeId: item.bp.degreeId,
    degreeName: item.bp.degreeName,
    courseName: item.bp.courseName,
    tier: idx === 0 ? "Primary Fit" : idx <= 2 ? "Parallel Option" : "Backup Path",
    fitScore: item.total,
    eligibilityStatus: item.elig.status,
    breakdown: item.breakdown,
    whyFits: item.whyFits,
    cautionNote: item.cautionNote,
    requiredExams: item.bp.examKeys,
    sampleCareers: item.sampleCareers,
  }));

  // Populate legacy-compatible top 3 unique degreeDirections so Dashboard / Roadmap / Saved Reports work seamlessly
  const uniqueDegreeCards: StreamGuidance["degreeDirections"] = [];
  const addedDeg = new Set<string>();
  for (const rec of courseRecommendations) {
    if (addedDeg.has(rec.degreeId)) continue;
    addedDeg.add(rec.degreeId);
    uniqueDegreeCards.push({
      degreeId: rec.degreeId,
      degreeName: rec.degreeName,
      reason: `${rec.courseName} (${rec.fitScore}% fit · ${rec.eligibilityStatus}) — ${rec.whyFits}`,
    });
    if (uniqueDegreeCards.length >= 3) break;
  }

  const recommendedExams = unique([
    ...profile.exams,
    ...courseRecommendations.slice(0, 3).flatMap((c) => c.requiredExams),
  ]).slice(0, 6);

  const entranceChecklist = recommendedExams.map((exam) => ({
    exam,
    status: profile.exams.includes(exam) ? "Active / Planned" : "Recommended to Verify",
    relevanceNote: `Relevant to ${courseRecommendations
      .filter((c) => c.requiredExams.includes(exam))
      .map((c) => c.courseName.split(" (")[0])
      .slice(0, 2)
      .join(" & ") || "shortlisted degrees"}. Confirm official dates & criteria.`,
  }));

  const confidence = computeClass12Confidence(profile);
  const interestVsAbilityNote = buildInterestVsAbilityNote(profile);
  const abroadEnabled =
    profile.studyDestination === "abroad" || profile.studyDestination === "open_both";

  const mathsLabel =
    profile.mathsLevel === "core"
      ? "Core Mathematics included"
      : profile.mathsLevel === "applied"
        ? "Applied Mathematics included"
        : profile.hasMaths === false
          ? "No Class 12 Mathematics"
          : "Maths status not specified";

  const marksLabel =
    profile.marksStatus === "declared"
      ? `Declared (${profile.boardStatus?.split("—")[1]?.trim() ?? "recorded"})`
      : profile.marksStatus === "expected"
        ? `Expected (${profile.boardStatus?.split("—")[1]?.trim() ?? "pending final result"})`
        : "Results awaited / provisional";

  const class12Report: Class12AssessmentReport = {
    questionBankVersion: CLASS12_QUESTION_BANK_VERSION,
    profileSummary: {
      streamLabel: profile.streamLabel ?? "Class 12",
      mathsStatus: mathsLabel,
      marksSummary: marksLabel,
      strongestAbility: profile.strongestSubject ?? "Not specified",
      difficultArea: profile.difficultSubject ?? "None reported",
      interests: profile.interests.length ? profile.interests : ["Still exploring"],
      skills: profile.skills.length ? profile.skills : ["Building foundational skills"],
      clarityLabel: profile.careerClarity ? CLARITY_LABELS[profile.careerClarity] : "Exploring",
      destinationLabel: profile.studyDestination
        ? DESTINATION_LABELS[profile.studyDestination]
        : "India",
      budgetLabel: profile.annualBudgetTier
        ? BUDGET_LABELS[profile.annualBudgetTier]
        : "Not decided",
    },
    confidence,
    interestVsAbilityNote,
    eligibilityMatrix: Array.from(eligibilityByDegree.values()),
    courseRecommendations,
    entranceChecklist,
    abroadBridge: abroadEnabled
      ? {
          enabled: true,
          headline: "Undergraduate Study Abroad Pathway Available",
          note:
            profile.annualBudgetTier === "under_2l" || profile.annualBudgetTier === "2_to_5l"
              ? "With a ₹2–5L/year budget, compare low-tuition European public universities or strong scholarship tracks against Indian government colleges inside NAVORA Study Abroad."
              : "Compare 18 verified destinations, tuition ranges, and English test timelines for post-12th undergraduate entry inside NAVORA Study Abroad.",
        }
      : undefined,
  };

  const primaryCourse = courseRecommendations[0];
  const backupCourse = courseRecommendations.find((c) => c.tier === "Backup Path") ?? courseRecommendations[1];

  return {
    headline: isUndecided
      ? `Class 12 Degree Discovery: Compare ${primaryCourse?.courseName.split(" (")[0] ?? "Top Fit"} & Parallel Paths`
      : `Class 12 Pathway: Prioritize ${primaryCourse?.courseName.split(" (")[0] ?? uniqueDegreeCards[0]?.degreeName ?? "Top Fit"}`,
    summary: `Evaluated separately across academic eligibility (${profile.streamLabel ?? "Class 12"} · ${mathsLabel}), personal interests, practical skills, and constraints. Confidence: ${confidence.level}.`,
    mathsGuidance:
      profile.hasMaths === false
        ? "Mathematics is not in your Class 12 subjects, so Engineering (B.Tech), B.Arch, and Maths-mandated Economics Honours are flagged as Prerequisite Missing while non-Maths pathways stay prioritized."
        : profile.mathsLevel === "applied"
          ? "You have Applied Mathematics — verify whether target Engineering/Science programs accept Applied Maths vs Core Maths before submitting forms."
          : undefined,
    class12Report,
    degreeDirections: uniqueDegreeCards,
    exams: recommendedExams,
    nextSteps: [
      primaryCourse
        ? `Compare 3 colleges for ${primaryCourse.courseName} and verify exact subject/board cutoffs on official portals.`
        : "Compare top eligible undergraduate courses and check official college cutoffs.",
      backupCourse
        ? `Keep ${backupCourse.courseName} active as a structured backup alongside primary entrance prep.`
        : "Maintain at least 1 merit/CUET-based backup degree alongside competitive exams.",
      profile.marksStatus === "awaited" || profile.marksStatus === "expected"
        ? "Because final Class 12 marks are awaited, track provisional registration windows without locking into a single score scenario."
        : "Finalize application timelines and discuss tuition & scholarship fit together with your family.",
    ],
  };
}
