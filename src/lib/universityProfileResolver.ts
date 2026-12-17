import {
  COUNTRIES,
  UNIVERSITIES,
  type CollectedSectionStatus,
  type StudyCountry,
  type University,
  type UniversityDetailedProfile,
  type UniversitySectionVerificationStatus,
  type ResolvedUniversityProfile,
} from "../data/studyAbroad.js";
import { UNIVERSITY_PROFILES, VALIDATION_TARGET_IDS } from "../data/universityProfiles";
import {
  getAllCollectedUniversityProfiles,
  getCollectedUniversityProfile,
} from "./collectedProfiles";

export interface UniversitySectionAnchor {
  id: string;
  number: string;
  label: string;
  shortLabel: string;
  scope: "university" | "country-separated" | "sources";
}

export const UNIVERSITY_SECTION_ANCHORS: UniversitySectionAnchor[] = [
  { id: "overview", number: "01", label: "University Overview", shortLabel: "Overview", scope: "university" },
  { id: "courses", number: "02", label: "Courses & Programmes", shortLabel: "Courses", scope: "university" },
  { id: "tuition", number: "03", label: "Tuition Fees", shortLabel: "Tuition", scope: "university" },
  { id: "admissions", number: "04", label: "Admission Requirements", shortLabel: "Admissions", scope: "university" },
  { id: "english", number: "05", label: "English Requirements", shortLabel: "English", scope: "university" },
  { id: "scholarships", number: "06", label: "Scholarships & Aid", shortLabel: "Scholarships", scope: "university" },
  { id: "accommodation", number: "07", label: "Accommodation & Living", shortLabel: "Living Costs", scope: "country-separated" },
  { id: "careers", number: "08", label: "Career Opportunities", shortLabel: "Careers", scope: "university" },
  { id: "rankings", number: "09", label: "Rankings & Recognition", shortLabel: "Rankings", scope: "university" },
  { id: "campus-life", number: "10", label: "Campus & Student Life", shortLabel: "Campus Life", scope: "university" },
  { id: "support", number: "11", label: "Student Support", shortLabel: "Support", scope: "university" },
  { id: "visa-work", number: "12", label: "Visa & Post-Study Work", shortLabel: "Visa & Work", scope: "country-separated" },
  { id: "application", number: "13", label: "Application Process", shortLabel: "Apply Steps", scope: "university" },
  { id: "advantages", number: "14", label: "Advantages & Considerations", shortLabel: "Trade-Offs", scope: "university" },
  { id: "faqs", number: "15", label: "FAQs & Official Sources", shortLabel: "FAQs & Sources", scope: "sources" },
];

export const BATCH_RESEARCH_REFERENCE_DATE = "2026-12-11";
export const STALE_CUTOFF_DATE = "2026-01-01";

export function getDetailedProfile(universityId: string): UniversityDetailedProfile | null {
  return UNIVERSITY_PROFILES[universityId] ?? null;
}

function mapCollectedStatus(
  status: CollectedSectionStatus | undefined,
  hasFallbackCountry = false,
): UniversitySectionVerificationStatus {
  if (status === "verified") return "verified";
  if (status === "partial" || hasFallbackCountry) return "partial";
  return "needs-verification";
}

