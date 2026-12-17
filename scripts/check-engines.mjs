import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const bank = require("../src/data/questionBank.json");
const validation = require("../src/data/questionBank.validation.json");

const {
  deriveProfile,
  deriveStreamGuidance,
  deriveParentGuidance,
  evaluateAssessmentFlow,
  selectQuestions,
  filterExamOptionsForCourseStage,
} = await import("../src/services/assessmentEngine.ts");
const { recommend } = await import("../src/services/recommendationEngine.ts");
const {
  ROLE_SKILL_BLUEPRINTS,
  ROLE_INTEREST_SIGNALS,
  scoreExamRelevanceForRole,
} = await import("../src/services/roleBlueprints.ts");
const { buildRoadmap, buildStreamRoadmap, buildParentRoadmap } = await import(
  "../src/services/roadmap.ts"
);
const { matches, normalise } = await import("../src/lib/text.ts");

// Extract RESULT_VERSION cleanly from assessment.ts without Vite bundler JSON imports
import fs from "node:fs";
const assessmentSource = fs.readFileSync(new URL("../src/services/assessment.ts", import.meta.url), "utf8");
const versionMatch = assessmentSource.match(/export const RESULT_VERSION = (\d+)/);
assert.ok(versionMatch && Number(versionMatch[1]) === 3, "RESULT_VERSION must be 3");

// 1. Word-boundary & semantic text matching assertions
assert.ok(matches("Software or IT job", "Software job"));
assert.ok(matches("CSE or IT", "CSE"));
assert.ok(matches("GATE, PSU or government jobs", "PSU or government job"));
assert.ok(!matches("Core engineering job", "Software job"));
assert.ok(!matches("Startup", "Software job"));
assert.ok(!matches("IT", "Digital Marketing"));
assert.ok(matches("AI", "Data and AI"));

// 2. DEC-01 Weights & DEC-08 Inventory Integrity
assert.deepEqual(bank.scoringLogic.weights, {
  interest_match: 30,
  skill_match: 25,
  goal_match: 15,
  specialization_match: 10,
  stage_fit: 10,
  experience_bonus: 5,
  exam_match: 5,
});
assert.equal(
  Object.values(bank.scoringLogic.weights).reduce((a, b) => a + b, 0),
  100,
  "Weights must total 100",
);
assert.equal(bank.jobLibrary.length, 162, "All 162 source roles must be preserved");
assert.equal(
  bank.jobLibrary.filter((j) => j.degree_id === "law").length,
  11,
  "Law must preserve the 11 readable source roles without inventing a 12th",
);
assert.ok(
  bank.stages.some((s) => s.id === "tenth") && Array.isArray(bank.tenthQuestions) && bank.tenthQuestions.length === 6,
  "Class 10 stage and 6 questions (c10_q1..c10_q6) must exist",
);
assert.equal(validation.totals.jobRecords, 162);
assert.ok(validation.missingContent.some((m) => m.includes("11 role rows")));

// Every single role must have a curated blueprint and interest profile
for (const job of bank.jobLibrary) {
  assert.ok(ROLE_SKILL_BLUEPRINTS[job.id], `Missing ROLE_SKILL_BLUEPRINTS for ${job.id}`);
  assert.ok(ROLE_SKILL_BLUEPRINTS[job.id].core.length >= 2, `Blueprint core skills too short for ${job.id}`);
  assert.ok(ROLE_INTEREST_SIGNALS[job.id], `Missing ROLE_INTEREST_SIGNALS for ${job.id}`);
}

// 3. DEC-02 & DEC-03 Question Selection & Multi-Select Skill Upgrades
const firstYearQs = selectQuestions(bank, {
  stage: "graduation",
  degreeId: "engineering",
  course: "B.Tech / B.E.",
  yearStage: "first_year",
  answers: {},
});
assert.ok(
  !firstYearQs.some((q) => q.id === "fu_grad_interests"),
  "First-year already asks Bank I (fy_q4) and must not duplicate fu_grad_interests",
);

for (const yearStage of ["second_year", "third_year", "fourth_year", "final_year", "recent_graduate"]) {
  const qs = selectQuestions(bank, {
    stage: yearStage === "recent_graduate" ? "recent_graduate" : "graduation",
    degreeId: "engineering",
    course: "B.Tech / B.E.",
    yearStage,
    answers: {},
  });
  const gradInt = qs.find((q) => q.id === "fu_grad_interests");
  assert.ok(gradInt, `${yearStage} must include explicit fu_grad_interests`);
  assert.equal(gradInt.type, "multi_max3");
  assert.equal(gradInt.bank, "I");
  assert.ok(gradInt.extra_options?.includes("Not sure yet"));

  const skillQ = qs.find((q) => q.bank === "K");
  assert.ok(skillQ, `${yearStage} must have a skill question`);
  assert.equal(skillQ.type, "multi", `${skillQ.id} must allow multi-select skills (DEC-03)`);
}

