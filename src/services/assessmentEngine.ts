import type {
  AnswerValue,
  AssessmentAnswers,
  AssessmentInput,
  AssessmentProfile,
  BankCode,
  ParentGuidance,
  Question,
  QuestionBank,
  SignalBucketName,
  StageId,
  StreamGuidance,
  StreamOptionRecommendation,
  YearStageId,
} from "../types";
import { anyMatch, matches, normalise, unique } from "../lib/text.ts";
import {
  deriveClass12Guidance,
  deriveClass12Profile,
  evaluateClass12Flow,
  isV4Class12Answers,
} from "./class12Assessment.ts";

interface Buckets {
  specialization: string[];
  goals: string[];
  interests: string[];
  skills: string[];
  experience: string[];
  exams: string[];
}

const BANK_FIELD: Record<BankCode, keyof Buckets> = {
  S: "specialization",
  I: "interests",
  K: "skills",
  E: "experience",
  G: "goals",
  X: "exams",
};

const BANK_TO_BUCKET: Record<BankCode, SignalBucketName> = {
  S: "specialization",
  I: "interest",
  K: "skill",
  E: "experience",
  G: "goal",
  X: "exam",
};

export interface QuestionSelection {
  stage: StageId;
  streamId?: string;
  degreeId?: string;
  course?: string;
  yearStage?: YearStageId;
  parentSectionId?: string;
  answers?: AssessmentAnswers;
}

const GRAD_INTEREST_QUESTION: Question = {
  id: "fu_grad_interests",
  text: "Which work areas or topics in your degree interest you most?",
  bank: "I",
  type: "multi_max3",
  extra_options: ["Not sure yet"],
};

const COLLEGE_EXAMS_QUESTION: Question = {
  id: "fu_college_exams",
  text: "Which entrance exam, test, or certification are you preparing for or planning?",
  bank: "X",
  type: "multi",
  extra_options: ["None yet"],
};

