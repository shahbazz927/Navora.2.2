import type {
  AssessmentProfile,
  CareerRecommendation,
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

/**
 * Deterministic semantic expansion mapping student question options (Banks I, S, G, K)
 * and selected course tracks into canonical role/spec/goal/skill terms used by jobLibrary.
 */
const SIGNAL_EXPANSIONS: Record<string, string[]> = {
  // Commerce & Business Management
  "financial analysis": ["Financial analytics", "Financial Analyst", "Investments", "Investment Analyst", "Stock markets"],
  "business and entrepreneurship": ["Own practice", "MBA", "Finance job", "Entrepreneurship", "Startup"],
  "selling and persuading": ["Marketing", "Sales", "Entrepreneurship", "Business Development", "Brand Manager"],
  "numbers": ["Finance", "Financial Analyst", "Business analytics", "Accounting", "Bank PO"],
  "managing people": ["HR", "Management Trainee", "Operations", "Product Manager", "Leadership"],
  "creating content": ["Marketing", "Digital Marketing", "Brand Manager", "Content Writer"],
  "organizing events": ["Operations", "Marketing", "Supply Chain", "Event management"],
  "solving problems": ["Business analytics", "Operations", "Product Manager", "MBA", "DSA", "Software Developer"],
  "starting a business": ["Entrepreneurship", "Startup", "Own startup", "Family business"],
  "own practice or business": ["Own practice", "Startup", "Entrepreneurship"],
  "government exams": ["Banking jobs", "Government exams", "Government or banking exams", "UPSC", "SSC"],
  "international business": ["MBA", "Corporate job", "Supply Chain", "Business analytics"],

  // Engineering & Computer Applications
  "coding": ["CSE", "IT", "Software Developer", "Frontend / Backend Developer", "Software job", "Web development", "App development"],
  "building machines or hardware": ["Mechanical", "ECE", "EEE", "Embedded Systems", "VLSI", "CAD"],
  "cad and design": ["CAD", "Mechanical", "Civil", "Design Engineer"],
  "data and ai": ["AI/ML", "Data Science", "Data Analyst", "Data Scientist", "Machine Learning"],
  "managing projects": ["Product Manager", "Construction Project Manager", "MBA", "Startup"],
  "starting a company": ["Startup", "Entrepreneur", "Founder"],
  "building apps and websites": ["Web development", "App development", "Software Developer", "Web Developer", "Mobile App Developer"],
  "security": ["Cybersecurity", "Cybersecurity Analyst"],
  "ui and design": ["UI / UX Designer", "UX and UI", "Web development", "App development"],
  "games": ["Gaming and animation", "App development", "Freelance Developer"],
  "it support": ["IT Support", "IT job", "Cloud Support"],
  "starting a tech company": ["Startup", "Freelancing", "Software Developer"],
  "startup or freelancing": ["Startup", "Freelancing"],
  "cybersecurity analyst": ["Cybersecurity"],

  // Medicine & Healthcare
  "treating patients": ["General clinical", "MBBS", "Nursing", "BDS", "BPT", "BAMS", "Hospital job", "Own practice"],
  "pharmacy": ["B.Pharm", "Pharmacist", "Pharma industry"],
  "lab and diagnostics": ["Diagnostics", "BMLT", "Lab Technician", "Clinical Research"],
  "rehab and physiotherapy": ["Rehab", "BPT", "Physiotherapist"],
  "nursing and patient care": ["Nursing", "Hospital job"],
  "diagnostics and lab": ["Diagnostics", "BMLT"],
  "pharma industry": ["Pharma industry", "B.Pharm", "Clinical Research Associate"],
  "hospital management": ["Hospital management", "Healthcare Administrator"],
  "hospital job": ["General clinical", "MBBS Doctor / Junior Resident", "Nurse", "Physiotherapist"],
  "pg specialization": ["MBBS Doctor / Junior Resident", "Specialist Doctor (after PG)", "Dentist (BDS Graduate)"],

  // Science
  "lab work": ["Lab Technician", "Quality Control", "Biotechnology", "Chemistry", "Microbiology", "Research"],
  "applied science in industry": ["Industry job", "Pharma industry", "Quality Control", "Biotechnology", "Data Analyst"],
  "medical or health science": ["Pharma industry", "Biotechnology", "Microbiology", "Quality Control"],
  "technology": ["Data Analyst", "Data Scientist", "Government Scientist"],
  "data and statistics": ["Statistics", "Mathematics", "Data Analyst", "Statistician", "Actuary"],

  // Arts & Humanities
  "current affairs and civil services": ["UPSC", "State PSC", "Civil Services", "SSC", "Political Science", "Public Admin"],
  "writing": ["Content Writer", "Copywriter", "Journalist", "English", "Journalism", "Media and content"],
  "speaking and debate": ["Public Relations", "Journalist", "Teacher", "Political Science", "Public speaking and moots"],
  "social work": ["Social Worker", "NGO", "Sociology", "Social sector"],
  "psychology and counseling": ["Psychologist", "Counselor", "HR Executive", "Psychology"],
  "geography or public administration": ["Public Admin", "Political Science", "UPSC", "State PSC"],
  "economics": ["Civil Services", "Corporate roles", "Researcher", "MBA", "Banking"],
  "research": ["Researcher", "M.Tech", "PhD", "UGC NET", "LLM", "Clinical Research", "Legal Researcher"],

  // Law
  "courtroom advocacy": ["Litigation", "Criminal", "Civil", "AIBE"],
  "corporate and contracts": ["Corporate", "Contracts", "Corporate law firm", "IPR"],
  "research and writing": ["LLM", "Legal Researcher", "Civil services", "Judiciary"],
  "negotiation and mediation": ["Corporate", "Contracts", "In-house", "Litigation"],
  "human rights": ["Constitutional", "Public law", "Civil"],
  "policy": ["Constitutional", "Public law", "Policy Analyst", "Civil services"],
  "intellectual property": ["IPR", "Corporate"],
  "family law": ["Civil", "Litigation"],

  // Design & Craft
  "making things by hand": ["Product and industrial", "Fashion and textile", "Interior"],
  "storytelling and animation": ["Animation and VFX", "Motion Graphics", "Photography and film"],
  "spaces and architecture": ["Interior", "Architect", "Civil"],
  "branding": ["Brand Identity Designer", "Graphic and visual", "UX and UI"],
  "user research": ["UX and UI", "Design Research", "Digital design"],
  "digital design": ["UX and UI", "Graphic and visual", "UI / UX Designer"],

  // Agriculture & Environment
  "farming practice": ["Agronomy", "Horticulture", "Farm Manager", "Agriculture Officer"],
  "environment and sustainability": ["Environmental science", "Environmental Consultant", "Forestry"],
  "forestry and wildlife": ["Forestry", "Indian Forest Service"],
  "agribusiness and startups": ["Agribusiness", "Own farm or agri startup", "NABARD"],
  "government schemes": ["Agriculture Officer", "NABARD", "Government jobs"],

  // Education
  "classroom teaching": ["Primary teaching", "Secondary teaching", "Subject teaching", "Private School Teacher", "Government school teacher"],
  "curriculum and content creation": ["Curriculum Designer", "Content Creator", "EdTech job"],
  "counseling": ["School Counselor", "Special education", "Early childhood"],
  "coaching and tutoring": ["Coaching Institute Educator", "EdTech Executive", "Online Tutor"],
  "educational technology": ["EdTech job", "Curriculum Designer", "EdTech Executive"],
  "school leadership": ["School Principal", "M.Ed Researcher"],

  // Other Professional
  "cooking": ["Culinary arts", "Chef", "Hospitality"],
  "helping communities": ["Social work", "NGO"],
  "managing operations": ["Hotel / Resort Manager", "Airport Operations Executive", "Event Manager"],
  "customer service": ["Hospitality", "Front Office", "Customer service", "Aviation"],
  "travel": ["Tourism and travel", "Travel Consultant", "Aviation"],
  "events": ["Event management", "Event Manager"],
};

const SKILL_EXPANSIONS: Record<string, string[]> = {
  "c, java or python": ["Programming", "Python / R Analysis", "DSA & Problem Solving"],
  "html, css and javascript": ["Programming", "Web development", "Frontend / Backend Developer"],
  "git": ["Git & Portfolio", "Programming"],
  "problem solving": ["DSA & Problem Solving", "Problem solving"],
  "sql": ["SQL / Databases", "SQL"],
  "excel and data": ["Excel", "Excel and data", "Analytics & reporting", "Data analysis"],
  "excel": ["Excel", "Excel and data"],
  "data analysis (excel, python, r)": ["Excel", "Excel and data", "Python / R Analysis", "Programming", "SQL"],
  "data analysis": ["Excel", "Excel and data", "GIS and remote sensing"],
  "communication": ["Communication", "English speaking", "Patient communication", "Classroom communication"],
  "english speaking": ["English speaking", "Communication", "English"],
  "english": ["English", "English speaking", "Communication"],
  "english or a foreign language": ["English speaking", "Communication", "Foreign Language"],
  "legal writing and drafting": ["Legal writing and drafting", "Communication"],
  "research and writing": ["Research and writing", "Research writing", "Writing"],
  "research writing": ["Research writing", "Research and writing"],
  "writing": ["Writing", "Content creation", "Research writing"],
  "digital teaching tools": ["Digital teaching tools", "EdTech"],
  "classroom communication": ["Classroom communication", "Communication"],
  "programming": ["Programming", "DSA & Problem Solving", "Python / R Analysis"],
};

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

  // Roles tagged with "All" or "Public health" or "Hospital management" are open across medical streams
  if (isWildcardSpec(job.spec_tags) || jobSpecs.some((s) => s.includes("public health") || s.includes("hospital management"))) {
    return false;
  }

  const courseExclusive = EXCLUSIVE.filter((tag) => c.includes(tag) || (tag === "bams" && c.includes("ayush")));
  if (!courseExclusive.length) return false;

  const jobExclusive = EXCLUSIVE.filter((tag) => jobHay.includes(tag));
  if (!jobExclusive.length) return false;

  return !jobExclusive.some((tag) => courseExclusive.includes(tag));
}

