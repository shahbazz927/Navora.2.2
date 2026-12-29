import questionBankRaw from "../data/questionBank.json";
import { SKILL_CATEGORIES, SKILL_PROFILES } from "../data/skillTaxonomy";
import { COUNTRIES, UNIVERSITIES } from "../data/studyAbroad.js";
import type { DegreeCatalogEntry } from "./degreeCatalog";
import { titleCase } from "./text";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CareerFaqInput {
  id: string;
  role: string;
  sector: string;
  min_year: string;
  salary_lpa: string | [number, number];
  degree_id?: string;
}

export interface SkillFaqInput {
  id: string;
  name: string;
  category: string;
  definition: string;
  whyItMatters: string;
  learningStage?: string;
  whereUsed?: string[];
  howToDevelop?: string[];
  practicalExercises?: string[];
}

const degreeCount = questionBankRaw.degrees.length;
const courseCount = questionBankRaw.degrees.reduce(
  (sum, degree) => sum + degree.courses.length,
  0,
);
const roleCount = questionBankRaw.jobLibrary.length;
const skillCount = SKILL_PROFILES.length;
const skillCategoryCount = SKILL_CATEGORIES.length;
const countryCount = COUNTRIES.length;
const universityCount = UNIVERSITIES.length;

export const CONTENT_REVIEWED = "December 2026";

export const DATA_COVERAGE = {
  degrees: degreeCount,
  courses: courseCount,
  roles: roleCount,
  skills: skillCount,
  skillCategories: skillCategoryCount,
  countries: countryCount,
  universities: universityCount,
} as const;

export const NAVORA_FAQS: FaqItem[] = [
  {
    id: "what-is-navora",
    question: "What is NAVORA and who is it built for?",
    answer:
      "NAVORA is a structured educational exploration and career-guidance platform for Class 10, Class 11, Class 12, and college students, recent graduates, and parents across India. It helps families compare courses, undergraduate degrees, career pathways, skills, and international study options transparently.",
  },
  {
    id: "how-assessment-works",
    question: "How does NAVORA's career assessment work?",
    answer: `NAVORA uses a deterministic, stage-aware, rule-based assessment rather than a black-box score. Depending on your education stage, it evaluates six transparent signals — Interest (30 points), Skills (25), Goal and Specialization Fit (25), Education Stage Fit (10), Experience (5), and Entrance Exam Alignment (5) — across ${degreeCount} degree families and ${roleCount} career roles.`,
  },
  {
    id: "need-account",
    question: "Do I need an account or payment to explore NAVORA?",
    answer:
      "No payment or account is required to browse the Career Library, Courses & Degrees, Skills Library, Compare Careers, Study Abroad guides, or start the career assessment. Guest answers stay in your browser unless you create a free account to sync saved roles, assessment reports, and your six-month roadmap across devices.",
  },
  {
    id: "career-and-course-scope",
    question: "What courses, careers, and skills are covered on NAVORA?",
    answer: `NAVORA covers ${degreeCount} undergraduate degree families (including Engineering, Medicine and Healthcare, Computer Applications, Commerce and Finance, Business and Management, Science, Arts and Humanities, Law, Design and Craft, Agriculture and Environment, Education, and Other Professional Programs), ${courseCount} courses, ${roleCount} structured career profiles, and ${skillCount} documented skills across ${skillCategoryCount} categories.`,
  },
  {
    id: "salary-and-guarantees",
    question: "Are salary bands and career matches guarantees of jobs or admission?",
    answer:
      "No. All career fit percentages, salary ranges (shown in INR LPA for planning), course notes, and study-abroad benchmarks are educational planning aids only. NAVORA does not guarantee university admission, scholarship awards, visa approval, job placement, or salary levels, and never accepts payment to rank any career, course, or university higher.",
  },
  {
    id: "human-mentorship",
    question: "Can students and parents speak with a real human career mentor?",
    answer:
      "Yes. NAVORA offers a free 15-minute introductory 1-on-1 call request and written question reviews with real human mentors (Shahbaz and Azhar) on the Human Career Mentors page, separate from the optional chat tool.",
  },
  {
    id: "study-abroad-verification",
    question: "How are Study Abroad costs, visa rules, and university profiles verified?",
    answer: `NAVORA's Study Abroad section covers ${countryCount} destinations with tuition benchmarks, living cost ranges, visa proof-of-funds rules, post-study work routes, and direct links to official government portals, plus a directory of ${universityCount} institutions. Because fees, visas, and deadlines change, students should always confirm current rules directly on the linked official government or university website before applying.`,
  },
  {
    id: "privacy-under-18",
    question: "How does NAVORA handle privacy and students under 18?",
    answer:
      "NAVORA never sells, rents, or trades student or parent personal data. Anyone under 18 must have a parent or legal guardian review and agree before creating an account or submitting a mentor request, and accounts or records can be reviewed or deleted at any time via navora.careers@gmail.com.",
  },
  {
    id: "choose-stream-after-class-10",
    question: "Which stream should I choose after Class 10?",
    answer:
      "There is no single best stream after Class 10 — the right choice depends on your interests, strengths, and the pathways you want to keep open. Science (PCM) keeps engineering and technical degrees open, Science (PCB) leads toward medicine and healthcare, Commerce suits finance, accounting, and business paths, and Humanities supports law, social sciences, design, and communication. Start with NAVORA's Class 10 Stream Assessment to compare how your interests fit each stream, then confirm subject requirements for your target courses on official university or board sources.",
  },
  {
    id: "choose-course-after-class-12",
    question: "How do I choose a course after Class 12?",
    answer:
      "Compare options on five factors: eligibility and entrance exams, course structure and duration, the skills the course builds, the career roles it opens, and the total cost. NAVORA's Courses & Degrees section documents courses, typical durations, specialisations, core skills, and linked career roles for each degree family. Use the Class 12 assessment to see which degree families match your answers, then verify seat intake, fees, and deadlines on official university or regulator portals.",
  },
  {
    id: "study-abroad-cost-india",
    question: "How much does studying abroad cost for Indian students?",
    answer: `Costs vary widely by destination, city, and university. NAVORA's Study Abroad guides cover ${countryCount} destinations with per-year tuition ranges, monthly and annual living-cost ranges in local currency, student visa proof-of-funds rules, and direct links to official government sources. Treat every figure as a planning benchmark: tuition, living costs, currency rates, and visa rules change, so confirm current amounts on the linked official portals before committing financially.`,
  },
  {
    id: "assessment-reliability",
    question: "Is NAVORA's career assessment reliable?",
    answer:
      "NAVORA's assessment is a deterministic, rule-based guidance tool, not a psychological test or a prediction of success. It scores six transparent signals from your own answers, shows the confidence level based on how much information you provided, and explains why each role is recommended. Results are meant to structure your research and conversations with teachers, parents, and mentors — not to guarantee admission, placement, or salary outcomes.",
  },
];