// 4. B.Tech CSE Final Year + Multi-select Skills + ActiveMax (exam branch skipped -> 95)
const finalYear = deriveProfile(bank, {
  stage: "graduation",
  degreeId: "engineering",
  course: "B.Tech / B.E.",
  durationYears: 4,
  yearStage: "final_year",
  answers: {
    finy_q1: "Software job",
    finy_q2_spec: "CSE or IT",
    finy_q2_exp: ["Internship", "GitHub or portfolio"],
    finy_q3: "Applying to jobs or colleges",
    finy_q4: ["Programming", "Communication"],
    fu_grad_interests: ["Coding", "Data and AI"],
    finy_q5: "Interviews",
    finy_q6_hours: "7 to 10",
    finy_q6_device: "Laptop",
    finy_q6_timeline: "Within 6 months",
  },
});

assert.deepEqual(finalYear.goals, ["Software job"]);
assert.deepEqual(finalYear.specialization, ["CSE or IT"]);
assert.ok(finalYear.skills.includes("Programming"));
assert.ok(finalYear.skills.includes("Communication"));
assert.deepEqual(finalYear.interests, ["Coding", "Data and AI"]);
assert.equal(finalYear.hoursPerWeek, "7 to 10");
assert.equal(finalYear.timeline, "Within 6 months");
assert.equal(finalYear.durationYears, 4);

const result = recommend(bank, finalYear);
assert.equal(result.totalRoles, 22);
assert.ok(result.totalEligible > 0);
assert.equal(result.activeMax, 95, "Exam branch skipped for Software job -> ActiveMax = 95");
assert.equal(result.confidence.level, "High Confidence");
assert.ok(result.ranked.every((entry) => entry.eligible));
assert.ok(result.futureRoles.every((entry) => !entry.eligible));
assert.ok(result.ranked.every((entry) => entry.score <= 100));
assert.equal(result.ranked.length + result.futureRoles.length, result.totalRoles);

const top = result.ranked[0];
assert.ok(top.job.goal_tags.includes("Software job"));
assert.equal(top.contributions.length, 6, "Must expose exact 6 breakdown bars");
assert.deepEqual(
  top.contributions.map((c) => c.key),
  ["interest", "skill", "goal_specialization", "stage", "experience", "exam"],
);
const goalSpecBar = top.contributions.find((entry) => entry.key === "goal_specialization");
assert.equal(goalSpecBar.max, 25);
assert.equal(goalSpecBar.points, 25);
assert.ok(goalSpecBar.detail.includes("Goal 15/15") && goalSpecBar.detail.includes("Specialization 10/10"));
assert.equal(top.contributions.find((entry) => entry.key === "interest").points, 30);
assert.equal(top.matchCategory, "Strong Match");
assert.ok(top.score >= 75);
assert.ok(result.skillGaps.every((skill) => !finalYear.skills.includes(skill)));

// Verify DEC-02: switching explicit interest shifts recommendation score/ranking
const finalYearHardwareInterest = deriveProfile(bank, {
  stage: "graduation",
  degreeId: "engineering",
  course: "B.Tech / B.E.",
  durationYears: 4,
  yearStage: "final_year",
  answers: {
    ...finalYear.raw,
    fu_grad_interests: ["Building machines or hardware"],
  },
});
const hwRes = recommend(bank, finalYearHardwareInterest);
const swTopInHw = hwRes.ranked.find((r) => r.job.id === top.job.id);
assert.ok(
  swTopInHw.interestPoints < top.interestPoints,
  "Switching explicit fu_grad_interests away from Coding must reduce Software interest score",
);

const roadmap = buildRoadmap(bank, finalYear, result);
assert.equal(roadmap.months.length, 6);
assert.ok(roadmap.headline.includes(top.job.role));
assert.ok(roadmap.skills.length > 0);

// 5. DEC-04 Course-aware exam filtering, 5/2/0 scoring, & Full Exam Visibility
const bbaExams = filterExamOptionsForCourseStage(
  bank.degrees.find((d) => d.id === "business_management").banks.X,
  "business_management",
  "BBA",
  "final_year",
);
assert.ok(!bbaExams.includes("IPMAT"), "IPMAT must be hidden for BBA");
const intMbaExams = filterExamOptionsForCourseStage(
  bank.degrees.find((d) => d.id === "business_management").banks.X,
  "business_management",
  "Integrated MBA",
  "final_year",
);
assert.ok(intMbaExams.includes("IPMAT"), "IPMAT must remain visible for Integrated MBA");

const hotelExams = filterExamOptionsForCourseStage(
  bank.degrees.find((d) => d.id === "other_professional").banks.X,
  "other_professional",
  "BHM (Hotel Management)",
  "final_year",
);
assert.ok(!hotelExams.includes("NCHMCT JEE"), "NCHMCT JEE must be hidden inside BHM college flow");

