import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const bank = require("../src/data/questionBank.json");

const { deriveProfile, deriveStreamGuidance, deriveParentGuidance } = await import(
  "../src/services/assessmentEngine.ts"
);
const { recommend } = await import("../src/services/recommendationEngine.ts");
const { buildRoadmap, buildStreamRoadmap, buildParentRoadmap } = await import(
  "../src/services/roadmap.ts"
);
const { matches } = await import("../src/lib/text.ts");

// 1. Word-boundary & semantic text matching assertions
assert.ok(matches("Software or IT job", "Software job"));
assert.ok(matches("CSE or IT", "CSE"));
assert.ok(matches("GATE, PSU or government jobs", "PSU or government job"));
assert.ok(!matches("Core engineering job", "Software job"));
assert.ok(!matches("Startup", "Software job"));
assert.ok(!matches("IT", "Digital Marketing"));
assert.ok(matches("AI", "Data and AI"));

// 2. B.Tech CSE Final Year + Second Year stage gating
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
    finy_q4: "Programming",
    finy_q5: "Interviews",
    finy_q6_hours: "7 to 10",
    finy_q6_device: "Laptop",
    finy_q6_timeline: "Within 6 months",
  },
});

assert.deepEqual(finalYear.goals, ["Software job"]);
assert.deepEqual(finalYear.specialization, ["CSE or IT"]);
assert.ok(finalYear.skills.includes("Programming"));
assert.equal(finalYear.hoursPerWeek, "7 to 10");
assert.equal(finalYear.timeline, "Within 6 months");
assert.equal(finalYear.durationYears, 4);

const result = recommend(bank, finalYear);
assert.equal(result.totalRoles, 22);
assert.ok(result.totalEligible > 0);
assert.ok(result.ranked.every((entry) => entry.eligible));
assert.ok(result.futureRoles.every((entry) => !entry.eligible));
assert.ok(result.ranked.every((entry) => entry.score <= bank.scoringLogic.max_score));
assert.equal(result.ranked.length + result.futureRoles.length, result.totalRoles);

const top = result.ranked[0];
assert.ok(top.job.goal_tags.includes("Software job"));
assert.equal(top.contributions.find((entry) => entry.key === "goal").points, 40);
assert.equal(top.contributions.find((entry) => entry.key === "specialization").points, 30);
assert.ok(top.score >= 75);
assert.ok(result.skillGaps.every((skill) => !finalYear.skills.includes(skill)));

const roadmap = buildRoadmap(bank, finalYear, result);
assert.equal(roadmap.months.length, 6);
assert.ok(roadmap.headline.includes(top.job.role));
assert.ok(roadmap.skills.length > 0);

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
    sy_q4: "Programming",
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