function salaryText(value: string | [number, number]): string {
  if (Array.isArray(value)) return `₹${value[0]}–${value[1]} LPA`;
  return /^[\d.–-]+$/.test(value) ? `₹${value} LPA` : value;
}

export function faqsToJsonLd(items: FaqItem[], url: string): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildCourseFaqs(degree: DegreeCatalogEntry): FaqItem[] {
  const courseNames = degree.courses.map((course) => course.name);
  const durations = Array.from(new Set(degree.courses.map((course) => course.duration_years))).sort(
    (a, b) => a - b,
  );
  const topJobs = degree.jobs.slice(0, 5).map((job) => job.role);
  const skillNames = degree.linkedSkills.length
    ? degree.linkedSkills.slice(0, 6).map((skill) => skill.name)
    : degree.coreSkillLabels.slice(0, 6);
  const slug = degree.slug;

  const faqs: FaqItem[] = [
    {
      id: `${slug}-courses`,
      question: `What courses are included under ${degree.name}?`,
      answer: `NAVORA lists ${degree.courses.length} course${degree.courses.length === 1 ? "" : "s"} under ${degree.name}: ${courseNames.join(", ")}. Course structures and seat availability change, so confirm current details with official university or regulator portals.`,
    },
    {
      id: `${slug}-duration`,
      question: `How long do ${degree.name} courses take?`,
      answer: `The ${degree.name} courses listed on NAVORA typically take ${durations.join(", ")} year${durations.length === 1 && durations[0] === 1 ? "" : "s"} depending on the course, with some integrated or professional programmes running longer. Check the individual course listing and the official university website for the latest duration and eligibility.`,
    },
    {
      id: `${slug}-careers`,
      question: `What careers can I pursue after ${degree.name}?`,
      answer:
        degree.jobs.length > 0
          ? `NAVORA maps ${degree.jobs.length} career role${degree.jobs.length === 1 ? "" : "s"} to ${degree.name}, including ${topJobs.join(", ")}.${degree.salaryMinLpa !== null && degree.salaryMaxLpa !== null ? ` The career library shows an indicative planning span of ₹${degree.salaryMinLpa}–${degree.salaryMaxLpa} LPA for these roles, which is not a salary guarantee.` : ""} Explore each role's skills, entry stage, and education pathway in the career library.`
          : `NAVORA does not currently list mapped career roles for ${degree.name}. Explore the career library to compare related pathways, and confirm career outcomes on official university and employer sources.`,
    },
  ];

  if (skillNames.length) {
    faqs.push({
      id: `${slug}-skills`,
      question: `Which skills does ${degree.name} develop?`,
      answer: `${degree.name} pathways on NAVORA connect to skills such as ${skillNames.join(", ")}. Each skill guide explains why the skill matters, where it is used, and practical exercises to build it.`,
    });
  }

  faqs.push({
    id: `${slug}-fit`,
    question: `Is ${degree.name} a good fit for me?`,
    answer: `Use NAVORA's free, stage-aware career assessment to compare your interests, skills, goals, and entrance-exam plans against ${degree.name} and other degree families. The result shows a fit percentage with reasons and confidence level, and is guidance rather than a guarantee of admission or career success.`,
  });

  return faqs;
}

