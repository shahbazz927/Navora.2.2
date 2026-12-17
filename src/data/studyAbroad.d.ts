export type StudyCountry = {
  id: string;
  name: string;
  code: string;
  currency: string;
  region: string;
  tuitionRange: { min: number; max: number; currency: string };
  monthlyLivingCost: { min: number; max: number; currency: string };
  annualLivingCost: { min: number; max: number; currency: string };
  visaFinancialRequirement: string;
  breakdown: Record<string, string>;
  cityNote: string;
  postStudyRoute: string;
  postStudyDuration: string;
  workWhileStudying: string;
  languageConsiderations: string;
  scholarshipAvailability: string;
  careerStrengths: string[];
  studyStrengths: string[];
  postStudyEligibility: string;
  importantWarnings: string[];
  sourceUrl: string;
  lastVerified: string;
};

export type UniversityVerificationState =
  | "verified-complete"
  | "automated-verified"
  | "legacy-verified"
  | "listed-only";

export type CollectedSectionStatus = "verified" | "partial" | "unavailable";

export type CollectedSourceRecord = {
  label: string;
  url: string;
  sourceType: "official-website" | "ror-api" | "openalex-api" | "wikidata" | "wikipedia-factual";
  verifiedAt: string;
};

export type CollectedSectionLinks = {
  coursesUrl?: string;
  tuitionUrl?: string;
  admissionsUrl?: string;
  englishUrl?: string;
  scholarshipsUrl?: string;
  accommodationUrl?: string;
  careersUrl?: string;
  rankingsUrl?: string;
  campusLifeUrl?: string;
  supportUrl?: string;
  visaUrl?: string;
  deadlinesUrl?: string;
};

export type CollectedUniversityProfile = {
  id: string;
  lastVerified: string;
  collectionMethod: "automated-official-sources";
  siteReachable: boolean;
  siteHttpStatus: number | null;
  robotsAllowed: boolean;
  rorId?: string;
  wikidataId?: string;
  foundedYear?: string;
  enrollment?: string;
  institutionalSummary?: string;
  officialPortalUrl: string;
  sectionLinks: CollectedSectionLinks;
  courses: {
    status: CollectedSectionStatus;
    detectedProgrammes: string[];
    levelsOffered: string[];
    summary?: string;
    sourceUrl?: string;
  };
  tuition: {
    status: CollectedSectionStatus;
    extractedSnippets: string[];
    sourceUrl?: string;
  };
  admissions: {
    status: CollectedSectionStatus;
    extractedRequirements: string[];
    sourceUrl?: string;
  };
  english: {
    status: CollectedSectionStatus;
    ielts?: string;
    toefl?: string;
    pte?: string;
    duolingo?: string;
    notes?: string;
    sourceUrl?: string;
  };
  scholarships: {
    status: CollectedSectionStatus;
    extractedAwards: string[];
    sourceUrl?: string;
  };
  deadlines: {
    status: CollectedSectionStatus;
    extractedIntakesAndDates: string[];
    sourceUrl?: string;
  };
  accommodation: {
    status: CollectedSectionStatus;
    summary?: string;
    sourceUrl?: string;
  };
  rankings: {
    status: CollectedSectionStatus;
    extractedMentions: string[];
    accreditations: string[];
    sourceUrl?: string;
  };
  campusFacilities: {
    status: CollectedSectionStatus;
    extractedFacilities: string[];
    sourceUrl?: string;
  };
  careerOpportunities: {
    status: CollectedSectionStatus;
    summary?: string;
    sourceUrl?: string;
  };
  studentSupport: {
    status: CollectedSectionStatus;
    summary?: string;
    sourceUrl?: string;
  };
  sources: CollectedSourceRecord[];
  verifiedFieldCount: number;
};

export type UniversityScholarshipItem = {
  name: string;
  eligibility: string;
  awardAmount: string;
  deadline: string;
  url?: string;
};

export type UniversityRankingItem = {
  body: string;
  rankOrStatus: string;
  year?: string;
};

export type UniversityFaqItem = {
  question: string;
  answer: string;
};

export type UniversitySourceLink = {
  label: string;
  url: string;
  category?: string;
};