function byScore(a: CareerRecommendation, b: CareerRecommendation): number {
  if (b.score !== a.score) return b.score - a.score;
  const aSignals = a.relevantInterests.length + a.matchingSkills.length;
  const bSignals = b.relevantInterests.length + b.matchingSkills.length;
  if (bSignals !== aSignals) return bSignals - aSignals;
  return a.job.spec_tags.length !== b.job.spec_tags.length
    ? b.job.spec_tags.length - a.job.spec_tags.length
    : a.job.role.localeCompare(b.job.role);
}

interface RoleSkillBlueprint {
  core: string[];
  supporting: string[];
  whyPrefix: string;
}

function deriveRoleRequiredSkills(
  job: QuestionBank["jobLibrary"][number],
  degreeKeySkills: string[],
): RoleSkillBlueprint {
  const hay = `${job.role} ${job.sector} ${job.spec_tags.join(" ")} ${job.goal_tags.join(" ")}`.toLowerCase();

  if (/content writer|copywriter|journalist|digital content|public relations|translator/.test(hay)) {
    return {
      core: ["Writing", "Content creation", "English speaking", "Research"],
      supporting: ["Communication", "Computer basics"],
      whyPrefix: "Editorial clarity, audience storytelling, and structured research samples drive media and communications hiring.",
    };
  }
  if (/financial analyst|investment analyst|equity research|cfa|actuary|wealth|stock market|financial planner/.test(hay)) {
    return {
      core: ["Excel", "Financial modeling basics", "Accounting basics", "Taxation / Markets"],
      supporting: ["Communication", "Research and valuation"],
      whyPrefix: "Quantitative spreadsheet modeling, accounting ratios, and valuation fluency are checked directly in finance interviews.",
    };
  }
  if (/chartered accountant|cma|acca|tax consultant|gst|tally|company secretary/.test(hay)) {
    return {
      core: ["Accounting basics", "Tally", "GST and taxation", "Excel"],
      supporting: ["Communication", "Auditing standards"],
      whyPrefix: "Practical accounting entries, GST compliance, and Excel reconciliation form daily work in finance and tax practice.",
    };
  }
  if (/bank po|banking/.test(hay)) {
    return {
      core: ["Accounting basics", "Excel", "Communication", "Quantitative aptitude"],
      supporting: ["Banking regulations awareness"],
      whyPrefix: "Quantitative speed, banking domain knowledge, and clear structured communication decide selection rounds.",
    };
  }
  if (/software|developer|frontend|backend|mobile|cloud|devops|cybersecurity|qa/.test(hay)) {
    return {
      core: ["Programming", "DSA & Problem Solving", "SQL / Databases", "Git & Portfolio"],
      supporting: ["Communication", "Excel and data"],
      whyPrefix: "Production coding fluency, problem-solving in DSA, and verifiable GitHub projects separate shortlisted candidates.",
    };
  }
  if (/data analyst|data scientist|machine learning|business intelligence|statistician/.test(hay)) {
    return {
      core: ["Excel and data", "SQL", "Python / R Analysis", "Programming"],
      supporting: ["Communication", "Statistical reasoning"],
      whyPrefix: "Analysts and data roles are screened on SQL querying, Python/Excel data cleaning, and clear insight storytelling.",
    };
  }
  if (/sales executive|business development|pharma sales|medical rep/.test(hay)) {
    return {
      core: ["Sales", "Communication", "English speaking", "Leadership"],
      supporting: ["Excel"],
      whyPrefix: "Consultative selling, pipeline execution, and clear client communication drive sales and BD roles.",
    };
  }
  if (/marketing|brand manager|digital marketing/.test(hay)) {
    return {
      core: ["Social media", "Design basics", "English speaking", "Excel"],
      supporting: ["Communication", "Leadership"],
      whyPrefix: "Campaign execution, digital/brand content craft, and measurable growth experiments drive marketing hiring.",
    };
  }
  if (/hr|recruit|operations|supply chain|management trainee|product manager|business analyst/.test(hay)) {
    return {
      core: ["Excel", "Communication", "Leadership", "Problem solving"],
      supporting: ["English speaking", "Analytics & reporting"],
      whyPrefix: "Cross-functional execution relies on structured Excel analysis, stakeholder communication, and ownership.",
    };
  }
  if (/cad|mechanical|electrical|vlsi|embedded|civil|structural|chemical|biotech/.test(hay)) {
    return {
      core: ["CAD", "Electronics and circuits", "Technical domain tools", "Excel and data"],
      supporting: ["Communication", "Programming"],
      whyPrefix: "Core engineering recruiters look for hands-on CAD/circuit simulation work and verified lab or industrial projects.",
    };
  }
  if (/ui \/ ux|graphic|product \/ industrial|fashion|interior|architect|animat|brand identity|motion|photo/.test(hay)) {
    return {
      core: ["Figma", "Adobe tools", "Sketching", "Portfolio case studies"],
      supporting: ["3D or CAD", "Communication"],
      whyPrefix: "Design roles hire primarily on case-study clarity, tool craft, and visual problem-solving depth.",
    };
  }
  if (/lawyer|advocate|legal|judicial|compliance/.test(hay)) {
    return {
      core: ["Legal writing and drafting", "Legal research", "Public speaking and moots", "Reading case law"],
      supporting: ["English"],
      whyPrefix: "Chambers, law firms, and judiciary prep test precise statutory reading, case research, and drafting.",
    };
  }
  if (/doctor|nurse|physio|pharma|clinical|lab technician|medical|public health|ayush/.test(hay)) {
    return {
      core: ["Clinical skills", "Patient communication", "Lab techniques", "Research and writing"],
      supporting: ["Basic biostatistics"],
      whyPrefix: "Clinical accuracy, diagnostic discipline, and calm patient communication are essential from early postings.",
    };
  }

  return {
    core: degreeKeySkills.slice(0, 4),
    supporting: degreeKeySkills.slice(4, 6),
    whyPrefix: "These core degree competencies appear repeatedly across entry-level job descriptions and mentor reviews.",
  };
}

