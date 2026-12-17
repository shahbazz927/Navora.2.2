import type {
  AssessmentProfile,
  CareerRoadmap,
  ParentGuidance,
  QuestionBank,
  RecommendationResult,
  RoadmapMilestone,
  RoadmapStageNode,
  SkillGapItem,
  StreamGuidance,
} from "../types";
import { unique } from "../lib/text.ts";

export function buildRoadmap(
  bank: QuestionBank,
  profile: AssessmentProfile,
  result: RecommendationResult,
): CareerRoadmap {
  const top = result.ranked[0] ?? result.futureRoles[0];
  const degree = bank.degrees.find((d) => d.id === result.degreeId);
  const targetRole = top?.job.role ?? result.degreeName;
  const specLabel = profile.specialization[0] ?? degree?.name ?? result.degreeName;
  const gaps = (result.prioritySkillGaps.length
    ? result.prioritySkillGaps.map((g) => g.skill)
    : result.skillGaps
  ).slice(0, 3);
  const exams = unique(profile.exams.filter((e) => !/^none yet$/i.test(e.trim())));
  const hours = profile.hoursPerWeek ?? "a consistent weekly schedule";
  const stage = profile.yearStage ?? (profile.stage === "recent_graduate" ? "recent_graduate" : "second_year");

  const coreGap1 = gaps[0] ?? result.keySkills[0] ?? "Core technical skill";
  const coreGap2 = gaps[1] ?? result.keySkills[1] ?? "Applied portfolio skill";

  if (stage === "first_year" || stage === "second_year") {
    const yearTitle = stage === "first_year" ? "First-Year Foundation" : "Second-Year Skill & Internship Prep";
    const stageNodes: RoadmapStageNode[] = [
      {
        key: "complete_assessment",
        title: "Complete Skill Assessment",
        subtitle: `Done · ${profile.course ?? result.degreeName} (${stage === "first_year" ? "1st Year" : "2nd Year"})`,
        stageGuidance: "Your baseline skills, specialization interest, and career direction are recorded.",
        actionLabel: "Review Profile",
        recommendedActions: ["Re-check your goal and elective direction each semester."],
      },
      {
        key: "build_core_skills",
        title: "Build Core Skills",
        subtitle: gaps.length ? gaps.slice(0, 3).join(", ") : result.keySkills.slice(0, 3).join(", "),
        stageGuidance: `In ${stage === "first_year" ? "1st" : "2nd"} year, focus on deep foundations in ${coreGap1} and ${coreGap2} before advanced specialization.`,
        actionLabel: "Open Skill Gaps",
        recommendedActions: [
          `Dedicate ${hours}/week to ${coreGap1}.`,
          `Pair learning with a small applied project in ${specLabel}.`,
        ],
      },
      {
        key: "explore_top_careers",
        title: "Explore Top Careers",
        subtitle: `Preparing toward ${targetRole}`,
        stageGuidance: top?.eligible
          ? `${targetRole} is already open at your stage (${top.educationEligibilityStatus}). Use this year to build hands-on projects and shadow seniors.`
          : `Because ${targetRole} typically opens in ${top?.job.min_year?.replace(/_/g, " ") ?? "final year"} (${top?.futurePotentialNote ?? "future stage"}), use this year to shadow roles and build core skills.`,
        actionLabel: "Compare Roles",
        recommendedActions: [
          `Compare ${targetRole} with 1–2 adjacent ${specLabel} tracks.`,
          "Bookmark target roles and review required skills.",
        ],
      },
      {
        key: "plan_next_step",
        title: "Plan Your Next Step",
        subtitle: stage === "first_year" ? "Clubs, basics & mini-projects" : "First summer internship / portfolio",
        stageGuidance: stage === "first_year"
          ? "Join 1 technical/career club and complete one beginner portfolio artifact before Year 2."
          : "Line up 1 summer internship, hackathon, or live project before entering 3rd/final year.",
        actionLabel: "Talk to Mentor",
        recommendedActions: [
          stage === "first_year"
            ? "Shortlist 2 electives or certificates for Year 2."
            : "Prepare a 1-page student resume and apply to 5 summer internships or live projects.",
        ],
      },
    ];

    const months: RoadmapMilestone[] = [
      {
        month: 1,
        title: `Lock ${specLabel} exploration`,
        focus: targetRole,
        actions: [
          `Read 3 junior / internship descriptions aligned with ${targetRole}.`,
          `Map how your ${profile.course ?? result.degreeName} coursework connects to ${specLabel}.`,
          "Save your top 2 target roles inside NAVORA Dashboard.",
        ],
        evidence: "A saved 2-role exploration shortlist matched to your semester.",
      },
      {
        month: 2,
        title: `Build core foundation: ${coreGap1}`,
        focus: coreGap1,
        actions: [
          `Schedule ${hours}/week specifically for hands-on ${coreGap1} practice.`,
          "Complete one structured beginner module rather than passive video bingeing.",
          "Keep weekly notes of concepts mastered.",
        ],
        evidence: "Completed beginner exercises or certification checkpoints.",
      },
      {
        month: 3,
        title: `Start a ${specLabel} mini-project`,
        focus: coreGap2,
        actions: [
          `Build 1 practical mini-project combining ${coreGap1} and ${coreGap2}.`,
          "Document what problem you solved, tools used, and results.",
          "Share with a peer, faculty member, or mentor for feedback.",
        ],
        evidence: "A GitHub repo, case file, workbook, or portfolio link.",
      },
      {
        month: 4,
        title: "Gain early practical exposure",
        focus: stage === "first_year" ? "Clubs, competitions & shadowing" : "Hackathons, live projects & internships",
        actions: [
          stage === "first_year"
            ? "Participate in 1 college competition, case event, or technical club sprint."
            : "Apply to 5 early internships, campus projects, or industry competitions.",
          `Conduct 1 informational chat with a senior or professional working as a ${targetRole}.`,
          "Update your 1-page resume with coursework and your Month 3 project.",
        ],
        evidence: "Submitted event/internship applications plus updated resume.",
      },
      {
        month: 5,
        title: "Deepen portfolio & domain aptitude",
        focus: `${specLabel} readiness`,
        actions: [
          "Expand your mini-project with a second real-world dataset or case study.",
          exams.length
            ? `Review early syllabus overlap for ${exams.slice(0, 2).join(" / ")} without overloading semester exams.`
            : "Practice 2 mock aptitude or technical fundamentals tests.",
          "Review progress against your priority skill gaps.",
        ],
        evidence: "Two verifiable portfolio artifacts.",
      },
      {
        month: 6,
        title: "Summer internship / Year-ahead transition",
        focus: "Next-semester transition",
        actions: [
          "Apply to summer training, research, or industry internship tracks.",
          "Review what you enjoyed most and refine your specialization choice.",
          "Re-run NAVORA assessment before your next academic year starts.",
        ],
        evidence: "Written plan and secured summer learning or internship track.",
      },
    ];

    return {
      headline: `${yearTitle}: 6-month plan toward ${targetRole}`,
      summary: `Built specifically for a ${stage === "first_year" ? "1st-year" : "2nd-year"} ${degree?.name ?? result.degreeName} student focusing on ${specLabel}. Emphasis is on core skill foundations, early portfolio proof, and internship readiness.`,
      stageBadge: yearTitle,
      months,
      stageNodes,
      exams,
      skills: unique([...gaps, ...result.keySkills]).slice(0, 6),
      projects: [
        `Beginner ${specLabel} case study using ${coreGap1}.`,
        `Applied mini-project demonstrating ${coreGap2}.`,
      ],
      progression: unique([
        targetRole,
        ...result.futureRoles.slice(0, 3).map((e) => e.job.role),
        ...result.ranked.slice(0, 2).map((e) => e.job.role),
      ]),
    };
  }

  if (stage === "third_year" || stage === "fourth_year") {
    const yearTitle = stage === "third_year" ? "Third-Year Pre-Placement & Exam Track" : "Fourth-Year Capstone & Career Launch";
    const stageNodes: RoadmapStageNode[] = [
      {
        key: "complete_assessment",
        title: "Complete Skill Assessment",
        subtitle: `Done · ${profile.course ?? result.degreeName}`,
        stageGuidance: "Your electives, goals, and existing experience have been scored.",
        actionLabel: "Review Profile",
        recommendedActions: ["Confirm elective alignment with top career roles."],
      },
      {
        key: "build_core_skills",
        title: "Build Core Skills",
        subtitle: gaps.length ? gaps.slice(0, 3).join(", ") : result.keySkills.slice(0, 3).join(", "),
        stageGuidance: `Bridge remaining pre-placement gaps (${coreGap1}, ${coreGap2}) with measurable project proof.`,
        actionLabel: "Open Skill Gaps",
        recommendedActions: [`Complete 1 portfolio deliverable using ${coreGap1}.`],
      },
      {
        key: "explore_top_careers",
        title: "Explore Top Careers",
        subtitle: `${result.totalEligible} eligible now · Target: ${targetRole}`,
        stageGuidance: "Narrow your top 2 target roles and validate salary, location, and skill expectations.",
        actionLabel: "Compare Roles",
        recommendedActions: [`Compare ${targetRole} side-by-side with your backup career.`],
      },
      {
        key: "plan_next_step",
        title: "Plan Your Next Step",
        subtitle: exams.length ? `Internship + ${exams.join(", ")} prep` : "Internship conversion & placement prep",
        stageGuidance: "Convert internships into PPOs or lock your entrance exam preparation schedule.",
        actionLabel: "Book Mentor Review",
        recommendedActions: ["Run a resume and interview readiness check with a human mentor."],
      },
    ];

    const months: RoadmapMilestone[] = [
      {
        month: 1,
        title: "Benchmark against hiring requirements",
        focus: targetRole,
        actions: [
          `Audit 5 real job/internship postings for ${targetRole}.`,
          `Align your college electives and capstone topic with ${specLabel}.`,
          "Refine your resume to highlight measurable outcomes.",
        ],
        evidence: "Target-role benchmark checklist and updated 1-page resume.",
      },
      {
        month: 2,
        title: `Close high-priority gap: ${coreGap1}`,
        focus: coreGap1,
        actions: [
          `Allocate ${hours}/week to advanced practice in ${coreGap1}.`,
          "Finish an industry-recognized assessment or practical assignment.",
          "Solve timed domain questions weekly.",
        ],
        evidence: "Graded assignment or completed skill assessment log.",
      },
      {
        month: 3,
        title: "Deliver a flagship capstone / portfolio piece",
        focus: coreGap2,
        actions: [
          `Build one end-to-end project combining ${coreGap1} and ${coreGap2}.`,
          "Write an executive summary showing problem, approach, and metrics.",
          "Publish publicly (GitHub / portfolio PDF).",
        ],
        evidence: "Shareable flagship project ready for recruiter screening.",
      },
      {
        month: 4,
        title: "Target internships & pre-placement tracks",
        focus: "Industry experience",
        actions: [
          "Apply to 10+ pre-placement internships or live industry engagements.",
          "Reach out to alumni in target firms for informational review.",
          "Track applications and follow-up cadence.",
        ],
        evidence: "10 targeted applications and active interview pipeline.",
      },
      {
        month: 5,
        title: exams.length ? `Structured ${exams.join(", ")} & interview prep` : "Mock interviews & technical rounds",
        focus: exams.length ? exams.join(" / ") : "Interviews",
        actions: exams.length
          ? [
              `Verify dates & mock schedule for ${exams.join(" and ")}.`,
              "Complete 1 timed full-length test each week.",
              "Balance exam prep with campus placement readiness.",
            ]
          : [
              "Run 3 mock technical/case interviews with peers or a mentor.",
              "Prepare 5 STAR stories covering your projects and internships.",
              "Fix weak spots flagged in mock feedback.",
            ],
        evidence: "Mock scores / recorded feedback log.",
      },
      {
        month: 6,
        title: "Pre-final placement & backup lock",
        focus: targetRole,
        actions: [
          "Finalize target company list and early off-campus applications.",
          "Lock higher-studies vs job backup plan cleanly.",
          "Book a human mentor review before placement season starts.",
        ],
        evidence: "Finalized placement/exam execution calendar.",
      },
    ];

    return {
      headline: `${yearTitle}: Toward ${targetRole}`,
      summary: `Tailored for your ${stage === "third_year" ? "3rd-year" : "4th-year"} timeline in ${degree?.name ?? result.degreeName}, balancing flagship portfolio proof, internship conversion, and entrance/placement gates.`,
      stageBadge: yearTitle,
      months,
      stageNodes,
      exams,
      skills: unique([...gaps, ...result.keySkills]).slice(0, 6),
      projects: (gaps.length ? gaps : result.keySkills.slice(0, 2)).map(
        (s) => `Capstone-grade project demonstrating ${s}.`,
      ),
      progression: unique([
        targetRole,
        ...result.ranked.slice(1, 4).map((e) => e.job.role),
      ]),
    };
  }

  // Final Year or Recent Graduate
  const isRecentGrad = stage === "recent_graduate";
  const stageTitle = isRecentGrad ? "Recent Graduate Career Launch" : "Final-Year Placement & Launch Plan";
  const stageNodes: RoadmapStageNode[] = [
    {
      key: "complete_assessment",
      title: "Complete Skill Assessment",
      subtitle: `Done · ${isRecentGrad ? "Graduate Profile" : "Final Year"}`,
      stageGuidance: "Your goals, specialization, skills, and urgency timeline are mapped.",
      actionLabel: "Review Profile",
      recommendedActions: ["Ensure saved career goals match your 6-month urgency."],
    },
    {
      key: "build_core_skills",
      title: "Build Core Skills",
      subtitle: gaps.length ? gaps.slice(0, 3).join(", ") : "All core skills covered",
      stageGuidance: isRecentGrad
        ? `Close job-blocking gaps (${coreGap1}, ${coreGap2}) within the first 4 weeks using focused proof.`
        : `Polish job-ready ${coreGap1} and ${coreGap2} alongside placement/interview prep.`,
      actionLabel: "View Skill Gaps",
      recommendedActions: [`Address ${coreGap1} immediately through a measurable sample deliverable.`],
    },
    {
      key: "explore_top_careers",
      title: "Explore Top Careers",
      subtitle: `${result.totalEligible} roles open now · Top: ${targetRole}`,
      stageGuidance: `You qualify immediately for ${result.totalEligible} roles in ${degree?.name ?? result.degreeName}.`,
      actionLabel: "View Career Matches",
      recommendedActions: [`Inspect full fit breakdown for ${targetRole} and compare top 3 options.`],
    },
    {
      key: "plan_next_step",
      title: "Plan Your Next Step",
      subtitle: isRecentGrad
        ? `Job sprint / ${profile.timeline ?? "3–6 month window"}`
        : exams.length
          ? `Placements + ${exams.join(", ")}`
          : `Campus & off-campus applications (${profile.timeline ?? "Within 6 months"})`,
      stageGuidance: isRecentGrad
        ? "Execute weekly targeted applications, referrals, and mock interviews with clear weekly targets."
        : "Run parallel campus placements, off-campus outreach, and any target postgraduate gate.",
      actionLabel: "Talk to Mentor",
      recommendedActions: [
        isRecentGrad
          ? "Apply to 10 tailored roles/week and practice live mock interviews."
          : "Submit placement/PG applications early and track interview rounds.",
      ],
    },
  ];

  const months: RoadmapMilestone[] = [
    {
      month: 1,
      title: isRecentGrad ? "Positioning & portfolio audit" : "Placement & application positioning",
      focus: targetRole,
      actions: [
        `Tailor your CV specifically around ${targetRole} and ${specLabel} keywords.`,
        "Inspect 5 live openings and list exact screening criteria.",
        "Fix gaps in your LinkedIn / GitHub / portfolio summary.",
      ],
      evidence: "Role-specific ATS-clean resume and curated target company list (15 firms).",
    },
    {
      month: 2,
      title: `Sprint on ${coreGap1}`,
      focus: coreGap1,
      actions: [
        `Dedicate ${hours}/week to closing ${coreGap1} with a real work sample.`,
        "Build one tangible artifact you can walk an interviewer through in 3 minutes.",
        "Check off your Priority Skill Gaps progress in NAVORA.",
      ],
      evidence: "Completed work sample linked directly on your resume.",
    },
    {
      month: 3,
      title: "Mock interviews & proof refinement",
      focus: coreGap2,
      actions: [
        `Combine ${coreGap1} and ${coreGap2} into one crisp case study or project walkthrough.`,
        "Run 2–3 mock interviews (technical/case + HR behavioural).",
        "Eliminate recurring interview blockers identified in mocks.",
      ],
      evidence: "Recorded mock feedback notes and refined project pitch.",
    },
    {
      month: 4,
      title: isRecentGrad ? "High-velocity outreach & referrals" : "Active campus & off-campus drive",
      focus: "Applications & interviews",
      actions: [
        "Submit 10+ personalized applications weekly alongside alumni/peer referrals.",
        "Track every application stage cleanly and follow up after 7 days.",
        "Adjust resume framing if call-back rate is under 10%.",
      ],
      evidence: "Active interview tracker with scheduled screening calls.",
    },
    {
      month: 5,
      title: exams.length ? `Gate execution: ${exams.join(", ")}` : "Final-round conversion & negotiation",
      focus: exams.length ? exams.join(" / ") : targetRole,
      actions: exams.length
        ? [
            `Execute final revision and mocks for ${exams.join(" and ")}.`,
            "Keep direct industry role applications open as parallel backup.",
            "Compare admission/job trade-offs objectively.",
          ]
        : [
            "Drill role-specific case studies and salary-band benchmarks.",
            "Evaluate offers across learning curve, growth, and compensation.",
            "Consult a NAVORA human mentor before accepting or turning down offers.",
          ],
      evidence: "Completed final interviews or exam attempts.",
    },
    {
      month: 6,
      title: isRecentGrad ? "Offer transition & first-90-day readiness" : "Graduation transition & onboarding",
      focus: targetRole,
      actions: [
        "Finalize job offer or higher-study enrollment.",
        "Review role expectations for your first 90 days on the job.",
        "Update your saved career plan inside NAVORA.",
      ],
      evidence: "Confirmed next career milestone.",
    },
  ];

  return {
    headline: `${stageTitle}: ${targetRole}`,
    summary: `Action-oriented ${isRecentGrad ? "graduate" : "final-year"} roadmap built for ${degree?.name ?? result.degreeName} (${specLabel}). Focuses on interview-ready proof, closing high-priority skill gaps, and converting opportunities.`,
    stageBadge: stageTitle,
    months,
    stageNodes,
    exams,
    skills: unique([...gaps, ...result.keySkills]).slice(0, 6),
    projects: (gaps.length ? gaps : result.keySkills.slice(0, 2)).map(
      (s) => `Interview-ready work sample proving ${s} for ${targetRole}.`,
    ),
    progression: unique([
      targetRole,
      ...result.ranked.slice(1, 4).map((entry) => entry.job.role),
    ]),
  };
}

