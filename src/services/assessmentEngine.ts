import type {
  AnswerValue,
  AssessmentInput,
  AssessmentProfile,
  BankCode,
  ParentGuidance,
  Question,
  QuestionBank,
  StageId,
  StreamGuidance,
  YearStageId,
} from "../types";
import { anyMatch, matches, normalise, unique } from "../lib/text.ts";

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

export interface QuestionSelection {
  stage: StageId;
  streamId?: string;
  yearStage?: YearStageId;
  parentSectionId?: string;
}

export function selectQuestions(bank: QuestionBank, selection: QuestionSelection): Question[] {
  switch (selection.stage) {
    case "eleventh":
      return bank.streams.find((s) => s.id === selection.streamId)?.eleventh_questions ?? [];
    case "twelfth":
      return bank.streams.find((s) => s.id === selection.streamId)?.twelfth_questions ?? [];
    case "graduation":
      return bank.stageTemplates.find((t) => t.id === selection.yearStage)?.questions ?? [];
    case "recent_graduate":
      return bank.stageTemplates.find((t) => t.id === "recent_graduate")?.questions ?? [];
    case "parent":
      return bank.parentSections.find((p) => p.id === selection.parentSectionId)?.questions ?? [];
    default:
      return [];
  }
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

const NON_SIGNAL_PATTERN =
  /^(none yet|not yet|not sure|not sure yet|not decided yet|not started yet|equal in all|struggling in all|all equal|struggling in most|no experience|family decision|marks decided it|did not get first choice|school suggested it|school only offered this|other|other branch|no entrance exam|not going for any exam|not going for any entrance exam|not going for either, other plan|no, just attending classes|just attending classes|just started|doing nothing yet|not yet but planning|no, i do not have maths|not applicable)$/i;

function isSignalValue(value: string): boolean {
  return Boolean(value.trim()) && !NON_SIGNAL_PATTERN.test(value.trim());
}

function isUncertainValue(value: string): boolean {
  return /^(not sure|not sure yet|not decided yet|my child is also confused|no clarity|clarity on my goal|not clear at all)$/i.test(
    value.trim(),
  );
}

function courseDuration(bank: QuestionBank, degreeId?: string, course?: string): number | undefined {
  const degree = bank.degrees.find((d) => d.id === degreeId);
  if (!degree) return undefined;
  const chosen = course ? degree.courses.find((c) => matches(c.name, course)) : undefined;
  return (chosen ?? degree.courses[0])?.duration_years;
}

const SPEC_TO_INTEREST_HINT: Record<string, string[]> = {
  finance: ["Numbers", "Financial analysis", "Stock markets", "Banking"],
  accounting: ["Accounting", "Taxation", "Financial analysis"],
  auditing: ["Auditing", "Accounting", "Taxation"],
  banking: ["Banking", "Numbers", "Financial analysis"],
  investments: ["Stock markets", "Financial analysis"],
  taxation: ["Taxation", "Accounting"],
  ca: ["Accounting", "Auditing", "Taxation"],
  marketing: ["Selling and persuading", "Creating content", "Branding"],
  hr: ["Managing people", "Psychology and counseling"],
  operations: ["Managing operations", "Solving problems"],
  "business analytics": ["Numbers", "Solving problems", "Data and AI"],
  entrepreneurship: ["Starting a business", "Starting a company"],
  startup: ["Starting a business", "Starting a company"],
  "family business": ["Starting a business", "Managing operations"],
  cse: ["Coding", "Building apps and websites", "Software Developer", "Frontend / Backend Developer", "Solving problems"],
  "software or it": ["Software Developer", "Frontend / Backend Developer", "Coding"],
  "software job": ["Software Developer", "Frontend / Backend Developer", "Coding"],
  "ai/ml": ["Data and AI", "Coding", "Research"],
  "data science": ["Data and AI", "Data and statistics", "Coding"],
  "data and ai": ["Data and AI", "Data and statistics", "Coding"],
  "web development": ["Building apps and websites", "UI and design"],
  "app development": ["Building apps and websites", "Coding"],
  cybersecurity: ["Security", "Coding"],
  cloud: ["Coding", "Building apps and websites"],
  testing: ["Coding", "Solving problems"],
  ece: ["Building machines or hardware", "Electronics"],
  eee: ["Building machines or hardware"],
  mechanical: ["Building machines or hardware", "CAD and design"],
  civil: ["Building things", "Spaces and architecture"],
  chemical: ["Lab work", "Applied science in industry"],
  biotech: ["Research", "Lab work", "Applied science in industry"],
  clinical: ["Treating patients", "Surgery"],
  pharmacy: ["Pharma industry", "Lab and diagnostics"],
  nursing: ["Treating patients"],
  physiotherapy: ["Rehab and physiotherapy", "Treating patients"],
  diagnostics: ["Lab and diagnostics", "Lab work"],
  "public health": ["Public health", "Research"],
  "hospital job": ["Treating patients", "Hospital management"],
  statistics: ["Data and statistics", "Data and AI"],
  mathematics: ["Data and statistics", "Research"],
  physics: ["Research", "Technology"],
  chemistry: ["Lab work", "Applied science in industry"],
  "ux and ui": ["Digital design", "User research"],
  graphic: ["Digital design", "Branding"],
  architecture: ["Spaces and architecture"],
  animation: ["Storytelling and animation"],
  fashion: ["Fashion"],
  psychology: ["Psychology and counseling", "Helping people"],
  journalism: ["Writing", "Media and content"],
  "political science": ["Current affairs and civil services", "Speaking and debate"],
  upsc: ["Current affairs and civil services"],
  "corporate law": ["Corporate and contracts", "Negotiation and mediation"],
  "corporate law firm": ["Corporate and contracts", "Negotiation and mediation"],
  "in-house or compliance": ["Corporate and contracts", "Negotiation and mediation"],
  criminal: ["Courtroom advocacy"],
  judiciary: ["Judiciary", "Research and writing"],
  litigation: ["Courtroom advocacy"],
  "intellectual property": ["Corporate and contracts", "Research and writing"],
  "educational technology": ["EdTech", "Curriculum and content creation"],
  agribusiness: ["Agribusiness and startups"],
  environmental: ["Environment and sustainability"],
  hospitality: ["Customer service", "Managing operations"],
  aviation: ["Aviation", "Travel"],
};

function matchesKeywordBoundary(text: string, key: string): boolean {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(text);
}

function inferDomainInterests(
  degree: QuestionBank["degrees"][number] | undefined,
  specialization: string[],
  goals: string[],
): string[] {
  if (!degree) return [];
  const signals = [...specialization, ...goals].filter(isSignalValue);
  if (!signals.length) return [];

  const matchedFromBank = anyMatch(signals, degree.banks.I);
  const hints: string[] = [...matchedFromBank];

  for (const signal of signals) {
    for (const [key, mapped] of Object.entries(SPEC_TO_INTEREST_HINT)) {
      if (matchesKeywordBoundary(signal, key)) {
        for (const item of mapped) {
          hints.push(item);
        }
      }
    }
  }

  return unique(hints).slice(0, 5);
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
  const questions = selectQuestions(bank, input);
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
      "hoursPerWeek" | "device" | "timeline" | "certainty" | "target" | "preparation" | "strongestSubject" | "boardStatus" | "worry",
      string
    >
  > = {};
  let hasMaths: boolean | undefined;
  let uncertainCount = 0;

  const add = (bankCode: BankCode, value: AnswerValue | undefined) => {
    const rawList = toList(value);
    for (const item of rawList) {
      if (isUncertainValue(item)) uncertainCount += 1;
    }
    const list = rawList.filter(isSignalValue);
    if (list.length) buckets[BANK_FIELD[bankCode]].push(...list);
  };

  for (const question of questions) {
    if (question.type === "compound" && question.parts?.length) {
      for (const part of question.parts) {
        const value = input.answers[part.id];
        if (value === undefined) continue;
        if (part.bank) add(part.bank, value);
        const single = first(value);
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
    if (value === undefined) continue;

    const list = toList(value);
    for (const item of list) {
      if (isUncertainValue(item)) uncertainCount += 1;
    }

    if (question.bank) add(question.bank, value);

    const text = question.text.toLowerCase();
    const single = first(value);
    if (!single) continue;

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
      if (isSignalValue(single)) {
        aux.strongestSubject ??= single;
        buckets.skills.push(single);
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
      if (isSignalValue(single)) {
        aux.target ??= single;
        buckets.goals.push(...list.filter(isSignalValue));
        buckets.exams.push(...extractExamFromAnswer(single));
      }
    }
    if (/which subject do you enjoy most|vocational subject/.test(text)) {
      buckets.specialization.push(...list.filter(isSignalValue));
    }
    if (/what do you enjoy most/.test(text)) {
      buckets.interests.push(...list.filter(isSignalValue));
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

  // Stage templates 2nd year through Recent Graduate omit an explicit Bank I question;
  // derive grounded interest signals only from actual declared specialization/goals.
  const hasExplicitInterestQ = questions.some(
    (q) => q.bank === "I" || /what do you enjoy most/.test(q.text.toLowerCase()),
  );
  if (!hasExplicitInterestQ && buckets.interests.length === 0 && degree) {
    buckets.interests.push(
      ...inferDomainInterests(degree, buckets.specialization, buckets.goals),
    );
  }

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
    ...aux,
    raw: input.answers,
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

      // Extra weight when target / goal explicitly names this degree path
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
