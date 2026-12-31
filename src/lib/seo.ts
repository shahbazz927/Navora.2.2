import questionBankRaw from "../data/questionBank.json";
import { SKILL_CATEGORIES, SKILL_PROFILES } from "../data/skillTaxonomy";
import { COUNTRIES, UNIVERSITIES, type University } from "../data/studyAbroad.js";
import { BLOG_ARTICLES } from "../data/blogArticles";
import {
  DEGREE_CATALOG,
  getDegreeCatalogBySlug,
  type DegreeCatalogEntry,
} from "./degreeCatalog";
import {
  NAVORA_FAQS,
  STUDY_ABROAD_FAQS,
  buildCareerFaqs,
  buildCourseFaqs,
  buildSkillFaqs,
  faqsToJsonLd,
} from "./faqContent";
import { getCareerSkillRequirements, getSkillDetail, getSkillProfile } from "../services/skillIntelligence";
import { titleCase } from "./text";
import { classifyUniversity } from "./universityClassification";
import { getDetailedProfile } from "./universityProfileResolver";

export const CANONICAL_ORIGIN = "https://www.navoraedu.com";
export const OG_IMAGE_URL = `${CANONICAL_ORIGIN}/og-image.png`;
export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";
export const OG_IMAGE_ALT = "NAVORA — Your Future. Your Path. Your Next Step. Navigate Your Future.";
export const SITE_NAME = "NAVORA";
export const SITE_LOCALE = "en_IN";

const DEGREE_COUNT = questionBankRaw.degrees.length;
const COURSE_COUNT = questionBankRaw.degrees.reduce(
  (sum, degree) => sum + degree.courses.length,
  0,
);
const ROLE_COUNT = questionBankRaw.jobLibrary.length;
const SKILL_COUNT = SKILL_PROFILES.length;
const SKILL_CATEGORY_COUNT = SKILL_CATEGORIES.length;
const COUNTRY_COUNT = COUNTRIES.length;

export type RobotsDirective = "index, follow" | "noindex, follow" | "noindex, nofollow";

export interface RouteSeoMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogType: "website" | "article";
  ogUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  canonicalUrl?: string;
  robots: RobotsDirective;
}

function fitTitle(candidates: string[], fallback: string): string {
  for (const candidate of candidates) {
    if (candidate.length <= 60) return candidate;
  }
  return fallback.length <= 60 ? fallback : `${fallback.slice(0, 57).trimEnd()}...`;
}