function recommendedLearningAction(skill: string, jobRole: string, yearStage?: YearStageId): string {
  const stagePrefix =
    yearStage === "first_year" || yearStage === "second_year"
      ? "Use 3–5 hrs/week this semester to"
      : yearStage === "final_year" || yearStage === "recent_graduate"
        ? "Over the next 2–3 weeks, prioritize"
        : "Schedule structured practice to";

  const lower = skill.toLowerCase();
  if (/excel/.test(lower)) {
    return `${stagePrefix} master PivotTables, VLOOKUP/XLOOKUP, and build one clean 3-sheet workbook relevant to ${jobRole}.`;
  }
  if (/financial modeling|valuation/.test(lower)) {
    return `${stagePrefix} build a 3-statement financial model and DCF template for one listed company.`;
  }
  if (/accounting|tally|tax|gst/.test(lower)) {
    return `${stagePrefix} practice journal-to-balance-sheet workflows and GST filing reconciliations using real sample ledgers.`;
  }
  if (/programming|dsa|python|c, java/.test(lower)) {
    return `${stagePrefix} solve 25–30 structured problems and push 1 cleanly documented code repository on GitHub.`;
  }
  if (/sql/.test(lower)) {
    return `${stagePrefix} complete hands-on SQL joins, aggregations, and window-function exercises using public datasets.`;
  }
  if (/git|portfolio/.test(lower)) {
    return `${stagePrefix} publish a clean GitHub or portfolio project with problem statement, screenshots, and outcome metrics.`;
  }
  if (/figma|adobe|cad|sketch/.test(lower)) {
    return `${stagePrefix} create one end-to-end portfolio piece demonstrating process, iterations, and final deliverable.`;
  }
  if (/communication|speaking|leadership|sales/.test(lower)) {
    return `${stagePrefix} practice 3 structured case/interview answers aloud and present one project to a mentor or peer group.`;
  }
  return `${stagePrefix} complete a focused practical exercise or mini-project demonstrating ${skill} for ${jobRole}.`;
}