const bpharmExams = filterExamOptionsForCourseStage(
  bank.degrees.find((d) => d.id === "medicine_healthcare").banks.X,
  "medicine_healthcare",
  "B.Pharm",
  "final_year",
);
assert.ok(bpharmExams.includes("GPAT") && !bpharmExams.includes("NEET-PG"), "B.Pharm shows GPAT and hides NEET-PG");

const psuRole = bank.jobLibrary.find((j) => j.id === "eng_13"); // PSU Engineer
const swRole = bank.jobLibrary.find((j) => j.id === "eng_01"); // Software Developer
const mechDesignRole = bank.jobLibrary.find((j) => j.id === "eng_08"); // Mechanical / CAD Design Engineer
assert.equal(scoreExamRelevanceForRole(psuRole, ["GATE"]).points, 5, "GATE is 5/5 direct for PSU Engineer");
assert.equal(scoreExamRelevanceForRole(mechDesignRole, ["Coding practice (DSA)"]).points, 2, "Coding practice is 2/5 adjacent for Mechanical CAD");

const medCoderRole = bank.jobLibrary.find((j) => j.id === "med_09"); // Medical Coder / Transcriptionist
assert.equal(scoreExamRelevanceForRole(medCoderRole, ["NEET-PG"]).points, 0, "NEET-PG is 0/5 unrelated for Medical Coder");

const gateMultiExamProfile = deriveProfile(bank, {
  stage: "graduation",
  degreeId: "engineering",
  course: "B.Tech / B.E.",
  durationYears: 4,
  yearStage: "final_year",
  answers: {
    finy_q1: "GATE, PSU or government jobs",
    finy_q2_spec: "Mechanical",
    finy_q2_exp: ["Internship"],
    finy_q3: "Preparing for exams (from list X)",
    finy_q4: ["CAD", "Communication"],
    fu_grad_interests: ["Building machines or hardware"],
    fu_college_exams: ["GATE", "PSU exams (ISRO, BARC, etc.)", "GRE"],
    finy_q5: "Exam score",
    finy_q6_hours: "More than 10",
    finy_q6_device: "Laptop",
    finy_q6_timeline: "Within 6 months",
  },
});
const gateRes = recommend(bank, gateMultiExamProfile);
assert.equal(gateRes.activeMax, 100, "Exam branch shown -> ActiveMax = 100");
const gateRoadmap = buildRoadmap(bank, gateMultiExamProfile, gateRes);
assert.deepEqual(gateRoadmap.exams, ["GATE", "PSU exams (ISRO, BARC, etc.)", "GRE"]);
const examStep = gateRes.ranked[0].nextSteps.find((s) => s.includes("GATE"));
assert.ok(
  examStep && examStep.includes("PSU exams") && examStep.includes("GRE"),
  "Next steps must display ALL selected exams, never truncated to exams[0]",
);
const m5 = gateRoadmap.months.find((m) => m.month === 5);
assert.ok(
  m5.title.includes("GATE") && m5.title.includes("GRE"),
  "Roadmap Month 5 must display ALL selected exams",
);

// 6. Second Year stage gating
const secondYear = deriveProfile(bank, {
  stage: "graduation",
  degreeId: "engineering",
  course: "B.Tech / B.E.",
  durationYears: 4,
  yearStage: "second_year",
  answers: {
    sy_q1: "CSE or IT",
    sy_q2: ["Hackathon"],
    sy_q3: "Software or IT job",
    sy_q4: ["Programming"],
    fu_grad_interests: ["Coding"],
    sy_q5: "Technical skills",
    sy_q6_hours: "3 to 6",
    sy_q6_device: "Laptop",
  },
});
const secondResult = recommend(bank, secondYear);
const secondYearJobs = bank.jobLibrary.filter(
  (job) => job.degree_id === "engineering" && job.min_year === "second_year",
).length;
assert.equal(secondResult.totalEligible, secondYearJobs);
assert.ok(secondResult.futureRoles.every((entry) => entry.eligible === false));

// 7. DEC-05 & P6-TECH-01 Four Suitability Categories & DEC-06 ActiveMax Honest Accounting
function runBbaStage(stage, yearStage, answers) {
  const profile = deriveProfile(bank, {
    stage,
    degreeId: "business_management",
    course: "BBA",
    durationYears: 3,
    yearStage,
    answers,
  });
  return { profile, res: recommend(bank, profile) };
}

