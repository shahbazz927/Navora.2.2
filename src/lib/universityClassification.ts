import type { University } from "../data/studyAbroad.js";
import { UNIVERSITY_PROFILES } from "../data/universityProfiles";

export type UniversityClassificationCategory =
  | "Detailed and useful"
  | "Partially useful"
  | "Thin or substantially duplicated"
  | "Empty or broken"
  | "Not intended for public search";

export interface UniversityClassification {
  category: UniversityClassificationCategory;
  hasDetails: boolean;
  richFieldCount: number;
  indexable: boolean;
  includeInSitemap: boolean;
  reason: string;
}

export function countUniversityRichFields(university: University): number {
  if (UNIVERSITY_PROFILES[university.id]) {
    return 15;
  }
  let count = 0;
  if (university.reputation?.trim()) count += 1;
  if (university.tuitionByProgram?.trim()) count += 1;
  if (university.entryRequirements?.trim()) count += 1;
  if (university.languageRequirements?.trim()) count += 1;
  if (university.strengths && university.strengths.length > 0) count += 1;
  if (university.programs && university.programs.length > 0) count += 1;
  if (university.scholarships && university.scholarships.length > 0) count += 1;
  return count;
}

export function hasUniversityDetails(university: University): boolean {
  return countUniversityRichFields(university) > 0;
}

export function classifyUniversity(university: University): UniversityClassification {
  const hasCoreIdentity =
    Boolean(university.name?.trim()) &&
    Boolean(university.city?.trim()) &&
    Boolean(university.countryId?.trim());
  const richFieldCount = countUniversityRichFields(university);

  if (!hasCoreIdentity) {
    return {
      category: "Empty or broken",
      hasDetails: false,
      richFieldCount,
      indexable: false,
      includeInSitemap: false,
      reason: "Missing core university identity fields (name, city, or country).",
    };
  }

  if (UNIVERSITY_PROFILES[university.id]) {
    return {
      category: "Detailed and useful",
      hasDetails: true,
      richFieldCount: 15,
      indexable: true,
      includeInSitemap: true,
      reason:
        "Contains verified 15-section institutional research profile (courses, tuition, admissions, English, scholarships, housing, careers, FAQs & official sources).",
    };
  }

  if (richFieldCount >= 3) {
    return {
      category: "Detailed and useful",
      hasDetails: true,
      richFieldCount,
      indexable: true,
      includeInSitemap: true,
      reason: `Contains ${richFieldCount}/7 curated institutional detail fields (summary, strengths, programs, tuition, entry/language requirements, scholarships).`,
    };
  }

  if (richFieldCount >= 1) {
    return {
      category: "Partially useful",
      hasDetails: true,
      richFieldCount,
      indexable: false,
      includeInSitemap: false,
      reason: `Contains only ${richFieldCount}/7 partial detail fields; kept accessible for users with noindex, follow until fuller guidance is verified.`,
    };
  }

  return {
    category: "Thin or substantially duplicated",
    hasDetails: false,
    richFieldCount: 0,
    indexable: false,
    includeInSitemap: false,
    reason:
      "Directory stub listing only base fields (name, city, country, ownership, website) and basic portal links while awaiting institutional research verification.",
  };
}