export const STATIC_PUBLIC_SEO: Record<string, RouteSeoMeta> = {
  "/": {
    title: "NAVORA | Free Career Guidance & Study Abroad for Indian Students",
    description:
      "Free career guidance for Indian students. Explore courses after Class 10 & 12, take a career assessment, and compare study abroad costs and scholarships.",
    ogTitle: "NAVORA | Free Career Guidance & Study Abroad for Indian Students",
    ogDescription:
      "Free career guidance and study abroad planning for Indian students. Explore courses, careers, assessments, costs, universities and scholarships.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/`,
    twitterTitle: "NAVORA | Free Career Guidance & Study Abroad for Indian Students",
    twitterDescription:
      "Free career guidance for Indian students: explore courses after Class 10 and 12, take a career assessment, and compare study abroad options.",
    canonicalUrl: `${CANONICAL_ORIGIN}/`,
    robots: "index, follow",
  },
  "/how-it-works": {
    title: "How NAVORA Works | 5-Step Career Guidance Guide",
    description:
      "Discover how NAVORA works in 5 clear steps: stage-aware assessment, explainable career matches, courses, skill roadmaps, and real human mentors.",
    ogTitle: "How NAVORA Works | 5-Step Career Guidance Guide",
    ogDescription:
      "See how NAVORA connects your education stage, interests, degrees, skill gaps, and human mentors in 5 clear steps.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/how-it-works`,
    twitterTitle: "How NAVORA Works | 5-Step Career Guidance Guide",
    twitterDescription:
      "5 clear steps from self-understanding and career matches to degrees, roadmaps, and real human mentorship.",
    canonicalUrl: `${CANONICAL_ORIGIN}/how-it-works`,
    robots: "index, follow",
  },
  "/assessment": {
    title: "Career Assessment for Students & Parents | NAVORA",
    description:
      "Take NAVORA's stage-aware career assessment for Class 10, Class 11, Class 12, college students, recent graduates, and parents to get explainable career matches.",
    ogTitle: "Career Assessment for Students & Parents | NAVORA",
    ogDescription:
      "Get explainable career matches and a personalised six-month roadmap tailored to Class 10, Class 11, Class 12, college, graduate, or parent goals.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/assessment`,
    twitterTitle: "Career Assessment for Students & Parents | NAVORA",
    twitterDescription:
      "Stage-aware career assessment for Class 10, Class 11, Class 12, college students, graduates, and parents in India.",
    canonicalUrl: `${CANONICAL_ORIGIN}/assessment`,
    robots: "index, follow",
  },
  "/careers": {
    title: `Career Library Across ${DEGREE_COUNT} Degree Tracks | NAVORA`,
    description: `Explore ${ROLE_COUNT} structured career roles across ${DEGREE_COUNT} degree families in India with salary bands, entry eligibility stages, and core skill expectations.`,
    ogTitle: `Career Library Across ${DEGREE_COUNT} Degree Tracks | NAVORA`,
    ogDescription: `Browse ${ROLE_COUNT} structured career profiles with salary ranges, required skills, and academic eligibility.`,
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/careers`,
    twitterTitle: `Career Library Across ${DEGREE_COUNT} Degree Tracks | NAVORA`,
    twitterDescription: `Browse ${ROLE_COUNT} career profiles across Engineering, Management, Finance, Healthcare, Law, Design, and more.`,
    canonicalUrl: `${CANONICAL_ORIGIN}/careers`,
    robots: "index, follow",
  },
  "/skills": {
    title: "Skills Library & Career Skill Guides | NAVORA",
    description: `Explore ${SKILL_COUNT} career skills across ${SKILL_CATEGORY_COUNT} categories, see what your assessment supports, and follow practical exercises to build the skills your target roles need.`,
    ogTitle: "Skills Library & Career Skill Guides | NAVORA",
    ogDescription: `Browse ${SKILL_COUNT} career skills, connect assessment evidence, and track practical learning on NAVORA.`,
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/skills`,
    twitterTitle: "Skills Library & Career Skill Guides | NAVORA",
    twitterDescription: `Explore ${SKILL_COUNT} career skills, assessment evidence, and practical exercises on NAVORA.`,
    canonicalUrl: `${CANONICAL_ORIGIN}/skills`,
    robots: "index, follow",
  },
  "/courses": {
    title: "Explore Courses & Undergraduate Degrees | NAVORA",
    description: `Compare ${DEGREE_COUNT} undergraduate degree families and ${COURSE_COUNT} courses with durations, specialisations, core skills, and mapped career pathways on NAVORA.`,
    ogTitle: "Explore Courses & Undergraduate Degrees | NAVORA",
    ogDescription: `Discover ${DEGREE_COUNT} degree pathways, ${COURSE_COUNT} courses, durations, and the career roles each path unlocks.`,
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/courses`,
    twitterTitle: "Explore Courses & Undergraduate Degrees | NAVORA",
    twitterDescription: `Compare ${DEGREE_COUNT} undergraduate degree families, specialisations, and career outcomes on NAVORA.`,
    canonicalUrl: `${CANONICAL_ORIGIN}/courses`,
    robots: "index, follow",
  },
  "/compare": {
    title: "Compare Career Roles Side by Side | NAVORA",
    description:
      "Compare career options side by side across degree family, sector, salary range, entry stage, specialisations, and goals on NAVORA.",
    ogTitle: "Compare Career Roles Side by Side | NAVORA",
    ogDescription:
      "Put career roles side by side to compare degree tracks, salary ranges, academic entry stages, and goals.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/compare`,
    twitterTitle: "Compare Career Roles Side by Side | NAVORA",
    twitterDescription:
      "Compare career pathways side by side using structured salary, degree, and entry-stage benchmarks.",
    canonicalUrl: `${CANONICAL_ORIGIN}/compare`,
    robots: "index, follow",
  },
  "/study-abroad": {
    title: "Study Abroad for Indian Students: Costs, Visas & Scholarships",
    description: `Compare ${COUNTRY_COUNT} study-abroad destinations for Indian students: tuition, living costs, scholarships, eligibility, admission requirements and post-study work routes.`,
    ogTitle: "Study Abroad for Indian Students: Costs, Visas & Scholarships",
    ogDescription: `Compare ${COUNTRY_COUNT} study-abroad destinations by tuition, living costs, scholarships, admission requirements, visas and official government links.`,
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/study-abroad`,
    twitterTitle: "Study Abroad for Indian Students: Costs, Visas & Scholarships",
    twitterDescription: `Compare ${COUNTRY_COUNT} countries for Indian students by cost, scholarships, admission requirements, visa funds and post-study work rights.`,
    canonicalUrl: `${CANONICAL_ORIGIN}/study-abroad`,
    robots: "index, follow",
  },
  "/mentor": {
    title: "Human Career Mentors & Guidance Calls | NAVORA",
    description:
      "Request a free 15-minute 1-on-1 call or submit a written question to NAVORA's human career mentors for calm, practical guidance.",
    ogTitle: "Human Career Mentors & Guidance Calls | NAVORA",
    ogDescription:
      "Book a free 15-minute 1-on-1 video call or submit a career question to NAVORA's human guidance team.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/mentor`,
    twitterTitle: "Human Career Mentors & Guidance Calls | NAVORA",
    twitterDescription:
      "Speak directly with a human career mentor for structured education and career clarity.",
    canonicalUrl: `${CANONICAL_ORIGIN}/mentor`,
    robots: "index, follow",
  },
  "/blog": {
    title: "Education & Career Planning Guides | NAVORA Blog",
    description:
      "Read practical guides on Class 10 stream selection, Class 12 entrance strategies, study-abroad ROI, and family career planning across India.",
    ogTitle: "Education & Career Planning Guides | NAVORA Blog",
    ogDescription:
      "Clear, practical guides on stream choices, entrance planning, college ROI, and studying abroad.",
    ogType: "article",
    ogUrl: `${CANONICAL_ORIGIN}/blog`,
    twitterTitle: "Education & Career Planning Guides | NAVORA Blog",
    twitterDescription:
      "Read calm, structured guides on streams, entrance exams, and international study planning.",
    canonicalUrl: `${CANONICAL_ORIGIN}/blog`,
    robots: "index, follow",
  },
  "/about": {
    title: "About NAVORA | From Confusion to Confidence",
    description:
      "Learn how founders Shahbaz and Azhar built NAVORA to help Indian students and parents move from confusion to confidence with structured career clarity.",
    ogTitle: "About NAVORA | From Confusion to Confidence",
    ogDescription:
      "Built by students to replace noisy career advice with structured questions, transparent trade-offs, and practical next steps.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/about`,
    twitterTitle: "About NAVORA | From Confusion to Confidence",
    twitterDescription:
      "NAVORA doesn't choose your future; it empowers you to build it.",
    canonicalUrl: `${CANONICAL_ORIGIN}/about`,
    robots: "index, follow",
  },
  "/faq": {
    title: "Frequently Asked Questions | NAVORA Career Guidance",
    description:
      "Answers to common questions about NAVORA's stage-aware career assessment, degrees, career library, human mentorship, study-abroad verification, and student privacy.",
    ogTitle: "Frequently Asked Questions | NAVORA Career Guidance",
    ogDescription:
      "How NAVORA works, who it helps across India, how recommendations are scored, and how student data is protected.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/faq`,
    twitterTitle: "Frequently Asked Questions | NAVORA Career Guidance",
    twitterDescription:
      "Clear answers on NAVORA's assessment scoring, courses, career library, mentorship, and student privacy.",
    canonicalUrl: `${CANONICAL_ORIGIN}/faq`,
    robots: "index, follow",
  },
  "/disclaimer": {
    title: "Educational Guidance Disclaimer | NAVORA",
    description:
      "Read NAVORA's educational guidance disclaimer covering career fit scores, salary ranges, course information, study-abroad rules, and official verification.",
    ogTitle: "Educational Guidance Disclaimer | NAVORA",
    ogDescription:
      "How to use NAVORA's career matches, salary planning ranges, and study-abroad benchmarks responsibly alongside official portals.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/disclaimer`,
    twitterTitle: "Educational Guidance Disclaimer | NAVORA",
    twitterDescription:
      "Understand the scope and planning limits of NAVORA's career, course, and study-abroad guidance.",
    canonicalUrl: `${CANONICAL_ORIGIN}/disclaimer`,
    robots: "index, follow",
  },
  "/privacy": {
    title: "Privacy Policy | NAVORA",
    description:
      "Read how NAVORA collects, protects, and limits student and parent data, including third-party processors, under-18 consent, and deletion rights.",
    ogTitle: "Privacy Policy | NAVORA",
    ogDescription:
      "How NAVORA protects student and parent privacy, third-party data handling, and deletion requests.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/privacy`,
    twitterTitle: "Privacy Policy | NAVORA",
    twitterDescription:
      "Transparent privacy practices, under-18 consent safeguards, and account deletion rights at NAVORA.",
    canonicalUrl: `${CANONICAL_ORIGIN}/privacy`,
    robots: "index, follow",
  },
  "/terms": {
    title: "Terms of Use | NAVORA",
    description:
      "Review NAVORA's Terms of Use, educational planning disclaimers, account responsibilities, and human mentor consultation terms.",
    ogTitle: "Terms of Use | NAVORA",
    ogDescription:
      "Terms of Use, educational guidance scope, and mentor consultation guidelines for NAVORA.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/terms`,
    twitterTitle: "Terms of Use | NAVORA",
    twitterDescription:
      "Terms of Use and educational planning guidelines for NAVORA.",
    canonicalUrl: `${CANONICAL_ORIGIN}/terms`,
    robots: "index, follow",
  },
  "/contact": {
    title: "Contact NAVORA | Guidance & Support",
    description:
      "Contact the NAVORA guidance team for help with career assessments, saved reports, mentorship requests, privacy questions, or corrections.",
    ogTitle: "Contact NAVORA | Guidance & Support",
    ogDescription:
      "Reach the NAVORA guidance team for product support, mentorship, privacy requests, or data corrections.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/contact`,
    twitterTitle: "Contact NAVORA | Guidance & Support",
    twitterDescription:
      "Contact the NAVORA guidance team for support, mentorship, privacy requests, or corrections.",
    canonicalUrl: `${CANONICAL_ORIGIN}/contact`,
    robots: "index, follow",
  },
  "/methodology": {
    title: "Career Recommendation Methodology | NAVORA",
    description:
      "Understand how NAVORA's stage-aware career assessment works, how the six scoring signals are weighted, and the limits of rule-based career guidance.",
    ogTitle: "Career Recommendation Methodology | NAVORA",
    ogDescription:
      "A transparent explanation of NAVORA's assessment signals, scoring, confidence levels, and guidance limits.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/methodology`,
    twitterTitle: "Career Recommendation Methodology | NAVORA",
    twitterDescription:
      "See how NAVORA scores career matches and why students should treat results as guidance, not guarantees.",
    canonicalUrl: `${CANONICAL_ORIGIN}/methodology`,
    robots: "index, follow",
  },
  "/sources": {
    title: "Information Sources & Accuracy Policy | NAVORA",
    description:
      "Learn which sources NAVORA uses for career, course, salary, and study-abroad information, how data is verified, and how to report an inaccuracy.",
    ogTitle: "Information Sources & Accuracy Policy | NAVORA",
    ogDescription:
      "How NAVORA sources, verifies, dates, and corrects career and study-abroad information.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/sources`,
    twitterTitle: "Information Sources & Accuracy Policy | NAVORA",
    twitterDescription:
      "Review NAVORA's source standards, verification dates, and correction process.",
    canonicalUrl: `${CANONICAL_ORIGIN}/sources`,
    robots: "index, follow",
  },
};