function buildRoleSkillGaps(
  job: QuestionBank["jobLibrary"][number],
  profile: AssessmentProfile,
  degreeKeySkills: string[],
): { matchingSkills: string[]; missingSkills: string[]; skillsToDevelop: SkillGapItem[] } {
  const blueprint = deriveRoleRequiredSkills(job, degreeKeySkills);
  const allRelevant = unique([...blueprint.core, ...blueprint.supporting]).filter(
    (s) => normalise(s) !== "none yet",
  );
  const expandedUserSignals = expandTerms(
    unique([...profile.skills, ...profile.experience]),
    SKILL_EXPANSIONS,
  );

  const matchingSkills = allRelevant.filter((skill) =>
    expandedUserSignals.some((userSkill) => matches(userSkill, skill) || matches(skill, userSkill)),
  );
  const missingCore = blueprint.core.filter(
    (skill) => !matchingSkills.some((m) => normalise(m) === normalise(skill)),
  );
  const missingSupport = blueprint.supporting.filter(
    (skill) => !matchingSkills.some((m) => normalise(m) === normalise(skill)),
  );
  const missingSkills = unique([...missingCore, ...missingSupport]);

  const skillsToDevelop: SkillGapItem[] = missingSkills.slice(0, 4).map((skill, idx) => {
    const isCore = missingCore.includes(skill);
    const priority: SkillGapPriority =
      isCore && idx < 2 ? "High Priority" : isCore || idx < 3 ? "Medium Priority" : "Low Priority";
    return {
      skill,
      priority,
      currentGap: matchingSkills.length
        ? `Not yet evidenced in your current profile alongside ${matchingSkills.slice(0, 2).join(", ")}.`
        : `Not currently selected in your active skill set for ${job.role}.`,
      whyMatters: `${blueprint.whyPrefix} (${job.role} · ${job.sector}).`,
      recommendedAction: recommendedLearningAction(skill, job.role, profile.yearStage),
      relatedRoles: [job.role],
    };
  });

  return { matchingSkills, missingSkills, skillsToDevelop };
}

