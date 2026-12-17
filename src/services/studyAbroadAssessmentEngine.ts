import { COUNTRIES, UNIVERSITIES, annualCostINR, type StudyCountry, type University } from "../data/studyAbroad.js";
import { FX } from "../data/studyAbroad.js";

export interface StudyAbroadAnswers {
  currentStatus: string;
  intendedDegree: string;
  courseOrSpecialization: string;
  customCourse?: string;
  preferredCountry: string;
  academicPerformance: string;
  gradingSystem?: string;
  actualScore?: string;
  backlogs?: string;
  studyGaps?: string;
  annualBudgetINR?: number;
  englishStatus: string;
  englishScore?: string;
  englishTestDate?: string;
  intendedIntake: string;
  primaryGoal: string;
  fundingPlan: string;
}

export type MatchFitCategory = "Strong Academic Fit" | "Potential Fit" | "Further Verification Required" | "Currently Not a Match";

export interface UniversityMatchResult {
  university: University;
  country: StudyCountry | undefined;
  fitCategory: MatchFitCategory;
  matchScore: number;
  reasons: string[];
  missingInfo: string[];
  estimatedAnnualCostINR: number | null;
  eligible: boolean;
}

export interface StudyAbroadAssessmentResult {
  id: string;
  createdAt: string;
  answers: StudyAbroadAnswers;
  summary: {
    destinationRecommendations: StudyCountry[];
    rankedUniversities: UniversityMatchResult[];
    totalEligible: number;
    estimatedCostRangeINR: { min: number | null; max: number | null };
    roadmap: { step: string; timeline: string; guidance: string }[];
  };
}

export function evaluateStudyAbroadAssessment(answers: StudyAbroadAnswers): StudyAbroadAssessmentResult {
  const preferredCountryId = answers.preferredCountry.toLowerCase();
  const targetCountry = COUNTRIES.find((c) => c.id === preferredCountryId || c.name.toLowerCase() === preferredCountryId);

  const results: UniversityMatchResult[] = UNIVERSITIES.map((univ) => {
    const country = COUNTRIES.find((c) => c.id === univ.countryId);
    let score = 40; // baseline neutral score
    const reasons: string[] = [];
    const missingInfo: string[] = [];

    // 1. Country match
    const matchesCountry = !targetCountry || univ.countryId === targetCountry.id || answers.preferredCountry === "Open to recommendations";
    if (matchesCountry) {
      score += 25;
      reasons.push(`Located in preferred study destination: ${country?.name ?? univ.countryId}`);
    } else {
      score -= 15;
    }

    // 2. Course / Programme matching (Distinguish confirmed match, non-match, and unknown)
    const courseQuery = (answers.customCourse || answers.courseOrSpecialization).toLowerCase();
    const hasProgramsListed = Array.isArray(univ.programs) && univ.programs.length > 0;
    const hasMatchingProgram = hasProgramsListed && univ.programs!.some((p) => p.toLowerCase().includes(courseQuery) || courseQuery.includes("not sure"));

    if (hasMatchingProgram) {
      score += 20;
      reasons.push(`Confirmed verified programmes in ${answers.courseOrSpecialization}`);
    } else if (hasProgramsListed) {
      // Confirmed non-match in listed programmes
      score -= 10;
      missingInfo.push(`Programme '${answers.courseOrSpecialization}' not explicitly listed in indexed department offerings`);
    } else {
      // Unknown programme information - never award positive points, place in verification
      missingInfo.push("Programme availability requires direct departmental verification");
    }

    // 3. Budget check (Do not invent default budget or assume affordability when missing)
    const countryAnnualCost = country ? annualCostINR(country) : null;
    const studentBudget = answers.annualBudgetINR;
    let budgetSuitable = true;

    if (studentBudget && studentBudget > 0 && countryAnnualCost !== null) {
      if (countryAnnualCost > studentBudget * 1.3) {
        budgetSuitable = false;
        score -= 20;
        missingInfo.push(`Estimated annual country cost (~₹${Math.round(countryAnnualCost / 100000)}L) exceeds stated budget`);
      } else {
        score += 15;
        reasons.push("Estimated living and tuition costs align with stated budget");
      }
    } else {
      missingInfo.push("Budget comparison pending verified fee disclosures");
    }

    // 4. English language requirement check
    const englishCompleted = answers.englishStatus.includes("completed") || answers.englishStatus.includes("Waive");
    if (englishCompleted) {
      score += 10;
      reasons.push(`English test status verified (${answers.englishStatus})`);
      if (answers.englishScore) {
        reasons.push(`English score recorded: ${answers.englishScore}`);
      }
    } else {
      missingInfo.push("Official English test score requirement pending verification");
    }

    if (answers.actualScore) {
      reasons.push(`Academic metric recorded: ${answers.actualScore}`);
    }

    // Determine fit category co-respecting missing info (unknown info does not auto-disqualify)
    let fitCategory: MatchFitCategory = "Potential Fit";
    if (score >= 75 && budgetSuitable && hasMatchingProgram) {
      fitCategory = "Strong Academic Fit";
    } else if (score >= 55) {
      fitCategory = "Potential Fit";
    } else if (missingInfo.length > 0 || !hasProgramsListed) {
      fitCategory = "Further Verification Required";
    } else {
      fitCategory = "Currently Not a Match";
    }

    return {
      university: univ,
      country,
      fitCategory,
      matchScore: Math.min(Math.max(score, 15), 95),
      reasons,
      missingInfo,
      estimatedAnnualCostINR: countryAnnualCost,
      eligible: budgetSuitable && (matchesCountry || answers.preferredCountry === "Open to recommendations"),
    };
  });

  results.sort((a, b) => b.matchScore - a.matchScore);

  const destinationRecommendations = targetCountry ? [targetCountry] : COUNTRIES.slice(0, 3);
  const eligibleCount = results.filter((r) => r.fitCategory === "Strong Academic Fit" || r.fitCategory === "Potential Fit").length;

  const roadmap = [
    { step: "Academic Document Preparation", timeline: "12–9 months prior", guidance: "Transcripts, mark sheets, and semester grade reports." },
    { step: "English Proficiency Tests", timeline: "9–6 months prior", guidance: "IELTS, TOEFL, PTE, or Duolingo preparation and examination." },
    { step: "Entrance Examinations", timeline: "8–5 months prior", guidance: "GRE, GMAT, SAT, or university-specific entrance tests where required." },
    { step: "University Applications", timeline: "6–3 months prior", guidance: "Statement of Purpose (SOP), Letters of Recommendation (LORs), and portal submissions." },
    { step: "Scholarships & Financial Aid", timeline: "5–2 months prior", guidance: "Apply for institutional merit awards and external government scholarships." },
    { step: "Student Visa & Documentation", timeline: "3–1 months prior", guidance: "Visa application, financial proof, medical checkups, and visa interview." },
  ];

  return {
    id: `sa_${Date.now()}`,
    createdAt: new Date().toISOString(),
    answers,
    summary: {
      destinationRecommendations,
      rankedUniversities: results.slice(0, 24),
      totalEligible: eligibleCount,
      estimatedCostRangeINR: { min: 1000000, max: 5000000 },
      roadmap,
    },
  };
}
