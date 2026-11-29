import type { AssessmentInput, AssessmentOutcome } from "../types";
import { uid } from "../lib/text.ts";
import { questionBank } from "./questionBank";
import {
  deriveParentGuidance,
  deriveProfile,
  deriveStreamGuidance,
} from "./assessmentEngine";
import { recommend } from "./recommendationEngine";
import { buildParentRoadmap, buildRoadmap, buildStreamRoadmap } from "./roadmap";

export const RESULT_VERSION = 2;

export function runAssessment(input: AssessmentInput): AssessmentOutcome {
  const profile = deriveProfile(questionBank, input);
  const id = uid("result");
  const createdAt = new Date().toISOString();

  if (input.stage === "parent") {
    const guidance = deriveParentGuidance(questionBank, profile);
    return {
      kind: "parent",
      result: {
        id,
        createdAt,
        profile,
        guidance,
        roadmap: buildParentRoadmap(profile, guidance),
        version: RESULT_VERSION,
      },
    };
  }

  if (input.stage === "graduation" || input.stage === "recent_graduate") {
    if (!profile.degreeId) {
      throw new Error("Choose a degree before running the assessment.");
    }
    const recommendations = recommend(questionBank, profile);
    return {
      kind: "degree",
      result: {
        id,
        createdAt,
        profile,
        recommendations,
        roadmap: buildRoadmap(questionBank, profile, recommendations),
        version: RESULT_VERSION,
      },
    };
  }

  const guidance = deriveStreamGuidance(questionBank, profile);
  const { roadmap, prioritySkillGaps } = buildStreamRoadmap(profile, guidance);
  return {
    kind: "stream",
    result: {
      id,
      createdAt,
      profile,
      guidance,
      roadmap,
      prioritySkillGaps,
      version: RESULT_VERSION,
    },
  };
}
