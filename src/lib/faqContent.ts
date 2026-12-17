import questionBankRaw from "../data/questionBank.json";
import { SKILL_PROFILES } from "../data/skillTaxonomy";
import { COUNTRIES } from "../data/studyAbroad.js";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const degreeCount = questionBankRaw.degrees.length;
const roleCount = questionBankRaw.jobLibrary.length;
const skillCount = SKILL_PROFILES.length;
const countryCount = COUNTRIES.length;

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
    answer: `NAVORA covers ${degreeCount} undergraduate degree families (including Engineering, Medicine and Healthcare, Computer Applications, Commerce and Finance, Business and Management, Science, Arts and Humanities, Law, Design and Craft, Agriculture and Environment, Education, and Other Professional Programs), ${roleCount} structured career profiles, and ${skillCount} documented skills across 7 categories.`,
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
    answer: `NAVORA's Study Abroad section covers ${countryCount} destinations with tuition benchmarks, living cost ranges, visa proof-of-funds rules, post-study work routes, and direct links to official government portals. Because fees, visas, and deadlines change, students should always confirm current rules directly on the linked official government or university website before applying.`,
  },
  {
    id: "privacy-under-18",
    question: "How does NAVORA handle privacy and students under 18?",
    answer:
      "NAVORA never sells, rents, or trades student or parent personal data. Anyone under 18 must have a parent or legal guardian review and agree before creating an account or submitting a mentor request, and accounts or records can be reviewed or deleted at any time via navora.careers@gmail.com.",
  },
];