export function resolveUniversityProfile(
  university: University,
  countryOverride?: StudyCountry,
): ResolvedUniversityProfile {
  const country = countryOverride ?? COUNTRIES.find((entry) => entry.id === university.countryId);
  const countryName = country?.name ?? university.countryId;
  const detailedProfile = getDetailedProfile(university.id);

  if (detailedProfile) {
    const sectionStatuses: Record<string, UniversitySectionVerificationStatus> = {
      overview: "verified",
      courses: "verified",
      tuition: "verified",
      admissions: "verified",
      english: "verified",
      scholarships: "verified",
      accommodation: "verified",
      careers: "verified",
      rankings: "verified",
      "campus-life": "verified",
      support: "verified",
      "visa-work": "verified",
      application: "verified",
      advantages: "verified",
      faqs: "verified",
    };

    return {
      university,
      country,
      countryName,
      detailedProfile,
      collectedProfile: null,
      verificationState: "verified-complete",
      lastVerified: detailedProfile.lastVerified,
      isStaleVerification: detailedProfile.lastVerified < STALE_CUTOFF_DATE,
      verifiedSectionCount: 15,
      totalSectionCount: 15,
      sectionStatuses,
    };
  }

  const collectedProfile = getCollectedUniversityProfile(university.id);
  if (collectedProfile) {
    const sectionStatuses: Record<string, UniversitySectionVerificationStatus> = {
      overview:
        collectedProfile.foundedYear || collectedProfile.institutionalSummary
          ? "verified"
          : "partial",
      courses: mapCollectedStatus(collectedProfile.courses.status),
      tuition: mapCollectedStatus(collectedProfile.tuition.status, Boolean(country)),
      admissions: mapCollectedStatus(collectedProfile.admissions.status),
      english: mapCollectedStatus(collectedProfile.english.status, Boolean(country)),
      scholarships: mapCollectedStatus(collectedProfile.scholarships.status, Boolean(country)),
      accommodation: mapCollectedStatus(collectedProfile.accommodation.status, Boolean(country)),
      careers: mapCollectedStatus(collectedProfile.careerOpportunities.status, Boolean(country)),
      rankings: mapCollectedStatus(collectedProfile.rankings.status),
      "campus-life": mapCollectedStatus(collectedProfile.campusFacilities.status),
      support: mapCollectedStatus(collectedProfile.studentSupport.status),
      "visa-work": mapCollectedStatus(
        collectedProfile.sectionLinks.visaUrl ? "partial" : undefined,
        Boolean(country),
      ),
      application: mapCollectedStatus(collectedProfile.deadlines.status),
      advantages: collectedProfile.sources.length > 0 ? "partial" : "needs-verification",
      faqs: collectedProfile.sources.length > 0 ? "verified" : "partial",
    };

    const verifiedSectionCount = Object.values(sectionStatuses).filter(
      (s) => s === "verified",
    ).length;

    return {
      university,
      country,
      countryName,
      detailedProfile: null,
      collectedProfile,
      verificationState: "automated-verified",
      lastVerified: collectedProfile.lastVerified,
      isStaleVerification: collectedProfile.lastVerified < STALE_CUTOFF_DATE,
      verifiedSectionCount,
      totalSectionCount: 15,
      sectionStatuses,
    };
  }

  // Minimal fallback only before collected profiles resolve or for unknown future records
  const hasAnyLegacyDetails = Boolean(
    university.reputation?.trim() ||
      university.tuitionByProgram?.trim() ||
      university.entryRequirements?.trim() ||
      university.languageRequirements?.trim() ||
      (university.programs && university.programs.length > 0),
  );

  const lastVerified = university.lastVerified || country?.lastVerified || "Directory listing";
  const isStaleVerification =
    Boolean(university.lastVerified) && university.lastVerified! < STALE_CUTOFF_DATE;

  const sectionStatuses: Record<string, UniversitySectionVerificationStatus> = {
    overview: "partial",
    courses: university.programs?.length ? "partial" : "needs-verification",
    tuition: university.tuitionByProgram ? "partial" : "needs-verification",
    admissions: university.entryRequirements ? "partial" : "needs-verification",
    english: university.languageRequirements ? "partial" : "needs-verification",
    scholarships: university.scholarships?.length ? "partial" : "needs-verification",
    accommodation: country ? "partial" : "needs-verification",
    careers: "needs-verification",
    rankings: "needs-verification",
    "campus-life": "needs-verification",
    support: "needs-verification",
    "visa-work": country ? "partial" : "needs-verification",
    application: "needs-verification",
    advantages: "needs-verification",
    faqs: "needs-verification",
  };

  return {
    university,
    country,
    countryName,
    detailedProfile: null,
    collectedProfile: null,
    verificationState: hasAnyLegacyDetails ? "legacy-verified" : "listed-only",
    lastVerified,
    isStaleVerification,
    verifiedSectionCount: 1,
    totalSectionCount: 15,
    sectionStatuses,
  };
}

