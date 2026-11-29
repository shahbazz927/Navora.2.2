import type {
  AssessmentOutcome,
  RoadmapStageKey,
  SavedCareer,
  SavedReport,
} from "../types";

export function mergeAssessmentsById(
  primary: AssessmentOutcome[],
  secondary: AssessmentOutcome[],
  limit = 10,
): AssessmentOutcome[] {
  const seen = new Set<string>();
  const merged: AssessmentOutcome[] = [];
  for (const item of [...primary, ...secondary]) {
    const id = item?.result?.id;
    if (!id || seen.has(id)) continue;
    seen.add(id);
    merged.push(item);
    if (merged.length >= limit) break;
  }
  return merged;
}

export function mergeSavedCareers(
  primary: SavedCareer[],
  secondary: SavedCareer[],
): SavedCareer[] {
  const seen = new Set<string>();
  const merged: SavedCareer[] = [];
  for (const item of [...primary, ...secondary]) {
    if (!item?.jobId || seen.has(item.jobId)) continue;
    seen.add(item.jobId);
    merged.push(item);
  }
  return merged;
}

export function mergeSavedReports(
  primary: SavedReport[],
  secondary: SavedReport[],
): SavedReport[] {
  const seen = new Set<string>();
  const merged: SavedReport[] = [];
  for (const item of [...primary, ...secondary]) {
    if (!item?.id || seen.has(item.id)) continue;
    seen.add(item.id);
    merged.push(item);
  }
  return merged;
}

export function mergeRoadmapStages(
  primary: RoadmapStageKey[],
  secondary: RoadmapStageKey[],
): RoadmapStageKey[] {
  return Array.from(new Set([...primary, ...secondary]));
}

export interface SignUpValidationInput {
  name: string;
  countryCode?: string;
  mobile: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function normalizeMobileNumber(countryCode: string | undefined, rawMobile: string): {
  countryCode: string;
  mobile: string;
  digitsOnly: string;
} {
  const cc = (countryCode ?? "+91").trim() || "+91";
  const normalizedCc = cc.startsWith("+") ? cc : `+${cc}`;
  const cleaned = rawMobile.trim().replace(/\s+/g, " ");
  const digitsOnly = cleaned.replace(/\D/g, "");
  return {
    countryCode: normalizedCc,
    mobile: cleaned,
    digitsOnly,
  };
}

export function validateSignUpFields(input: SignUpValidationInput): { ok: true } | { ok: false; error: string } {
  if (!input.name.trim()) {
    return { ok: false, error: "Please enter your full name." };
  }
  const { digitsOnly } = normalizeMobileNumber(input.countryCode, input.mobile);
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return { ok: false, error: "Please enter a valid mobile number." };
  }
  const email = input.email.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (input.password.length < 6) {
    return { ok: false, error: "Password must be at least 6 characters long." };
  }
  if (input.password !== input.confirmPassword) {
    return { ok: false, error: "Passwords do not match. Please re-enter." };
  }
  return { ok: true };
}