function stageScoreAndNote(
  profile: AssessmentProfile,
  jobMinYear: string,
  eligible: boolean,
): { points: number; note: string; suitabilityText: string } {
  const studentStage = profile.yearStage ?? (profile.stage === "recent_graduate" ? "recent_graduate" : undefined);
  const studentPos = yearPosition(studentStage, profile.durationYears);
  const jobPos = yearPosition(jobMinYear as YearStageId, profile.durationYears);

  if (studentPos < 0 || jobPos < 0) {
    return {
      points: 4,
      note: "Exploratory direction from your degree library.",
      suitabilityText: "Matches your degree direction; confirm year prerequisites before applying.",
    };
  }

  const diff = studentPos - jobPos; // >= 0 means eligible

  if (eligible) {
    if (studentStage === "recent_graduate" && jobMinYear === "recent_graduate") {
      return {
        points: 10,
        note: "Open now · tailored for recent graduates.",
        suitabilityText: "Strong stage fit: this role expects graduate-level readiness and is open for immediate applications.",
      };
    }
    if (studentStage === "recent_graduate") {
      return {
        points: 8,
        note: "Open now · entry-level graduate eligibility met.",
        suitabilityText: "Stage ready: you meet all academic prerequisites and can apply directly with proof of skills.",
      };
    }
    if (diff === 0) {
      return {
        points: 10,
        note: "Open at your current stage.",
        suitabilityText: `Optimal timing for ${stageName(studentStage ?? "")}: you have reached the exact entry stage for this role.`,
      };
    }
    return {
      points: 8,
      note: "Open at your current stage.",
      suitabilityText: `Eligible in ${stageName(studentStage ?? "")}: you exceed the minimum ${stageName(jobMinYear)} threshold.`,
    };
  }

  // Not yet eligible (upcoming / future role) measured along actual degree duration
  const stepsAway = jobPos - studentPos;
  if (stepsAway <= 1) {
    return {
      points: 6,
      note: `Opens in your next stage (${stageName(jobMinYear)}) — build skills & internships now.`,
      suitabilityText: `One stage ahead (${stageName(jobMinYear)}): ideal target to prepare skills, projects, and internships for right now.`,
    };
  }
  return {
    points: 2,
    note: `Relevant from ${stageName(jobMinYear)}.`,
    suitabilityText: `Longer-horizon role (opens from ${stageName(jobMinYear)}): focus on foundational skills and early exposure first.`,
  };
}

