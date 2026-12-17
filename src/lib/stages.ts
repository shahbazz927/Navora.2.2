import type { StageId } from "../types";

export const stageNotes: Record<string, string> = {
  tenth: "Compare Science, Commerce, Humanities, Vocational, and Maths options before locking your stream.",
  eleventh: "Choose a stream and see which directions fit before you lock it in.",
  twelfth: "Check entrance exams, degree options, and backup paths.",
  graduation: "Turn your branch, year, and skills into roles you can actually apply for.",
  recent_graduate: "Focus the search when the degree is done and the clock is running.",
  parent: "Support a decision without taking it over.",
};

const stageIds = ["tenth", "eleventh", "twelfth", "graduation", "recent_graduate", "parent"] as const;

export function isStageId(value: string | null | undefined): value is StageId {
  return Boolean(value) && (stageIds as readonly string[]).includes(value as string);
}