export const PRIVATE_ROUTE_SEO: Record<string, RouteSeoMeta> = {
  "/dashboard": {
    title: "Career Dashboard | NAVORA",
    description: "Private NAVORA student and parent career planning workspace.",
    ogTitle: "Career Dashboard | NAVORA",
    ogDescription: "Private NAVORA student and parent career planning workspace.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/dashboard`,
    twitterTitle: "Career Dashboard | NAVORA",
    twitterDescription: "Private NAVORA career planning workspace.",
    robots: "noindex, nofollow",
  },
  "/results": {
    title: "Assessment Results | NAVORA",
    description: "Session-specific NAVORA career assessment report.",
    ogTitle: "Assessment Results | NAVORA",
    ogDescription: "Session-specific NAVORA career assessment report.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/results`,
    twitterTitle: "Assessment Results | NAVORA",
    twitterDescription: "Session-specific NAVORA career assessment report.",
    robots: "noindex, nofollow",
  },
  "/roadmap": {
    title: "Personalized Roadmap | NAVORA",
    description: "Private NAVORA six-month career action roadmap.",
    ogTitle: "Personalized Roadmap | NAVORA",
    ogDescription: "Private NAVORA six-month career action roadmap.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/roadmap`,
    twitterTitle: "Personalized Roadmap | NAVORA",
    twitterDescription: "Private NAVORA six-month career roadmap.",
    robots: "noindex, nofollow",
  },
  "/saved": {
    title: "Saved Roles & Reports | NAVORA",
    description: "Private NAVORA saved careers and assessment reports.",
    ogTitle: "Saved Roles & Reports | NAVORA",
    ogDescription: "Private NAVORA saved careers and assessment reports.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/saved`,
    twitterTitle: "Saved Roles & Reports | NAVORA",
    twitterDescription: "Private NAVORA saved careers and reports.",
    robots: "noindex, nofollow",
  },
};