// 3. Class 12 Science PCM fixture (explicitly verifying why streamTop = Engineering here)
const streamProfile = deriveProfile(bank, {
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
const streamGuidance = deriveStreamGuidance(bank, streamProfile);
assert.equal(streamGuidance.degreeDirections[0].degreeId, "engineering");
assert.ok(streamGuidance.exams.length > 0);
assert.ok(streamGuidance.nextSteps.length > 0);

// 4. Class 11 Commerce Marketing (No Maths) -> MUST rank Business and Management #1 (never Engineering)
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

// 5. Class 11 Commerce Finance (With Maths) -> MUST rank Commerce and Finance #1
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
const com11FinanceGuidance = deriveStreamGuidance(bank, com11FinanceProfile);
assert.equal(com11FinanceGuidance.degreeDirections[0].degreeId, "commerce_finance");

// 6. Class 12 Science PCB & PCMB single-answer sensitivity (JEE vs NEET)
const pcb12Profile = deriveProfile(bank, {
  stage: "twelfth",
  streamId: "science_pcb",
  answers: {
    pcb12_q1: "NEET (MBBS or BDS)",
    pcb12_q2: "Giving first attempt this year",
    pcb12_q3: "Doing well",
    pcb12_q4: "NEET score",
    pcb12_q5: "Biology",
    pcb12_q6_hours: "More than 10",
    pcb12_q6_device: "Smartphone",
  },
});
const pcb12Guidance = deriveStreamGuidance(bank, pcb12Profile);
assert.equal(pcb12Guidance.degreeDirections[0].degreeId, "medicine_healthcare");

const pcmbJeeProfile = deriveProfile(bank, {
  stage: "twelfth",
  streamId: "science_pcmb",
  answers: {
    pcmb12_q1: "Yes, going for JEE",
    pcmb12_q2: "Preparing seriously for one exam",
    pcmb12_q3: "Doing well",
    pcmb12_q4: "Score in chosen exam",
    pcmb12_q5: "Physics",
    pcmb12_q6_hours: "More than 10",
    pcmb12_q6_device: "Laptop",
  },
});
const pcmbNeetProfile = deriveProfile(bank, {
  stage: "twelfth",
  streamId: "science_pcmb",
  answers: {
    pcmb12_q1: "Yes, going for NEET",
    pcmb12_q2: "Preparing seriously for one exam",
    pcmb12_q3: "Doing well",
    pcmb12_q4: "Score in chosen exam",
    pcmb12_q5: "Biology",
    pcmb12_q6_hours: "More than 10",
    pcmb12_q6_device: "Laptop",
  },
});
assert.equal(deriveStreamGuidance(bank, pcmbJeeProfile).degreeDirections[0].degreeId, "engineering");
assert.equal(deriveStreamGuidance(bank, pcmbNeetProfile).degreeDirections[0].degreeId, "medicine_healthcare");

// 7. BBA Finance progression across 1st Year, 2nd Year, Final Year, Recent Graduate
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

const bba1 = runBbaStage("graduation", "first_year", {
  fy_q1: "Finance",
  fy_q2: "Personal interest",
  fy_q3: "Corporate job",
  fy_q4: "Numbers",
  fy_q5: "Excel",
  fy_q6_hours: "3 to 6",
  fy_q6_device: "Laptop",
});
assert.equal(bba1.res.totalEligible, 0);
assert.equal(bba1.res.futureRoles[0].job.role, "Financial Analyst (Commerce side)");
assert.equal(bba1.res.futureRoles[0].educationEligibilityStatus, "Future Target");
assert.equal(bba1.res.futureRoles[0].readinessStatus, "Future Target — Complete Required Stage");
assert.ok(bba1.res.futureRoles[0].missingQualifications.some((m) => m.includes("final year")));

const bba2Finance = runBbaStage("graduation", "second_year", {
  sy_q1: "Finance",
  sy_q2: ["Club or society", "Internship"],
  sy_q3: "Corporate job",
  sy_q4: "Excel",
  sy_q5: "Practical experience",
  sy_q6_hours: "7 to 10",
  sy_q6_device: "Laptop",
});
assert.equal(bba2Finance.res.totalEligible, 0);
assert.equal(bba2Finance.res.futureRoles[0].job.role, "Financial Analyst (Commerce side)");
assert.ok(bba2Finance.res.futureRoles[0].score >= 85);

const bbaFinalFinance = runBbaStage("graduation", "final_year", {
  finy_q1: "Corporate job",
  finy_q2_spec: "Finance",
  finy_q2_exp: ["Internship"],
  finy_q3: "Registered with placement cell",
  finy_q4: "Excel",
  finy_q5: "Interviews",
  finy_q6_hours: "7 to 10",
  finy_q6_device: "Laptop",
  finy_q6_timeline: "Within 6 months",
});
assert.ok(bbaFinalFinance.res.totalEligible > 0);
assert.equal(bbaFinalFinance.res.ranked[0].job.role, "Financial Analyst (Commerce side)");
assert.equal(bbaFinalFinance.res.ranked[0].eligible, true);
assert.equal(bbaFinalFinance.res.ranked[0].educationEligibilityStatus, "Eligible Now");
assert.equal(bbaFinalFinance.res.ranked[0].readinessStatus, "Eligible — Build Missing Skills");

const bbaRecentGrad = runBbaStage("recent_graduate", "recent_graduate", {
  rg_q1: "Less than 3 months ago",
  rg_q2: "Job hunting",
  rg_q3: "Corporate job",
  rg_q4_spec: "Finance",
  rg_q4_exp: ["Internship"],
  rg_q5: "Excel",
  rg_q6: "Few or no interview calls",
  rg_q7_search: "Up to 3 months",
  rg_q7_relocate: "Yes",
});
assert.equal(bbaRecentGrad.res.totalEligible, bbaRecentGrad.res.totalRoles);
assert.equal(bbaRecentGrad.res.futureRoles.length, 0);
assert.ok(bbaRecentGrad.res.ranked.some((r) => r.job.role === "Financial Analyst (Commerce side)"));

// 8. BBA 2nd-year single-answer sensitivity + Undecided calibration
const bba2Marketing = runBbaStage("graduation", "second_year", {
  sy_q1: "Marketing",
  sy_q2: ["Club or society", "Internship"],
  sy_q3: "Corporate job",
  sy_q4: "Social media",
  sy_q5: "Practical experience",
  sy_q6_hours: "7 to 10",
  sy_q6_device: "Laptop",
});
assert.equal(bba2Marketing.res.futureRoles[0].job.role, "Digital Marketing Executive");

const bba2Startup = runBbaStage("graduation", "second_year", {
  sy_q1: "Entrepreneurship",
  sy_q2: ["Freelancing or startup"],
  sy_q3: "Own startup",
  sy_q4: "Leadership",
  sy_q5: "Contacts and guidance",
  sy_q6_hours: "More than 10",
  sy_q6_device: "Laptop",
});
assert.equal(bba2Startup.res.futureRoles[0].job.role, "Entrepreneur / Startup Founder");

const bba2Undecided = runBbaStage("graduation", "second_year", {
  sy_q1: "Not sure",
  sy_q2: ["None yet"],
  sy_q3: "Not sure",
  sy_q4: "None yet",
  sy_q5: "Clarity on my goal",
  sy_q6_hours: "3 to 6",
  sy_q6_device: "Smartphone",
});
const topUndecided = bba2Undecided.res.futureRoles[0];
assert.ok(
  topUndecided.score <= 20,
  `Undecided profile score (${topUndecided.score}) must stay calibrated <= 20`,
);
assert.equal(
  topUndecided.contributions.find((c) => c.key === "specialization").points,
  0,
  "Wildcard spec must award 0 points when user selects Not sure",
);
assert.ok(topUndecided.whyMatches.includes("still exploring"));

// 9. Medical License Track Isolation (MBBS vs B.Pharm)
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
    finy_q4: "Clinical skills",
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

const bpharmProfile = deriveProfile(bank, {
  stage: "graduation",
  degreeId: "medicine_healthcare",
  course: "B.Pharm",
  durationYears: 4,
  yearStage: "final_year",
  answers: {
    finy_q1: "Pharma industry",
    finy_q2_spec: "Pharmacy",
    finy_q2_exp: ["Hospital posting"],
    finy_q3: "Applying to jobs or colleges",
    finy_q4: "Lab techniques",
    finy_q5: "Interviews",
    finy_q6_hours: "7 to 10",
    finy_q6_device: "Laptop",
    finy_q6_timeline: "Within 6 months",
  },
});
const bpharmResult = recommend(bank, bpharmProfile);
assert.equal(bpharmResult.ranked[0].job.role, "Pharmacist");
const mbbsDocForBpharm = [...bpharmResult.ranked, ...bpharmResult.futureRoles].find(
  (r) => r.job.role === "MBBS Doctor / Junior Resident",
);
assert.equal(mbbsDocForBpharm.eligible, false);

// 10. 2-Year Degree (Education / B.Ed) stage ordering
const bedFirst = deriveProfile(bank, {
  stage: "graduation",
  degreeId: "education",
  course: "B.Ed",
  durationYears: 2,
  yearStage: "first_year",
  answers: {
    fy_q1: "Secondary teaching",
    fy_q2: "Personal interest",
    fy_q3: "Government school teacher",
    fy_q4: "Classroom teaching",
    fy_q5: "Subject knowledge",
    fy_q6_hours: "7 to 10",
    fy_q6_device: "Laptop",
  },
});
const bedFirstRes = recommend(bank, bedFirst);
assert.equal(bedFirstRes.totalEligible, 0);
const bedFinal = deriveProfile(bank, {
  stage: "graduation",
  degreeId: "education",
  course: "B.Ed",
  durationYears: 2,
  yearStage: "final_year",
  answers: {
    finy_q1: "Government school teacher",
    finy_q2_spec: "Secondary teaching",
    finy_q2_exp: ["Internship"],
    finy_q3: "Preparing for exams (from list X)",
    finy_q4: "Classroom communication",
    finy_q5: "Exam score",
    finy_q6_hours: "7 to 10",
    finy_q6_device: "Laptop",
    finy_q6_timeline: "Within 6 months",
  },
});
const bedFinalRes = recommend(bank, bedFinal);
assert.ok(bedFinalRes.totalEligible > 0);
assert.equal(bedFinalRes.ranked[0].job.role, "Secondary School Teacher (Govt.)");

// 11. All 12 Degrees + All 4 Parent Sections + Repeat-Run Determinism
for (const degree of bank.degrees) {
  const course = degree.courses[0];
  const dur = course.duration_years;
  const spec = degree.banks.S.find((s) => s !== "Not sure" && s !== "Other") ?? "";
  const goal = degree.banks.G.find((g) => g !== "Not sure") ?? "";
  const skill = degree.banks.K.find((k) => k !== "None yet") ?? "";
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
      finy_q4: skill,
      finy_q5: "Interviews",
      finy_q6_hours: "7 to 10",
      finy_q6_device: "Laptop",
      finy_q6_timeline: "Within 6 months",
    },
  });
  const r1 = recommend(bank, prof);
  const r2 = recommend(bank, prof);
  assert.ok(r1.totalRoles > 0, `Degree ${degree.id} has roles`);
  assert.ok(r1.ranked.length > 0, `Degree ${degree.id} final year has eligible roles`);
  assert.deepEqual(
    r1.ranked.map((x) => [x.job.id, x.score, x.readinessStatus]),
    r2.ranked.map((x) => [x.job.id, x.score, x.readinessStatus]),
    `Deterministic ranking check for ${degree.id}`,
  );
  const rm = buildRoadmap(bank, prof, r1);
  assert.equal(rm.months.length, 6);
}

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

console.log("engine checks passed", {
  roles: result.totalRoles,
  eligible: result.totalEligible,
  top: top.job.role,
  topScore: top.score,
  secondYearEligible: secondResult.totalEligible,
  streamTopPcm: streamGuidance.degreeDirections[0].degreeName,
  com11MarketingTop: com11MarketingGuidance.degreeDirections[0].degreeName,
  com11FinanceTop: com11FinanceGuidance.degreeDirections[0].degreeName,
  bba2FinanceTop: bba2Finance.res.futureRoles[0].job.role,
  bba2FinanceScore: bba2Finance.res.futureRoles[0].score,
  bba2MarketingTop: bba2Marketing.res.futureRoles[0].job.role,
  bba2StartupTop: bba2Startup.res.futureRoles[0].job.role,
  bba2UndecidedTopScore: topUndecided.score,
  mbbsTop: mbbsResult.ranked[0].job.role,
  bpharmTop: bpharmResult.ranked[0].job.role,
  bedFinalTop: bedFinalRes.ranked[0].job.role,
  degreesVerified: bank.degrees.length,
  parentSectionsVerified: bank.parentSections.length,
});