export function buildStreamRoadmap(
  profile: AssessmentProfile,
  guidance: StreamGuidance,
): { roadmap: CareerRoadmap; prioritySkillGaps: SkillGapItem[] } {
  if (profile.stage === "tenth" || guidance.isClass10StreamDiscovery) {
    const primaryStream = guidance.streamDirections?.[0]?.streamName ?? "Science / Commerce / Humanities";
    const altStream = guidance.streamDirections?.[1]?.streamName ?? "your alternative stream";
    const topDeg = guidance.degreeDirections[0]?.degreeName ?? "aligned post-12th degrees";
    const favSubjects = profile.strongestSubject ?? "your strongest Class 10 subjects";

    const prioritySkillGaps: SkillGapItem[] = [
      {
        skill: "Class 10 Concept Strength & Study Routine",
        priority: "High Priority",
        currentGap: `Strong board foundations in ${favSubjects} expand your Class 11 stream eligibility.`,
        whyMatters: "Keeping board fundamentals sharp removes forced stream compromises at school admission.",
        recommendedAction: "Follow a consistent weekly schedule separating Class 10 board revision from stream exploration.",
        relatedRoles: [topDeg],
      },
      {
        skill: "Mathematics Decision Clarity (Maths vs Non-Maths)",
        priority: "High Priority",
        currentGap: guidance.mathsGuidance ?? "Verify whether your target Class 11–12 courses require Mathematics.",
        whyMatters: "Dropping Maths closes Engineering, Architecture, Economics (Hons), and Quantitative Finance; keeping it maximizes flexibility.",
        recommendedAction: "Review Class 11 Maths vs Applied Maths options with a subject teacher before stream registration.",
        relatedRoles: guidance.degreeDirections.map((d) => d.degreeName),
      },
      {
        skill: "Hands-On Stream Exploration",
        priority: "Medium Priority",
        currentGap: "Compare what daily work looks like across Science, Commerce, Humanities, and Vocational tracks.",
        whyMatters: "Testing real mini-projects prevents choosing a stream purely out of peer pressure.",
        recommendedAction: "Spend 2–3 weeks previewing beginner topics in your top two stream directions alongside a consistent weekly schedule.",
        relatedRoles: guidance.degreeDirections.map((d) => d.degreeName),
      },
    ];

    const stageNodes: RoadmapStageNode[] = [
      {
        key: "complete_assessment",
        title: "Complete Stream Discovery",
        subtitle: "Done · Class 10 Profile",
        stageGuidance: "Your favorite subjects, activities, learning style, and Maths comfort are captured.",
        actionLabel: "Review Profile",
        recommendedActions: ["Keep comparing your top 2–3 streams calmly before Class 11 lock-in."],
      },
      {
        key: "build_core_skills",
        title: "Build Core Foundations",
        subtitle: prioritySkillGaps.map((g) => g.skill).slice(0, 2).join(", "),
        stageGuidance: "Maintain a consistent weekly schedule to strengthen Class 10 subjects without premature exam burnout.",
        actionLabel: "Open Priority Focus",
        recommendedActions: [prioritySkillGaps[0].recommendedAction],
      },
      {
        key: "explore_top_careers",
        title: "Compare Stream & Degree Paths",
        subtitle: `${primaryStream.split(" (")[0]} & ${altStream.split(" (")[0]}`,
        stageGuidance: "Preview degree families behind each stream instead of locking into a single narrow job title.",
        actionLabel: "View Stream Guide",
        recommendedActions: [prioritySkillGaps[1].recommendedAction],
      },
      {
        key: "plan_next_step",
        title: "Lock Class 11 Subject Combination",
        subtitle: "Maths check + parent alignment",
        stageGuidance: "Confirm subject availability at your school and align budget & interests with your parents.",
        actionLabel: "Talk to Mentor",
        recommendedActions: [guidance.nextSteps[0] ?? "Speak with a NAVORA human career mentor."],
      },
    ];

    const months: RoadmapMilestone[] = [
      {
        month: 1,
        title: "Strengthen Class 10 board fundamentals",
        focus: favSubjects,
        actions: [
          `Maintain a consistent weekly schedule for core Class 10 revision across ${favSubjects}.`,
          "Identify which concepts feel energizing vs exhausting during weekly practice.",
          "Inspect sample Class 11 NCERT / board chapters in your top two streams.",
        ],
        evidence: "Weekly study log and 2 previewed Class 11 chapters.",
      },
      {
        month: 2,
        title: "Settle your Maths vs Non-Maths decision",
        focus: "Subject combination clarity",
        actions: [
          guidance.mathsGuidance ?? "Check whether Mathematics or Applied Maths keeps your target degrees open.",
          "Speak honestly with your Mathematics teacher about Class 11 transition readiness.",
          "Compare PCM, PCB, Commerce with Maths, Commerce without Maths, and Humanities options.",
        ],
        evidence: "Confirmed Maths vs Non-Maths preference sheet.",
      },
      {
        month: 3,
        title: `Compare ${primaryStream.split(" (")[0]} vs ${altStream.split(" (")[0]}`,
        focus: "Side-by-side stream comparison",
        actions: [
          `Explore ${topDeg} inside NAVORA Career Library to understand post-12th subjects and skills.`,
          "Try one beginner hands-on exercise or reading module from each of your top two streams.",
          "Avoid picking a stream based only on friends or coaching ads.",
        ],
        evidence: "Short comparison notes on top 2 stream directions.",
      },
      {
        month: 4,
        title: "Align interests, budget & school subject offerings",
        focus: "Family & school alignment",
        actions: [
          "Check exact Class 11 elective combinations offered by your target schools.",
          "Review degree timelines and fees calmly with parents using NAVORA Parent Guidance.",
          "Keep Vocational & Applied skill tracks visible if you prefer hands-on learning.",
        ],
        evidence: "Verified list of 2 school subject combinations that fit both interest and budget.",
      },
      {
        month: 5,
        title: "Board readiness & calm stress management",
        focus: "Pre-board / board preparation",
        actions: [
          "Stick to a consistent weekly schedule with balanced sleep and mock paper practice.",
          "Verify admission dates and stream cutoff criteria for Class 11.",
          "Schedule a 15-minute call with a NAVORA human mentor if you remain torn between two streams.",
        ],
        evidence: "Completed Class 10 revision schedule and mentor notes.",
      },
      {
        month: 6,
        title: "Smooth Class 11 stream registration",
        focus: "Class 11 onboarding",
        actions: [
          `Confirm final Class 11 registration (${primaryStream.split(" (")[0]} or ${altStream.split(" (")[0]}).`,
          "Save 3 compatible post-12th degree families in NAVORA.",
          "Re-run NAVORA's Class 11 assessment once Term 1 begins.",
        ],
        evidence: "Locked Class 11 stream choice and starter Term 1 plan.",
      },
    ];

    return {
      roadmap: {
        headline: `Class 10 Stream Discovery: Plan toward ${primaryStream.split(" (")[0]}`,
        summary: `Designed specifically for Class 10 students comparing Science, Commerce, Arts/Humanities, and Vocational tracks alongside Maths clarity — keeping focus on calm discovery using a consistent weekly schedule.`,
        stageBadge: "Class 10 Stream Discovery",
        months,
        stageNodes,
        exams: guidance.exams,
        skills: prioritySkillGaps.map((g) => g.skill),
        projects: [
          `Compare ${primaryStream.split(" (")[0]} vs ${altStream.split(" (")[0]} chapters cleanly.`,
          prioritySkillGaps[1].recommendedAction,
        ],
        progression: (guidance.streamDirections ?? []).map((s) => s.streamName),
      },
      prioritySkillGaps,
    };
  }

  const isEleventh = profile.stage === "eleventh";
  const c12 = guidance.class12Report;
  const primaryC12 = c12?.courseRecommendations[0];
  const backupC12 =
    c12?.courseRecommendations.find((c) => c.tier === "Backup Path") ??
    c12?.courseRecommendations[1];
  const topDir = primaryC12?.courseName.split(" (")[0] ?? guidance.degreeDirections[0]?.degreeName ?? "your target degree";
  const stream = profile.streamLabel ?? "School Stream";
  const subject = profile.strongestSubject && !/equal in all|mixed or struggling/i.test(profile.strongestSubject)
    ? profile.strongestSubject
    : "Core Stream Subjects";

  const prioritySkillGaps: SkillGapItem[] = c12
    ? [
        ...(profile.difficultSubject && !/none/i.test(profile.difficultSubject)
          ? [
              {
                skill: `Stabilize Challenging Area: ${profile.difficultSubject}`,
                priority: "High Priority" as const,
                currentGap: `Flagged as your toughest area while targeting ${topDir}.`,
                whyMatters:
                  "Board percentage stability keeps cutoff and backup university options unlocked.",
                recommendedAction: `Reserve ${profile.hoursPerWeek ?? "3–5 hrs"}/day slots with focused concept revision on ${profile.difficultSubject}.`,
                relatedRoles: primaryC12?.sampleCareers.map((s) => s.role) ?? [topDir],
              },
            ]
          : []),
        {
          skill: profile.skills.length
            ? `Deepen Practical Skill: ${profile.skills[0]}`
            : `Foundational Readiness for ${topDir}`,
          priority: "High Priority" as const,
          currentGap:
            profile.hasMaths === false
              ? "Focus on non-Maths analytical, communication, or digital proof alongside board prep."
              : `Core practical fluency expected for ${topDir} (${stream}).`,
          whyMatters:
            "Separating practical ability from exam anxiety strengthens interviews, portfolios, and 1st-year college readiness.",
          recommendedAction: profile.skills.length
            ? `Complete 1 small practical artifact using ${profile.skills[0]} after board mocks.`
            : "Practice 2 applied exercises weekly (spreadsheets, writing summaries, or coding/lab fundamentals).",
          relatedRoles: primaryC12?.sampleCareers.map((s) => s.role) ?? [topDir],
        },
        {
          skill: "Entrance Strategy & Cutoff Backup Readiness",
          priority: "Medium Priority" as const,
          currentGap: c12.entranceChecklist.length
            ? `Track ${c12.entranceChecklist.slice(0, 2).map((e) => e.exam).join(" + ")} alongside board dates.`
            : "Confirm merit/CUET university admission deadlines.",
          whyMatters:
            profile.marksStatus === "awaited" || profile.marksStatus === "expected"
              ? "Marks are provisional; parallel CUET/merit backups protect you from single-exam variance."
              : "Organized application tracking prevents missed counselling rounds.",
          recommendedAction: backupC12
            ? `Keep ${backupC12.courseName} active as a structured backup alongside ${topDir}.`
            : "Verify official dates and subject prerequisites across 3 target + 2 safe colleges.",
          relatedRoles: [topDir],
        },
      ]
    : profile.streamId === "commerce"
      ? [
          {
            skill: "Quantitative Maths & Spreadsheets",
            priority: "High Priority",
            currentGap: "Essential for B.Com (H), BBA Finance, CFA, and IPMAT/CUET quantitative sections.",
            whyMatters: "Top finance programs filter heavily on quantitative comfort and financial spreadsheet fluency.",
            recommendedAction: isEleventh
              ? "Build strong Class 11–12 Maths/Applied Maths basics and practice basic Excel formulas."
              : "Drill quantitative aptitude daily alongside CUET/IPMAT/CA Foundation prep.",
            relatedRoles: ["Financial Analyst", "Chartered Accountant (CA)", "Investment Analyst"],
          },
          {
            skill: "Accounting & Economics Concepts",
            priority: "High Priority",
            currentGap: "Core conceptual pillar for commerce degrees and CA/finance paths.",
            whyMatters: "Strong conceptual accounts and macroeconomics make college and professional exams far easier.",
            recommendedAction: "Master journal entries, financial statements, and follow weekly business news summaries.",
            relatedRoles: ["Chartered Accountant (CA)", "Financial Analyst", "Corporate Finance"],
          },
          {
            skill: "Analytical Writing & Communication",
            priority: "Medium Priority",
            currentGap: "Needed for BBA interviews, case competitions, and career clarity.",
            whyMatters: "Management and finance programs value structured clarity in essays and interviews.",
            recommendedAction: "Summarize 1 business/finance topic weekly in 200 clear words.",
            relatedRoles: ["Business Analyst", "MBA Finance Graduate", "Management Trainee"],
          },
        ]
      : [
          {
            skill: `${subject} Conceptual Depth`,
            priority: "High Priority",
            currentGap: `Critical foundation in ${stream} for ${topDir} admissions.`,
            whyMatters: "Board marks and entrance tests reward deep concept mastery over rote memorization.",
            recommendedAction: `Dedicate ${profile.hoursPerWeek ?? "4–6 hrs/week"} to problem solving in ${subject}.`,
            relatedRoles: [topDir],
          },
          {
            skill: "Entrance Exam Strategy & Mock Timing",
            priority: "Medium Priority",
            currentGap: guidance.exams.length
              ? `Requires familiarity with ${guidance.exams.slice(0, 2).join(" / ")} pattern.`
              : "Requires awareness of college eligibility criteria.",
            whyMatters: "Early familiarity lowers exam anxiety and leaves time for backup planning.",
            recommendedAction: `Review syllabus overlap between boards and ${guidance.exams[0] ?? "CUET"}.`,
            relatedRoles: [topDir],
          },
        ];

  const stageNodes: RoadmapStageNode[] = [
    {
      key: "complete_assessment",
      title: "Complete Skill Assessment",
      subtitle: `Done · ${profile.stageLabel} (${stream})`,
      stageGuidance: c12
        ? `Mapped ${c12.profileSummary.mathsStatus}, ${c12.profileSummary.marksSummary}, interests, and skills.`
        : "Your stream, target post-12th direction, and strongest subjects are mapped.",
      actionLabel: "Review Profile",
      recommendedActions: ["Keep subjects and career options aligned each term."],
    },
    {
      key: "build_core_skills",
      title: "Build Core Skills",
      subtitle: prioritySkillGaps.map((g) => g.skill).slice(0, 2).join(", "),
      stageGuidance: isEleventh
        ? `Class 11 priority: master ${subject} concepts and build steady study habits without burnout.`
        : `Class 12 priority: balance high board scores with targeted entrance readiness.`,
      actionLabel: "View Skill Gaps",
      recommendedActions: [prioritySkillGaps[0].recommendedAction],
    },
    {
      key: "explore_top_careers",
      title: "Explore Top Careers",
      subtitle: `${topDir} & ${backupC12?.courseName.split(" (")[0] ?? guidance.degreeDirections[1]?.degreeName ?? "related tracks"}`,
      stageGuidance: `Explore real job roles connected to ${topDir} so you understand post-degree careers before counselling.`,
      actionLabel: "Explore Degrees",
      recommendedActions: [`Compare courses under ${topDir} and inspect college prerequisites.`],
    },
    {
      key: "plan_next_step",
      title: "Plan Your Next Step",
      subtitle: isEleventh ? "Stream depth & Class 12 readiness" : `Exams (${guidance.exams.slice(0, 2).join(", ") || "CUET"}) & admissions`,
      stageGuidance: isEleventh
        ? "Use Class 11 to test interests calmly and shortlist target entrance exams before Class 12."
        : "Lock your exam calendar, 3 target colleges, and 2 realistic backup degrees.",
      actionLabel: "Talk to Mentor",
      recommendedActions: [guidance.nextSteps[0] ?? "Consult a NAVORA human career mentor."],
    },
  ];

  const months: RoadmapMilestone[] = isEleventh
    ? [
        {
          month: 1,
          title: "Strengthen Class 11 foundations",
          focus: subject,
          actions: [
            `Build weekly revision notes for ${subject} and NCERT/board fundamentals.`,
            `Explore 3 degree tracks inside ${topDir}.`,
            "Check whether Maths or specific subjects are mandatory for your target courses.",
          ],
          evidence: "Verified list of Class 12 subject & degree eligibility criteria.",
        },
        {
          month: 2,
          title: "Explore real careers behind the degree",
          focus: topDir,
          actions: [
            `Browse ${topDir} career roles in NAVORA to see salary ranges and daily skills.`,
            "Read about 2 alternative paths inside your stream so you are never locked into 1 exam.",
            "Save 3 interesting careers to your NAVORA Saved list.",
          ],
          evidence: "3 saved roles in your NAVORA Dashboard.",
        },
        {
          month: 3,
          title: "Build early practical fluency",
          focus: prioritySkillGaps[0].skill,
          actions: [
            prioritySkillGaps[0].recommendedAction,
            "Join a school club, Olympiad, or practical project related to your stream.",
            "Log what type of work you enjoy vs find tedious.",
          ],
          evidence: "One completed project, Olympiad attempt, or reflection log.",
        },
        {
          month: 4,
          title: "Understand entrance & merit pathways",
          focus: guidance.exams.slice(0, 2).join(" / ") || "CUET & College Admissions",
          actions: [
            `Review pattern and syllabus overlap for ${guidance.exams.slice(0, 2).join(" and ") || "CUET"}.`,
            "Avoid rushing into mismatched coaching before verifying interest.",
            "Discuss budget and city preferences openly with parents.",
          ],
          evidence: "Clear shortlist of 1 primary and 1 backup entrance track.",
        },
        {
          month: 5,
          title: "Practice sample questions gently",
          focus: "Exam familiarity",
          actions: [
            "Solve 1 topic-wise practice set every weekend based on Class 11 syllabus.",
            "Identify weak concepts early while time is on your side.",
            "Schedule a 15-min call with a human career mentor if undecided.",
          ],
          evidence: "Topic diagnostic tracker showing weak vs strong areas.",
        },
        {
          month: 6,
          title: "Prepare smooth transition to Class 12",
          focus: "Class 12 launch plan",
          actions: [
            "Consolidate Class 11 notes cleanly before Class 12 starts.",
            "Set a realistic weekly schedule separating board prep from entrance practice.",
            "Revisit NAVORA assessment at the start of Class 12.",
          ],
          evidence: "Class 12 study & college exploration calendar.",
        },
      ]
    : [
        {
          month: 1,
          title: "Lock target degrees & backup list",
          focus: topDir,
          actions: [
            `Shortlist 3 primary colleges in ${topDir} and 2 backup courses.`,
            "Verify exact eligibility cutoffs and domain-subject mappings.",
            "Collect official exam & form deadlines in one calendar.",
          ],
          evidence: "Finalized 5-college shortlist with deadline dates.",
        },
        {
          month: 2,
          title: "Align board syllabus with entrance exams",
          focus: guidance.exams.slice(0, 2).join(" / ") || "Boards + CUET",
          actions: [
            "Map common chapters between Class 12 boards and entrance syllabus.",
            `Practice weekly timed sections for ${guidance.exams[0] ?? "your primary exam"}.`,
            "Track accuracy per chapter.",
          ],
          evidence: "Completed syllabus-overlap tracker and weekly mock log.",
        },
        {
          month: 3,
          title: "Timed mock tests & error audit",
          focus: "Score consistency",
          actions: [
            "Attempt 1 full-length mock test every 10–14 days.",
            "Spend equal time reviewing errors as taking the test.",
            "Protect board exam writing practice.",
          ],
          evidence: "Mock score progression sheet.",
        },
        {
          month: 4,
          title: "Submit exam & university forms accurately",
          focus: "Applications",
          actions: [
            "Double-check category/domicile/subject documents before form deadlines.",
            "Submit both primary entrance and backup university applications.",
            "Prepare for interviews/portfolios if applying to BBA/Design/Law.",
          ],
          evidence: "Confirmed registration receipts for primary & backup options.",
        },
        {
          month: 5,
          title: "Peak revision & calm execution",
          focus: "Boards & entrances",
          actions: [
            "Focus on high-weightage revision and formula/concept sheets.",
            "Maintain consistent sleep and test-day routine.",
            "Keep backup options visible to reduce exam stress.",
          ],
          evidence: "Final revision checklist completed.",
        },
        {
          month: 6,
          title: "Counselling, cutoffs & admission decision",
          focus: "College selection",
          actions: [
            "Evaluate final offers by curriculum quality, fee ROI, and placement/higher-study path.",
            "Consult a NAVORA human mentor before locking your final seat.",
            "Plan summer pre-college skill prep.",
          ],
          evidence: "Confirmed college admission and 1st-year readiness plan.",
        },
      ];

  return {
    roadmap: {
      headline: `${profile.stageLabel} (${stream}): Plan toward ${topDir}`,
      summary: isEleventh
        ? `A calm, structured Class 11 roadmap focused on subject strength, real career awareness, and smart preparation without premature stress.`
        : `A balanced Class 12 roadmap combining board execution, entrance timelines, and safe degree backups.`,
      stageBadge: isEleventh ? "Class 11 Exploration" : "Class 12 Admissions",
      months,
      stageNodes,
      exams: guidance.exams,
      skills: prioritySkillGaps.map((g) => g.skill),
      projects: [
        `Compare 3 career roles connected to ${topDir}.`,
        prioritySkillGaps[0].recommendedAction,
      ],
      progression: guidance.degreeDirections.map((d) => d.degreeName),
    },
    prioritySkillGaps,
  };
}