export const NOT_FOUND_SEO: RouteSeoMeta = {
  title: "Page Not Found | NAVORA",
  description: "The requested NAVORA page could not be found.",
  ogTitle: "Page Not Found | NAVORA",
  ogDescription: "The requested NAVORA page could not be found.",
  ogType: "website",
  ogUrl: `${CANONICAL_ORIGIN}/`,
  twitterTitle: "Page Not Found | NAVORA",
  twitterDescription: "The requested NAVORA page could not be found.",
  robots: "noindex, nofollow",
};

export interface CareerSeoInput {
  id: string;
  role: string;
  sector: string;
  min_year: string;
  salary_lpa: string | [number, number];
  degree_id?: string;
}

const ROLE_COUNT_BY_NAME = (() => {
  const counts = new Map<string, number>();
  for (const job of questionBankRaw.jobLibrary) {
    counts.set(job.role, (counts.get(job.role) ?? 0) + 1);
  }
  return counts;
})();

function formatTrackQualifier(name?: string, fallbackId?: string): string {
  if (name) {
    if (name.includes("Computer Applications")) return "CA";
    if (name.includes("Business")) return "Business";
    if (name.includes("Engineering")) return "Engineering";
    if (name.includes("Design")) return "Design";
    if (name.includes("Arts")) return "Arts";
    if (name.includes("Other")) return "Professional";
    return name.split(" ")[0];
  }
  return fallbackId ? fallbackId.toUpperCase() : "";
}

export interface SkillSeoInput {
  id: string;
  name: string;
  category: string;
  definition: string;
}

export interface UniversitySeoInput {
  id: string;
  name: string;
  city: string;
  countryName: string;
  indexable?: boolean;
}

function formatCareerSalary(value: string | [number, number]): string {
  if (Array.isArray(value)) {
    return `₹${value[0]}–${value[1]} LPA`;
  }
  return /^[\d.–-]+$/.test(value) ? `₹${value} LPA` : value;
}

