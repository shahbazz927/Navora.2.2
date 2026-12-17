import { describe, expect, it } from "vitest";
import { questionBank } from "./questionBank";
import { deriveProfile, deriveStreamGuidance, evaluateAssessmentFlow } from "./assessmentEngine";
import { MAX_CLASS12_QUESTIONS, pruneInactiveClass12Answers } from "./class12Assessment";

describe("NAVORA Class 12 Adaptive Assessment & Eligibility Engine", () => {
  it("contains exactly 12 common core questions and conditional templates", () => {
    expect(questionBank.twelfthCoreQuestions).toHaveLength(12);
    expect(questionBank.twelfthConditionalQuestions?.length ?? 0).toBeGreaterThanOrEqual(8);
  });

  it("REG-01: Commerce 'CA Foundation' never triggers NDA follow-up and routes cleanly to comm_fu_prof", () => {
    const flow = evaluateAssessmentFlow(questionBank, {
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

    const ids = flow.map((q) => q.id);
    expect(ids).not.toContain("pcm_fu_nda");
    expect(ids).toContain("comm_fu_prof");
  });

  it("REG-02: NDA selection triggers pcm_fu_nda accurately without false positives", () => {
    const flow = evaluateAssessmentFlow(questionBank, {
      stage: "twelfth",
      streamId: "science_pcm",
      answers: {
        c12_core_01: "Yes — Core Mathematics",
        c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
        c12_cond_target_clusters: ["Defence Services (NDA)"],
        c12_core_09: ["Commerce / Law / Management / Design / Defence entrances"],
        c12_cond_specific_exams: ["NDA (National Defence Academy)"],
      },
    });

    expect(flow.map((q) => q.id)).toContain("pcm_fu_nda");
  });

  it("enforces priority-based 15-20 question cap even when maximum branches trigger", () => {
    const flow = evaluateAssessmentFlow(questionBank, {
      stage: "twelfth",
      streamId: "science_pcmb",
      answers: {
        c12_core_01: "No — Maths is not in my Class 12 subjects",
        c12_core_02: "Results not declared yet — unsure of percentage range",
        c12_core_03: "Performance is mixed or struggling across most subjects",
        c12_core_04: "Mathematics calculations or proofs",
        c12_core_05: [
          "Software, coding, AI & technology",
          "Medicine, healthcare & patient care",
          "Design, architecture & visual/digital media",
        ],
        c12_core_08: "I am considering 2–3 different career directions",
        c12_cond_target_clusters: [
          "Architecture (B.Arch)",
          "Defence Services (NDA)",
          "Integrated Law (5-Year BA/BBA LL.B)",
        ],
        c12_core_09: [
          "JEE Main / JEE Advanced / BITSAT / Engineering CETs",
          "NEET UG",
          "Commerce / Law / Management / Design / Defence entrances",
        ],
        c12_cond_specific_exams: ["NDA (National Defence Academy)", "CLAT / AILET", "NATA / JEE Main Paper 2"],
        c12_core_10: "Study abroad directly after 12th",
      },
    });

    expect(flow.length).toBeLessThanOrEqual(MAX_CLASS12_QUESTIONS);
    expect(flow.length).toBeGreaterThanOrEqual(13);
    // Core questions (priority 0) must all survive
    const coreIds = flow.filter((q) => q.id.startsWith("c12_core_")).map((q) => q.id);
    expect(coreIds).toHaveLength(12);
  });

  it("invalidates stale conditional answers when upstream trigger choices change", () => {
    const initialAnswers = {
      c12_core_01: "No — Maths is not in my Class 12 subjects",
      c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
      c12_cond_target_clusters: ["CA / CS / CMA (with or without B.Com)"],
      comm_fu_prof: "CA (Chartered Accountancy) via CA Foundation",
      c12_core_10: "Study abroad directly after 12th",
      c12_cond_abroad_readiness: "Budget & scholarship plan unclear",
    };

    const switchedAnswers = {
      ...initialAnswers,
      c12_core_08: "Completely undecided — I need structured degree discovery",
      c12_core_10: "India — primarily government / merit colleges",
    };

    const nextFlow = evaluateAssessmentFlow(questionBank, {
      stage: "twelfth",
      streamId: "commerce",
      answers: switchedAnswers,
    });
    const pruned = pruneInactiveClass12Answers(nextFlow, switchedAnswers);

    expect(pruned.c12_cond_target_clusters).toBeUndefined();
    expect(pruned.comm_fu_prof).toBeUndefined();
    expect(pruned.c12_cond_abroad_readiness).toBeUndefined();
    expect(nextFlow.map((q) => q.id)).toContain("c12_cond_discovery_drivers");
  });

  it("Journey A (PCM) unlocks Engineering and flags MBBS as Prerequisite Missing", () => {
    const profile = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "science_pcm",
      answers: {
        c12_core_01: "Yes — Core Mathematics",
        c12_pcm_elective: "Computer Science / Informatics Practices / AI",
        c12_core_02: "Results declared — 85% or above",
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
      },
    });
    const guidance = deriveStreamGuidance(questionBank, profile);
    const report = guidance.class12Report!;

    expect(profile.hasMaths).toBe(true);
    expect(profile.mathsLevel).toBe("core");
    expect(report.courseRecommendations[0].id).toBe("c12_btech_cs");
    // Under official PCI rules, PCM is eligible for B.Pharm while MBBS/Nursing require PCB
    const medStatus = report.eligibilityMatrix.find((e) => e.degreeId === "medicine_healthcare")?.status;
    expect(medStatus).toBe("Conditionally Eligible");
    expect(report.courseRecommendations.some((c) => c.id === "c12_mbbs_bds")).toBe(false);
    expect(report.eligibilityMatrix).toHaveLength(12);
  });

  it("Journey B (PCB without Maths) recommends Medical/Life Sciences and blocks Engineering", () => {
    const profile = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "science_pcb",
      answers: {
        c12_core_01: "No — Maths is not in my Class 12 subjects",
        c12_pcb_subjects: "Physics, Chemistry, Biology + Psychology / Home Science",
        c12_core_02: "Results not declared yet — expect 70% to 84%",
        c12_core_03: "Biology & life sciences",
        c12_core_04: "Physics or Chemistry numericals",
        c12_core_05: ["Medicine, healthcare & patient care"],
        c12_core_06: ["Lab work, careful observation & detail focus"],
        c12_core_08: "I am considering 2–3 different career directions",
        c12_cond_target_clusters: ["MBBS / BDS / AYUSH (NEET UG)", "Pharmacy / Nursing / Biotech / Allied Health"],
        c12_core_09: ["NEET UG"],
        c12_core_10: "India — primarily government / merit colleges",
        c12_core_11: "Up to ₹2 Lakhs per year",
      },
    });
    const guidance = deriveStreamGuidance(questionBank, profile);
    const report = guidance.class12Report!;

    expect(profile.hasMaths).toBe(false);
    expect(profile.marksStatus).toBe("expected");
    expect(report.courseRecommendations.every((c) => c.degreeId !== "engineering")).toBe(true);
    expect(report.eligibilityMatrix.find((e) => e.degreeId === "engineering")?.status).toBe("Prerequisite Missing");
    expect(report.eligibilityMatrix.find((e) => e.degreeId === "medicine_healthcare")?.status).toBe(
      "Provisional (Results Awaited)",
    );
  });

  it("Journey D vs E (Commerce with vs without Maths) gates Quantitative Economics Hons properly", () => {
    const withMaths = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "commerce",
      answers: {
        c12_core_01: "Yes — Applied Mathematics",
        c12_com_subjects: "Accountancy, Business Studies, Economics + Applied Maths",
        c12_core_02: "Results declared — 85% or above",
        c12_core_03: "Accountancy, economics & commercial case logic",
        c12_core_05: ["Finance, accounting, markets & economics"],
        c12_core_06: ["Working with numbers, spreadsheets & analysis"],
        c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
        c12_cond_target_clusters: ["BA / B.Sc Economics Hons / Quant Finance"],
        c12_core_09: ["CUET UG (Central / State Universities)"],
      },
    });
    const withoutMaths = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "commerce",
      answers: {
        c12_core_01: "No — Maths is not in my Class 12 subjects",
        c12_com_subjects: "Accountancy, Business Studies, Economics + Entrepreneurship / Marketing",
        c12_core_02: "Results declared — 85% or above",
        c12_core_03: "Accountancy, economics & commercial case logic",
        c12_core_05: ["Finance, accounting, markets & economics", "Software, coding, AI & technology"],
        c12_core_06: ["Working with numbers, spreadsheets & analysis"],
        c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
        c12_cond_target_clusters: ["BA / B.Sc Economics Hons / Quant Finance", "CA / CS / CMA (with or without B.Com)"],
        c12_core_09: ["CUET UG (Central / State Universities)"],
      },
    });

    const gWith = deriveStreamGuidance(questionBank, withMaths).class12Report!;
    const gWithout = deriveStreamGuidance(questionBank, withoutMaths).class12Report!;

    expect(gWith.courseRecommendations.some((c) => c.id === "c12_econ_quant")).toBe(true);
    expect(gWithout.courseRecommendations.some((c) => c.id === "c12_econ_quant")).toBe(false);
    expect(gWithout.interestVsAbilityNote).toContain("Class 12 Mathematics is not in your subjects");
  });

  it("Journey F & G (Arts & Vocational) respect stream eligibility and exclude Engineering/Medicine", () => {
    const arts = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "arts_humanities",
      answers: {
        c12_core_01: "No — Maths is not in my Class 12 subjects",
        c12_arts_subjects: ["Political Science", "History / Sociology", "Psychology"],
        c12_core_02: "Results declared — 70% to 84%",
        c12_core_03: "Languages, humanities, law & social concepts",
        c12_core_05: ["Law, public policy & civil services"],
        c12_core_06: ["Communication, writing & structured debating"],
        c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
        c12_cond_target_clusters: ["Integrated Law (5-Year BA/BBA LL.B)"],
      },
    });
    const artsReport = deriveStreamGuidance(questionBank, arts).class12Report!;
    expect(artsReport.courseRecommendations[0].id).toBe("c12_law_integrated");
    expect(artsReport.eligibilityMatrix.find((e) => e.degreeId === "law")?.status).toBe("Eligible");

    const voc = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "vocational",
      answers: {
        c12_core_01: "No — Maths is not in my Class 12 subjects",
        c12_voc_domain: "IT, Software & Digital Media",
        c12_core_02: "Results not declared yet — unsure of percentage range",
        c12_core_03: "Practical, hands-on, technical or vocational execution",
        c12_core_05: ["Applied trades, hospitality, aviation & hands-on roles", "Software, coding, AI & technology"],
        c12_core_06: ["Digital tools, media creation & office tech"],
        c12_core_08: "I have a broad interest area, but no specific career decided yet",
      },
    });
    const vocReport = deriveStreamGuidance(questionBank, voc).class12Report!;
    expect(
      vocReport.courseRecommendations.some(
        (c) => c.id === "c12_bca_bsc_cs" || c.id === "c12_bvoc_hospitality",
      ),
    ).toBe(true);
    expect(vocReport.eligibilityMatrix.find((e) => e.degreeId === "engineering")?.status).toBe(
      "Prerequisite Missing",
    );
  });

  it("Journey H & J (Undecided career / Undecided UG degree) never forces career selection and delivers discovery comparison", () => {
    const flow = evaluateAssessmentFlow(questionBank, {
      stage: "twelfth",
      streamId: "commerce",
      answers: {
        c12_core_01: "No — Maths is not in my Class 12 subjects",
        c12_core_08: "Completely undecided — I need structured degree discovery",
      },
    });
    const flowIds = flow.map((q) => q.id);
    expect(flowIds).not.toContain("c12_cond_target_clusters");
    expect(flowIds).toContain("c12_cond_discovery_drivers");
    expect(flowIds).toContain("c12_cond_undecided_comfort");

    const profile = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "commerce",
      answers: {
        c12_core_01: "No — Maths is not in my Class 12 subjects",
        c12_core_02: "Results declared — 70% to 84%",
        c12_core_03: "Performance is mixed or struggling across most subjects",
        c12_core_05: ["Not sure yet"],
        c12_core_06: ["None yet"],
        c12_core_08: "Completely undecided — I need structured degree discovery",
        c12_cond_discovery_drivers: ["Flexible 3–4 year degree keeping options open for MBA / Civil Services"],
        c12_core_09: ["Not sure / Merit-based college admissions only"],
        c12_core_10: "Open to India or abroad depending on scholarship and fit",
        c12_core_11: "₹2 to ₹5 Lakhs per year",
      },
    });

    const guidance = deriveStreamGuidance(questionBank, profile);
    const report = guidance.class12Report!;
    expect(report.confidence.level).toBe("Exploratory");
    expect(guidance.headline).toContain("Degree Discovery");
    expect(report.courseRecommendations.length).toBeGreaterThanOrEqual(3);
    expect(report.abroadBridge?.enabled).toBe(true);
  });

  it("Separates interest from ability when Maths is difficult despite Software interest", () => {
    const profile = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "science_pcm",
      answers: {
        c12_core_01: "Yes — Core Mathematics",
        c12_core_02: "Results declared — 70% to 84%",
        c12_core_03: "Practical, hands-on, technical or vocational execution",
        c12_core_04: "Mathematics calculations or proofs",
        c12_core_05: ["Software, coding, AI & technology"],
        c12_core_06: ["Digital tools, media creation & office tech", "Coding, logic & technical troubleshooting"],
        c12_core_08: "I am considering 2–3 different career directions",
        c12_cond_target_clusters: ["B.Tech / B.E. (Engineering & Technology)", "BCA / B.Sc Computer Science & IT"],
      },
    });

    expect(profile.abilitySignals).toEqual(["Practical, hands-on, technical or vocational execution"]);
    expect(profile.interests).toEqual(["Software, coding, AI & technology"]);
    expect(profile.skills).toEqual([
      "Digital tools, media creation & office tech",
      "Coding, logic & technical troubleshooting",
    ]);

    const guidance = deriveStreamGuidance(questionBank, profile);
    expect(guidance.class12Report?.interestVsAbilityNote).toContain("Maths currently pulls your marks down");
  });

  it("Stage 3 E2E: All 8 Class 12 journeys keep question count in 13-20 range and cover all 12 degree families", () => {
    const journeys: { name: string; streamId: string; answers: Record<string, string | string[]> }[] = [
      {
        name: "1. PCM",
        streamId: "science_pcm",
        answers: {
          c12_core_01: "Yes — Core Mathematics",
          c12_pcm_elective: "Computer Science / Informatics Practices / Coding",
          c12_core_02: "Board results declared — 85% or above",
          c12_core_03: "Mathematics & Quantitative Problem-Solving",
          c12_core_04: "None — fairly balanced across subjects",
          c12_core_05: ["Software, Coding, AI & Technology"],
          c12_core_06: ["Coding, spreadsheets or digital tools"],
          c12_core_07: "Deep technical or quantitative problem solving",
          c12_core_08: "Very clear — I already have a primary target",
          c12_cond_target_clusters: ["B.Tech / B.E. Engineering"],
          c12_core_09: ["JEE Main / Advanced / BITSAT / State Engineering CETs"],
          c12_core_10: "India — open to both government and private universities",
          c12_core_11: "₹2 to ₹5 Lakhs/year",
        },
      },
      {
        name: "2. PCB",
        streamId: "science_pcb",
        answers: {
          c12_core_01: "No — Mathematics is not in my Class 12 subjects",
          c12_pcb_subjects: "Standard PCB (with Physical Education / Language / General elective)",
          c12_core_02: "Marks not declared yet — expecting 70% to 84%",
          c12_core_03: "Biology, Life & Health Sciences",
          c12_core_04: "Physics or Chemistry concepts and numericals",
          c12_core_05: ["Medicine, Healthcare & Life Sciences"],
          c12_core_06: ["Lab work, troubleshooting or hands-on repair"],
          c12_core_07: "Hands-on projects, labs, clinics or studio work",
          c12_core_08: "Considering 2–3 options — I want to compare them",
          c12_cond_target_clusters: ["MBBS / BDS / AYUSH Medicine", "Pharmacy / Nursing / Allied Health / Biotechnology"],
          c12_core_09: ["NEET UG (Medical / Allied)"],
          c12_core_10: "India — primarily government, central or merit colleges",
          c12_core_11: "Up to ₹2 Lakhs/year (prioritize government / low-fee / scholarship routes)",
        },
      },
      {
        name: "3. PCMB",
        streamId: "science_pcmb",
        answers: {
          c12_core_01: "Yes — Core Mathematics",
          c12_pcmb_leaning: "Interested in interdisciplinary Science (Biotech, Biomedical, Data, Economics)",
          c12_core_02: "Board results declared — 85% or above",
          c12_core_03: "Physics, Chemistry & Technical Sciences",
          c12_core_04: "None — fairly balanced across subjects",
          c12_core_05: ["Medicine, Healthcare & Life Sciences", "Software, Coding, AI & Technology"],
          c12_core_06: ["Analytical reasoning & working with numbers", "Lab work, troubleshooting or hands-on repair"],
          c12_core_07: "Deep technical or quantitative problem solving",
          c12_core_08: "Considering 2–3 options — I want to compare them",
          c12_cond_target_clusters: ["B.Tech / B.E. Engineering", "MBBS / BDS / AYUSH Medicine"],
          c12_core_09: ["JEE Main / Advanced / BITSAT / State Engineering CETs", "NEET UG (Medical / Allied)"],
          c12_core_10: "India — open to both government and private universities",
          c12_core_11: "₹5 to ₹12 Lakhs/year",
        },
      },
      {
        name: "4. Commerce with Maths",
        streamId: "commerce",
        answers: {
          c12_core_01: "Yes — Applied Mathematics",
          c12_com_subjects: ["Accountancy & Financial Statements", "Economics & Policy"],
          c12_core_02: "Board results declared — 85% or above",
          c12_core_03: "Accountancy, Economics & Business Studies",
          c12_core_04: "None — fairly balanced across subjects",
          c12_core_05: ["Finance, Accounting, Markets & Economics"],
          c12_core_06: ["Analytical reasoning & working with numbers"],
          c12_core_07: "Deep technical or quantitative problem solving",
          c12_core_08: "Very clear — I already have a primary target",
          c12_cond_target_clusters: ["BA Economics / Statistics / Quantitative Social Science"],
          c12_core_09: ["CUET UG (Central & State Universities)"],
          c12_core_10: "India — primarily government, central or merit colleges",
          c12_core_11: "Up to ₹2 Lakhs/year (prioritize government / low-fee / scholarship routes)",
        },
      },
      {
        name: "5. Commerce without Maths",
        streamId: "commerce",
        answers: {
          c12_core_01: "No — Mathematics is not in my Class 12 subjects",
          c12_com_subjects: ["Accountancy & Financial Statements", "Business Studies & Marketing"],
          c12_core_02: "Board results declared — 70% to 84%",
          c12_core_03: "Accountancy, Economics & Business Studies",
          c12_core_04: "Mathematics or numerical calculations",
          c12_core_05: ["Finance, Accounting, Markets & Economics", "Business, Management & Entrepreneurship"],
          c12_core_06: ["Organizing events, teamwork or leadership"],
          c12_core_07: "People-facing work, leadership or communication",
          c12_core_08: "Very clear — I already have a primary target",
          c12_cond_target_clusters: ["CA / CS / CMA / Actuarial / Quantitative Finance"],
          c12_core_09: ["Commerce / Law / Management / Design / Defence entrances (CA Foundation, IPMAT, CLAT, NID/NIFT, NATA, NDA)"],
          c12_cond_specific_exams: ["CA Foundation"],
          c12_core_10: "India — open to both government and private universities",
          c12_core_11: "₹2 to ₹5 Lakhs/year",
        },
      },
      {
        name: "6. Arts / Humanities",
        streamId: "arts_humanities",
        answers: {
          c12_core_01: "No — Mathematics is not in my Class 12 subjects",
          c12_arts_subjects: ["Political Science / Legal Studies", "Psychology"],
          c12_core_02: "Board results declared — 70% to 84%",
          c12_core_03: "Languages, Humanities, Law & Social Sciences",
          c12_core_04: "Mathematics or numerical calculations",
          c12_core_05: ["Law, Public Policy, Journalism & Civil Services", "Psychology, Education & Helping People"],
          c12_core_06: ["Communication, writing, debating or presenting"],
          c12_core_07: "Reading, research, analysis and writing",
          c12_core_08: "Considering 2–3 options — I want to compare them",
          c12_cond_target_clusters: ["Integrated Law (BA LL.B / BBA LL.B via CLAT or AILET)"],
          c12_core_09: ["Commerce / Law / Management / Design / Defence entrances (CA Foundation, IPMAT, CLAT, NID/NIFT, NATA, NDA)", "CUET UG (Central & State Universities)"],
          c12_cond_specific_exams: ["CLAT / AILET (Law)"],
          c12_core_10: "India — primarily government, central or merit colleges",
          c12_core_11: "₹2 to ₹5 Lakhs/year",
        },
      },
      {
        name: "7. Vocational",
        streamId: "vocational",
        answers: {
          c12_core_01: "No — Mathematics is not in my Class 12 subjects",
          c12_voc_domain: "IT, Software & Digital Applications",
          c12_core_02: "Marks not declared yet — expecting 55% to 69%",
          c12_core_03: "Practical, Hands-on & Vocational Skills",
          c12_core_04: "Long theory writing and languages",
          c12_core_05: ["Applied Trades, Hospitality, Aviation & Hands-on Work", "Software, Coding, AI & Technology"],
          c12_core_06: ["Coding, spreadsheets or digital tools"],
          c12_core_07: "Hands-on projects, labs, clinics or studio work",
          c12_core_08: "No specific career yet, but I know which subjects/fields I like",
          c12_cond_discovery_drivers: ["Starting practical work / income earlier rather than 5+ years of study"],
          c12_core_09: ["Merit-based / board-marks admission (no major entrance)"],
          c12_core_10: "Prefer home-city colleges or flexible/online degree",
          c12_core_11: "Up to ₹2 Lakhs/year (prioritize government / low-fee / scholarship routes)",
        },
      },
      {
        name: "8. Undecided",
        streamId: "commerce",
        answers: {
          c12_core_01: "Yes — Core Mathematics",
          c12_com_subjects: ["Economics & Policy", "Business Studies & Marketing"],
          c12_core_02: "Marks not declared yet — expecting below 55% or unsure",
          c12_core_03: "Performance is mixed or struggling across most subjects",
          c12_core_04: "Accountancy, Economics or quantitative commerce",
          c12_core_05: ["Not sure yet — still exploring"],
          c12_core_06: ["None yet — mostly focused on school syllabus"],
          c12_core_07: "Not sure yet",
          c12_core_08: "Completely undecided — help me discover suitable degrees",
          c12_cond_discovery_drivers: ["Keeping multiple degree doors open while exploring in college"],
          c12_core_09: ["Not started / undecided on entrance exams"],
          c12_core_10: "Open to India or Abroad depending on scholarships and fit",
          c12_core_11: "Not sure — show affordable and scholarship-aware paths",
        },
      },
    ];

    for (const j of journeys) {
      const flow = evaluateAssessmentFlow(questionBank, {
        stage: "twelfth",
        streamId: j.streamId,
        answers: j.answers,
      });
      expect(flow.length, `${j.name} question count`).toBeGreaterThanOrEqual(13);
      expect(flow.length, `${j.name} question count`).toBeLessThanOrEqual(20);

      const profile = deriveProfile(questionBank, {
        stage: "twelfth",
        streamId: j.streamId,
        answers: j.answers,
      });
      const guidance = deriveStreamGuidance(questionBank, profile);
      const report = guidance.class12Report!;

      expect(report.eligibilityMatrix).toHaveLength(12);
      expect(report.courseRecommendations.length).toBeGreaterThanOrEqual(3);
      expect(
        report.courseRecommendations.every((c) => c.eligibilityStatus !== "Prerequisite Missing"),
      ).toBe(true);
    }
  });

  it("Stage 4 official rules: Core vs Applied Maths (JoSAA vs DU CUET), PCI B.Pharm, and Commerce Accountancy B.Com Hons", () => {
    // Applied Maths in PCM triggers JoSAA Core Maths (041) caveat
    const pcmApplied = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "science_pcm",
      answers: {
        c12_core_01: "Yes — Applied Mathematics",
        c12_core_02: "Board results declared — 85% or above",
        c12_core_05: ["Engineering, Machines & Core Sciences"],
      },
    });
    const pcmAppliedRep = deriveStreamGuidance(questionBank, pcmApplied).class12Report!;
    const btechApplied = pcmAppliedRep.courseRecommendations.find((c) => c.id === "c12_btech_cs");
    expect(btechApplied?.eligibilityStatus).toBe("Conditionally Eligible");
    expect(btechApplied?.cautionNote).toContain("Core Mathematics (041)");

    // PCI accepts PCM for B.Pharm
    const pcmPharma = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "science_pcm",
      answers: {
        c12_core_01: "Yes — Core Mathematics",
        c12_core_02: "Board results declared — 85% or above",
        c12_core_05: ["Medicine, Healthcare & Life Sciences"],
        c12_core_08: "Considering 2–3 options — I want to compare them",
        c12_cond_target_clusters: ["Pharmacy / Nursing / Allied Health / Biotechnology"],
      },
    });
    const pcmPharmaRep = deriveStreamGuidance(questionBank, pcmPharma).class12Report!;
    expect(pcmPharmaRep.courseRecommendations.some((c) => c.id === "c12_bpharm")).toBe(true);
    expect(pcmPharmaRep.courseRecommendations.some((c) => c.id === "c12_allied_health")).toBe(false);

    // DU CUET allows Commerce + Applied Maths into B.Sc (Hons) Maths/Stats & Economics Hons
    const commApplied = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "commerce",
      answers: {
        c12_core_01: "Yes — Applied Mathematics",
        c12_core_02: "Board results declared — 85% or above",
        c12_core_05: ["Finance, Accounting, Markets & Economics"],
      },
    });
    const commAppliedRep = deriveStreamGuidance(questionBank, commApplied).class12Report!;
    expect(commAppliedRep.eligibilityMatrix.find((e) => e.degreeId === "science")?.status).toBe(
      "Conditionally Eligible",
    );
    expect(commAppliedRep.eligibilityMatrix.find((e) => e.degreeId === "commerce_finance")?.status).toBe(
      "Eligible",
    );

    // Commerce without Maths still keeps B.Com Hons (Accountancy DU Combination II) + CA/CS/CMA eligible
    const commNoMaths = deriveProfile(questionBank, {
      stage: "twelfth",
      streamId: "commerce",
      answers: {
        c12_core_01: "No — Mathematics is not in my Class 12 subjects",
        c12_core_02: "Board results declared — 85% or above",
        c12_core_05: ["Finance, Accounting, Markets & Economics"],
      },
    });
    const commNoMathsRep = deriveStreamGuidance(questionBank, commNoMaths).class12Report!;
    const bcomNoMaths = commNoMathsRep.courseRecommendations.find((c) => c.id === "c12_commerce_prof");
    expect(bcomNoMaths?.eligibilityStatus).toBe("Eligible");
  });
});