function categoryForScore(score: number, eligible: boolean): MatchCategory {
  if (eligible && score >= 75) return "Strong Match";
  if (score >= 60) return "Good Match";
  return "Worth Exploring";
}

function aggregatePrioritySkillGaps(
  primaryList: CareerRecommendation[],
): SkillGapItem[] {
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
    .sort(
      (a, b) =>
        b.weight - a.weight ||
        order[a.item.priority] - order[b.item.priority],
    )
    .map((entry) => entry.item);
}

function withNextSteps(profile: AssessmentProfile) {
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

    const gaps = rec.missingSkills.slice(0, 2);
    if (gaps.length) steps.push(`Build ${gaps.join(" and ")} through one structured proof project.`);
    if (profile.exams.length) {
      steps.push(`Track ${profile.exams[0]} eligibility and upcoming deadlines.`);
    }
    return { ...rec, nextSteps: steps };
  };
}

export function recommend(bank: QuestionBank, profile: AssessmentProfile): RecommendationResult {
  const degree = bank.degrees.find((d) => d.id === profile.degreeId);
  if (!degree) throw new Error(`Unknown degree: ${profile.degreeId ?? "none"}`);

  const weights = bank.scoringLogic.weights;
  const jobs = bank.jobLibrary.filter((job) => job.degree_id === degree.id);
  const keySkills = unique(degree.banks.K.filter((skill) => normalise(skill) !== "none yet"));
  const effectiveYearStage =
    profile.yearStage ?? (profile.stage === "recent_graduate" ? "recent_graduate" : undefined);
  const studentPos = yearPosition(effectiveYearStage, profile.durationYears);

  const courseSpecs = courseSpecializationTokens(degree.id, profile.course);
  const expandedGoals = expandTerms(profile.goals);
  const expandedSpecs = expandTerms(unique([...profile.specialization, ...courseSpecs]));
  const expandedInterests = expandTerms(profile.interests);
  const weakEvidence =
    profile.specialization.length === 0 &&
    profile.goals.length === 0 &&
    profile.interests.length === 0;

  const scored = jobs.map((job) => {
    // Goal matching using original tokens first for clean display, plus semantic expansions
    const rawGoalMatched = anyMatch(profile.goals, job.goal_tags);
    const expandedGoalHit =
      rawGoalMatched.length === 0 &&
      anyMatch(expandedGoals, unique([...job.goal_tags, job.role])).length > 0;
    const goalMatched = rawGoalMatched.length
      ? rawGoalMatched
      : expandedGoalHit
        ? profile.goals.slice(0, 1)
        : [];
    const goalPoints = goalMatched.length ? weights.goal_match : 0;

    // Specialization matching (direct, course-aligned, or partial wildcard open-track)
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
      specPoints = weights.specialization_match;
    } else if (wildcardSpec) {
      // Award partial open-track credit only when student declared a real specialization.
      // Never award specialization points for undecided / "Not sure" profiles.
      if (profile.specialization.length > 0) {
        specPoints = Math.round(weights.specialization_match * 0.55);
        specDisplayMatched = ["Open across specializations"];
      } else {
        specPoints = 0;
        specDisplayMatched = [];
      }
    }

    // Interest matching across original and expanded domain signals
    const interestTargetTags = unique([...job.spec_tags, ...job.goal_tags, job.role]);
    const rawInterestMatched = anyMatch(profile.interests, interestTargetTags);
    const semanticInterestMatched = profile.interests.filter((interest) =>
      anyMatch(expandTerms([interest]), interestTargetTags).length > 0,
    );
    const interestMatched = unique([...rawInterestMatched, ...semanticInterestMatched]);
    const interestPoints = Math.min(
      weights.interest_match,
      interestMatched.length ? weights.interest_match : 0,
    );

    const { matchingSkills, missingSkills, skillsToDevelop } = buildRoleSkillGaps(
      job,
      profile,
      keySkills,
    );
    const experienceMatched = profile.experience.filter(
      (entry) => normalise(entry) !== "none yet",
    );

    const jobPos = yearPosition(job.min_year as YearStageId, profile.durationYears);
    const yearEligible = studentPos >= 0 && jobPos >= 0 && studentPos >= jobPos;
    const eligible = yearEligible && !wrongLicense;
    const stageFit = wrongLicense
      ? {
          points: 0,
          note: `Requires a ${job.spec_tags.join(" / ")} license qualification rather than ${profile.course}.`,
          suitabilityText: `Requires a different clinical qualification (${job.spec_tags.join(" / ")}) than your ${profile.course} degree.`,
        }
      : stageScoreAndNote(profile, job.min_year, eligible);

    const STAGE_FIT_MAX = 10;
    const MAX_SCORE =
      weights.goal_match +
      weights.specialization_match +
      weights.interest_match +
      weights.skill_match +
      weights.experience_bonus +
      STAGE_FIT_MAX;

    const contributions: ScoreContribution[] = [
      {
        key: "goal",
        label: "Goal match",
        points: goalPoints,
        max: weights.goal_match,
        matched: goalMatched,
      },
      {
        key: "specialization",
        label: "Specialization match",
        points: specPoints,
        max: weights.specialization_match,
        matched: specDisplayMatched,
      },
      {
        key: "interest",
        label: "Interest match",
        points: interestPoints,
        max: weights.interest_match,
        matched: interestMatched,
      },
      {
        key: "skill",
        label: "Skill readiness",
        points: Math.min(weights.skill_match, matchingSkills.length ? weights.skill_match : 0),
        max: weights.skill_match,
        matched: matchingSkills,
      },
      {
        key: "experience",
        label: "Experience bonus",
        points: experienceMatched.length ? weights.experience_bonus : 0,
        max: weights.experience_bonus,
        matched: experienceMatched,
      },
      {
        key: "stage",
        label: "Education-stage fit",
        points: stageFit.points,
        max: STAGE_FIT_MAX,
        matched: effectiveYearStage && !wrongLicense ? [stageName(effectiveYearStage)] : [],
      },
    ];

    let rawScore = contributions.reduce((sum, entry) => sum + entry.points, 0);
    if (wrongLicense) rawScore = Math.max(0, rawScore - 25);
    if (weakEvidence) rawScore = Math.min(rawScore, 20);
    const scaled = MAX_SCORE > 0 ? Math.round((rawScore / MAX_SCORE) * 100) : 0;
    const score = clamp(scaled, 0, 100);

    const matchCategory = categoryForScore(score, eligible);

    const whyParts: string[] = [];
    if (goalMatched.length) whyParts.push(`aligns with your career goal (${goalMatched.join(", ")})`);
    if (expandedSpecMatched.length) {
      whyParts.push(`matches your specialization (${expandedSpecMatched.join(", ")})`);
    } else if (wildcardSpec) {
      whyParts.push(
        profile.specialization.length > 0
          ? "is open across specializations inside your degree"
          : "is an open-track role inside your degree (no specialization selected yet)",
      );
    }
    if (interestMatched.length) {
      whyParts.push(`fits your domain interests (${interestMatched.slice(0, 2).join(", ")})`);
    }
    const certaintyCaveat =
      weakEvidence || /Low certainty|Not sure/i.test(profile.certainty ?? "")
        ? " Note: Several answers indicated you are still exploring, so refine your goal or specialization to sharpen this ranking."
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
      ...matchingSkills.map((s) => `Active skill: ${s}`),
      ...experienceMatched.slice(0, 2).map((e) => `Practical proof: ${e}`),
      ...expandedSpecMatched.slice(0, 1).map((sp) => `Track alignment: ${sp}`),
    ]);

    const blueprint = deriveRoleRequiredSkills(job, keySkills);
    const missingCoreCount = blueprint.core.filter(
      (skill) => !matchingSkills.some((m) => normalise(m) === normalise(skill)),
    ).length;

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
      missingQualifications.push(`Build core skills: ${missingSkills.slice(0, 3).join(", ")}`);
    }

    const readinessSummary = wrongLicense
      ? `Not eligible from ${profile.course}: requires a dedicated ${job.spec_tags.join(" / ")} clinical qualification.`
      : !eligible
        ? `Strong career alignment (${score}%), but not immediately open yet — opens from ${stageName(job.min_year)} while you are in ${stageName(effectiveYearStage ?? "an earlier stage")}.${missingSkills.length ? ` Build ${missingSkills.slice(0, 2).join(" and ")} in the meantime.` : ""}`
        : missingCoreCount === 0
          ? "Education stage and core role skills are covered; focus on applications and interview proof. Fit % reflects profile alignment, not guaranteed hiring."
          : `You meet the ${stageName(effectiveYearStage ?? "")} education stage requirement. Complete proof in ${missingSkills.slice(0, 2).join(" and ")} to become application-ready.`;

    const futurePotentialNote = wrongLicense
      ? `Better suited only if you pursue an accredited ${job.spec_tags.join(" / ")} qualification.`
      : !eligible
        ? `${score >= 75 ? "High" : "Solid"} future career target once you reach ${stageName(job.min_year)}${missingSkills.length ? ` and build ${missingSkills.slice(0, 2).join(", ")}` : ""}.`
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
      relevantInterests: interestMatched.length ? interestMatched : expandedInterests.slice(0, 3),
      relevantSkills: unique([...matchingSkills, ...missingSkills.slice(0, 3)]),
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
    } satisfies CareerRecommendation;
  });

  const eligible = scored.filter((entry) => entry.eligible).sort(byScore);
  const futureRoles = scored.filter((entry) => !entry.eligible).sort(byScore);
  const expandedPickedSkills = expandTerms(profile.skills, SKILL_EXPANSIONS);
  const skillGaps = keySkills.filter(
    (skill) => !expandedPickedSkills.some((picked) => normalise(picked) === normalise(skill)),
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
    skillGaps,
    prioritySkillGaps,
    keySkills,
  };
}