// First year BBA: experience + exam not asked -> ActiveMax = 90
const bba1 = runBbaStage("graduation", "first_year", {
  fy_q1: "Finance",
  fy_q2: "Personal interest",
  fy_q3: "Corporate job",
  fy_q4: "Numbers",
  fy_q5: "Excel",
  fy_q6_hours: "3 to 6",
  fy_q6_device: "Laptop",
});
assert.equal(bba1.res.activeMax, 90, "1st Year omits Experience (5) and Exam (5) -> ActiveMax = 90");
assert.equal(bba1.res.totalEligible, 0);
assert.equal(bba1.res.futureRoles[0].job.role, "Financial Analyst (Commerce side)");
assert.equal(bba1.res.futureRoles[0].educationEligibilityStatus, "Future Target");
assert.equal(bba1.res.futureRoles[0].readinessStatus, "Future Target — Complete Required Stage");
assert.ok(bba1.res.futureRoles[0].missingQualifications.some((m) => m.includes("final year")));
// Single 1st-year skill covers 1/3 core (<50%) while interest + goal/spec >= 60% -> Skills to Develop
assert.equal(bba1.res.futureRoles[0].matchCategory, "Skills to Develop");

// 2nd year BBA Finance with 2/3 core skills (>=50%) and high score -> Good Match (held back from Strong Match because ineligible)
const bba2Finance = runBbaStage("graduation", "second_year", {
  sy_q1: "Finance",
  sy_q2: ["Club or society", "Internship"],
  sy_q3: "Corporate job",
  sy_q4: ["Excel", "English speaking"],
  fu_grad_interests: ["Numbers"],
  sy_q5: "Practical experience",
  sy_q6_hours: "7 to 10",
  sy_q6_device: "Laptop",
});
assert.equal(bba2Finance.res.futureRoles[0].job.role, "Financial Analyst (Commerce side)");
assert.equal(bba2Finance.res.futureRoles[0].matchCategory, "Good Match");

// Final year Finance with zero matching core skills ("None yet") -> "Skills to Develop"
const bbaSkillsToDevelop = runBbaStage("graduation", "final_year", {
  finy_q1: "Corporate job",
  finy_q2_spec: "Finance",
  finy_q2_exp: ["None yet"],
  finy_q3: "Registered with placement cell",
  finy_q4: ["None yet"],
  fu_grad_interests: ["Numbers", "Managing people"],
  finy_q5: "Interviews",
  finy_q6_hours: "7 to 10",
  finy_q6_device: "Laptop",
  finy_q6_timeline: "Within 6 months",
});
assert.equal(bbaSkillsToDevelop.profile.confirmedEmptyBuckets.skill, true);
assert.equal(bbaSkillsToDevelop.profile.confirmedEmptyBuckets.experience, true);
assert.equal(bbaSkillsToDevelop.res.activeMax, 95, "Honest 'None yet' stays in ActiveMax (only unasked exam excluded)");
assert.equal(bbaSkillsToDevelop.res.confidence.level, "Medium Confidence");
const faSkillsDev = bbaSkillsToDevelop.res.ranked.find((r) => r.job.role === "Financial Analyst (Commerce side)");
assert.equal(faSkillsDev.skillPoints, 0);
assert.equal(faSkillsDev.experiencePoints, 0);
assert.equal(
  faSkillsDev.matchCategory,
  "Skills to Develop",
  `Expected 'Skills to Develop' for high interest/goal/spec alignment with 0 core skills (got ${faSkillsDev.matchCategory}, score ${faSkillsDev.score})`,
);

// Worth Exploring fixture (low/unrelated match inside same degree)
const startupWorthExploring = [...bbaSkillsToDevelop.res.ranked, ...bbaSkillsToDevelop.res.futureRoles].find(
  (r) => r.job.role === "Entrepreneur / Startup Founder",
);
assert.ok(startupWorthExploring, "Entrepreneur / Startup Founder must exist in business_management");
assert.equal(startupWorthExploring.matchCategory, "Worth Exploring");

// Final year Finance with matching core skills -> Strong Match
const bbaFinalFinance = runBbaStage("graduation", "final_year", {
  finy_q1: "Corporate job",
  finy_q2_spec: "Finance",
  finy_q2_exp: ["Internship"],
  finy_q3: "Registered with placement cell",
  finy_q4: ["Excel", "English speaking"],
  fu_grad_interests: ["Numbers"],
  finy_q5: "Interviews",
  finy_q6_hours: "7 to 10",
  finy_q6_device: "Laptop",
  finy_q6_timeline: "Within 6 months",
});
assert.ok(bbaFinalFinance.res.totalEligible > 0);
assert.equal(bbaFinalFinance.res.ranked[0].job.role, "Financial Analyst (Commerce side)");
assert.equal(bbaFinalFinance.res.ranked[0].matchCategory, "Strong Match");
assert.equal(bbaFinalFinance.res.ranked[0].eligible, true);
assert.equal(bbaFinalFinance.res.ranked[0].educationEligibilityStatus, "Eligible Now");
assert.equal(bbaFinalFinance.res.ranked[0].readinessStatus, "Eligible — Build Missing Skills");