export function buildCourseDetailSeo(degree: DegreeCatalogEntry): RouteSeoMeta {
  const url = `${CANONICAL_ORIGIN}${degree.path}`;
  const courseList = degree.courses.slice(0, 3).map((course) => course.name).join(", ");
  const title = fitTitle(
    [
      `${degree.name} Courses after 12th & Careers | NAVORA`,
      `${degree.name} Courses & Career Paths | NAVORA`,
      `${degree.name} Courses & Careers | NAVORA`,
      `${degree.name} Degrees | NAVORA`,
      `${degree.name} | NAVORA`,
    ],
    `${degree.name} | NAVORA`,
  );
  const coursePhrase = courseList ? ` including ${courseList}` : "";
  const description = `Explore ${degree.name} courses after Class 12 on NAVORA: ${degree.courses.length} course${degree.courses.length === 1 ? "" : "s"}${coursePhrase}, core skills, specialisations, and ${degree.jobs.length} career roles.`;
  const socialDesc = `${degree.name}: ${degree.courses.length} course${degree.courses.length === 1 ? "" : "s"} after Class 12, core skills, and ${degree.jobs.length} career paths on NAVORA.`;

  return {
    title,
    description,
    ogTitle: title,
    ogDescription: socialDesc,
    ogType: "website",
    ogUrl: url,
    twitterTitle: title,
    twitterDescription: socialDesc,
    canonicalUrl: url,
    robots: "index, follow",
  };
}

export function buildCareerDetailSeo(
  job: CareerSeoInput,
  degreeName?: string,
): RouteSeoMeta {
  const url = `${CANONICAL_ORIGIN}/careers/${job.id}`;
  const resolvedDegreeName = degreeName || (job.degree_id ? DEGREE_NAME_BY_ID.get(job.degree_id) : undefined);
  const degreePart = resolvedDegreeName ? ` (${resolvedDegreeName})` : "";
  const salaryLabel = formatCareerSalary(job.salary_lpa);
  const entryLabel = titleCase(job.min_year);

  const isDuplicateRole = (ROLE_COUNT_BY_NAME.get(job.role) ?? 0) > 1;
  const trackQualifier = isDuplicateRole
    ? ` (${formatTrackQualifier(resolvedDegreeName, job.degree_id || job.sector)})`
    : "";

  const title = fitTitle(
    [
      `${job.role}${trackQualifier} — Career Path & Salary | NAVORA`,
      `${job.role}${trackQualifier} — Career & Salary | NAVORA`,
      `${job.role}${trackQualifier} Career Guide | NAVORA`,
      `${job.role}${trackQualifier} | NAVORA`,
    ],
    `${job.role}${trackQualifier} | NAVORA`,
  );
  const description = `Explore ${job.role}${degreePart} in ${job.sector}: ${salaryLabel} salary range, entry stage (${entryLabel}), core skills, and pathway details on NAVORA.`;
  const socialDesc = `${job.role}${trackQualifier} in ${job.sector} · ${salaryLabel} · Entry from ${entryLabel}.`;

  return {
    title,
    description,
    ogTitle: title,
    ogDescription: socialDesc,
    ogType: "article",
    ogUrl: url,
    twitterTitle: title,
    twitterDescription: socialDesc,
    canonicalUrl: url,
    robots: "index, follow",
  };
}

export function buildSkillDetailSeo(skill: SkillSeoInput): RouteSeoMeta {
  const url = `${CANONICAL_ORIGIN}/skills/${skill.id}`;
  const title = fitTitle(
    [
      `${skill.name} - ${skill.category} Guide | NAVORA`,
      `${skill.name} — Skill Guide | NAVORA`,
      `${skill.name} | NAVORA`,
    ],
    `${skill.name} | NAVORA`,
  );
  const description = `${skill.definition} Explore how ${skill.name} is used in careers, practical exercises, assessment evidence, and ways to build it on NAVORA.`;
  return {
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: "article",
    ogUrl: url,
    twitterTitle: title,
    twitterDescription: description,
    canonicalUrl: url,
    robots: "index, follow",
  };
}

