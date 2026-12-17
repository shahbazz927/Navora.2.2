import type {
  AssessmentOutcome,
  FamilyAlignmentReport,
  FamilyAlignmentTopic,
  ParentAssessmentResult,
  StreamAssessmentResult,
} from "../types";

function asText(val: unknown): string {
  if (typeof val === "string") return val;
  if (Array.isArray(val)) return val.filter((v): v is string => typeof v === "string").join(", ");
  return "";
}

function normalizeBudgetTierFromParent(raw: string): "under_2l" | "2_to_5l" | "5_to_12l" | "above_12l" | "unsure" {
  const lower = raw.toLowerCase();
  if (/up to 2 lakh/i.test(lower)) return "under_2l";
  if (/2 to 5 lakh/i.test(lower)) return "2_to_5l";
  if (/5 to 10 lakh/i.test(lower)) return "5_to_12l";
  if (/more than 10 lakh/i.test(lower)) return "above_12l";
  return "unsure";
}

function budgetRank(tier?: string): number {
  switch (tier) {
    case "under_2l":
      return 1;
    case "2_to_5l":
      return 2;
    case "5_to_12l":
      return 3;
    case "above_12l":
      return 4;
    default:
      return 0;
  }
}

function normalizeStreamKey(label?: string): string {
  const l = (label ?? "").toLowerCase();
  if (l.includes("pcmb")) return "science_pcmb";
  if (l.includes("pcm")) return "science_pcm";
  if (l.includes("pcb")) return "science_pcb";
  if (l.includes("commerce")) return "commerce";
  if (l.includes("arts") || l.includes("humanities")) return "arts_humanities";
  if (l.includes("vocational")) return "vocational";
  return "other";
}

/**
 * Computes a side-by-side Family Alignment Report between a Class 12 student's result
 * and an optional Parent (in_12th) result.
 *
 * CRITICAL RULE: Parent preferences never override, alter, or re-weight student interests,
 * abilities, or recommended course fit scores.
 */