export function buildParentRoadmap(
  profile: AssessmentProfile,
  guidance: ParentGuidance,
): CareerRoadmap {
  const label = profile.parentSectionLabel ?? "Parent";
  return {
    headline: `Parent Support Plan · ${label}`,
    summary: guidance.summary,
    stageBadge: `Parent · ${label}`,
    months: [
      {
        month: 1,
        title: "Align expectations & budget openly",
        focus: guidance.focus[0] ?? "Open conversation",
        actions: guidance.nextSteps.slice(0, 3),
        evidence: "A shared shortlist of 3 mutually agreed options.",
      },
      {
        month: 2,
        title: "Verify official eligibility & costs",
        focus: "Fees, scholarships & deadlines",
        actions: [
          "Verify annual tuition, hostel costs, and scholarship windows on official university portals.",
          "Compare realistic career outcomes rather than headline marketing claims.",
          "Schedule a joint 15-minute call with a NAVORA human career mentor.",
        ],
        evidence: "Verified cost-and-eligibility comparison sheet.",
      },
    ],
    stageNodes: [
      {
        key: "complete_assessment",
        title: "Complete Skill Assessment",
        subtitle: `Done · Parent (${label})`,
        stageGuidance: "Your goals, concerns, and budget boundaries are captured.",
        actionLabel: "Review Profile",
        recommendedActions: ["Have your child take the student assessment for side-by-side clarity."],
      },
      {
        key: "build_core_skills",
        title: "Build Core Skills",
        subtitle: "Encourage practical strengths",
        stageGuidance: "Support skill-building habits and healthy study routines rather than score pressure alone.",
        actionLabel: "View Guidance",
        recommendedActions: [guidance.nextSteps[0]],
      },
      {
        key: "explore_top_careers",
        title: "Explore Top Careers",
        subtitle: "Review real career roles together",
        stageGuidance: "Inspect verified career roles, salary ranges, and required skills in NAVORA.",
        actionLabel: "Browse Careers",
        recommendedActions: [guidance.nextSteps[1]],
      },
      {
        key: "plan_next_step",
        title: "Plan Your Next Step",
        subtitle: "Joint mentor consultation",
        stageGuidance: "Speak with a NAVORA human counsellor together to finalize realistic options.",
        actionLabel: "Talk to Mentor",
        recommendedActions: [guidance.nextSteps[2]],
      },
    ],
    exams: [],
    skills: ["Collaborative decision-making", "Budget & ROI evaluation", "Entrance calendar tracking"],
    projects: ["Jointly review your child's assessment report and saved roles."],
    progression: guidance.focus,
  };
}