export function filterExamOptionsForCourseStage(
  options: string[],
  degreeId?: string,
  course?: string,
  _yearStage?: YearStageId,
): string[] {
  const c = (course ?? "").toLowerCase();
  return options.filter((opt) => {
    const lower = opt.toLowerCase().trim();
    if (degreeId === "business_management" && lower === "ipmat") {
      return c.includes("integrated mba");
    }
    if (degreeId === "other_professional" && lower === "nchmct jee") {
      return !(c.includes("hotel management") || c.includes("culinary"));
    }
    if (degreeId === "medicine_healthcare" && c) {
      if (lower.includes("neet-pg") || lower.includes("usmle")) {
        return c.includes("mbbs") || c.includes("bds") || c.includes("bams");
      }
      if (lower === "gpat") {
        return c.includes("pharm");
      }
    }
    return true;
  });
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

function shouldShowExamFollowUp(answers: AssessmentAnswers | undefined): boolean {
  if (!answers) return false;
  const triggerIds = [
    "fy_q3",
    "sy_q3",
    "ty_q3_goal",
    "fry_q3",
    "fry_q5",
    "finy_q1",
    "finy_q3",
    "rg_q2",
    "rg_q3",
    "rg_q6",
  ];
  const combined = triggerIds.flatMap((id) => toList(answers[id])).join(" | ");
  if (!combined) return false;
  return /m\.?tech|ms abroad|study\b.*abroad|mba|gate|psu|government|upsc|psc|ssc|pg specialization|mca|ca,\s*cma|cfa|banking|m\.?sc|phd|teaching|net\b|tet\b|judiciary|llm|civil services|m\.?des|higher studies|m\.?ed|diploma|usmle|plab|preparing for exams|preparing for entrance|low exam score/i.test(
    combined,
  );
}

const NON_MATH_BRANCH_QUESTION: Question = {
  id: "c10_fu_non_math",
  text: "Since you prefer non-math pathways, which creative, human-centric, or commerce areas appeal to you most?",
  options: [
    "Law and Legal Studies (CLAT / Judiciary)",
    "Psychology, Sociology & Human Behavior",
    "Journalism, Media & Mass Communication",
    "Commerce without Maths (Business & Entrepreneurship)",
    "Design, Visual Arts & Digital Media",
    "Hotel Management & Culinary Arts",
    "Not sure yet — show balanced options",
  ],
  type: "multi_max3",
};

const TECH_BRANCH_QUESTION: Question = {
  id: "c10_fu_tech",
  text: "What area of technology or computing sparks your curiosity?",
  options: [
    "Software development & coding apps/games",
    "Artificial intelligence & smart technologies",
    "Designing user interfaces & digital products",
    "Cybersecurity & ethical technology",
    "Exploring hardware, robotics, or gadgets",
    "Just beginning to explore tech",
  ],
  type: "single",
};

const NDA_BRANCH_QUESTION: Question = {
  id: "pcm_fu_nda",
  text: "For NDA / Defence services, which branch and preparation focus are you prioritizing?",
  options: [
    "Indian Air Force (Flying / Technical)",
    "Indian Navy (Executive / Technical)",
    "Indian Army (Combat Arms / Services)",
    "SSB Interview & physical fitness focus",
    "Balanced preparation with JEE/Boards as backup",
  ],
  type: "single",
};

const ARCH_BRANCH_QUESTION: Question = {
  id: "pcm_fu_arch",
  text: "For Architecture and Design, which entrance examinations and skills are you targeting?",
  options: [
    "NATA (National Aptitude Test in Architecture)",
    "JEE Main Paper 2 (B.Arch / B.Planning)",
    "Drawing, sketching & 3D visualization practice",
    "Design entrance exams (UCEED / NID)",
  ],
  type: "single",
};

const CS_BRANCH_QUESTION: Question = {
  id: "pcm_fu_cs",
  text: "Which areas in Computer Science are you most eager to build projects in?",
  options: [
    "Web and App development",
    "Competitive programming & algorithmic problem solving",
    "Machine learning & data science basics",
    "Game design & graphics programming",
    "Exploring computer science fundamentals first",
  ],
  type: "single",
};

const PCB_ALT_BRANCH_QUESTION: Question = {
  id: "pcb_fu_bio_alt",
  text: "Which allied healthcare, research, or life-science fields interest you alongside or beyond MBBS?",
  options: [
    "Biotechnology, Genetics & Bioinformatics",
    "Biomedical Sciences & Medical Tech",
    "Pharmacy (B.Pharm / Pharm.D)",
    "Psychology & Cognitive Neuroscience",
    "Physiotherapy & Clinical Allied Health",
    "Veterinary Science & Animal Care",
  ],
  type: "single",
};

const COMM_PROF_BRANCH_QUESTION: Question = {
  id: "comm_fu_prof",
  text: "Which professional certification track are you preparing for alongside Class 11–12?",
  options: [
    "CA (Chartered Accountancy) via CA Foundation",
    "CS (Company Secretary) via CSEET",
    "CMA (Cost & Management Accounting)",
    "Global Finance (CFA / ACCA / CFP)",
    "Degree first (B.Com / BBA), professional exams later",
  ],
  type: "single",
};

const ACADEMIC_SUPPORT_BRANCH_QUESTION: Question = {
  id: "fu_academic_support",
  text: "What kind of academic support would help you feel most confident right now?",
  options: [
    "Fundamental concept revision & doubt resolution",
    "Time management & realistic daily study schedule",
    "Stress management & board exam score stabilization",
    "Exploring alternative non-entrance career options",
  ],
  type: "single",
};

const PLACEMENT_BRANCH_QUESTION: Question = {
  id: "fu_placement_readiness",
  text: "For your campus placement and job applications, what is your primary preparation focus?",
  options: [
    "DSA (Data Structures & Algorithms) & technical interview coding",
    "Practical portfolio projects & GitHub showcase",
    "Aptitude tests, group discussions & HR interviews",
    "Internships & freelance industry experience",
    "Full-stack / specialized technology certifications",
  ],
  type: "multi_max3",
};

const STUDY_ABROAD_BRANCH_QUESTION: Question = {
  id: "fu_abroad_milestones",
  text: "For your international university applications, what is your current priority?",
  options: [
    "Standardized exam prep (GRE / GMAT)",
    "English language proficiency (IELTS / TOEFL / PTE)",
    "Target university & country shortlisting",
    "Scholarships, financial aid & education loans",
    "Statement of Purpose (SOP) & Letter of Recommendation (LOR) drafting",
  ],
  type: "multi_max3",
};

const GOVT_EXAMS_BRANCH_QUESTION: Question = {
  id: "fu_govt_exams",
  text: "Which government or public sector examination track are you prioritizing?",
  options: [
    "UPSC Civil Services (IAS / IPS / IFS)",
    "State Public Service Commission (State PSC)",
    "Banking exams (IBPS PO, SBI PO, RBI Grade B)",
    "SSC CGL / Central Government services",
    "PSU recruitment via GATE / Technical exams",
  ],
  type: "single",
};

const PARENT_SUPPORT_BRANCH_QUESTION: Question = {
  id: "p_fu_support_strategy",
  text: "How would you most like to support your child in this decision?",
  options: [
    "Objective career guidance to discover their genuine strengths",
    "Practical roadmap balancing their interest with financial security",
    "Back-up career options with less intense competitive pressure",
    "Clear timeline on entrance exams, coaching, and college fees",
  ],
  type: "single",
};

export function evaluateAssessmentFlow(
  bank: QuestionBank,
  selection: QuestionSelection,
): Question[] {
  const answers = selection.answers ?? {};

  switch (selection.stage) {
    case "tenth": {
      const base = bank.tenthQuestions ?? [];
      const out: Question[] = [];
      for (const q of base) {
        out.push(q);
        if (q.id === "c10_q3") {
          const mPref = first(answers.c10_q3);
          if (mPref && /without heavy maths/i.test(mPref)) {
            out.push(NON_MATH_BRANCH_QUESTION);
          }
        }
        if (q.id === "c10_q4") {
          const act = toList(answers.c10_q4).join(" | ");
          const subj = toList(answers.c10_q1).join(" | ");
          if (/coding|technology|computer/i.test(act) || /computer/i.test(subj)) {
            out.push(TECH_BRANCH_QUESTION);
          }
        }
      }
      return out;
    }

    case "eleventh": {
      const stream = bank.streams.find((s) => s.id === selection.streamId);
      const base = stream?.eleventh_questions ?? [];
      const out: Question[] = [];
      for (const q of base) {
        out.push(q);
        if (q.id.endsWith("_q2")) {
          const goal = first(answers[q.id]) ?? "";
          if (/\bnda\b|defence/i.test(goal)) {
            out.push(NDA_BRANCH_QUESTION);
          } else if (/architecture/i.test(goal)) {
            out.push(ARCH_BRANCH_QUESTION);
          } else if (/cs and coding/i.test(goal)) {
            out.push(CS_BRANCH_QUESTION);
          } else if (/ca,?\s*cs|cma/i.test(goal)) {
            out.push(COMM_PROF_BRANCH_QUESTION);
          } else if (/biotech|research|other medical/i.test(goal)) {
            out.push(PCB_ALT_BRANCH_QUESTION);
          }
        }
        if (q.id.endsWith("_q5")) {
          const strength = first(answers[q.id]) ?? "";
          if (/struggling/i.test(strength)) {
            out.push(ACADEMIC_SUPPORT_BRANCH_QUESTION);
          }
        }
      }
      return out;
    }

    case "twelfth": {
      // Preserve historical v3 flow strictly when evaluating legacy v3 answer records
      const hasLegacyV3Keys = Object.keys(answers).some((k) =>
        /^(pcm|pcb|pcmb|com|arts|voc)12_/.test(k),
      );
      if (hasLegacyV3Keys && !isV4Class12Answers(answers)) {
        const stream = bank.streams.find((s) => s.id === selection.streamId);
        const base = stream?.twelfth_questions ?? [];
        const out: Question[] = [];
        for (const q of base) {
          out.push(q);
          if (q.id.endsWith("_q2")) {
            const goal = first(answers[q.id]) ?? "";
            if (/\bnda\b|defence/i.test(goal)) {
              out.push(NDA_BRANCH_QUESTION);
            } else if (/architecture/i.test(goal)) {
              out.push(ARCH_BRANCH_QUESTION);
            } else if (/cs and coding/i.test(goal)) {
              out.push(CS_BRANCH_QUESTION);
            } else if (/ca,?\s*cs|cma/i.test(goal)) {
              out.push(COMM_PROF_BRANCH_QUESTION);
            } else if (/biotech|research|other medical/i.test(goal)) {
              out.push(PCB_ALT_BRANCH_QUESTION);
            }
          }
          if (q.id.endsWith("_q5")) {
            const strength = first(answers[q.id]) ?? "";
            if (/struggling/i.test(strength)) {
              out.push(ACADEMIC_SUPPORT_BRANCH_QUESTION);
            }
          }
        }
        return out;
      }

      return evaluateClass12Flow(bank, selection.streamId, answers, {
        nda: NDA_BRANCH_QUESTION,
        arch: ARCH_BRANCH_QUESTION,
        cs: CS_BRANCH_QUESTION,
        bioAlt: PCB_ALT_BRANCH_QUESTION,
        commProf: COMM_PROF_BRANCH_QUESTION,
        academicSupport: ACADEMIC_SUPPORT_BRANCH_QUESTION,
      });
    }

    case "parent": {
      const base =
        bank.parentSections.find((p) => p.id === selection.parentSectionId)?.questions ?? [];
      const out: Question[] = [];
      for (const q of base) {
        out.push(q);
        const shouldTriggerSupport =
          (q.id === "p10_q1" ||
            q.id === "p11_q5" ||
            q.id === "p12_q4" ||
            q.id === "pg_q4") &&
          /not sure|confus|pressure|stress|struggling|marks decided|no direction|no guidance|no job offers|wrong stream/i.test(
            first(answers[q.id]) ?? "",
          );
        if (shouldTriggerSupport) {
          out.push(PARENT_SUPPORT_BRANCH_QUESTION);
        }
      }
      return out;
    }

    case "graduation":
    case "recent_graduate": {
      const effectiveYear: YearStageId | undefined =
        selection.stage === "recent_graduate" ? "recent_graduate" : selection.yearStage;
      if (!effectiveYear) return [];
      const template = bank.stageTemplates.find((t) => t.id === effectiveYear);
      if (!template) return [];

      const base = [...template.questions];
      const out: Question[] = [];
      const needsGradInterest = effectiveYear !== "first_year";
      let interestInserted = false;

      const degree = selection.degreeId
        ? bank.degrees.find((d) => d.id === selection.degreeId)
        : undefined;
      const filteredExams = degree
        ? filterExamOptionsForCourseStage(
            degree.banks.X,
            degree.id,
            selection.course,
            effectiveYear,
          )
        : [];
      const needsConditionalExam =
        effectiveYear !== "third_year" &&
        shouldShowExamFollowUp(selection.answers) &&
        (!degree || filteredExams.length > 0);

      // Check for Career Goal follow-ups
      const goalTriggerIds = [
        "fy_q3",
        "sy_q3",
        "ty_q3_goal",
        "fry_q3",
        "fry_q5",
        "finy_q1",
        "finy_q3",
        "rg_q2",
        "rg_q3",
        "rg_q6",
      ];
      const combinedGoal = goalTriggerIds.flatMap((id) => toList(answers[id])).join(" | ").toLowerCase();

      const needsPlacementBranch = /placement|private\s*job|software\s*job|industry\s*role|corporate/i.test(combinedGoal);
      const needsAbroadBranch = /ms abroad|study\b.*abroad|international/i.test(combinedGoal);
      const needsGovtBranch = /government|upsc|psc|ssc|civil services|public sector|banking/i.test(combinedGoal);

      let branchInserted = false;

      for (let i = 0; i < base.length; i += 1) {
        const qItem = base[i];
        const isLastLogistics = i === base.length - 1;

        if (isLastLogistics && needsConditionalExam) {
          out.push(COLLEGE_EXAMS_QUESTION);
        }

        out.push(qItem);

        // Insert specific goal branch follow-up after the goal question
        if (!branchInserted && (qItem.bank === "G" || qItem.id.includes("goal") || qItem.id === "finy_q1" || qItem.id === "rg_q2")) {
          if (needsPlacementBranch) {
            out.push(PLACEMENT_BRANCH_QUESTION);
            branchInserted = true;
          } else if (needsAbroadBranch) {
            out.push(STUDY_ABROAD_BRANCH_QUESTION);
            branchInserted = true;
          } else if (needsGovtBranch) {
            out.push(GOVT_EXAMS_BRANCH_QUESTION);
            branchInserted = true;
          }
        }

        // Insert DEC-02 explicit Bank I interest question right after the Bank K skill question
        if (needsGradInterest && !interestInserted && qItem.bank === "K") {
          out.push(GRAD_INTEREST_QUESTION);
          interestInserted = true;
        }
      }

      if (needsGradInterest && !interestInserted) {
        out.push(GRAD_INTEREST_QUESTION);
      }

      return out;
    }
    default:
      return [];
  }
}

export function selectQuestions(bank: QuestionBank, selection: QuestionSelection): Question[] {
  return evaluateAssessmentFlow(bank, selection);
}

const NON_SIGNAL_PATTERN =
  /^(none yet|not yet|not sure|not sure yet|not sure yet — help me compare all options|not sure yet — show me balanced stream options|still figuring out my learning style|not decided yet|not started yet|equal in all|struggling in all|all equal|struggling in most|no experience|family decision|marks decided it|did not get first choice|school suggested it|school only offered this|other|other branch|no entrance exam|not going for any exam|not going for any entrance exam|not going for either, other plan|no, just attending classes|just attending classes|just started|doing nothing yet|not yet but planning|no, i do not have maths|not applicable)$/i;

function isSignalValue(value: string): boolean {
  return Boolean(value.trim()) && !NON_SIGNAL_PATTERN.test(value.trim());
}

function isUncertainValue(value: string): boolean {
  return /^(not sure|not sure yet|not sure yet — help me compare all options|not sure yet — show me balanced stream options|still figuring out my learning style|not yet|not decided yet|my child is also confused|no clarity|clarity on my goal|not clear at all|somewhat sure)$/i.test(
    value.trim(),
  );
}

function isExplicitEmptyOrUncertainOnly(list: string[]): boolean {
  return list.length > 0 && list.every((item) => !isSignalValue(item));
}

function courseDuration(bank: QuestionBank, degreeId?: string, course?: string): number | undefined {
  const degree = bank.degrees.find((d) => d.id === degreeId);
  if (!degree) return undefined;
  const chosen = course ? degree.courses.find((c) => matches(c.name, course)) : undefined;
  return (chosen ?? degree.courses[0])?.duration_years;
}

function extractStreamReasonSignals(answer: string): { interests: string[]; goals: string[] } {
  const lower = answer.toLowerCase();
  const interests: string[] = [];
  const goals: string[] = [];
  if (/ca\b/.test(lower)) goals.push("CA, CMA or CS");
  if (/upsc|civil/.test(lower)) goals.push("Government jobs (UPSC, State PSC)");
  if (/law/.test(lower)) goals.push("Law (CLAT)");
  if (/business and finance/.test(lower)) interests.push("Financial analysis", "Numbers");
  if (/family business/.test(lower)) goals.push("Own business");
  if (/engineering/.test(lower)) goals.push("Engineering (JEE)");
  if (/medical/.test(lower)) goals.push("Medicine (NEET)");
  if (/creative/.test(lower)) interests.push("Digital design", "Creating content");
  if (/skill-based job/.test(lower)) goals.push("Job in industry");
  return { interests, goals };
}

function extractExamFromAnswer(answer: string): string[] {
  const lower = answer.toLowerCase();
  const exams: string[] = [];
  if (/\bjee\b/.test(lower)) exams.push("JEE Main");
  if (/\bneet\b/.test(lower)) exams.push("NEET UG");
  if (/\bclat\b|ailet/.test(lower)) exams.push("CLAT");
  if (/\bcuet\b/.test(lower)) exams.push("CUET");
  if (/ca foundation|\bca\b/.test(lower)) exams.push("CA Foundation");
  if (/\bnid\b|\bnift\b/.test(lower)) exams.push("NID / NIFT");
  if (/\bnda\b/.test(lower)) exams.push("NDA");
  if (/bitsat/.test(lower)) exams.push("BITSAT");
  if (/\biit|engineering/.test(lower) && exams.length === 0) exams.push("JEE Main");
  if (/\bmbb?s\b/.test(lower) && exams.length === 0) exams.push("NEET UG");
  return exams;
}

export function deriveProfile(bank: QuestionBank, input: AssessmentInput): AssessmentProfile {
  const questions = evaluateAssessmentFlow(bank, input);
  if (
    input.stage === "twelfth" &&
    (isV4Class12Answers(input.answers) ||
      (Boolean(bank.twelfthCoreQuestions?.length) &&
        !Object.keys(input.answers ?? {}).some((k) => /^(pcm|pcb|pcmb|com|arts|voc)12_/.test(k))))
  ) {
    return deriveClass12Profile(bank, input, questions);
  }
  const shownQuestionIds: string[] = [];
  const askedBuckets = new Set<SignalBucketName>();
  const confirmedEmptyBuckets: Partial<Record<SignalBucketName, boolean>> = {};
  const unansweredBuckets: Partial<Record<SignalBucketName, boolean>> = {};
  const uncertainBuckets: Partial<Record<SignalBucketName, boolean>> = {};

  const buckets: Buckets = {
    specialization: [],
    goals: [],
    interests: [],
    skills: [],
    experience: [],
    exams: [],
  };
  const aux: Partial<
    Record<
      | "hoursPerWeek"
      | "device"
      | "timeline"
      | "certainty"
      | "target"
      | "preparation"
      | "strongestSubject"
      | "boardStatus"
      | "worry"
      | "mathsPreference"
      | "learningStyle",
      string
    >
  > = {};
  let hasMaths: boolean | undefined;
  let uncertainCount = 0;

  const processBankEntry = (bankCode: BankCode, value: AnswerValue | undefined) => {
    const bucketKey = BANK_TO_BUCKET[bankCode];
    askedBuckets.add(bucketKey);

    const rawList = toList(value);
    if (rawList.length === 0) {
      unansweredBuckets[bucketKey] = true;
      return;
    }

    let hasUncertainty = false;
    for (const item of rawList) {
      if (isUncertainValue(item)) {
        uncertainCount += 1;
        hasUncertainty = true;
      }
    }
    if (hasUncertainty) {
      uncertainBuckets[bucketKey] = true;
    }

    const signals = rawList.filter(isSignalValue);
    if (signals.length) {
      buckets[BANK_FIELD[bankCode]].push(...signals);
    } else if (isExplicitEmptyOrUncertainOnly(rawList)) {
      confirmedEmptyBuckets[bucketKey] = true;
    }
  };

  for (const question of questions) {
    shownQuestionIds.push(question.id);

    if (question.type === "compound" && question.parts?.length) {
      for (const part of question.parts) {
        shownQuestionIds.push(part.id);
        const value = input.answers[part.id];
        if (part.bank) {
          processBankEntry(part.bank, value);
        }
        if (value === undefined) continue;
        const list = toList(value);
        const single = first(value);
        if (part.id.endsWith("_sure") && list.some(isUncertainValue)) {
          uncertainCount += 1;
          uncertainBuckets.goal = true;
        }
        if (part.id.endsWith("_hours")) aux.hoursPerWeek = single;
        else if (part.id.endsWith("_device")) aux.device = single;
        else if (part.id.endsWith("_timeline") || part.id.endsWith("_window")) aux.timeline = single;
        else if (part.id.endsWith("_sure")) aux.certainty = single;
        else if (part.id === "pg_q1_degree" && single && isSignalValue(single)) {
          buckets.specialization.push(single);
        }
      }
      continue;
    }

    const value = input.answers[question.id];
    if (question.bank) {
      processBankEntry(question.bank, value);
    }
    if (value === undefined) continue;

    const list = toList(value);
    const signals = list.filter(isSignalValue);
    for (const item of list) {
      if (isUncertainValue(item)) uncertainCount += 1;
    }

    const text = question.text.toLowerCase();
    const single = first(value);
    if (!single) continue;

    // Class 10 structured extractors
    if (question.id === "c10_q1") {
      if (signals.length) {
        aux.strongestSubject = signals.join(", ");
        buckets.skills.push(...signals);
      }
      continue;
    }
    if (question.id === "c10_q2") {
      if (signals.length) {
        aux.target ??= signals[0];
        buckets.specialization.push(...signals);
      }
      continue;
    }
    if (question.id === "c10_q3") {
      aux.mathsPreference = single;
      if (/enjoy maths|comfortable enough with maths/i.test(single)) {
        hasMaths = true;
      } else if (/without heavy maths/i.test(single)) {
        hasMaths = false;
      }
      continue;
    }
    if (question.id === "c10_q4") {
      if (signals.length) buckets.interests.push(...signals);
      continue;
    }
    if (question.id === "c10_q5") {
      if (isSignalValue(single)) aux.learningStyle = single;
      continue;
    }
    if (question.id === "c10_q6") {
      if (signals.length) {
        buckets.goals.push(...signals);
        aux.target ??= signals.join(", ");
      }
      continue;
    }

    // Dynamic Follow-up Signal Extraction
    if (question.id === "c10_fu_non_math") {
      hasMaths = false;
      if (signals.length) buckets.interests.push(...signals);
      continue;
    }
    if (question.id === "c10_fu_tech") {
      if (signals.length) {
        buckets.interests.push(...signals);
        buckets.skills.push(...signals);
      }
      continue;
    }
    if (question.id === "pcm_fu_nda") {
      if (signals.length) {
        buckets.goals.push("Defence (NDA)");
        buckets.exams.push("NDA");
      }
      continue;
    }
    if (question.id === "pcm_fu_arch") {
      if (signals.length) {
        buckets.goals.push("Architecture");
        for (const s of signals) {
          if (/nata|jee/i.test(s)) buckets.exams.push(s);
        }
      }
      continue;
    }
    if (question.id === "pcm_fu_cs") {
      if (signals.length) {
        buckets.interests.push(...signals);
        buckets.skills.push(...signals);
      }
      continue;
    }
    if (question.id === "pcb_fu_bio_alt") {
      if (signals.length) {
        buckets.goals.push(...signals);
        buckets.interests.push(...signals);
      }
      continue;
    }
    if (question.id === "comm_fu_prof") {
      if (signals.length) {
        buckets.goals.push(...signals);
        for (const s of signals) {
          if (/ca|cs|cma|cfa/i.test(s)) buckets.exams.push(s);
        }
      }
      continue;
    }
    if (question.id === "fu_academic_support") {
      if (signals.length) aux.worry = signals[0];
      continue;
    }
    if (question.id === "fu_placement_readiness") {
      if (signals.length) {
        buckets.skills.push(...signals);
        buckets.goals.push("Private job / Campus placement");
      }
      continue;
    }
    if (question.id === "fu_abroad_milestones") {
      if (signals.length) {
        buckets.goals.push("Study abroad");
        for (const s of signals) {
          if (/gre|gmat|ielts|toefl|pte/i.test(s)) buckets.exams.push(s);
        }
      }
      continue;
    }
    if (question.id === "fu_govt_exams") {
      if (signals.length) {
        buckets.goals.push("Government jobs");
        buckets.exams.push(...signals);
      }
      continue;
    }
    if (question.id === "p_fu_support_strategy") {
      if (signals.length) aux.worry = signals[0];
      continue;
    }

    if (/do you have maths/.test(text)) {
      if (/yes/i.test(single)) {
        hasMaths = true;
        buckets.skills.push("Maths");
      } else if (/no/i.test(single)) {
        hasMaths = false;
      }
      continue;
    }

    if (/strongest subject|strongest skill|strongest selling point|strongest area/.test(text)) {
      if (signals.length) {
        aux.strongestSubject ??= signals.join(", ");
        buckets.skills.push(...signals);
      }
    }
    if (/preparation|where are you in the process|where are you right now|what are you doing right now|certification or apprenticeship/.test(text)) {
      aux.preparation ??= single;
      buckets.exams.push(...extractExamFromAnswer(single));
      if (/working already|running a business|internship|apprenticeship|doing a certification/i.test(single)) {
        buckets.experience.push(single);
      }
    }
    if (/registered or started preparing for any entrance|started preparing for any entrance/.test(text)) {
      buckets.exams.push(...extractExamFromAnswer(single));
    }
    if (/boards/.test(text)) aux.boardStatus ??= single;
    if (/worry|worries|stopping you|feel you lack/.test(text)) {
      aux.worry ??= single;
      if (/clarity|not sure|no clarity/i.test(single)) uncertainCount += 1;
    }
    if (
      /what do you want after 12th|target after 12th|plan after 12th|which direction are you leaning|decided between jee and neet|aiming for right after|plan after graduation|what do you want in the next 12 months/.test(
        text,
      )
    ) {
      if (signals.length) {
        aux.target ??= signals[0];
        buckets.goals.push(...signals);
        for (const sig of signals) {
          buckets.exams.push(...extractExamFromAnswer(sig));
        }
      }
    }
    if (/which subject do you enjoy most|vocational subject/.test(text)) {
      buckets.specialization.push(...signals);
    }
    if (/what do you enjoy most/.test(text) && !question.bank) {
      buckets.interests.push(...signals);
    } else if (/why did you choose/.test(text)) {
      const extracted = extractStreamReasonSignals(single);
      buckets.interests.push(...extracted.interests);
      buckets.goals.push(...extracted.goals);
    }
  }

  if (!aux.certainty && uncertainCount > 0) {
    aux.certainty = uncertainCount >= 2 ? "Low certainty / exploring" : "Somewhat sure";
  }

  const degree = bank.degrees.find((d) => d.id === input.degreeId);
  const stream = bank.streams.find((s) => s.id === input.streamId);
  const parent = bank.parentSections.find((p) => p.id === input.parentSectionId);
  const yearStage =
    input.stage === "recent_graduate" ? "recent_graduate" : input.yearStage;

  return {
    stage: input.stage,
    stageLabel: bank.stages.find((s) => s.id === input.stage)?.label ?? input.stage,
    streamId: input.streamId,
    streamLabel: stream?.label,
    degreeId: input.degreeId,
    degreeName: degree?.name,
    course: input.course,
    durationYears: input.durationYears ?? courseDuration(bank, input.degreeId, input.course),
    yearStage,
    parentSectionId: input.parentSectionId,
    parentSectionLabel: parent?.label,
    specialization: unique(buckets.specialization),
    goals: unique(buckets.goals),
    interests: unique(buckets.interests),
    skills: unique(buckets.skills),
    experience: unique(buckets.experience),
    exams: unique(buckets.exams),
    hasMaths,
    shownQuestionIds: unique(shownQuestionIds),
    confirmedEmptyBuckets,
    unansweredBuckets,
    uncertainBuckets,
    ...aux,
    raw: input.answers,
  };
}

// =====================================================================
// CLASS 10 STREAM & SUBJECT DISCOVERY GUIDANCE (DEC-08 & P6-TECH-03)
// =====================================================================
function deriveClass10StreamGuidance(bank: QuestionBank, profile: AssessmentProfile): StreamGuidance {
  const q1 = toList(profile.raw["c10_q1"]).filter(isSignalValue);
  const q2 = first(profile.raw["c10_q2"]) ?? "";
  const q3 = first(profile.raw["c10_q3"]) ?? profile.mathsPreference ?? "";
  const q4 = toList(profile.raw["c10_q4"]).filter(isSignalValue);
  const q5 = first(profile.raw["c10_q5"]) ?? profile.learningStyle ?? "";
  const q6 = toList(profile.raw["c10_q6"]).filter(isSignalValue);

  const scores = {
    science: 0,
    commerce: 0,
    arts_humanities: 0,
    vocational: 0,
  };
  const reasons: Record<keyof typeof scores, string[]> = {
    science: [],
    commerce: [],
    arts_humanities: [],
    vocational: [],
  };

  const addScore = (key: keyof typeof scores, pts: number, reason?: string) => {
    scores[key] += pts;
    if (reason) reasons[key].push(reason);
  };

  // c10_q1: Subjects
  for (const subj of q1) {
    if (/mathematics/i.test(subj)) {
      addScore("science", 3, "Mathematics strength supports PCM/PCMB");
      addScore("commerce", 2, "Mathematics keeps quantitative Commerce & Finance tracks open");
    }
    if (/science/i.test(subj)) addScore("science", 4, "Enjoyment in Physics, Chemistry & Biology");
    if (/computer applications/i.test(subj)) {
      addScore("science", 2, "Computer Applications aligns with CS/Engineering");
      addScore("vocational", 3, "Computer Applications / IT fits applied tech tracks");
    }
    if (/social studies/i.test(subj)) {
      addScore("arts_humanities", 4, "Social Studies interest aligns with Humanities, Law & Policy");
      addScore("commerce", 1);
    }
    if (/english or languages/i.test(subj)) {
      addScore("arts_humanities", 3, "Language strengths align with Media, Law & Humanities");
    }
    if (/art, music, or practical/i.test(subj)) {
      addScore("vocational", 3, "Practical & creative subjects align with Design/Applied tracks");
      addScore("arts_humanities", 2, "Creative subjects pair well with Humanities & Fine Arts");
    }
  }

  // c10_q2: Curious stream direction
  if (/^science/i.test(q2)) addScore("science", 5, "Primary curiosity toward Science");
  else if (/^commerce/i.test(q2)) addScore("commerce", 5, "Primary curiosity toward Commerce");
  else if (/^arts and humanities/i.test(q2)) addScore("arts_humanities", 5, "Primary curiosity toward Arts & Humanities");
  else if (/^vocational/i.test(q2)) addScore("vocational", 5, "Primary curiosity toward Vocational & Skill-Based tracks");

  // c10_q3: Maths comfort
  const wantsMaths = /enjoy maths|comfortable enough with maths/i.test(q3);
  const avoidsMaths = /without heavy maths/i.test(q3);
  if (/enjoy maths/i.test(q3)) {
    addScore("science", 3, "Strong Maths comfort supports PCM");
    addScore("commerce", 2);
  } else if (/comfortable enough with maths/i.test(q3)) {
    addScore("commerce", 2);
    addScore("science", 1);
  } else if (avoidsMaths) {
    addScore("arts_humanities", 2, "Strong non-Maths pathways in Law, Psychology & Media");
    addScore("vocational", 2, "Applied skill tracks without heavy theoretical Maths");
  }

  // c10_q4: Activities
  for (const act of q4) {
    if (/logical puzzles|coding/i.test(act)) {
      addScore("science", 3, "Coding & logical problem solving");
      addScore("vocational", 2);
    }
    if (/science experiments|health, nature/i.test(act)) addScore("science", 4, "Lab experiments & life-science curiosity");
    if (/business, money, numbers/i.test(act)) addScore("commerce", 4, "Business, finance & commercial curiosity");
    if (/reading, writing, debating/i.test(act)) addScore("arts_humanities", 4, "Debating, writing & current affairs");
    if (/drawing, visual design/i.test(act)) {
      addScore("vocational", 3, "Visual design & media production");
      addScore("arts_humanities", 2);
    }
    if (/hands-on building/i.test(act)) addScore("vocational", 4, "Hands-on building & applied skills");
    if (/helping, mentoring/i.test(act)) addScore("arts_humanities", 2, "People-centric mentoring & counseling");
  }

  // c10_q5: Learning style
  if (/step-by-step problem solving/i.test(q5)) {
    addScore("science", 2);
    addScore("commerce", 2);
  } else if (/observing, experimenting/i.test(q5)) {
    addScore("science", 3);
  } else if (/reading, expressing ideas/i.test(q5)) {
    addScore("arts_humanities", 3);
  } else if (/creating visual projects/i.test(q5)) {
    addScore("vocational", 3);
  } else if (/hands-on workshops/i.test(q5)) {
    addScore("vocational", 3);
  }

  // c10_q6: Broad career areas
  let wantsBioMedicine = false;
  for (const area of q6) {
    if (/engineering, software/i.test(area)) addScore("science", 4, "Engineering & Software career interest");
    if (/medicine, healthcare/i.test(area)) {
      wantsBioMedicine = true;
      addScore("science", 4, "Medicine & Healthcare career interest (PCB track)");
    }
    if (/finance, accounting, business/i.test(area)) addScore("commerce", 4, "Finance, Business & Entrepreneurship interest");
    if (/law, civil services, journalism, or psychology/i.test(area)) {
      addScore("arts_humanities", 4, "Law, Civil Services, Journalism or Psychology interest");
    }
    if (/design, architecture, animation/i.test(area)) {
      addScore("vocational", 3, "Design & Media interest");
      addScore("arts_humanities", 2);
      if (wantsMaths) addScore("science", 2, "Architecture (B.Arch) requires PCM Maths");
    }
    if (/applied skills, hospitality, aviation/i.test(area)) {
      addScore("vocational", 4, "Hospitality, Aviation, Sports & Social Work interest");
    }
  }

  const orderedStreams = [
    {
      streamId: wantsBioMedicine && !wantsMaths ? "science_pcb" : wantsBioMedicine && wantsMaths ? "science_pcmb" : "science_pcm",
      scoreKey: "science" as const,
      streamName: wantsBioMedicine && !wantsMaths
        ? "Science (PCB — Physics, Chemistry, Biology)"
        : wantsBioMedicine && wantsMaths
          ? "Science (PCMB — Physics, Chemistry, Maths & Biology)"
          : avoidsMaths
            ? "Science (PCB — Medical & Life Sciences focus)"
            : "Science (PCM — Physics, Chemistry, Maths)",
      mathsTrack: avoidsMaths
        ? "PCB keeps Medicine, Pharmacy, Nursing, and Biotechnology open without Class 11–12 Maths."
        : "PCM keeps Engineering, Computer Science, Architecture, and Aviation open; PCB covers Medicine & Life Sciences.",
      defaultReason: "Covers Engineering, Technology, Healthcare, Pure Sciences, and Defense pathways.",
    },
    {
      streamId: "commerce",
      scoreKey: "commerce" as const,
      streamName: "Commerce (Accountancy, Business Studies, Economics)",
      mathsTrack: avoidsMaths
        ? "Commerce without Maths still supports CA, CS, CMA, B.Com, BBA, and Integrated Law."
        : "Commerce with Maths / Applied Maths keeps Economics (Hons), Quantitative Finance, Actuarial Science, and IPMAT open.",
      defaultReason: "Connects business intuition, accounting, finance, management, and entrepreneurship.",
    },
    {
      streamId: "arts_humanities",
      scoreKey: "arts_humanities" as const,
      streamName: "Arts & Humanities (History, Political Science, Psychology, Languages)",
      mathsTrack: "Available cleanly with or without Maths; optional Economics/Psychology combinations adapt well.",
      defaultReason: "Strong foundation for Law (CLAT), Civil Services (UPSC), Journalism, Psychology, Design, and Teaching.",
    },
    {
      streamId: "vocational",
      scoreKey: "vocational" as const,
      streamName: "Vocational & Skill-Based Track (IT, Design, Healthcare, Hospitality)",
      mathsTrack: "Focused on hands-on skill building, early industry readiness, diplomas, BCA/B.Des/BHM pathways without heavy pure Maths.",
      defaultReason: "Ideal for applied technology, visual media, hospitality, culinary, sports, and practical careers.",
    },
  ].sort((a, b) => scores[b.scoreKey] - scores[a.scoreKey]);

  const maxScore = Math.max(...Object.values(scores), 1);
  const topScore = scores[orderedStreams[0].scoreKey];
  const isUncertain =
    /open to more than one|not sure/i.test(q2) ||
    q1.length === 0 ||
    q6.length === 0 ||
    topScore <= 3;

  const streamDirections: StreamOptionRecommendation[] = orderedStreams.map((item, idx) => {
    const s = scores[item.scoreKey];
    const fitLabel =
      idx === 0 && !isUncertain && s >= 6
        ? "Primary Stream to Explore"
        : s >= Math.max(4, maxScore * 0.55)
          ? "Strong Alternative"
          : "Keep in Comparison";
    return {
      streamId: item.streamId,
      streamName: item.streamName,
      fitLabel,
      reason: reasons[item.scoreKey].length
        ? unique(reasons[item.scoreKey]).slice(0, 2).join(" · ")
        : item.defaultReason,
      mathsTrack: item.mathsTrack,
    };
  });

  let mathsGuidance: string;
  if (/enjoy maths/i.test(q3)) {
    mathsGuidance =
      "Keeping Mathematics in Class 11–12 maximizes flexibility: it keeps Engineering (PCM), Architecture, Computer Applications, Economics (Hons), and Quantitative Finance open across both Science and Commerce.";
  } else if (/comfortable enough/i.test(q3)) {
    mathsGuidance =
      "You are comfortable enough to keep Mathematics (or Applied Maths in Commerce). Retaining Maths for 2 more years prevents closing Economics (Hons), IPMAT, or Data-focused degrees prematurely.";
  } else if (avoidsMaths) {
    mathsGuidance =
      "Paths without heavy Class 11–12 Maths are still rich and respected: Science PCB leads to Medicine/Allied Health/Biotech; Commerce without Maths leads to B.Com, BBA, CA/CS, and Law; Humanities & Vocational tracks lead to CLAT, Design, Journalism, Psychology, and Hospitality.";
  } else {
    mathsGuidance =
      "Maths Decision Check: Before dropping Mathematics in Class 11, verify whether any degree you might want (Engineering, B.Arch, Economics Hons, Data Science) lists Class 12 Maths as mandatory.";
  }

  // Link top compatible degree families for exploration (WITHOUT job-role % scoring)
  const degreeIdsByStream: Record<"science" | "commerce" | "arts_humanities" | "vocational", string[]> = {
    science: wantsBioMedicine ? ["medicine_healthcare", "science", "engineering"] : ["engineering", "computer_applications", "science"],
    commerce: ["commerce_finance", "business_management", "law"],
    arts_humanities: ["arts_humanities", "law", "design_craft"],
    vocational: ["other_professional", "design_craft", "computer_applications"],
  };
  const primaryDegreeIds = unique([
    ...degreeIdsByStream[orderedStreams[0].scoreKey],
    ...degreeIdsByStream[orderedStreams[1].scoreKey],
  ]).slice(0, 3);

  const degreeDirections = primaryDegreeIds
    .map((id) => bank.degrees.find((d) => d.id === id))
    .filter((d): d is QuestionBank["degrees"][number] => Boolean(d))
    .map((degree) => ({
      degreeId: degree.id,
      degreeName: degree.name,
      reason: `Degree family worth previewing alongside ${orderedStreams[0].streamName.split(" (")[0]} and ${orderedStreams[1].streamName.split(" (")[0]}.`,
    }));

  const examsByStream: Record<"science" | "commerce" | "arts_humanities" | "vocational", string[]> = {
    science: wantsBioMedicine ? ["NEET UG", "CUET", "State Nursing / Allied CETs"] : ["JEE Main", "CUET", "BITSAT", "NATA"],
    commerce: ["CUET", "CA Foundation", "IPMAT", "CLAT"],
    arts_humanities: ["CUET", "CLAT", "NID / NIFT", "UPSC / State PSC (Post-Grad)"],
    vocational: ["CUET", "State Polytechnic CETs", "NID / NIFT", "NCHMCT JEE"],
  };
  const exams = unique([
    ...examsByStream[orderedStreams[0].scoreKey],
    "CUET",
  ]).slice(0, 5);

  return {
    headline: isUncertain
      ? "Class 10 Stream & Subject Discovery: Compare Top 2–3 Directions"
      : `Class 10 Stream Guidance: Start with ${orderedStreams[0].streamName.split(" (")[0]}`,
    summary: isUncertain
      ? "Your Class 10 answers show you are rightly comparing options before locking in Class 11 subjects. Compare Science, Commerce, Arts/Humanities, and Vocational tracks below alongside the Maths vs Non-Maths guidance before finalizing school registration."
      : `Based on your favorite Class 10 subjects, activities, learning preference, and Maths comfort, ${orderedStreams[0].streamName} stands out first, with ${orderedStreams[1].streamName} as a strong alternative to keep in comparison.`,
    isClass10StreamDiscovery: true,
    streamDirections,
    mathsGuidance,
    degreeDirections,
    exams,
    nextSteps: [
      mathsGuidance,
      `Compare subject syllabi for ${orderedStreams[0].streamName.split(" (")[0]} and ${orderedStreams[1].streamName.split(" (")[0]} with teachers or seniors before Class 11 stream lock-in.`,
      "Review real post-12th degree paths inside NAVORA Career Library and talk through budget/interest fit with your parents.",
    ],
  };
}

const STREAM_PRIOR: Record<string, string[]> = {
  science_pcm: ["engineering", "computer_applications", "science", "design_craft"],
  science_pcb: ["medicine_healthcare", "science", "agriculture_environment"],
  science_pcmb: ["medicine_healthcare", "engineering", "science"],
  commerce: ["commerce_finance", "business_management", "law"],
  arts_humanities: ["arts_humanities", "law", "design_craft", "education", "business_management"],
  vocational: ["other_professional", "computer_applications", "design_craft", "business_management"],
};

const STREAM_EXAMS: Record<string, string[]> = {
  science_pcm: ["JEE Main", "JEE Advanced", "BITSAT", "CUET", "NATA"],
  science_pcb: ["NEET UG", "CUET", "State medical / nursing CETs"],
  science_pcmb: ["NEET UG", "JEE Main", "CUET", "State CETs"],
  commerce: ["CUET", "CA Foundation", "IPMAT", "CLAT"],
  arts_humanities: ["CUET", "CLAT", "NID / NIFT", "IPMAT"],
  vocational: ["State polytechnic CETs", "CUET", "NSDC / Skill certification exams"],
};

const STREAM_DEGREE_SIGNALS: Record<string, string[]> = {
  commerce_finance: [
    "Accountancy", "Numbers and accounts", "Stock markets", "CA, CMA or CS",
    "CA Foundation", "Banking and finance jobs", "Banking exams", "B.Com",
    "Finance", "Taxation", "Accounting", "Numerical",
  ],
  business_management: [
    "Business Studies", "Business and marketing", "BBA or MBA path",
    "Own business", "Family business", "Retail and Business", "Economics",
  ],
  engineering: [
    "Engineering (JEE)", "Yes, going for JEE", "Maths and problem solving",
    "Physics concepts", "B.Tech", "IT and Computer Science",
  ],
  computer_applications: [
    "IT and Computer Science", "Using technology", "Coding",
    "BCA", "Regular degree (B.Sc, BCA, BBA)",
  ],
  medicine_healthcare: [
    "Medicine (NEET)", "Yes, going for NEET", "NEET (MBBS or BDS)",
    "NEET (Pharmacy or Nursing)", "Pharmacy", "Nursing", "Paramedical",
    "Understanding how the body works", "Healthcare and Paramedical", "Biology",
  ],
  science: [
    "Biotechnology", "Biology and life sciences", "Lab work", "Research",
    "Physics", "Chemistry", "Maths", "Mathematics", "Statistics",
  ],
  agriculture_environment: [
    "Agriculture", "Environment", "Forestry",
  ],
  law: [
    "Law (CLAT)", "Law (CLAT or AILET)", "Want to do law", "Yes, CLAT",
    "Political Science", "Speaking and debate", "Current affairs and politics",
  ],
  arts_humanities: [
    "Journalism or media", "Journalism or mass comm", "Psychology",
    "Government jobs (UPSC, State PSC)", "CUET for BA Honours",
    "History", "Sociology", "English", "Reading and writing",
  ],
  design_craft: [
    "Design or fine arts", "Design (NID, NIFT)", "Yes, NID or NIFT",
    "Fine Arts or Music", "Fine Arts", "Creative work", "Creative interest",
  ],
  education: [
    "Teaching", "Helping people",
  ],
  other_professional: [
    "Tourism and Hospitality", "Beauty and Wellness", "Job directly after 12th",
    "Job directly using my vocational skill", "Diploma or ITI",
  ],
};

export function deriveStreamGuidance(bank: QuestionBank, profile: AssessmentProfile): StreamGuidance {
  if (profile.stage === "tenth") {
    return deriveClass10StreamGuidance(bank, profile);
  }
  if (
    profile.stage === "twelfth" &&
    (isV4Class12Answers(profile.raw) ||
      profile.careerClarity !== undefined ||
      profile.mathsLevel !== undefined)
  ) {
    return deriveClass12Guidance(bank, profile);
  }

  const selected = unique([
    ...profile.goals,
    ...profile.interests,
    ...profile.skills,
    ...profile.specialization,
    ...profile.exams,
    profile.target ?? "",
    profile.strongestSubject ?? "",
  ].filter((item) => Boolean(item) && isSignalValue(item)));
  const prior = STREAM_PRIOR[profile.streamId ?? ""] ?? [];

  const ranked = bank.degrees
    .map((degree, index) => {
      const inStreamPrior = prior.includes(degree.id);
      const bankTags = unique([
        ...degree.banks.S,
        ...degree.banks.I,
        ...degree.banks.K,
        ...(inStreamPrior ? degree.banks.G : []),
      ]);
      const directMatched = inStreamPrior ? anyMatch(selected, bankTags) : [];
      const semanticTags = STREAM_DEGREE_SIGNALS[degree.id] ?? [];
      const semanticMatched = semanticTags.filter((tag) =>
        selected.some((sel) => matches(sel, tag) || normalise(sel).includes(normalise(tag))),
      );
      const matched = unique([...semanticMatched, ...directMatched]);

      const priorIdx = prior.indexOf(degree.id);
      const priorBoost = priorIdx >= 0 ? Math.max(2, 7 - priorIdx) : 0;

      const targetSignals = profile.target ? [profile.target] : profile.goals;
      const targetMatch = anyMatch(targetSignals, [...(inStreamPrior ? bankTags : []), ...semanticTags]);
      const targetBoost = targetMatch.length ? 8 : 0;

      const score = matched.length * 3 + targetBoost + priorBoost;
      return { degree, matched, score, index };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 3);

  const directions = ranked.length
    ? ranked
    : bank.degrees.slice(0, 3).map((degree, index) => ({
        degree,
        matched: [] as string[],
        score: 0,
        index,
      }));

  const names = directions.map((entry) => entry.degree.name);
  const exams = unique([...profile.exams, ...(STREAM_EXAMS[profile.streamId ?? ""] ?? [])]).slice(0, 5);
  const isEleventh = profile.stage === "eleventh";

  const mathsNote =
    profile.hasMaths === false
      ? "Since Maths is not in your current Commerce subjects, focus on B.Com, BBA, CA/CMA/CS, and Law pathways that do not mandate Class 12 Mathematics."
      : profile.hasMaths === true
        ? "Having Maths in Commerce keeps high-upside tracks like Economics (Hons), Actuarial Science, IPMAT, and Quantitative Finance open."
        : null;

  const uncertaintyNote =
    selected.length <= 1 || /Low certainty/i.test(profile.certainty ?? "")
      ? " Because some answers marked uncertainty, keep two parallel options open while testing your interest."
      : "";

  return {
    headline: names.length
      ? `${isEleventh ? "Class 11 Focus:" : "Class 12 Direction:"} Explore ${names[0]}`
      : "Start with a structured conversation",
    summary: isEleventh
      ? `You are in Class 11 (${profile.streamLabel ?? "School stream"}), which is the ideal time to strengthen subject fundamentals and test interests across ${names.join(", ")} before Class 12 exam pressure begins.${uncertaintyNote}`
      : `With Class 12 boards and admissions ahead (${profile.streamLabel ?? "School stream"}), your answers point toward ${names.join(", ")}. Lock your primary degree shortlist plus one backup path.${uncertaintyNote}`,
    degreeDirections: directions.map((entry) => ({
      degreeId: entry.degree.id,
      degreeName: entry.degree.name,
      reason: entry.matched.length
        ? `Aligned with your selections: ${entry.matched.slice(0, 3).join(", ")}.`
        : `Core progression pathway from ${profile.streamLabel ?? "your stream"}. Verify specific college eligibility.`,
    })),
    exams,
    nextSteps: isEleventh
      ? [
          `Build weekly depth in ${profile.strongestSubject && profile.strongestSubject !== "Equal in all" ? profile.strongestSubject : "your core Class 11 subjects"} (${profile.hoursPerWeek ?? "3 to 6"} extra hrs/week).`,
          mathsNote ??
            (directions[0]
              ? `Compare 3 courses inside ${directions[0].degree.name} and check Class 12 subject prerequisites early.`
              : "Compare degree options early and note subject prerequisites."),
          "Explore careers inside NAVORA Career Library and talk to one senior or human mentor before coaching lock-in.",
        ]
      : [
          directions[0]
            ? `Finalize 3 target colleges for ${directions[0].degree.name} plus 2 safe backup degrees.`
            : "Shortlist 3 target colleges and 2 backup degree options.",
          exams.length
            ? `Verify registration windows and syllabus overlaps for ${exams.slice(0, 2).join(" and ")}.`
            : "Confirm entrance exam and CUET/merit admission dates on official portals.",
          profile.worry
            ? `Address your primary concern (${profile.worry}) early by scheduling weekly mock reviews alongside board revision.`
            : "Balance weekly board exam revision alongside entrance mock tests.",
        ],
  };
}

export function deriveParentGuidance(bank: QuestionBank, profile: AssessmentProfile): ParentGuidance {
  const section = bank.parentSections.find((p) => p.id === profile.parentSectionId);
  const values = unique(Object.values(profile.raw).flatMap((value) => toList(value)));
  const concerns = values.filter((value) =>
    /not sure|confus|worr|pressure|financial|stress|lost|demotivated|no direction|no guidance|no job offers|no internship|struggling|not studying|wrong stream|poor academic/i.test(
      value,
    ),
  );
  const budget = values.find((value) => /lakh|budget/i.test(value));
  const streamChoice = first(profile.raw["p11_q1"] ?? profile.raw["p12_q1"]);
  const entranceChoice = first(profile.raw["p12_q2"]);
  const childInterest = first(profile.raw["p10_q1"]);
  const expectation = first(
    profile.raw["p10_q2"] ?? profile.raw["p11_q3"] ?? profile.raw["p12_q3"] ?? profile.raw["pg_q2"],
  );
  const degreeChoice = first(profile.raw["pg_q1_degree"]);
  const yearChoice = first(profile.raw["pg_q1_year"]);

  const focus = [section?.focus ?? "Support the next decision without taking it over"];
  if (streamChoice && !/not sure/i.test(streamChoice)) {
    focus.push(`Child's stream: ${streamChoice}${entranceChoice && !/no entrance|not sure/i.test(entranceChoice) ? ` · Preparing for ${entranceChoice}` : ""}.`);
  }
  if (childInterest && !/not sure|confused/i.test(childInterest)) {
    focus.push(`Observed interest area: ${childInterest}.`);
  }
  if (degreeChoice || yearChoice) {
    focus.push(
      `Child's current stage: ${[degreeChoice, yearChoice].filter(Boolean).join(" · ")}.`,
    );
  }
  if (expectation && !/not sure/i.test(expectation)) {
    focus.push(`Primary family goal: ${expectation}.`);
  }
  if (budget) focus.push(`Planned education budget: ${budget}.`);

  const isAfter10th = profile.parentSectionId === "after_10th";
  const is11th = profile.parentSectionId === "in_11th";
  const isGrad = profile.parentSectionId === "in_graduation";

  return {
    headline: section ? `${section.label}: ${section.focus}` : "Parent guidance",
    summary: section
      ? `You are supporting a student in ${section.label.toLowerCase()}${streamChoice ? ` (${streamChoice})` : ""}${degreeChoice ? ` (${degreeChoice}${yearChoice ? `, ${yearChoice}` : ""})` : ""}. Structured exploration together reduces stress and aligns realistic outcomes with your budget.`
      : "The useful next move is to narrow options with your child, not to decide for them.",
    focus,
    warningSigns: concerns.length
      ? concerns.slice(0, 3).map((value) => `Flagged concern: ${value}.`)
      : ["Watch for decisions driven solely by peer pressure, one exam score, or unverified coaching claims."],
    nextSteps: isAfter10th
      ? [
          "Have your child complete the student assessment alongside yours so both perspectives align.",
          "Keep Maths/core options open if your child is undecided between Commerce, Economics, and STEM.",
          "Shortlist 2 streams with affordable coaching and college options inside your budget before enrolling.",
        ]
      : is11th
        ? [
            `Compare real career paths inside ${streamChoice ?? "your child's stream"} instead of relying solely on coaching rank ads.`,
            "Review study habits weekly without adding score comparison pressure at home.",
            "Book a free 15-minute call with a NAVORA human mentor to align college budget and entrance plan.",
          ]
        : isGrad
          ? [
              "Encourage practical proof (internships, projects, portfolios) alongside college marks.",
              "Clarify financial runway and higher-study vs immediate-job timelines openly together.",
              "Schedule a joint 1-on-1 call with a NAVORA human career mentor to review realistic 6-month steps.",
            ]
          : [
              "Ask what your child enjoyed learning this week, not only mock-test scores.",
              `Shortlist 2–3 backup courses alongside ${entranceChoice && !/no entrance|not sure/i.test(entranceChoice) ? entranceChoice : "flagship entrance exams"}.`,
              "Check official college fees, scholarships, and application deadlines together.",
            ],
  };
}
