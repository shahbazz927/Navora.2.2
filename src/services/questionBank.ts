import rawBank from "../data/questionBank.json";
import type {
  BankCode,
  Degree,
  Job,
  ParentSection,
  QuestionBank,
  Question,
  StageId,
  StageTemplate,
  Stream,
  YearStageId,
} from "../types";
import {
  filterExamOptionsForCourseStage,
  selectQuestions,
  type QuestionSelection,
} from "./assessmentEngine";

export const questionBank = rawBank as unknown as QuestionBank;

export function getStream(id?: string | null): Stream | undefined {
  return questionBank.streams.find((stream) => stream.id === id);
}

export function getDegree(id?: string | null): Degree | undefined {
  return questionBank.degrees.find((degree) => degree.id === id);
}

export function getStageTemplate(id?: string | null): StageTemplate | undefined {
  return questionBank.stageTemplates.find((template) => template.id === id);
}

export function getParentSection(id?: string | null): ParentSection | undefined {
  return questionBank.parentSections.find((section) => section.id === id);
}

export function getJob(id?: string | null): Job | undefined {
  return questionBank.jobLibrary.find((job) => job.id === id);
}

export function getJobsForDegree(degreeId?: string | null): Job[] {
  return questionBank.jobLibrary.filter((job) => job.degree_id === degreeId);
}

export function getYearStages(durationYears?: number): YearStageId[] {
  if (!durationYears) return [];
  return (questionBank.yearsByDuration[String(durationYears)] ?? []) as YearStageId[];
}

export function isYearStage(value: string): value is YearStageId {
  return questionBank.stageTemplates.some((template) => template.id === value);
}

export function getQuestionsForStage(selection: QuestionSelection): Question[] {
  return selectQuestions(questionBank, selection);
}

export function optionsForBank(
  degree: Degree | undefined,
  bank?: BankCode,
  course?: string,
  yearStage?: YearStageId,
): string[] {
  if (!degree || !bank) return [];
  const raw = degree.banks[bank] ?? [];
  if (bank !== "X") return raw;
  return filterExamOptionsForCourseStage(raw, degree.id, course, yearStage);
}

export function stageLabel(stage: StageId): string {
  return questionBank.stages.find((entry) => entry.id === stage)?.label ?? stage;
}