export function buildUniversityDetailSeo(uni: UniversitySeoInput): RouteSeoMeta {
  const url = `${CANONICAL_ORIGIN}/study-abroad/universities/${uni.id}`;
  const indexable = uni.indexable ?? true;

  if (!indexable) {
    const title = fitTitle(
      [
        `${uni.name} — Directory Listing | NAVORA`,
        `${uni.name} — University | NAVORA`,
        `${uni.name} | NAVORA`,
      ],
      `${uni.name} | NAVORA`,
    );
    const description = `Directory listing for ${uni.name} in ${uni.city}, ${uni.countryName} on NAVORA. Visit the official university website to confirm current courses, tuition, and admissions.`;
    const socialDesc = `${uni.name} (${uni.city}, ${uni.countryName}) — official university directory listing on NAVORA.`;

    return {
      title,
      description,
      ogTitle: title,
      ogDescription: socialDesc,
      ogType: "website",
      ogUrl: url,
      twitterTitle: title,
      twitterDescription: socialDesc,
      robots: "noindex, follow",
    };
  }

  const title = fitTitle(
    [
      `${uni.name} — Courses, Fees & Admissions | NAVORA`,
      `${uni.name} — Study Abroad | NAVORA`,
      `${uni.name} Profile | NAVORA`,
      `${uni.name} | NAVORA`,
    ],
    `${uni.name} | NAVORA`,
  );
  const description = `Explore ${uni.name} in ${uni.city}, ${uni.countryName} for Indian students: verified courses, tuition fees, admission & IELTS criteria, scholarships, housing & visa context on NAVORA.`;
  const socialDesc = `${uni.name} (${uni.city}, ${uni.countryName}) — verified courses, fees, scholarships, admissions & official links on NAVORA.`;

  return {
    title,
    description,
    ogTitle: title,
    ogDescription: socialDesc,
    ogType: "website",
    ogUrl: url,
    twitterTitle: title,
    twitterDescription: socialDesc,
    canonicalUrl: url,
    robots: "index, follow",
  };
}