export type UniversityDetailedProfile = {
  id: string;
  lastVerified: string;
  verificationState: "verified-complete";
  overview: {
    fullName: string;
    foundedYear: string;
    locationSummary: string;
    campusLocations: string[];
    institutionType: string;
    historySummary: string;
    officialPortalUrl: string;
  };
  coursesAndProgrammes: {
    summary: string;
    undergraduate: string[];
    postgraduate: string[];
    doctoral: string[];
    specializations: string[];
    durations: string;
    languageOfInstruction: string;
    coursesUrl: string;
  };
  tuitionFees: {
    academicYear: string;
    currency: string;
    annualFeeSummary: string;
    undergraduateTuition: string;
    postgraduateTuition: string;
    additionalCharges: string;
    tuitionUrl: string;
  };
  admissionRequirements: {
    undergraduateEligibility: string;
    postgraduateEligibility: string;
    indianStudentsGuidance: string;
    requiredSubjects: string;
    requiredDocuments: string[];
    admissionsUrl: string;
  };
  englishRequirements: {
    ielts: string;
    toefl: string;
    pte: string;
    duolingo: string;
    acceptedAlternatives: string;
    englishUrl: string;
  };
  scholarships: {
    summary: string;
    awards: UniversityScholarshipItem[];
    scholarshipsUrl: string;
  };
  accommodationAndLiving: {
    housingSummary: string;
    onCampusOptions: string;
    offCampusOptions: string;
    estimatedMonthlyLiving: string;
    foodAndTransportNote: string;
    accommodationUrl: string;
  };
  careerOpportunities: {
    careerServices: string;
    internshipsAndPlacements: string;
    industryConnections: string;
    graduateEmploymentNote: string;
    careersUrl: string;
  };
  rankingsAndRecognition: {
    rankings: UniversityRankingItem[];
    accreditations: string[];
    degreeRecognition: string;
    rankingsUrl: string;
  };
  campusAndStudentLife: {
    facilities: string[];
    clubsAndCommunity: string;
    internationalCommunity: string;
    campusLifeUrl: string;
  };
  studentSupport: {
    internationalOffice: string;
    academicSupport: string;
    wellbeingAndCounselling: string;
    supportUrl: string;
  };
  visaAndWork: {
    universityVisaSupport: string;
    universityComplianceUrl?: string;
    visaNote: string;
  };
  applicationProcess: {
    steps: string[];
    applicationFee: string;
    intakes: string[];
    deadlines: string;
    applicationPortalUrl: string;
  };
  advantagesAndConsiderations: {
    advantages: string[];
    considerations: string[];
  };
  faqs: UniversityFaqItem[];
  sources: UniversitySourceLink[];
};

export type UniversitySectionVerificationStatus =
  | "verified"
  | "partial"
  | "needs-verification";

export type ResolvedUniversityProfile = {
  university: University;
  country: StudyCountry | undefined;
  countryName: string;
  detailedProfile: UniversityDetailedProfile | null;
  collectedProfile: CollectedUniversityProfile | null;
  verificationState: UniversityVerificationState;
  lastVerified: string;
  isStaleVerification: boolean;
  verifiedSectionCount: number;
  totalSectionCount: 15;
  sectionStatuses: Record<string, UniversitySectionVerificationStatus>;
};

export type University = {
  id: string;
  name: string;
  countryId: string;
  city: string;
  ownership?: string;
  ownershipSource?: string | null;
  type?: string;
  institutionKind?: string;
  website: string;
  domain?: string;
  reputation?: string | null;
  strengths?: string[];
  programs?: string[];
  tuitionByProgram?: string | null;
  tuitionStatus?: string;
  entryRequirements?: string | null;
  languageRequirements?: string | null;
  scholarships?: string[];
  sourceUrls?: string[];
  lastVerified?: string;
  verificationStatus?: string;
};

export const COUNTRIES: StudyCountry[];
export const UNIVERSITIES: University[];
export const FIELD_MATRIX: Record<string, Record<string, number>>;
export const BUDGET_RANGES: Array<{ id: string; label: string; maxINR: number | null }>;
export const FX: Record<string, number>;
export function annualCostINR(country: StudyCountry): number;
export function degreeCostINR(country: StudyCountry, years?: number): number;