// Undecided Exploratory profile -> Confidence = Exploratory, NO Strong Match allowed (DEC-07)
const bba2Undecided = runBbaStage("graduation", "second_year", {
  sy_q1: "Not sure",
  sy_q2: ["None yet"],
  sy_q3: "Not sure",
  sy_q4: ["None yet"],
  fu_grad_interests: ["Not sure yet"],
  sy_q5: "Clarity on my goal",
  sy_q6_hours: "3 to 6",
  sy_q6_device: "Smartphone",
});
assert.equal(bba2Undecided.res.confidence.level, "Exploratory");
assert.ok(
  bba2Undecided.res.confidence.improvementTips.length > 0,
  "Exploratory profile must explain what information improves recommendation",
);
assert.ok(
  ![...bba2Undecided.res.ranked, ...bba2Undecided.res.futureRoles].some(
    (r) => r.matchCategory === "Strong Match",
  ),
  "Exploratory profile must never receive a Strong Match classification (DEC-07)",
);

// 8. Class 10 Stream & Subject Discovery (DEC-08 & P6-TECH-03 & Final 4 Decisions)
const c10Stem = deriveProfile(bank, {
  stage: "tenth",
  answers: {
    c10_q1: ["Mathematics", "Science (Physics, Chemistry, Biology)"],
    c10_q2: "Science",
    c10_q3: "I enjoy Maths and would be happy to keep it",
    c10_q4: ["Solving logical puzzles, coding, or tech exploration", "Understanding science experiments, health, nature, or how things work"],
    c10_q5: "Step-by-step problem solving and formulas",
    c10_q6: ["Engineering, Software, Data, or Technical fields"],
  },
});
assert.equal(c10Stem.hasMaths, true);
const c10StemGuidance = deriveStreamGuidance(bank, c10Stem);
assert.equal(c10StemGuidance.isClass10StreamDiscovery, true);
assert.equal(c10StemGuidance.streamDirections.length, 4, "Must compare Science, Commerce, Arts/Humanities, and Vocational");
assert.ok(c10StemGuidance.streamDirections[0].streamId.startsWith("science"));
assert.ok(c10StemGuidance.mathsGuidance.includes("Engineering (PCM)"));
const c10StemRoadmap = buildStreamRoadmap(c10Stem, c10StemGuidance);
assert.equal(c10StemRoadmap.roadmap.months.length, 6);
assert.ok(
  c10StemRoadmap.roadmap.summary.includes("consistent weekly schedule"),
  "Class 10 roadmap must use neutral consistent weekly schedule guidance",
);

const c10UncertainNoMaths = deriveProfile(bank, {
  stage: "tenth",
  answers: {
    c10_q1: ["Social Studies (History, Civics, Geography)", "English or Languages"],
    c10_q2: "Open to more than one stream / Not sure yet",
    c10_q3: "I would prefer paths without heavy Maths",
    c10_q4: ["Reading, writing, debating, or understanding society and current events"],
    c10_q5: "Reading, expressing ideas, or analysing stories and events",
    c10_q6: ["Not sure yet — help me compare all options"],
  },
});
assert.equal(c10UncertainNoMaths.hasMaths, false);
const c10UncertainGuidance = deriveStreamGuidance(bank, c10UncertainNoMaths);
assert.ok(c10UncertainGuidance.headline.includes("Compare Top 2–3 Directions"));
assert.ok(c10UncertainGuidance.mathsGuidance.includes("without heavy Class 11–12 Maths"));

// 9. Class 11 & Class 12 Regressions (v4 adaptive Class 12 + legacy v3 preservation)
const streamV4Profile = deriveProfile(bank, {
  stage: "twelfth",
  streamId: "science_pcm",
  answers: {
    c12_core_01: "Yes — Core Mathematics",
    c12_pcm_elective: "Computer Science / Informatics Practices / AI",
    c12_core_02: "Results not declared yet — expect 85% or above",
    c12_core_03: "Mathematics & quantitative reasoning",
    c12_core_04: "None — fairly balanced across subjects",
    c12_core_05: ["Software, coding, AI & technology"],
    c12_core_06: ["Coding, logic & technical troubleshooting"],
    c12_core_07: "Problem-solving with numbers, logic, or code",
    c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
    c12_cond_target_clusters: ["B.Tech / B.E. (Engineering & Technology)"],
    c12_core_09: ["JEE Main / JEE Advanced / BITSAT / Engineering CETs"],
    c12_core_10: "India — flexible (both government and private colleges)",
    c12_core_11: "₹2 to ₹5 Lakhs per year",
    c12_core_12_hours: "More than 10",
    c12_core_12_device: "Laptop",
  },
});
const streamV4Guidance = deriveStreamGuidance(bank, streamV4Profile);
assert.equal(streamV4Guidance.degreeDirections[0].degreeId, "engineering");
assert.ok(streamV4Guidance.class12Report, "v4 Class 12 guidance must attach class12Report");
assert.ok(streamV4Guidance.exams.length > 0);
assert.ok(streamV4Guidance.nextSteps.length > 0);