export function universitySeoFromRecord(university: University): RouteSeoMeta {
  const countryName =
    COUNTRIES.find((country) => country.id === university.countryId)?.name ?? university.countryId;
  const { indexable } = classifyUniversity(university);
  return buildUniversityDetailSeo({
    id: university.id,
    name: university.name,
    city: university.city,
    countryName,
    indexable,
  });
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export function isPrivatePathname(pathname: string): boolean {
  const clean = normalizePathname(pathname);
  return clean in PRIVATE_ROUTE_SEO;
}

const JOB_BY_ID = new Map(questionBankRaw.jobLibrary.map((job) => [job.id, job]));
const DEGREE_NAME_BY_ID = new Map(questionBankRaw.degrees.map((degree) => [degree.id, degree.name]));
const SKILL_BY_ID = new Map(SKILL_PROFILES.map((skill) => [skill.id, skill]));
const UNI_BY_ID = new Map(UNIVERSITIES.map((uni) => [uni.id, uni]));

export function resolveStaticRouteSeo(pathname: string): RouteSeoMeta {
  const clean = normalizePathname(pathname);
  if (clean in STATIC_PUBLIC_SEO) return STATIC_PUBLIC_SEO[clean];
  if (clean in PRIVATE_ROUTE_SEO) return PRIVATE_ROUTE_SEO[clean];

  if (clean.startsWith("/courses/")) {
    const slug = clean.slice("/courses/".length);
    const degree = getDegreeCatalogBySlug(slug);
    return degree ? buildCourseDetailSeo(degree) : NOT_FOUND_SEO;
  }

  if (clean.startsWith("/careers/")) {
    const id = clean.slice("/careers/".length);
    const job = JOB_BY_ID.get(id);
    if (!job) return NOT_FOUND_SEO;
    return buildCareerDetailSeo(
      job as CareerSeoInput,
      DEGREE_NAME_BY_ID.get(job.degree_id),
    );
  }

  if (clean.startsWith("/skills/")) {
    const id = clean.slice("/skills/".length);
    const skill = SKILL_BY_ID.get(id);
    return skill ? buildSkillDetailSeo(skill) : NOT_FOUND_SEO;
  }

  if (clean.startsWith("/study-abroad/universities/")) {
    const id = clean.slice("/study-abroad/universities/".length);
    const uni = UNI_BY_ID.get(id);
    return uni ? universitySeoFromRecord(uni) : NOT_FOUND_SEO;
  }

  return NOT_FOUND_SEO;
}

const PAGE_LABELS: Record<string, string> = {
  "/how-it-works": "How It Works",
  "/assessment": "Career Assessment",
  "/careers": "Career Library",
  "/skills": "Skills Library",
  "/courses": "Courses & Degrees",
  "/compare": "Compare Careers",
  "/study-abroad": "Study Abroad",
  "/mentor": "Career Mentors",
  "/blog": "Blog",
  "/about": "About NAVORA",
  "/faq": "FAQ",
  "/disclaimer": "Disclaimer",
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Use",
  "/contact": "Contact",
  "/methodology": "Methodology",
  "/sources": "Sources & Accuracy",
};

function titleName(title: string): string {
  return title.split(/\s+[—–-]\s+/)[0]?.trim() || title.split(" | ")[0].trim() || title;
}

function breadcrumbFor(clean: string, meta: RouteSeoMeta): Record<string, unknown> | null {
  if (clean === "/") return null;

  const items: Array<{ name: string; url: string }> = [
    { name: "Home", url: `${CANONICAL_ORIGIN}/` },
  ];

  if (clean.startsWith("/courses/")) {
    const degree = getDegreeCatalogBySlug(clean.slice("/courses/".length));
    items.push({ name: "Courses & Degrees", url: `${CANONICAL_ORIGIN}/courses` });
    items.push({ name: degree?.name ?? titleName(meta.title), url: `${CANONICAL_ORIGIN}${clean}` });
  } else if (clean.startsWith("/careers/")) {
    items.push({ name: "Career Library", url: `${CANONICAL_ORIGIN}/careers` });
    items.push({ name: titleName(meta.title), url: `${CANONICAL_ORIGIN}${clean}` });
  } else if (clean.startsWith("/skills/")) {
    items.push({ name: "Skills Library", url: `${CANONICAL_ORIGIN}/skills` });
    items.push({ name: titleName(meta.title), url: `${CANONICAL_ORIGIN}${clean}` });
  } else if (clean.startsWith("/study-abroad/universities/")) {
    items.push({ name: "Study Abroad", url: `${CANONICAL_ORIGIN}/study-abroad` });
    items.push({ name: titleName(meta.title), url: `${CANONICAL_ORIGIN}${clean}` });
  } else {
    const label = PAGE_LABELS[clean] ?? titleName(meta.title);
    items.push({ name: label, url: `${CANONICAL_ORIGIN}${clean}` });
  }

  return {
    "@type": "BreadcrumbList",
    "@id": `${CANONICAL_ORIGIN}${clean}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function careerFaqItems(job: CareerSeoInput, degreeName?: string) {
  const coreSkillNames = getCareerSkillRequirements(job.id)
    .filter((req) => req.requirement === "core")
    .map((req) => getSkillProfile(req.skillId)?.name)
    .filter((name): name is string => Boolean(name))
    .slice(0, 5);
  return buildCareerFaqs(job, degreeName, coreSkillNames);
}

function aboutPeople(): Array<Record<string, unknown>> {
  const organization = { "@id": `${CANONICAL_ORIGIN}/#organization` };
  return [
    {
      "@type": "Person",
      "@id": `${CANONICAL_ORIGIN}/about#shahbaz`,
      name: "Shahbaz",
      jobTitle: "Co-Founder",
      worksFor: organization,
      alumniOf: { "@type": "CollegeOrUniversity", name: "Osmania University" },
    },
    {
      "@type": "Person",
      "@id": `${CANONICAL_ORIGIN}/about#azhar`,
      name: "Azhar",
      jobTitle: "Co-Founder",
      worksFor: organization,
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Osmania University" },
        { "@type": "CollegeOrUniversity", name: "Riga Technical University" },
      ],
    },
  ];
}

export function buildRouteJsonLd(meta: RouteSeoMeta): Record<string, unknown> | null {
  if (meta.robots.startsWith("noindex")) return null;

  const url = meta.canonicalUrl ?? meta.ogUrl;
  const clean = normalizePathname(new URL(url).pathname);
  const pageType =
    clean === "/careers" ||
    clean === "/skills" ||
    clean === "/courses" ||
    clean === "/study-abroad" ||
    clean === "/blog"
      ? "CollectionPage"
      : clean === "/faq"
        ? "FAQPage"
        : clean === "/about"
          ? "AboutPage"
          : "WebPage";

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": pageType,
      "@id": `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": `${CANONICAL_ORIGIN}/#website` },
      about: { "@id": `${CANONICAL_ORIGIN}/#organization` },
      inLanguage: "en-IN",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: OG_IMAGE_URL,
        width: Number(OG_IMAGE_WIDTH),
        height: Number(OG_IMAGE_HEIGHT),
      },
      ...(clean === "/faq"
        ? {
            mainEntity: NAVORA_FAQS.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }
        : {}),
    },
  ];

  const breadcrumb = breadcrumbFor(clean, meta);
  if (breadcrumb) graph.push(breadcrumb);

  if (clean === "/about") {
    graph.push(...aboutPeople());
  }

  if (clean === "/study-abroad") {
    graph.push(faqsToJsonLd(STUDY_ABROAD_FAQS, url));
  }

  if (clean.startsWith("/courses/")) {
    const degree = getDegreeCatalogBySlug(clean.slice("/courses/".length));
    if (degree) {
      graph.push({
        "@type": "Course",
        "@id": `${url}#course`,
        name: `${degree.name} Undergraduate Degree Pathway`,
        description: meta.description,
        url,
        inLanguage: "en-IN",
        provider: { "@id": `${CANONICAL_ORIGIN}/#organization` },
      });
      graph.push(faqsToJsonLd(buildCourseFaqs(degree), url));
    }
  }

  if (clean.startsWith("/careers/")) {
    const job = JOB_BY_ID.get(clean.slice("/careers/".length));
    if (job) {
      graph.push(
        faqsToJsonLd(
          careerFaqItems(job as CareerSeoInput, DEGREE_NAME_BY_ID.get(job.degree_id)),
          url,
        ),
      );
    }
  }

  if (clean.startsWith("/skills/")) {
    const skill = SKILL_BY_ID.get(clean.slice("/skills/".length));
    if (skill) {
      const relatedRoleNames =
        getSkillDetail(skill.id)?.relatedRoles.map((role) => role.role) ?? [];
      graph.push(faqsToJsonLd(buildSkillFaqs(skill, relatedRoleNames), url));
    }
  }

  if (clean === "/blog") {
    graph.push({
      "@type": "Blog",
      "@id": `${url}#blog`,
      url,
      name: "NAVORA Career Guides & Blog",
      inLanguage: "en-IN",
      publisher: { "@id": `${CANONICAL_ORIGIN}/#organization` },
      blogPost: BLOG_ARTICLES.map((article) => ({
        "@type": "BlogPosting",
        "@id": `${url}#${article.id}`,
        url: `${url}#${article.id}`,
        headline: article.title,
        description: article.summary,
        articleSection: article.category,
        inLanguage: "en-IN",
        author: { "@id": `${CANONICAL_ORIGIN}/#organization` },
        publisher: { "@id": `${CANONICAL_ORIGIN}/#organization` },
        isPartOf: { "@id": `${url}#blog` },
      })),
    });
  }

  if (clean === "/courses") {
    graph.push({
      "@type": "ItemList",
      "@id": `${CANONICAL_ORIGIN}/courses#list`,
      name: "Undergraduate Degree Families on NAVORA",
      numberOfItems: DEGREE_CATALOG.length,
      itemListElement: DEGREE_CATALOG.map((degree, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: degree.name,
        url: `${CANONICAL_ORIGIN}${degree.path}`,
      })),
    });
  }

  if (clean === "/") {
    graph.push({
      "@type": "WebApplication",
      "@id": `${CANONICAL_ORIGIN}/#webapp`,
      name: SITE_NAME,
      url: `${CANONICAL_ORIGIN}/`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      description:
        "A stage-aware career guidance platform for students and parents across India with explainable matches, courses, skill roadmaps, and study-abroad planning.",
      isPartOf: { "@id": `${CANONICAL_ORIGIN}/#website` },
    });
  }

  if (clean.startsWith("/study-abroad/universities/")) {
    const uniId = clean.slice("/study-abroad/universities/".length);
    const uni = UNI_BY_ID.get(uniId);
    if (uni) {
      const country = COUNTRIES.find((c) => c.id === uni.countryId);
      const profile = getDetailedProfile(uniId);
      const sameAsUrls = [
        profile?.overview.officialPortalUrl ?? uni.website,
        ...(profile?.sources.map((s) => s.url) ?? []),
      ].filter((value, idx, arr) => Boolean(value) && arr.indexOf(value) === idx);

      graph.push({
        "@type": "CollegeOrUniversity",
        "@id": `${url}#university`,
        name: profile?.overview.fullName ?? uni.name,
        url,
        ...(profile?.overview.foundedYear ? { foundingDate: profile.overview.foundedYear.split(" ")[0] } : {}),
        sameAs: sameAsUrls,
        address: {
          "@type": "PostalAddress",
          addressLocality: uni.city,
          addressCountry: country?.code ?? country?.name ?? uni.countryId,
        },
      });

      if (profile?.faqs?.length) {
        graph.push({
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: profile.faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        });
      }
    }
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

const JSON_LD_SCRIPT_ID = "navora-route-jsonld";

function syncRouteJsonLd(meta: RouteSeoMeta): void {
  const existing = document.getElementById(JSON_LD_SCRIPT_ID) as HTMLScriptElement | null;
  const jsonLd = buildRouteJsonLd(meta);
  if (!jsonLd) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement("script");
  script.id = JSON_LD_SCRIPT_ID;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(jsonLd);
  if (!existing) {
    document.head.appendChild(script);
  }
}

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function syncCanonicalLink(canonicalUrl: string | undefined): void {
  const existing = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalUrl) {
    existing?.remove();
    return;
  }
  const link = existing ?? document.createElement("link");
  link.rel = "canonical";
  link.href = canonicalUrl;
  if (!existing) {
    document.head.appendChild(link);
  }
}

