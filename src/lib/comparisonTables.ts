import { COUNTRIES, annualCostINR, type StudyCountry } from "../data/studyAbroad.js";
import { DEGREE_CATALOG } from "./degreeCatalog";

export interface StudyAbroadComparisonRow {
  id: string;
  name: string;
  tuition: string;
  living: string;
  annualCostInr: string;
  postStudy: string;
  sourceUrl: string;
  lastVerified: string;
}

export interface DegreeComparisonRow {
  id: string;
  name: string;
  path: string;
  courseCount: number;
  durations: string;
  roleCount: number;
  salarySpan: string;
}

function formatLocalRange(range: { min: number; max: number; currency: string }): string {
  const format = (value: number) =>
    new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
  return `${range.currency} ${format(range.min)}–${format(range.max)}`;
}

function formatInr(value: number): string {
  if (!Number.isFinite(value)) return "Flexible";
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)} Cr`;
  return `₹${Math.round(value / 100000)} L`;
}

function studyRow(country: StudyCountry): StudyAbroadComparisonRow {
  return {
    id: country.id,
    name: country.name,
    tuition: `${formatLocalRange(country.tuitionRange)} per year`,
    living: `${formatLocalRange(country.monthlyLivingCost)} per month`,
    annualCostInr: `${formatInr(annualCostINR(country))} per year (estimate)`,
    postStudy: `${country.postStudyRoute} — ${country.postStudyDuration}`,
    sourceUrl: country.sourceUrl,
    lastVerified: country.lastVerified,
  };
}

export const STUDY_ABROAD_COMPARISON_ROWS: StudyAbroadComparisonRow[] = COUNTRIES.map(studyRow);

export const DEGREE_COMPARISON_ROWS: DegreeComparisonRow[] = DEGREE_CATALOG.map((degree) => {
  const durations = Array.from(new Set(degree.courses.map((course) => course.duration_years))).sort(
    (a, b) => a - b,
  );
  return {
    id: degree.id,
    name: degree.name,
    path: degree.path,
    courseCount: degree.courses.length,
    durations: `${durations.join(", ")} yr${durations.length === 1 && durations[0] === 1 ? "" : "s"}`,
    roleCount: degree.jobs.length,
    salarySpan:
      degree.salaryMinLpa !== null && degree.salaryMaxLpa !== null
        ? `₹${degree.salaryMinLpa}–${degree.salaryMaxLpa} LPA`
        : "Varies by role",
  };
});