// Legacy v3 compatibility check (existing saved reports must still derive cleanly)
const legacyV3Profile = deriveProfile(bank, {
  stage: "twelfth",
  streamId: "science_pcm",
  answers: {
    pcm12_q1: "Engineering (JEE)",
    pcm12_q2: "Studying regularly but no coaching",
    pcm12_q3: "On track",
    pcm12_q4: "Exam score",
    pcm12_q5: "Maths",
    pcm12_q6_hours: "7 to 10",
    pcm12_q6_device: "Laptop",
  },
});
assert.equal(deriveStreamGuidance(bank, legacyV3Profile).degreeDirections[0].degreeId, "engineering");

// Commerce CA Foundation regression check (must NOT trigger pcm_fu_nda)
const comV4Flow = evaluateAssessmentFlow(bank, {
  stage: "twelfth",
  streamId: "commerce",
  answers: {
    c12_core_01: "No — Maths is not in my Class 12 subjects",
    c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
    c12_cond_target_clusters: ["CA / CS / CMA (with or without B.Com)"],
    c12_core_09: ["Commerce / Law / Management / Design / Defence entrances"],
    c12_cond_specific_exams: ["CA Foundation"],
  },
});
assert.ok(!comV4Flow.some((q) => q.id === "pcm_fu_nda"), "Commerce CA Foundation must never trigger NDA branch");
assert.ok(comV4Flow.some((q) => q.id === "comm_fu_prof"), "Commerce CA Foundation must trigger comm_fu_prof branch");

const com11MarketingProfile = deriveProfile(bank, {
  stage: "eleventh",
  streamId: "commerce",
  answers: {
    com11_q1: "Interest in business and finance",
    com11_q2: "BBA or MBA path",
    com11_q3: "Business and marketing",
    com11_q4: "No, I do not have Maths",
    com11_q5: "Business Studies",
    com11_q6_hours: "3 to 6",
    com11_q6_device: "Laptop",
  },
});
assert.equal(com11MarketingProfile.hasMaths, false);
const com11MarketingGuidance = deriveStreamGuidance(bank, com11MarketingProfile);
assert.equal(com11MarketingGuidance.degreeDirections[0].degreeId, "business_management");
assert.ok(
  !com11MarketingGuidance.degreeDirections.some((d) => d.degreeId === "engineering"),
  "Engineering must never be recommended for Class 11 Commerce Marketing without Maths",
);
const com11MarketingRoadmap = buildStreamRoadmap(com11MarketingProfile, com11MarketingGuidance);
assert.equal(com11MarketingRoadmap.roadmap.months.length, 6);

const com11FinanceProfile = deriveProfile(bank, {
  stage: "eleventh",
  streamId: "commerce",
  answers: {
    com11_q1: "Want to do CA",
    com11_q2: "CA, CMA or CS",
    com11_q3: "Numbers and accounts",
    com11_q4: "Yes, I have Maths",
    com11_q5: "Accountancy",
    com11_q6_hours: "7 to 10",
    com11_q6_device: "Laptop",
  },
});
assert.equal(com11FinanceProfile.hasMaths, true);
assert.equal(deriveStreamGuidance(bank, com11FinanceProfile).degreeDirections[0].degreeId, "commerce_finance");

const pcmbJeeProfile = deriveProfile(bank, {
  stage: "twelfth",
  streamId: "science_pcmb",
  answers: {
    c12_core_01: "Yes — Core Mathematics",
    c12_pcmb_leaning: "Stronger towards Engineering / Mathematics / Tech",
    c12_core_03: "Mathematics & quantitative reasoning",
    c12_core_05: ["Engineering, machines, physics or applied sciences"],
    c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
    c12_cond_target_clusters: ["B.Tech / B.E. (Engineering & Technology)"],
    c12_core_09: ["JEE Main / JEE Advanced / BITSAT / Engineering CETs"],
  },
});
const pcmbNeetProfile = deriveProfile(bank, {
  stage: "twelfth",
  streamId: "science_pcmb",
  answers: {
    c12_core_01: "Yes — Core Mathematics",
    c12_pcmb_leaning: "Stronger towards Medicine / Biology / Healthcare",
    c12_core_03: "Biology & life sciences",
    c12_core_05: ["Medicine, healthcare & patient care"],
    c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
    c12_cond_target_clusters: ["MBBS / BDS / AYUSH (NEET UG)"],
    c12_core_09: ["NEET UG"],
  },
});
assert.equal(deriveStreamGuidance(bank, pcmbJeeProfile).degreeDirections[0].degreeId, "engineering");
assert.equal(deriveStreamGuidance(bank, pcmbNeetProfile).degreeDirections[0].degreeId, "medicine_healthcare");