export function applyDocumentSeo(meta: RouteSeoMeta): void {
  document.title = meta.title;
  upsertMeta("name", "description", meta.description);
  upsertMeta("name", "robots", meta.robots);

  upsertMeta("property", "og:title", meta.ogTitle);
  upsertMeta("property", "og:description", meta.ogDescription);
  upsertMeta("property", "og:type", meta.ogType);
  upsertMeta("property", "og:url", meta.ogUrl);
  upsertMeta("property", "og:image", OG_IMAGE_URL);
  upsertMeta("property", "og:image:width", OG_IMAGE_WIDTH);
  upsertMeta("property", "og:image:height", OG_IMAGE_HEIGHT);
  upsertMeta("property", "og:image:alt", OG_IMAGE_ALT);
  upsertMeta("property", "og:site_name", SITE_NAME);
  upsertMeta("property", "og:locale", SITE_LOCALE);

  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", meta.twitterTitle);
  upsertMeta("name", "twitter:description", meta.twitterDescription);
  upsertMeta("name", "twitter:image", OG_IMAGE_URL);
  upsertMeta("name", "twitter:image:alt", OG_IMAGE_ALT);

  syncCanonicalLink(meta.robots.startsWith("noindex") ? undefined : meta.canonicalUrl);
  syncRouteJsonLd(meta);
}