export function getEnrichedUniversitySummary(university: University): {
  reputation: string | null;
  tuitionByProgram: string | null;
  strengths: string[];
  isVerifiedComplete: boolean;
  isAutomatedCollected: boolean;
  verifiedSectionCount: number;
  foundedYear: string | null;
  englishSummary: string | null;
  lastVerified: string | null;
} {
  const detailed = getDetailedProfile(university.id);
  if (detailed) {
    return {
      reputation: detailed.overview.historySummary,
      tuitionByProgram: `${detailed.tuitionFees.currency} (${detailed.tuitionFees.academicYear}): ${detailed.tuitionFees.annualFeeSummary}`,
      strengths: detailed.coursesAndProgrammes.specializations,
      isVerifiedComplete: true,
      isAutomatedCollected: false,
      verifiedSectionCount: 15,
      foundedYear: detailed.overview.foundedYear.split(" ")[0] ?? null,
      englishSummary: detailed.englishRequirements.ielts,
      lastVerified: detailed.lastVerified,
    };
  }

  const collected = getCollectedUniversityProfile(university.id);
  if (collected) {
    const resolved = resolveUniversityProfile(university);
    return {
      reputation: collected.institutionalSummary ?? university.reputation ?? null,
      tuitionByProgram:
        collected.tuition.extractedSnippets[0] ?? university.tuitionByProgram ?? null,
      strengths:
        collected.courses.detectedProgrammes.slice(0, 4).length > 0
          ? collected.courses.detectedProgrammes.slice(0, 4)
          : (university.strengths ?? []),
      isVerifiedComplete: false,
      isAutomatedCollected: true,
      verifiedSectionCount: resolved.verifiedSectionCount,
      foundedYear: collected.foundedYear ?? null,
      englishSummary:
        collected.english.ielts ??
        collected.english.toefl ??
        university.languageRequirements ??
        null,
      lastVerified: collected.lastVerified,
    };
  }

  return {
    reputation: university.reputation ?? null,
    tuitionByProgram: university.tuitionByProgram ?? null,
    strengths: university.strengths ?? [],
    isVerifiedComplete: false,
    isAutomatedCollected: false,
    verifiedSectionCount: 1,
    foundedYear: null,
    englishSummary: university.languageRequirements ?? null,
    lastVerified: university.lastVerified ?? null,
  };
}

export interface CountryResearchProgress {
  countryId: string;
  countryName: string;
  total: number;
  verifiedDetailed: number;
  automatedCollected: number;
  remaining: number;
}

export interface UniversityDirectoryProgress {
  totalUniversities: number;
  verifiedDetailedCount: number;
  automatedCollectedCount: number;
  remainingResearchCount: number;
  validationTargetCount: number;
  countryCount: number;
  perCountry: CountryResearchProgress[];
}

export function getUniversityDirectoryProgress(): UniversityDirectoryProgress {
  const verifiedSet = new Set(Object.keys(UNIVERSITY_PROFILES));
  const collectedMap = getAllCollectedUniversityProfiles();

  const perCountry = COUNTRIES.map((country) => {
    const entries = UNIVERSITIES.filter((uni) => uni.countryId === country.id);
    const verifiedDetailed = entries.filter((uni) => verifiedSet.has(uni.id)).length;
    const automatedCollected = entries.filter(
      (uni) => !verifiedSet.has(uni.id) && Boolean(collectedMap[uni.id]),
    ).length;
    return {
      countryId: country.id,
      countryName: country.name,
      total: entries.length,
      verifiedDetailed,
      automatedCollected,
      remaining: entries.length - verifiedDetailed,
    };
  });

  const verifiedDetailedCount = UNIVERSITIES.filter((uni) => verifiedSet.has(uni.id)).length;
  const automatedCollectedCount = UNIVERSITIES.filter(
    (uni) => !verifiedSet.has(uni.id) && Boolean(collectedMap[uni.id]),
  ).length;

  return {
    totalUniversities: UNIVERSITIES.length,
    verifiedDetailedCount,
    automatedCollectedCount,
    remainingResearchCount: UNIVERSITIES.length - verifiedDetailedCount,
    validationTargetCount: VALIDATION_TARGET_IDS.length,
    countryCount: COUNTRIES.length,
    perCountry,
  };
}