// 10. Medical License Track Isolation (MBBS vs B.Pharm)
const mbbsProfile = deriveProfile(bank, {
  stage: "graduation",
  degreeId: "medicine_healthcare",
  course: "MBBS",
  durationYears: 5,
  yearStage: "final_year",
  answers: {
    finy_q1: "PG specialization",
    finy_q2_spec: "Clinical medicine",
    finy_q2_exp: ["Hospital posting"],
    finy_q3: "Preparing for exams (from list X)",
    finy_q4: ["Clinical skills"],
    fu_grad_interests: ["Treating patients", "Surgery"],
    fu_college_exams: ["NEET-PG"],
    finy_q5: "Exam score",
    finy_q6_hours: "More than 10",
    finy_q6_device: "Laptop",
    finy_q6_timeline: "Within 6 months",
  },
});
const mbbsResult = recommend(bank, mbbsProfile);
assert.equal(mbbsResult.ranked[0].job.role, "MBBS Doctor / Junior Resident");
for (const blockedRole of ["Pharmacist", "Dentist (BDS Graduate)", "Physiotherapist", "Nurse (Staff Nurse / ICU Nurse)"]) {
  const entry = [...mbbsResult.ranked, ...mbbsResult.futureRoles].find((r) => r.job.role === blockedRole);
  assert.ok(entry, `Missing medical role ${blockedRole}`);
  assert.equal(entry.eligible, false, `MBBS must not be eligible for ${blockedRole}`);
  assert.equal(entry.educationEligibilityStatus, "Future Target");
  assert.ok(entry.missingQualifications.some((q) => q.includes("license qualification")));
}

// 11. Zero Dead-End Mappings Check across ALL 12 Degrees (DEC-08)
for (const degree of bank.degrees) {
  const course = degree.courses[0];
  const dur = course.duration_years;

  for (const goal of degree.banks.G.filter((g) => !/not sure/i.test(g))) {
    const prof = deriveProfile(bank, {
      stage: "graduation",
      degreeId: degree.id,
      course: course.name,
      durationYears: dur,
      yearStage: "final_year",
      answers: {
        finy_q1: goal,
        finy_q2_spec: "Not sure",
        finy_q2_exp: ["None yet"],
        finy_q3: "Applying to jobs or colleges",
        finy_q4: ["None yet"],
        fu_grad_interests: ["Not sure yet"],
      },
    });
    const res = recommend(bank, prof);
    const hits = [...res.ranked, ...res.futureRoles].some((r) => r.goalPoints > 0);
    assert.ok(hits, `Dead-end Goal "${goal}" in ${degree.id}`);
  }

  for (const interest of degree.banks.I.filter((i) => !/not sure/i.test(i))) {
    const prof = deriveProfile(bank, {
      stage: "graduation",
      degreeId: degree.id,
      course: course.name,
      durationYears: dur,
      yearStage: "final_year",
      answers: {
        finy_q1: "Not sure",
        finy_q2_spec: "Not sure",
        finy_q2_exp: ["None yet"],
        finy_q3: "Applying to jobs or colleges",
        finy_q4: ["None yet"],
        fu_grad_interests: [interest],
      },
    });
    const res = recommend(bank, prof);
    const hits = [...res.ranked, ...res.futureRoles].some((r) => r.interestPoints > 0);
    assert.ok(hits, `Dead-end Interest "${interest}" in ${degree.id}`);
  }

  // Repeat-run determinism + Parent sections check
  const spec = degree.banks.S.find((s) => s !== "Not sure" && s !== "Other") ?? "";
  const goal = degree.banks.G.find((g) => g !== "Not sure") ?? "";
  const skill = degree.banks.K.find((k) => k !== "None yet") ?? "";
  const interest = degree.banks.I.find((i) => i !== "Not sure") ?? "";
  const prof = deriveProfile(bank, {
    stage: "graduation",
    degreeId: degree.id,
    course: course.name,
    durationYears: dur,
    yearStage: "final_year",
    answers: {
      finy_q1: goal,
      finy_q2_spec: spec,
      finy_q2_exp: ["Internship"],
      finy_q3: "Applying to jobs or colleges",
      finy_q4: [skill],
      fu_grad_interests: [interest],
      finy_q5: "Interviews",
      finy_q6_hours: "7 to 10",
      finy_q6_device: "Laptop",
      finy_q6_timeline: "Within 6 months",
    },
  });
  const r1 = recommend(bank, prof);
  const r2 = recommend(bank, prof);
  assert.ok(r1.ranked.length > 0, `Degree ${degree.id} final year has eligible roles`);
  assert.deepEqual(
    r1.ranked.map((x) => [x.job.id, x.score, x.matchCategory, x.confidence]),
    r2.ranked.map((x) => [x.job.id, x.score, x.matchCategory, x.confidence]),
    `Deterministic ranking check for ${degree.id}`,
  );
  const rm = buildRoadmap(bank, prof, r1);
  assert.equal(rm.months.length, 6);
}

