import { describe, expect, it } from "vitest";
import { questionBank } from "./questionBank";
import { evaluateAssessmentFlow } from "./assessmentEngine";
import { runAssessment } from "./assessment";
import { buildFamilyAlignmentReport } from "./familyAlignment";

describe("Parent in_12th Flow, Family Alignment & Class 12 Roadmap", () => {
  it("triggers p_fu_support_strategy on parent in_12th concern (p12_q4)", () => {
    const flow = evaluateAssessmentFlow(questionBank, {
      stage: "parent",
      parentSectionId: "in_12th",
      answers: {
        p12_q1: "Commerce",
        p12_q4: "Too much stress on my child",
      },
    });
    expect(flow.map((q) => q.id)).toContain("p_fu_support_strategy");
  });

  it("never lets parent preferences overwrite student course scores, interests, or eligibility", () => {
    const studentOutcome = runAssessment({
      stage: "twelfth",
      streamId: "commerce",
      answers: {
        c12_core_01: "No — Maths is not in my Class 12 subjects",
        c12_core_02: "Results declared — 85% or above",
        c12_core_03: "Languages, humanities, law & social concepts",
        c12_core_04: "Mathematics calculations or proofs",
        c12_core_05: ["Law, public policy & civil services"],
        c12_core_06: ["Communication, writing & structured debating"],
        c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
        c12_cond_target_clusters: ["Integrated Law (5-Year BA/BBA LL.B)"],
        c12_core_09: ["Commerce / Law / Management / Design / Defence entrances"],
        c12_cond_specific_exams: ["CLAT / AILET (Law)"],
        c12_core_10: "Study abroad directly after 12th",
        c12_core_11: "₹5 to ₹12 Lakhs per year",
      },
    });

    const parentOutcome = runAssessment({
      stage: "parent",
      parentSectionId: "in_12th",
      answers: {
        p12_q1: "Commerce",
        p12_q2: "JEE",
        p12_q3: "Top engineering or medical college",
        p12_q4: "My child has no direction",
        p12_q5: "Up to 2 lakhs per year",
        p12_q6: "No, not started yet",
      },
    });

    expect(studentOutcome.kind).toBe("stream");
    expect(parentOutcome.kind).toBe("parent");
    if (studentOutcome.kind !== "stream" || parentOutcome.kind !== "parent") return;

    const beforeScore = studentOutcome.result.guidance.class12Report?.courseRecommendations[0].fitScore;
    const beforeCourseId = studentOutcome.result.guidance.class12Report?.courseRecommendations[0].id;
    const beforeInterests = [...studentOutcome.result.profile.interests];

    const alignment = buildFamilyAlignmentReport(studentOutcome.result, parentOutcome.result);

    expect(alignment.studentScoresOverridden).toBe(false);
    expect(alignment.overallAlignment).toBe("Conversation Needed");
    expect(alignment.discussionTopics.some((t) => t.status === "Mismatch Flag")).toBe(true);
    // Verify student outcome values remain completely unchanged
    expect(studentOutcome.result.guidance.class12Report?.courseRecommendations[0].fitScore).toBe(beforeScore);
    expect(studentOutcome.result.guidance.class12Report?.courseRecommendations[0].id).toBe(beforeCourseId);
    expect(studentOutcome.result.profile.interests).toEqual(beforeInterests);
  });

  it("reports Aligned status when student and parent agree across stream, exams, autonomy, and budget", () => {
    const studentOutcome = runAssessment({
      stage: "twelfth",
      streamId: "science_pcm",
      answers: {
        c12_core_01: "Yes — Core Mathematics",
        c12_core_02: "Results declared — 85% or above",
        c12_core_03: "Mathematics & quantitative reasoning",
        c12_core_04: "None — fairly balanced across subjects",
        c12_core_05: ["Software, coding, AI & technology"],
        c12_core_06: ["Coding, logic & technical troubleshooting"],
        c12_core_08: "Yes — I have 1 very clear post-12th career/degree target",
        c12_cond_target_clusters: ["B.Tech / B.E. Engineering"],
        c12_core_09: ["JEE Main / JEE Advanced / BITSAT / Engineering CETs"],
        c12_core_10: "India — flexible (both government and private colleges)",
        c12_core_11: "₹2 to ₹5 Lakhs per year",
      },
    });

    const parentOutcome = runAssessment({
      stage: "parent",
      parentSectionId: "in_12th",
      answers: {
        p12_q1: "Science PCM",
        p12_q2: "JEE",
        p12_q3: "Their choice",
        p12_q4: "Entrance exam score",
        p12_q5: "2 to 5 lakhs per year",
        p12_q6: "Yes, we have a list ready",
      },
    });

    if (studentOutcome.kind !== "stream" || parentOutcome.kind !== "parent") {
      throw new Error("Expected stream and parent outcomes");
    }

    const alignment = buildFamilyAlignmentReport(studentOutcome.result, parentOutcome.result);
    expect(alignment.overallAlignment).toBe("Aligned");
    expect(alignment.alignmentScore).toBeGreaterThanOrEqual(80);
    expect(alignment.studentScoresOverridden).toBe(false);
    expect(studentOutcome.result.roadmap?.months).toHaveLength(6);
    expect(studentOutcome.result.prioritySkillGaps?.length).toBeGreaterThanOrEqual(2);
  });

  it("Stage 5: detects stream disagreement, financial disagreement, career disagreement, destination disagreement & stress support without altering student metrics", () => {
    // 1) Student targets India Govt merit B.Tech with low fee; Parent wants Study Abroad + high expectation mismatch + sees stress
    const studentDomestic = runAssessment({
      stage: "twelfth",
      streamId: "science_pcm",
      answers: {
        c12_core_01: "Yes — Core Mathematics",
        c12_core_02: "Board results declared — 70% to 84%",
        c12_core_03: "Physics, Chemistry & Technical Sciences",
        c12_core_04: "Mathematics or numerical calculations",
        c12_core_05: ["Software, Coding, AI & Technology"],
        c12_core_06: ["Coding, spreadsheets or digital tools"],
        c12_core_08: "Very clear — I already have a primary target",
        c12_cond_target_clusters: ["B.Tech / B.E. Engineering"],
        c12_core_09: ["JEE Main / Advanced / BITSAT / State Engineering CETs"],
        c12_core_10: "India — primarily government, central or merit colleges",
        c12_core_11: "Up to ₹2 Lakhs/year (prioritize government / low-fee / scholarship routes)",
      },
    });
    const parentAbroadDiff = runAssessment({
      stage: "parent",
      parentSectionId: "in_12th",
      answers: {
        p12_q1: "Commerce", // Stream disagreement
        p12_q2: "CUET",
        p12_q3: "Study abroad", // Career + destination disagreement
        p12_q4: "Too much stress on my child", // Stress & support
        p12_q5: "5 to 10 lakhs per year",
        p12_q6: "Need help with this",
      },
    });

    if (studentDomestic.kind !== "stream" || parentAbroadDiff.kind !== "parent") {
      throw new Error("Expected stream and parent outcomes");
    }

    const snapScore = studentDomestic.result.guidance.class12Report?.courseRecommendations[0].fitScore;
    const snapElig = JSON.stringify(studentDomestic.result.guidance.class12Report?.eligibilityMatrix);

    const report1 = buildFamilyAlignmentReport(studentDomestic.result, parentAbroadDiff.result);
    expect(report1.studentScoresOverridden).toBe(false);
    expect(report1.discussionTopics.find((t) => t.topic === "Class 12 Stream & Subject Context")?.status).toBe(
      "Discuss Together",
    );
    expect(report1.discussionTopics.find((t) => t.topic === "Degree & Career Direction")?.status).toBe(
      "Mismatch Flag",
    );
    expect(report1.discussionTopics.find((t) => t.topic === "College Budget & Destination")?.status).toBe(
      "Mismatch Flag",
    );
    expect(report1.discussionTopics.find((t) => t.topic === "Academic Load & Stress Support")?.status).toBe(
      "Discuss Together",
    );
    expect(studentDomestic.result.guidance.class12Report?.courseRecommendations[0].fitScore).toBe(snapScore);
    expect(JSON.stringify(studentDomestic.result.guidance.class12Report?.eligibilityMatrix)).toBe(snapElig);

    // 2) Student targets Study Abroad (>12L) while Parent insists on Up to 2L + Government job path
    const studentAbroad = runAssessment({
      stage: "twelfth",
      streamId: "arts_humanities",
      answers: {
        c12_core_01: "No — Mathematics is not in my Class 12 subjects",
        c12_core_02: "Board results declared — 85% or above",
        c12_core_03: "Languages, Humanities, Law & Social Sciences",
        c12_core_05: ["Psychology, Education & Helping People"],
        c12_core_08: "Very clear — I already have a primary target",
        c12_core_10: "Study Abroad directly after Class 12",
        c12_core_11: "Above ₹12 Lakhs/year (private or international options)",
      },
    });
    const parentLowBudget = runAssessment({
      stage: "parent",
      parentSectionId: "in_12th",
      answers: {
        p12_q1: "Arts and Humanities",
        p12_q2: "CUET",
        p12_q3: "Government job path",
        p12_q4: "College fees and admission",
        p12_q5: "Up to 2 lakhs per year",
        p12_q6: "Somewhat, still exploring",
      },
    });

    if (studentAbroad.kind !== "stream" || parentLowBudget.kind !== "parent") {
      throw new Error("Expected stream and parent outcomes");
    }

    const report2 = buildFamilyAlignmentReport(studentAbroad.result, parentLowBudget.result);
    expect(report2.overallAlignment).toBe("Conversation Needed");
    expect(report2.discussionTopics.find((t) => t.topic === "College Budget & Destination")?.status).toBe(
      "Mismatch Flag",
    );
  });
});