export function buildFamilyAlignmentReport(
  studentResult: StreamAssessmentResult,
  parentResult: ParentAssessmentResult,
): FamilyAlignmentReport {
  const sProfile = studentResult.profile;
  const sGuidance = studentResult.guidance;
  const c12 = sGuidance.class12Report;
  const pRaw = parentResult.profile.raw ?? {};

  const pStream = asText(pRaw.p12_q1);
  const pExam = asText(pRaw.p12_q2);
  const pExpectation = asText(pRaw.p12_q3);
  const pConcern = asText(pRaw.p12_q4);
  const pBudgetRaw = asText(pRaw.p12_q5);
  const pResearch = asText(pRaw.p12_q6);

  const topics: FamilyAlignmentTopic[] = [];
  const sharedStrengths: string[] = [];
  let points = 0;
  const maxPoints = 5 * 20;

  // 1. Stream Understanding
  const sStreamKey = sProfile.streamId ?? normalizeStreamKey(sProfile.streamLabel);
  const pStreamKey = normalizeStreamKey(pStream);
  if (pStream && sStreamKey === pStreamKey) {
    points += 20;
    sharedStrengths.push(`Shared clarity on current Class 12 stream (${sProfile.streamLabel ?? pStream}).`);
    topics.push({
      topic: "Class 12 Stream & Subject Context",
      studentView: sProfile.streamLabel ?? "Class 12",
      parentView: pStream,
      status: "Aligned",
      guidance: "Parent and student are aligned on the current stream foundation.",
    });
  } else {
    points += 8;
    topics.push({
      topic: "Class 12 Stream & Subject Context",
      studentView: sProfile.streamLabel ?? "Not specified",
      parentView: pStream || "Not specified",
      status: "Discuss Together",
      guidance: "Confirm exact Class 12 subject combination (especially Mathematics Core/Applied) before shortlisting colleges.",
    });
  }

  // 2. Entrance Exam Plan
  const sExamsLower = sProfile.exams.map((e) => e.toLowerCase());
  const pExamLower = pExam.toLowerCase();
  const examAligned =
    !pExam ||
    /not sure/i.test(pExamLower) ||
    (/no entrance/i.test(pExamLower) && sExamsLower.length === 0) ||
    sExamsLower.some((e) => e.includes(pExamLower) || pExamLower.includes(e.split(" ")[0]));

  if (examAligned && pExam && !/not sure/i.test(pExamLower)) {
    points += 20;
    sharedStrengths.push(`Aligned on entrance exam track (${pExam}).`);
    topics.push({
      topic: "Entrance Exam Expectations",
      studentView: sProfile.exams.length ? sProfile.exams.join(", ") : "Merit / Board-based admissions",
      parentView: pExam,
      status: "Aligned",
      guidance: "Keep exam timelines and one non-competitive CUET/merit backup synced on a shared family calendar.",
    });
  } else if (/not sure/i.test(pExamLower) || !pExam) {
    points += 12;
    topics.push({
      topic: "Entrance Exam Expectations",
      studentView: sProfile.exams.length ? sProfile.exams.join(", ") : "Exploring merit & CUET routes",
      parentView: pExam || "Not sure",
      status: "Discuss Together",
      guidance: "Share the recommended entrance checklist above together so exam registration deadlines aren't missed.",
    });
  } else {
    points += 5;
    topics.push({
      topic: "Entrance Exam Expectations",
      studentView: sProfile.exams.length ? sProfile.exams.join(", ") : "Merit / alternative admission path",
      parentView: pExam,
      status: "Mismatch Flag",
      guidance: `Student's active exams (${sProfile.exams.join(", ") || "merit/CUET"}) differ from parent's expectation (${pExam}). Discuss realistic mock readiness and subject fit calmly.`,
    });
  }

  // 3. Post-12th Degree Direction vs Autonomy
  const primaryCourse = c12?.courseRecommendations[0];
  const studentDirSummary = primaryCourse
    ? `${primaryCourse.courseName} (${primaryCourse.fitScore}% fit)`
    : sGuidance.degreeDirections[0]?.degreeName ?? "Exploring degrees";

  const parentRespectsChoice = /their choice/i.test(pExpectation);
  const parentWantsAbroad = /study abroad/i.test(pExpectation);
  const studentWantsAbroad =
    sProfile.studyDestination === "abroad" || sProfile.studyDestination === "open_both";
  const parentExpectsTopStemMed = /top engineering or medical/i.test(pExpectation);
  const studentIsStemMed =
    primaryCourse?.degreeId === "engineering" || primaryCourse?.degreeId === "medicine_healthcare";
  const parentExpectsCAProf = /ca or professional/i.test(pExpectation);
  const studentIsCommLaw =
    primaryCourse?.degreeId === "commerce_finance" ||
    primaryCourse?.degreeId === "business_management" ||
    primaryCourse?.degreeId === "law";
  const parentExpectsGovt = /government job/i.test(pExpectation);
  const studentIsGovtOrDefence =
    primaryCourse?.degreeId === "arts_humanities" ||
    primaryCourse?.degreeId === "law" ||
    sProfile.exams.includes("NDA");

  if (
    parentRespectsChoice ||
    (parentExpectsTopStemMed && studentIsStemMed) ||
    (parentExpectsCAProf && studentIsCommLaw) ||
    (parentExpectsGovt && studentIsGovtOrDefence) ||
    (parentWantsAbroad && studentWantsAbroad) ||
    /good degree college/i.test(pExpectation)
  ) {
    points += 20;
    if (parentRespectsChoice) {
      sharedStrengths.push("Parent supports student-led choice, reducing decision pressure.");
    }
    topics.push({
      topic: "Degree & Career Direction",
      studentView: studentDirSummary,
      parentView: pExpectation || "Not specified",
      status: "Aligned",
      guidance: "Student's independent interests and eligibility remain the primary anchor, with constructive family alignment.",
    });
  } else if (/not sure/i.test(pExpectation)) {
    points += 12;
    topics.push({
      topic: "Degree & Career Direction",
      studentView: studentDirSummary,
      parentView: "Not sure yet",
      status: "Discuss Together",
      guidance: "Walk through the student's Primary Fit and Parallel Option cards together rather than relying on one label.",
    });
  } else {
    points += 5;
    topics.push({
      topic: "Degree & Career Direction",
      studentView: studentDirSummary,
      parentView: pExpectation,
      status: "Mismatch Flag",
      guidance: "Parent expectation differs from student's strongest-fitting degree direction. Review interest vs. eligibility evidence together without forcing a career override.",
    });
  }

  // 4. Budget & Destination Alignment
  const pBudgetTier = normalizeBudgetTierFromParent(pBudgetRaw);
  const sBudgetTier = sProfile.annualBudgetTier ?? "unsure";
  const sRank = budgetRank(sBudgetTier);
  const pRank = budgetRank(pBudgetTier);
  const studentAbroadParentDomestic =
    sProfile.studyDestination === "abroad" &&
    !parentWantsAbroad &&
    !parentRespectsChoice &&
    (pRank === 1 || pRank === 2 || /government job|good degree college|ca or professional|top engineering/i.test(pExpectation));
  const parentAbroadStudentDomestic =
    parentWantsAbroad &&
    (sProfile.studyDestination === "india_govt" || sProfile.studyDestination === "local");
  const destinationGap = studentAbroadParentDomestic || parentAbroadStudentDomestic;

  if (destinationGap || (sRank > 0 && pRank > 0 && sRank - pRank >= 2)) {
    points += 5;
    topics.push({
      topic: "College Budget & Destination",
      studentView: `${c12?.profileSummary.destinationLabel ?? sProfile.studyDestination ?? "India"} · ${c12?.profileSummary.budgetLabel ?? sBudgetTier}`,
      parentView: pBudgetRaw || pExpectation || "Not specified",
      status: "Mismatch Flag",
      guidance: parentAbroadStudentDomestic
        ? "Parent is leaning toward Study Abroad while student prefers Indian/local colleges. Compare domestic merit ROI and overseas scholarship routes calmly."
        : "Significant gap between planned destination/fees and family annual budget or preference. Explore government colleges, merit scholarships, or low-tuition public routes together.",
    });
  } else if (sBudgetTier === "unsure" || pBudgetTier === "unsure") {
    points += 12;
    topics.push({
      topic: "College Budget & Destination",
      studentView: c12?.profileSummary.budgetLabel ?? "Unsure",
      parentView: pBudgetRaw || "Not decided yet",
      status: "Discuss Together",
      guidance: "Set a clear annual fee range (tuition + hostel) early so applications stay financially comfortable.",
    });
  } else {
    points += 20;
    sharedStrengths.push(`Realistic budget agreement (${pBudgetRaw || c12?.profileSummary.budgetLabel}).`);
    topics.push({
      topic: "College Budget & Destination",
      studentView: `${c12?.profileSummary.destinationLabel ?? "India"} · ${c12?.profileSummary.budgetLabel ?? ""}`,
      parentView: pBudgetRaw || "Aligned",
      status: "Aligned",
      guidance: "Destination preference and annual college budget sit within a compatible range.",
    });
  }

  // 5. Stress & Preparation Support
  const studentHasFriction =
    Boolean(sProfile.difficultSubject && !/none/i.test(sProfile.difficultSubject)) ||
    /mixed or struggling/i.test(sProfile.strongestSubject ?? "");
  const parentSeesStressOrNoDir = /stress|no direction|board exam/i.test(pConcern);
  if (parentSeesStressOrNoDir || studentHasFriction) {
    points += 14;
    topics.push({
      topic: "Academic Load & Stress Support",
      studentView: sProfile.difficultSubject && !/none/i.test(sProfile.difficultSubject)
        ? `Finds challenging: ${sProfile.difficultSubject}`
        : /mixed or struggling/i.test(sProfile.strongestSubject ?? "")
          ? "Mixed/struggling subject performance"
          : "Managing subject balance",
      parentView: pConcern || "Monitoring board & entrance prep",
      status: "Discuss Together",
      guidance: "Balance board revision with realistic weekly mocks and keep 2 merit/CUET backup courses visible to lower exam anxiety.",
    });
  } else {
    points += 20;
    sharedStrengths.push("Healthy alignment on academic workload and college research readiness.");
    topics.push({
      topic: "Academic Load & Stress Support",
      studentView: c12?.profileSummary.strongestAbility ?? "Balanced",
      parentView: pResearch || pConcern || "Active planning",
      status: "Aligned",
      guidance: "Maintain calm weekly progress check-ins focused on effort and backup readiness rather than daily score pressure.",
    });
  }

  const alignmentScore = Math.round((points / maxPoints) * 100);
  const mismatches = topics.filter((t) => t.status === "Mismatch Flag").length;
  const overallAlignment: FamilyAlignmentReport["overallAlignment"] =
    alignmentScore >= 80 && mismatches === 0
      ? "Aligned"
      : alignmentScore >= 55 && mismatches <= 1
        ? "Partial Alignment"
        : "Conversation Needed";

  const conversationPrompts = [
    mismatches > 0
      ? "Review the highlighted 'Mismatch Flag' areas calmly together before entrance or college forms lock."
      : "Confirm your top 3 target colleges and 2 backup courses side-by-side against official fee portals.",
    "Discuss one skill or interest the student genuinely wants to pursue over the next 3–4 years, independent of marks.",
    pResearch && /not started|need help/i.test(pResearch)
      ? "Schedule a 20-minute weekend session to verify application windows on NTA / CUET / university portals together."
      : "Keep a shared checklist of board dates, entrance deadlines, and scholarship applications.",
  ];

  return {
    overallAlignment,
    alignmentScore,
    studentScoresOverridden: false,
    summary:
      overallAlignment === "Aligned"
        ? "Student's independent assessment and parent's perspective show strong alignment across stream, direction, and budget."
        : overallAlignment === "Partial Alignment"
          ? "Core direction is mostly aligned, with 1–2 expectations or budget details worth clarifying together."
          : "Meaningful differences appeared between student preferences/eligibility and parent expectations. Use the points below for an open conversation — parent answers never alter student fit scores.",
    sharedStrengths,
    discussionTopics: topics,
    conversationPrompts,
  };
}

export function findLatestStudentClass12Outcome(
  outcomes: AssessmentOutcome[],
): StreamAssessmentResult | null {
  for (const item of outcomes) {
    if (item.kind === "stream" && item.result.profile.stage === "twelfth") {
      return item.result;
    }
  }
  return null;
}

export function findLatestParent12Outcome(
  outcomes: AssessmentOutcome[],
): ParentAssessmentResult | null {
  for (const item of outcomes) {
    if (
      item.kind === "parent" &&
      item.result.profile.parentSectionId === "in_12th"
    ) {
      return item.result;
    }
  }
  return null;
}