// Verify specific previously unreachable roles (med_07/11/12, agr_02/06, edu_05/06)
const medRes = recommend(
  bank,
  deriveProfile(bank, {
    stage: "graduation",
    degreeId: "medicine_healthcare",
    course: "BMLT and allied health",
    durationYears: 3,
    yearStage: "final_year",
    answers: {
      finy_q1: "Diagnostics lab job",
      finy_q2_spec: "Diagnostics",
      finy_q4: ["Lab techniques"],
      fu_grad_interests: ["Lab and diagnostics", "Hospital management"],
    },
  }),
);
const med07 = medRes.ranked.find((r) => r.job.id === "med_07");
assert.ok(med07 && med07.interestPoints >= 24 && med07.goalPoints === 15, "med_07 must be reachable with full alignment");

const agr02Res = recommend(
  bank,
  deriveProfile(bank, {
    stage: "recent_graduate",
    degreeId: "agriculture_environment",
    course: "B.Sc Agriculture",
    durationYears: 4,
    answers: {
      rg_q3: "Government jobs (Agri officer, Forest Svc)",
      rg_q4_spec: "Forestry",
      rg_q5: ["GIS or remote sensing"],
      fu_grad_interests: ["Forestry and wildlife", "Environment and sustainability"],
    },
  }),
);
const agr02 = agr02Res.ranked.find((r) => r.job.id === "agr_02");
assert.ok(
  agr02 && agr02.interestPoints === 30 && agr02.goalPoints === 15,
  "agr_02 (Indian Forest Service (IFS)) must receive full interest + goal alignment",
);

const agr06Res = recommend(
  bank,
  deriveProfile(bank, {
    stage: "graduation",
    degreeId: "agriculture_environment",
    course: "B.Sc Agriculture",
    durationYears: 4,
    yearStage: "final_year",
    answers: {
      finy_q1: "Food processing",
      finy_q2_spec: "Food technology",
      finy_q4: ["Lab skills"],
      fu_grad_interests: ["Food processing"],
    },
  }),
);
const agr06 = agr06Res.ranked.find((r) => r.job.id === "agr_06");
assert.ok(
  agr06 && agr06.interestPoints === 30 && agr06.goalPoints === 15,
  "agr_06 (Food Technologist) must receive full interest + goal alignment",
);

const edu05Res = recommend(
  bank,
  deriveProfile(bank, {
    stage: "graduation",
    degreeId: "education",
    course: "B.Ed",
    durationYears: 2,
    yearStage: "final_year",
    answers: {
      finy_q1: "Government school teacher",
      finy_q2_spec: "Special education",
      finy_q4: ["Classroom communication"],
      fu_grad_interests: ["Special needs education"],
    },
  }),
);
assert.ok(
  edu05Res.ranked.some((r) => r.job.id === "edu_05" && r.interestPoints === 30 && r.specializationPoints === 10),
  "edu_05 (Special Educator) must receive full interest + spec alignment",
);

const bcaMbaRes = recommend(
  bank,
  deriveProfile(bank, {
    stage: "graduation",
    degreeId: "computer_applications",
    course: "BCA",
    durationYears: 3,
    yearStage: "final_year",
    answers: {
      finy_q1: "MBA",
      finy_q2_spec: "Data analytics",
      finy_q4: ["SQL", "Excel and data"],
      fu_grad_interests: ["Data and AI"],
    },
  }),
);
assert.ok(
  bcaMbaRes.ranked.some((r) => r.goalPoints > 0),
  "BCA Goal 'MBA' must match relevant roles rather than dead-ending at 0 Goal points",
);

for (const section of bank.parentSections) {
  const sampleAnswers = {};
  for (const q of section.questions) {
    const opts = q.options ?? (q.fromBank ? bank.degrees.map((d) => d.name) : []);
    if (opts.length) sampleAnswers[q.id] = opts[0];
  }
  const parentProf = deriveProfile(bank, {
    stage: "parent",
    parentSectionId: section.id,
    answers: sampleAnswers,
  });
  const pGuidance = deriveParentGuidance(bank, parentProf);
  assert.ok(pGuidance.headline.length > 0, `Parent ${section.id} headline`);
  assert.ok(pGuidance.nextSteps.length > 0, `Parent ${section.id} nextSteps`);
  assert.ok(pGuidance.warningSigns.length > 0, `Parent ${section.id} warningSigns`);
  const pRoadmap = buildParentRoadmap(parentProf, pGuidance);
  assert.ok(pRoadmap.months.length >= 2);
}

assert.ok(normalise("None yet") === "none yet");

console.log("engine checks passed (v3)", {
  roles: bank.jobLibrary.length,
  lawRoles: bank.jobLibrary.filter((j) => j.degree_id === "law").length,
  templates: bank.stageTemplates.length,
  top: top.job.role,
  topScore: top.score,
  topCategory: top.matchCategory,
  activeMaxFinalYearNoExam: result.activeMax,
  activeMaxFirstYear: bba1.res.activeMax,
  skillsToDevExample: faSkillsDev.matchCategory,
  exploratoryConfidence: bba2Undecided.res.confidence.level,
  c10TopStream: c10StemGuidance.streamDirections[0].streamName,
  degreesVerified: bank.degrees.length,
  parentSectionsVerified: bank.parentSections.length,
});