export function buildCareerFaqs(
  job: CareerFaqInput,
  degreeName?: string,
  coreSkillNames: string[] = [],
): FaqItem[] {
  const salary = salaryText(job.salary_lpa);
  const entry = titleCase(job.min_year);
  const degreeLabel = degreeName ?? (job.degree_id ? job.degree_id.replace(/_/g, " ") : "the relevant degree pathway");

  const faqs: FaqItem[] = [
    {
      id: `${job.id}-salary`,
      question: `What is the salary range for ${job.role} in India?`,
      answer: `${job.role} is listed in NAVORA's ${job.sector} career library with an indicative salary planning band of ${salary}. This is a planning range compiled from NAVORA's career library, not a job offer or an official statistic; actual pay varies by employer, city, skills, and experience.`,
    },
    {
      id: `${job.id}-education`,
      question: `What education or entry stage does ${job.role} need?`,
      answer: `NAVORA maps ${job.role} to ${degreeLabel} with an entry stage of ${entry}. Entry-stage labels describe the typical academic stage for this pathway; confirm specific eligibility and experience requirements on official employer job postings.`,
    },
  ];

  if (coreSkillNames.length) {
    faqs.push({
      id: `${job.id}-skills`,
      question: `What skills are important for ${job.role}?`,
      answer: `Core skills that NAVORA associates with ${job.role} include ${coreSkillNames.slice(0, 5).join(", ")}. Open each skill guide for practical exercises and ways to demonstrate the skill in projects or interviews.`,
    });
  }

  faqs.push({
    id: `${job.id}-fit`,
    question: `How can I check whether ${job.role} fits me?`,
    answer: `Take NAVORA's free, stage-aware career assessment. It scores your interests, self-reported skills, goals, education stage, experience, and entrance-exam alignment with a transparent rule-based model, then explains why ${job.role} or other roles appear in your results. Use it as a starting point for research and mentor conversations, not as a guarantee.`,
  });

  return faqs;
}

export function buildSkillFaqs(
  skill: SkillFaqInput,
  relatedRoleNames: string[] = [],
): FaqItem[] {
  const faqs: FaqItem[] = [
    {
      id: `${skill.id}-what`,
      question: `What is ${skill.name}?`,
      answer: `${skill.definition}${skill.learningStage ? ` It is classified as a ${skill.learningStage.toLowerCase()}-stage skill in NAVORA's Skills Library.` : ""}`,
    },
    {
      id: `${skill.id}-why`,
      question: `Why does ${skill.name} matter for careers?`,
      answer: skill.whyItMatters,
    },
  ];

  if (skill.whereUsed?.length) {
    faqs.push({
      id: `${skill.id}-where`,
      question: `Where is ${skill.name} used?`,
      answer: `NAVORA's skill guide lists these common applications: ${skill.whereUsed.slice(0, 5).join(", ")}.`,
    });
  }

  if (skill.howToDevelop?.length) {
    faqs.push({
      id: `${skill.id}-learn`,
      question: `How can I start learning ${skill.name}?`,
      answer: `Start with small, repeated practice: ${skill.howToDevelop
        .slice(0, 3)
        .map((step) => step.replace(/\.$/, ""))
        .join("; ")}. The full skill guide includes practical exercises, tools, and expected proficiency levels for beginner, intermediate, and advanced stages.`,
    });
  }

  if (relatedRoleNames.length) {
    faqs.push({
      id: `${skill.id}-careers`,
      question: `Which careers use ${skill.name}?`,
      answer: `NAVORA links ${skill.name} to roles such as ${relatedRoleNames.slice(0, 5).join(", ")}. Check each career profile to see whether the skill is a core or supporting requirement and what proficiency level is expected.`,
    });
  }

  return faqs;
}
