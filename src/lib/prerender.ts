import questionBankRaw from "../data/questionBank.json";
import { BLOG_ARTICLES } from "../data/blogArticles";
import {
  COUNTRIES,
  UNIVERSITIES,
  type StudyCountry,
  type University,
} from "../data/studyAbroad.js";
import { HUMAN_MENTORS } from "../data/mentors";
import { SKILL_CATEGORIES, SKILL_PROFILES } from "../data/skillTaxonomy";
import { CONTACT_EMAIL } from "./contact";
import { PRIVATE_ROUTE_SEO, normalizePathname } from "./seo";
import { stageNotes } from "./stages";
import { formatSalary, safeExternalUrl, titleCase } from "./text";

interface PrerenderCourse {
  name: string;
  duration_years: number;
  duration_note?: string;
}

interface PrerenderDegree {
  id: string;
  name: string;
  courses: PrerenderCourse[];
  banks: Record<string, string[]>;
}

interface PrerenderJob {
  id: string;
  role: string;
  degree_id: string;
  spec_tags: string[];
  goal_tags: string[];
  min_year: string;
  salary_lpa: string | [number, number];
  sector: string;
}

interface PrerenderStage {
  id: string;
  label: string;
  flow: string;
}

interface PrerenderQuestionBank {
  stages: PrerenderStage[];
  degrees: PrerenderDegree[];
  jobLibrary: PrerenderJob[];
  scoringLogic?: { notes?: string[] };
}

const questionBank = questionBankRaw as unknown as PrerenderQuestionBank;

const PRIVATE_PATHS = new Set(Object.keys(PRIVATE_ROUTE_SEO));

const PRIMARY_LINKS: Array<[string, string]> = [
  ["/", "Home"],
  ["/assessment", "Career Assessment"],
  ["/careers", "Career Library"],
  ["/courses", "Courses & Degrees"],
  ["/compare", "Compare Careers"],
  ["/study-abroad", "Study Abroad"],
  ["/mentor", "Human Mentors"],
  ["/blog", "Blog"],
  ["/about", "About"],
];

const HOME_STUDENT_JOURNEYS: Array<{ title: string; description: string; href: string }> = [
  { title: "Class 10", description: "Explore streams & career options", href: "/assessment?stage=tenth" },
  { title: "Class 12", description: "Find courses & entrance exams", href: "/assessment?stage=twelfth" },
  { title: "Graduation", description: "Explore higher study routes", href: "/assessment?stage=graduation" },
  { title: "Study Abroad", description: "Dream. Apply. Go Global.", href: "/study-abroad" },
  { title: "For Parents", description: "Get expert guidance", href: "/assessment?stage=parent" },
];

const HOME_PARENT_JOURNEYS: Array<{ title: string; description: string; href: string }> = [
  { title: "Class 10 Support", description: "Choose the right stream together", href: "/assessment?stage=parent" },
  { title: "Class 12 Support", description: "Compare degrees & entrance tests", href: "/assessment?stage=parent" },
  { title: "College & Career", description: "Support realistic career choices", href: "/assessment?stage=parent" },
  { title: "Global Planning", description: "Check costs, safety & scholarships", href: "/study-abroad" },
  { title: "Talk to Career Mentor", description: "Get calm answers to parent doubts", href: "/mentor" },
];

const HOME_FEATURES: Array<{ title: string; href: string }> = [
  { title: "Personalized Career Roadmap", href: "/roadmap" },
  { title: "Human Career Mentor", href: "/mentor" },
  { title: "Top Courses & Universities", href: "/study-abroad?view=universities" },
  { title: "Scholarships & Financial Aid", href: "/study-abroad?scholarships=true" },
  { title: "Job Opportunities", href: "/careers" },
  { title: "Skills & Learning", href: "/courses" },
  { title: "Study Abroad Guide", href: "/study-abroad" },
  { title: "Expert Blogs", href: "/blog" },
];

function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function a(href: string, label: string): string {
  return `<a href="${esc(href)}">${esc(label)}</a>`;
}

function ul(items: string[]): string {
  if (!items.length) return "";
  return `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
}

function dl(rows: Array<[string, string]>): string {
  return `<dl>${rows
    .map(([term, value]) => `<dt>${esc(term)}</dt><dd>${esc(value)}</dd>`)
    .join("")}</dl>`;
}

function pageShell(main: string): string {
  const nav = PRIMARY_LINKS.map(([href, label]) => `<li>${a(href, label)}</li>`).join("");
  return [
    "<header>",
    `<p><strong>NAVORA</strong> — Navigate Your Future</p>`,
    `<nav aria-label="Primary"><ul>${nav}</ul></nav>`,
    "</header>",
    `<main>${main}</main>`,
    "<footer>",
    "<p>NAVORA is an educational and career-guidance platform for students and parents.</p>",
    `<p>${a("/privacy", "Privacy Policy")} · ${a("/terms", "Terms of Use")} · ${a("/assessment", "Start the career assessment")}</p>`,
    `<p>Contact: <a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a></p>`,
    "</footer>",
  ].join("\n");
}

function degreeName(id: string): string {
  return questionBank.degrees.find((degree) => degree.id === id)?.name ?? id;
}

function jobUrl(id: string): string {
  return `/careers/${id}`;
}

function salary(value: string | [number, number]): string {
  if (Array.isArray(value)) return `₹${value[0]}–${value[1]} LPA`;
  return formatSalary(value);
}

function formatRange(range: { min: number; max: number; currency: string }): string {
  const fmt = (value: number) => new Intl.NumberFormat("en-IN").format(value);
  return `${range.currency} ${fmt(range.min)}–${fmt(range.max)}`;
}

function homeMain(): string {
  const journeys = (list: typeof HOME_STUDENT_JOURNEYS) =>
    `<ul>${list
      .map(
        (entry) =>
          `<li>${a(entry.href, entry.title)} — ${esc(entry.description)}</li>`,
      )
      .join("")}</ul>`;

  const globalIds = ["usa", "uk", "germany", "canada", "australia"];
  const globalCountries = COUNTRIES.filter((country) => globalIds.includes(country.id));

  return [
    "<section>",
    "<h1>Your Future. Your Path. Your Next Step.</h1>",
    "<p>Navigate your future with confidence. Explore the right courses, career paths and global opportunities — all in one place.</p>",
    `<p>${a("/assessment", "Start your journey")} · ${a("/mentor", "Talk to a human mentor")}</p>`,
    "<p>Free to start · Personalized guidance · No account needed to explore.</p>",
    "</section>",

    "<section>",
    "<h2>Start your path</h2>",
    "<p>Choose your journey and get personalized guidance.</p>",
    "<h3>For students</h3>",
    journeys(HOME_STUDENT_JOURNEYS),
    "<h3>For parents</h3>",
    journeys(HOME_PARENT_JOURNEYS),
    "</section>",

    "<section>",
    "<h2>Why NAVORA?</h2>",
    "<p>More than just information — a complete career guidance platform.</p>",
    `<ul>${HOME_FEATURES.map((feature) => `<li>${a(feature.href, feature.title)}</li>`).join("")}</ul>`,
    "</section>",

    "<section>",
    "<h2>Personal guidance, when you need it</h2>",
    "<p>You don't have to figure out your future alone. Get instant answers to career questions or speak directly with a real career mentor.</p>",
    "<h3>Your personal AI career assistant</h3>",
    "<p>Ask career-related questions, explore career options, understand degree and course opportunities, and get guidance based on your education stage.</p>",
    "<h3>Talk to a real career mentor</h3>",
    "<p>One-to-one human consultation to discuss your career questions, education choices and next steps, with a free 15-minute introductory session.</p>",
    `<p>${a("/mentor", "Book a free mentor call")}</p>`,
    "</section>",

    "<section>",
    "<h2>Explore global studies</h2>",
    "<p>Compare study destinations by cost, visas, post-study work routes and scholarships.</p>",
    `<ul>${globalCountries
      .map(
        (country) =>
          `<li><strong>${esc(country.name)}</strong> — ${esc(country.postStudyRoute)} (${esc(country.postStudyDuration)}) · ${a("/study-abroad", "Study abroad guide")}</li>`,
      )
      .join("")}</ul>`,
    "</section>",

    "<section>",
    "<h2>Ready to build your dream career?</h2>",
    "<p>Take the first step towards a brighter future with NAVORA.</p>",
    `<p>${a("/assessment", "Get started free")}</p>`,
    "</section>",
  ].join("\n");
}

function assessmentMain(): string {
  const stages = questionBank.stages
    .map(
      (stage) =>
        `<li><strong>${esc(stage.label)}</strong> — ${esc(stageNotes[stage.id] ?? "")} ${a(`/assessment?stage=${stage.id}`, "Start")}</li>`,
    )
    .join("");

  return [
    "<section>",
    "<h1>Career Assessment for Students &amp; Parents</h1>",
    "<p>NAVORA's stage-aware assessment gives Class 10, Class 11, Class 12, college students, recent graduates, and parents explainable career matches and a personalised six-month roadmap.</p>",
    "<p>Matching is deterministic and rule-based. The source scoring logic uses a 100-point allocation: Interest (30), Skill (25), Goal (15), Specialization (10), Education Stage Fit (10), Experience (5), and Entrance Exam (5).</p>",
    "</section>",
    "<section>",
    "<h2>Choose your stage</h2>",
    `<ul>${stages}</ul>`,
    "</section>",
    "<section>",
    "<h2>How the assessment works</h2>",
    "<ol>",
    "<li>Choose your current education stage.</li>",
    "<li>Set your context: stream, degree or course, and year.</li>",
    "<li>Answer the stage-specific questions.</li>",
    "<li>Review explainable career matches and a six-month action roadmap.</li>",
    "</ol>",
    `<p>The assessment draws on ${questionBank.degrees.length} degree families and ${questionBank.jobLibrary.length} career roles from NAVORA's career library.</p>`,
    `<p>${a("/careers", "Explore the career library")} · ${a("/courses", "Explore courses")} · ${a("/mentor", "Talk to a mentor")}</p>`,
    "</section>",
  ].join("\n");
}

function careersMain(): string {
  const sections = questionBank.degrees
    .map((degree) => {
      const roles = questionBank.jobLibrary.filter((job) => job.degree_id === degree.id);
      const courseNames = degree.courses.map((course) => course.name).join(", ");
      return [
        "<section>",
        `<h3>${esc(degree.name)}</h3>`,
        `<p>${roles.length} roles${courseNames ? ` · Courses: ${esc(courseNames)}` : ""}</p>`,
        `<ul>${roles
          .map(
            (job) =>
              `<li>${a(jobUrl(job.id), job.role)} — ${esc(job.sector)} · ${esc(salary(job.salary_lpa))} · entry from ${esc(titleCase(job.min_year))}</li>`,
          )
          .join("")}</ul>`,
        "</section>",
      ].join("\n");
    })
    .join("\n");

  return [
    "<section>",
    "<h1>Career Library</h1>",
    `<p>Explore ${questionBank.jobLibrary.length} structured career roles across ${questionBank.degrees.length} degree families with sector context, salary bands, entry stages and source signals.</p>`,
    "<p>These records come from the fixed job library used by the assessment. Salary is a source range, not a promise.</p>",
    "</section>",
    "<section>",
    "<h2>Roles by degree family</h2>",
    sections,
    "</section>",
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/assessment", "Run the assessment")} · ${a("/compare", "Compare careers")} · ${a("/courses", "Explore courses")}</p>`,
    "</section>",
  ].join("\n");
}

function careerDetailMain(job: PrerenderJob): string {
  const degree = degreeName(job.degree_id);
  const related = questionBank.jobLibrary
    .filter((entry) => entry.id !== job.id && entry.degree_id === job.degree_id)
    .map((entry) => ({
      job: entry,
      overlap: entry.spec_tags.filter((tag) => job.spec_tags.includes(tag)).length,
    }))
    .sort((left, right) => right.overlap - left.overlap || left.job.role.localeCompare(right.job.role))
    .slice(0, 4);

  return [
    `<nav aria-label="Breadcrumb">${a("/careers", "Career library")}</nav>`,
    "<header>",
    `<p>${esc(job.sector)}</p>`,
    `<h1>${esc(job.role)}</h1>`,
    `<p>${esc(degree)} · ${esc(salary(job.salary_lpa))} · Entry from ${esc(titleCase(job.min_year))}</p>`,
    "</header>",
    "<section>",
    "<h2>At a glance</h2>",
    dl([
      ["Degree", degree],
      ["Sector", job.sector],
      ["Salary range", salary(job.salary_lpa)],
      ["Entry point", titleCase(job.min_year)],
    ]),
    "</section>",
    "<section>",
    "<h2>Role tags</h2>",
    "<p>These tags describe the role and how it matches your interests and goals.</p>",
    "<h3>Specializations</h3>",
    ul(job.spec_tags),
    "<h3>Goals</h3>",
    ul(job.goal_tags),
    "</section>",
    related.length
      ? [
          "<section>",
          `<h2>Related roles in ${esc(degree)}</h2>`,
          `<ul>${related
            .map(
              ({ job: entry, overlap }) =>
                `<li>${a(jobUrl(entry.id), entry.role)} — ${
                  overlap
                    ? `${overlap} shared signal${overlap === 1 ? "" : "s"}`
                    : esc(salary(entry.salary_lpa))
                }</li>`,
            )
            .join("")}</ul>`,
          "</section>",
        ].join("\n")
      : "",
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/careers", "Browse the career library")} · ${a(`/compare?ids=${job.id}`, "Compare this role")} · ${a("/assessment", "Run the assessment")} · ${a("/mentor", "Ask the mentor")}</p>`,
    "</section>",
    "<p>Salary is a source range, not an offer. Confirm current openings, eligibility, and pay on official employer pages.</p>",
  ].join("\n");
}

function coursesMain(): string {
  const sections = questionBank.degrees
    .map((degree) => {
      const roleCount = questionBank.jobLibrary.filter((job) => job.degree_id === degree.id).length;
      const skills = degree.banks.K ?? [];
      return [
        "<section>",
        `<h2>${esc(degree.name)}</h2>`,
        `<p>${degree.courses.length} course${degree.courses.length === 1 ? "" : "s"} · ${roleCount} mapped career roles</p>`,
        `<ul>${degree.courses
          .map(
            (course) =>
              `<li>${esc(course.name)} — ${course.duration_years} years${
                course.duration_note ? ` (${esc(course.duration_note)})` : ""
              }</li>`,
          )
          .join("")}</ul>`,
        skills.length ? `<h3>Core skills covered</h3>${ul(skills.slice(0, 6))}` : "",
        `<p>${a(`/careers?degree=${encodeURIComponent(degree.id)}`, `Explore ${roleCount} career paths`)} · ${a("/assessment?stage=twelfth", "Check eligibility")}</p>`,
        "</section>",
      ].join("\n");
    })
    .join("\n");

  return [
    "<section>",
    "<h1>Explore Undergraduate &amp; Degree Pathways</h1>",
    `<p>Browse ${questionBank.degrees.length} degree families, specialisations, core skills, and target roles from NAVORA's structured career library.</p>`,
    "</section>",
    "<section>",
    "<h2>Degree families</h2>",
    sections,
    "</section>",
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/assessment", "Take the career assessment")} · ${a("/study-abroad", "Explore global universities")}</p>`,
    "</section>",
  ].join("\n");
}

function compareMain(): string {
  const samples = ["eng_01", "med_01", "ca_01", "com_01", "law_01", "des_01"]
    .map((id) => questionBank.jobLibrary.find((job) => job.id === id))
    .filter((job): job is PrerenderJob => Boolean(job));

  return [
    "<section>",
    "<h1>Compare career roles side by side</h1>",
    "<p>Compare career options across sector, salary range, entry stage, specialisations and goals to make confident choices.</p>",
    "<p>This compares source fields only. A higher salary range is not a better fit; use the assessment to see how your answers match.</p>",
    "</section>",
    "<section>",
    "<h2>What the comparison shows</h2>",
    ul([
      "Degree family",
      "Sector",
      "Salary range",
      "Entry point",
      "Specializations",
      "Goals",
    ]),
    "</section>",
    "<section>",
    "<h2>Open any two roles</h2>",
    "<p>Start from the career library, save roles from your results, then compare them here.</p>",
    `<ul>${samples
      .map(
        (job) =>
          `<li>${a(jobUrl(job.id), job.role)} — ${esc(degreeName(job.degree_id))} · ${esc(job.sector)} · ${esc(salary(job.salary_lpa))}</li>`,
      )
      .join("")}</ul>`,
    `<p>${a("/careers", "Browse all careers")} · ${a("/assessment", "Run the assessment")}</p>`,
    "</section>",
  ].join("\n");
}

function studyAbroadMain(): string {
  const countrySections = COUNTRIES.map((country: StudyCountry) => {
    const universities = UNIVERSITIES.filter((uni: University) => uni.countryId === country.id);
    return [
      "<section>",
      `<h2>${esc(country.name)} (${esc(country.region)})</h2>`,
      dl([
        ["Tuition range", `${formatRange(country.tuitionRange)} per year`],
        ["Monthly living cost", `${formatRange(country.monthlyLivingCost)} per month`],
        ["Annual living cost", `${formatRange(country.annualLivingCost)} per year`],
        ["Student visa funds", country.visaFinancialRequirement],
        ["Work while studying", country.workWhileStudying],
        ["Post-study route", `${country.postStudyRoute} — ${country.postStudyDuration}`],
        ["Language considerations", country.languageConsiderations],
        ["Scholarships", country.scholarshipAvailability],
      ]),
      country.importantWarnings.length
        ? `<h3>Important warnings</h3>${ul(country.importantWarnings)}`
        : "",
      `<p>Official source: <a href="${esc(country.sourceUrl)}" rel="noopener noreferrer">${esc(country.sourceUrl)}</a> (last verified ${esc(country.lastVerified)})</p>`,
      `<h3>Universities in ${esc(country.name)}</h3>`,
      universities.length
        ? `<ul>${universities
            .map(
              (uni) =>
                `<li>${a(`/study-abroad/universities/${uni.id}`, uni.name)} — ${esc(uni.city)}</li>`,
            )
            .join("")}</ul>`
        : "<p>No institutions are listed for this destination in the source directory.</p>",
      "</section>",
    ].join("\n");
  }).join("\n");

  return [
    "<section>",
    "<h1>Study Abroad Guide: Costs, Visas &amp; Scholarships</h1>",
    `<p>Compare ${COUNTRIES.length} study-abroad destinations by tuition and living costs, visa proof-of-funds rules, post-study work routes, and scholarships with official links.</p>`,
    "<p>Figures reflect official country guidance checked on 2026-11-30. A visa financial requirement is not the same as living cost. Confirm current rules on the linked official government portal.</p>",
    "</section>",
    "<section>",
    "<h2>Destination guides</h2>",
    countrySections,
    "</section>",
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/assessment", "Run the assessment")} · ${a("/mentor", "Talk to a mentor")} · ${a("/blog", "Read study-abroad guides")}</p>`,
    "</section>",
  ].join("\n");
}

function universityDetailMain(university: University): string {
  const country = COUNTRIES.find((entry) => entry.id === university.countryId)?.name ?? university.countryId;
  const website = safeExternalUrl(university.website);
  const sourceUrls = (university.sourceUrls ?? [])
    .map((url) => safeExternalUrl(url))
    .filter((url): url is string => Boolean(url));

  const hasDetails =
    Boolean(university.reputation) ||
    Boolean(university.tuitionByProgram) ||
    Boolean(university.entryRequirements) ||
    Boolean(university.languageRequirements) ||
    Boolean(university.strengths?.length) ||
    Boolean(university.programs?.length) ||
    Boolean(university.scholarships?.length);

  const glance: Array<[string, string]> = [
    ["Country", country],
    ["City", university.city],
  ];
  if (university.ownership) glance.push(["Ownership", university.ownership]);
  if (university.institutionKind || university.type) {
    glance.push(["Institution", university.institutionKind ?? university.type ?? ""]);
  }
  if (university.tuitionByProgram) glance.push(["Tuition", university.tuitionByProgram]);
  if (university.lastVerified) glance.push(["Last verified", university.lastVerified]);

  return [
    `<nav aria-label="Breadcrumb">${a("/study-abroad", "University directory")}</nav>`,
    "<header>",
    `<p>${esc(country)}</p>`,
    `<h1>${esc(university.name)}</h1>`,
    `<p>${esc(university.city)}, ${esc(country)}${
      university.ownership ? ` · ${esc(university.ownership)}` : ""
    }${university.institutionKind ? ` · ${esc(university.institutionKind)}` : ""}</p>`,
    website
      ? `<p><a href="${esc(website)}" rel="noopener noreferrer">Official website</a></p>`
      : "",
    "</header>",
    hasDetails
      ? [
          university.reputation
            ? `<section><h2>Source summary</h2><p>${esc(university.reputation)}</p></section>`
            : "",
          university.strengths?.length
            ? `<section><h2>Known strengths</h2>${ul(university.strengths)}</section>`
            : "",
          university.programs?.length
            ? `<section><h2>Programs listed</h2>${ul(university.programs)}</section>`
            : "",
          university.entryRequirements || university.languageRequirements
            ? `<section><h2>Requirements</h2>${dl([
                ...(university.entryRequirements ? ([["Entry", university.entryRequirements]] as Array<[string, string]>) : []),
                ...(university.languageRequirements ? ([["Language", university.languageRequirements]] as Array<[string, string]>) : []),
              ])}</section>`
            : "",
          university.scholarships?.length
            ? `<section><h2>Scholarships</h2>${ul(university.scholarships)}</section>`
            : "",
        ].join("\n")
      : "<section><p>The official listing for this institution lists only its name, location, ownership and website. No program, tuition or scholarship data has been published for it yet — open the official website to confirm current details.</p></section>",
    sourceUrls.length
      ? `<section><h2>Sources</h2><ul>${sourceUrls
          .map(
            (url) =>
              `<li><a href="${esc(url)}" rel="noopener noreferrer">${esc(url)}</a></li>`,
          )
          .join("")}</ul></section>`
      : "",
    "<section>",
    "<h2>At a glance</h2>",
    dl(glance),
    "</section>",
    "<p>Tuition, requirements and scholarship availability change. Confirm current details with the university before applying.</p>",
  ].join("\n");
}

function mentorMain(): string {
  const mentors = HUMAN_MENTORS.map(
    (mentor) =>
      `<article><h3>${esc(mentor.name)}</h3><p>${esc(mentor.role)}</p><p>${esc(mentor.credentials)}</p><p><strong>Focus:</strong> ${esc(mentor.focus)}</p><p>${esc(mentor.format)} · Languages: ${esc(mentor.languages)}</p></article>`,
  ).join("");

  return [
    "<section>",
    "<h1>Speak directly with a NAVORA Career Mentor</h1>",
    "<p>Get clear, honest advice from real human career counsellors — not an automated chatbot. Book a free 15-minute 1-on-1 video call or submit a detailed question for a personal review.</p>",
    "</section>",
    "<section>",
    "<h2>Human guidance team</h2>",
    mentors,
    "</section>",
    "<section>",
    "<h2>Submit a question for human mentor review</h2>",
    "<p>A human mentor reviews your question alongside your latest assessment profile and responds to your email or WhatsApp.</p>",
    `<p>Mentor requests and personal details are private. Read the ${a("/privacy", "privacy policy")} before submitting.</p>`,
    "</section>",
    "<section>",
    "<h2>Other ways to get guidance</h2>",
    `<p>${a("/assessment", "Run the career assessment")} · ${a("/careers", "Explore careers")} · ${a("/study-abroad", "Compare study destinations")}</p>`,
    "</section>",
  ].join("\n");
}

function blogMain(): string {
  const articles = BLOG_ARTICLES.map((article) =>
    [
      `<article id="${esc(article.id)}">`,
      `<h2>${esc(article.title)}</h2>`,
      `<p>${esc(article.category)} · ${esc(article.readTime)}</p>`,
      `<p>${esc(article.summary)}</p>`,
      `<h3>Key takeaways</h3>${ul(article.takeaways)}`,
      article.body.map((paragraph) => `<p>${esc(paragraph)}</p>`).join(""),
      `<p>${a(article.ctaTo, article.ctaLabel)}</p>`,
      "</article>",
    ].join("\n"),
  ).join("\n");

  return [
    "<section>",
    "<h1>Clear Guidance for Every Stage</h1>",
    "<p>Structured, practical essays for Indian students and parents on streams, entrance tests, global admissions, and building real skills.</p>",
    "</section>",
    articles,
    "<section>",
    "<h2>Keep exploring</h2>",
    `<p>${a("/assessment", "Career assessment")} · ${a("/study-abroad", "Study abroad guide")} · ${a("/mentor", "Talk to a career mentor")}</p>`,
    "</section>",
  ].join("\n");
}

function aboutMain(): string {
  const founders = [
    {
      name: "Shahbaz",
      education: ["BBA, Osmania University", "MBA, Osmania University"],
      description:
        "His background in business and management contributes to NAVORA's focus on structured decision-making, practical education pathways, and understanding how academic choices connect with real-world opportunities.",
    },
    {
      name: "Azhar",
      education: ["BBA, Osmania University", "MS in Business Finance, Riga Technical University"],
      description:
        "His background in business and finance contributes to NAVORA's focus on helping students look beyond the name of a course and consider financial requirements, realistic living costs, and long-term career direction.",
    },
  ];

  return [
    "<section>",
    "<h1>Choosing what to study next sounds simple. Until you're the one who has to choose.</h1>",
    "<p>Parents have an opinion. Teachers have advice. Friends have suggestions. The internet has thousands of answers.</p>",
    "<p>NAVORA was built to help you make sense of all of it.</p>",
    "<p>Free to explore · No sponsored rankings · Built by students, for students.</p>",
    "</section>",
    "<section>",
    "<h2>Most students aren't short of advice. They're short of clarity.</h2>",
    "<p>When you're deciding what to study, the advice usually comes from people who care about you. None of that advice is necessarily wrong. The problem is that it is rarely the whole picture. That's the gap NAVORA was built to address.</p>",
    "</section>",
    "<section>",
    "<h2>We didn't start with an AI idea. We started with a problem.</h2>",
    "<p>Before NAVORA, we were students making many of the same decisions ourselves. We asked people around us — parents, teachers, friends, seniors, relatives. Their advice helped, but everyone was giving us an answer from their own experience.</p>",
    "<p>What was missing was a place where we could step back and ask: What are all the options? What happens after this degree? What alternatives do I have? What skills will I need? What if my interests change? Which path makes sense for my situation?</p>",
    "<p>NAVORA began with those questions.</p>",
    "</section>",
    "<section>",
    "<h2>A world where students choose with understanding, not pressure.</h2>",
    "<p>Education decisions should be based on a clearer understanding of the options in front of you, not simply on what everyone around you says you should do. The future will always involve uncertainty. Our goal isn't to remove that uncertainty; it's to help students enter it better prepared.</p>",
    "</section>",
    "<section>",
    "<h2>Ask better questions. Understand more options. Make better-informed decisions.</h2>",
    "<p>NAVORA brings structured questions, education pathways, career information, and AI-assisted guidance into one place.</p>",
    "<p>Structured Questions · Transparent Pathways · Realistic Trade-Offs · Tangible Next Steps.</p>",
    "</section>",
    "<section>",
    "<h2>Leadership</h2>",
    "<p>Two students. One problem we couldn't ignore. We've been on the student side of these decisions, and NAVORA is our attempt to make the process clearer for the students coming after us.</p>",
    ...founders.map(
      (founder) =>
        `<article><h3>${esc(founder.name)}</h3><p>Co-Founder</p><p>${esc(founder.education.join(" · "))}</p><p>${esc(founder.description)}</p></article>`,
    ),
    "</section>",
    "<section>",
    "<h2>Our philosophy</h2>",
    "<p>We don't think there is one perfect career. There are different paths, different priorities, different circumstances, and different versions of you at different stages of life. NAVORA exists to help you understand those choices before you make them.</p>",
    "</section>",
    "<section>",
    "<h2>Still figuring it out?</h2>",
    "<p>That's okay. You don't need to have your whole future figured out today. You can start with one question.</p>",
    `<p>${a("/assessment", "Start your path")} · ${a("/mentor", "Talk to a career mentor")}</p>`,
    "</section>",
  ].join("\n");
}

function privacyMain(): string {
  const mail = `<a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a>`;
  return [
    "<section>",
    "<h1>Privacy policy</h1>",
    "<p>Last updated: 30 November 2026</p>",
    "</section>",
    "<section>",
    "<h2>1. What information we collect</h2>",
    "<p>When you explore NAVORA as a guest, your assessment answers and results stay inside your browser unless you create an account or submit a mentor form. When you register or request mentorship, we collect:</p>",
    ul([
      "Account details: full name, email address, mobile number, and role (student or parent).",
      "Academic and career inputs: your education stage, course, year, assessment answers, saved careers, saved reports, and roadmap progress.",
      "Mentor requests: preferred call slots, discussion topics, questions you type, and your chosen email or WhatsApp contact.",
      "Sign-up consent record: the date and policy version ticked when creating an account.",
      "AI mentor rate-limit log: for signed-in users, your account ID and timestamp; for guests, a one-way hashed IP address used only to enforce daily limits.",
    ]),
    "</section>",
    "<section>",
    "<h2>2. Why we collect it</h2>",
    "<p>We use this information solely to generate your career assessment results, sync your saved careers and 6-month roadmap across devices, enforce fair AI usage limits, and help our human mentors respond to calls or questions you request.</p>",
    "<p><strong>NAVORA never sells, rents, or trades student or parent personal data to third-party advertisers, brokers, or universities.</strong></p>",
    "</section>",
    "<section>",
    "<h2>3. Services that process data on our behalf</h2>",
    ul([
      "Supabase: handles authentication, user profiles, saved reports, mentor requests, and edge-function hosting in PostgreSQL with row-level access controls.",
      "Google (Gemini API & Google Fonts): when you use the optional AI Career Assistant, your question and a trimmed academic summary (stage, stream or degree, goals, specializations, top matched roles, and skill gaps — never your name, email, or phone number) are sent to Google's Gemini service to draft the reply. Pages also load the Inter typeface from Google Fonts.",
      "Cloudflare: hosts and delivers the web application and provides standard network security routing.",
    ]),
    "</section>",
    "<section>",
    "<h2>4. Retention, access, correction, and deletion</h2>",
    "<p>We retain your profile, assessments, saved items, and mentor requests for as long as your NAVORA account remains active, or until you ask us to remove them. Anonymized AI usage timestamps are retained strictly for rate-limit enforcement.</p>",
    `<p>You may request access to, correction of, or permanent deletion of your account and associated records at any time by writing to ${mail} from your registered email address.</p>`,
    "</section>",
    "<section>",
    "<h2>5. Students under 18 and parental requests</h2>",
    "<p>NAVORA is designed for school and college students alongside their families. Anyone under 18 must have a parent or legal guardian review and agree to their use of NAVORA before creating an account or submitting mentor requests. We do not display student profiles publicly or allow cross-user browsing.</p>",
    `<p>A parent or guardian may review, withdraw consent for, or request immediate deletion of their child's account and records by emailing ${mail}.</p>`,
    "</section>",
    "<section>",
    "<h2>6. Contact & grievance officer</h2>",
    `<p>For privacy questions, deletion requests, or complaints, contact <strong>Shahbaz & Azhar (NAVORA Guidance Team)</strong> at ${mail}.</p>`,
    `<p>See also our ${a("/terms", "Terms of Use")}.</p>`,
    "</section>",
  ].join("\n");
}

function termsMain(): string {
  const mail = `<a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a>`;
  return [
    "<section>",
    "<h1>Terms of use</h1>",
    "<p>Last updated: 30 November 2026</p>",
    "</section>",
    "<section>",
    "<h2>1. What NAVORA provides</h2>",
    "<p>NAVORA is an educational and career-planning platform for school students, college students, recent graduates, and parents. It offers structured self-assessments, transparent score breakdowns, six-month skill roadmaps, study-abroad country summaries, an optional AI Career Assistant, and human mentor request forms.</p>",
    "</section>",
    "<section>",
    "<h2>2. Educational guidance, not a guarantee</h2>",
    "<p>All assessment scores, salary bands, course descriptions, scholarship notes, and study-abroad visa or cost figures on NAVORA are informational planning aids only. NAVORA does not provide legal, immigration, tax, medical, or financial advice, and cannot guarantee university admission, visa approval, scholarship awards, job placement, or salary levels.</p>",
    "<p>Before making financial commitments or submitting applications, you are responsible for verifying deadlines, fees, eligibility, and visa requirements directly on the linked official government or university portals.</p>",
    "</section>",
    "<section>",
    "<h2>3. Human mentor calls & written reviews</h2>",
    "<p>Free 15-minute introductory mentor calls and written review requests are scheduled subject to advisor availability. Submitting a call slot records your preference and does not create a binding advisory contract. Please ensure calls are respectful and attend at the confirmed time or notify us early if you need to reschedule.</p>",
    "</section>",
    "<section>",
    "<h2>4. Accounts, age, and fair use</h2>",
    "<p>If you are under 18, your parent or legal guardian must agree to your use of NAVORA. You agree not to submit someone else's contact details without permission, bypass rate limits on the AI mentor, or scrape or redistribute site datasets commercially.</p>",
    "</section>",
    "<section>",
    "<h2>5. Questions about these terms</h2>",
    `<p>Questions regarding these Terms of Use or our ${a("/privacy", "Privacy Policy")} can be sent to ${mail}.</p>`,
    "</section>",
  ].join("\n");
}

function skillDetailMain(skill: (typeof SKILL_PROFILES)[number]): string {
  const rows: Array<[string, string]> = [
    ["Category", skill.category],
    ["Learning stage", skill.learningStage],
  ];

  return [
    `<nav aria-label="Breadcrumb">${a("/skills", "Skills library")}</nav>`,
    "<header>",
    `<p>${esc(skill.category)}</p>`,
    `<h1>${esc(skill.name)}</h1>`,
    `<p>${esc(skill.definition)}</p>`,
    "</header>",
    "<section>",
    "<h2>At a glance</h2>",
    dl(rows),
    "</section>",
    "<section>",
    "<h2>Why it matters</h2>",
    `<p>${esc(skill.whyItMatters)}</p>`,
    `<p>${esc(skill.detailedExplanation)}</p>`,
    "</section>",
    skill.whereUsed?.length
      ? `<section><h2>Where it is used</h2>${ul(skill.whereUsed)}</section>`
      : "",
    skill.howToDevelop?.length
      ? `<section><h2>How to develop it</h2>${ul(skill.howToDevelop)}</section>`
      : "",
    skill.practicalExercises?.length
      ? `<section><h2>Practical exercises</h2>${ul(skill.practicalExercises)}</section>`
      : "",
    skill.tools?.length ? `<section><h2>Tools</h2>${ul(skill.tools)}</section>` : "",
    "<section>",
    "<h2>Career growth</h2>",
    `<p>${esc(skill.careerGrowth)}</p>`,
    "</section>",
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/skills", "Browse all skills")} · ${a("/assessment", "Run the assessment")} · ${a("/careers", "Explore careers")}</p>`,
    "</section>",
  ].join("\n");
}

function skillsMain(): string {
  const sections = SKILL_CATEGORIES.map((category) => {
    const skills = SKILL_PROFILES.filter((skill) => skill.category === category);
    if (!skills.length) return "";
    return `<section><h2>${esc(category)}</h2><ul>${skills
      .map((skill) => `<li><strong>${esc(skill.name)}</strong> — ${esc(skill.definition)}</li>`)
      .join("")}</ul></section>`;
  }).join("\n");

  return [
    "<section>",
    "<h1>Skills Library &amp; Career Skill Guides</h1>",
    `<p>Explore ${SKILL_PROFILES.length} career skills across ${SKILL_CATEGORIES.length} categories, see what your assessment supports, and follow practical exercises to build the skills your target roles need.</p>`,
    "</section>",
    "<section>",
    "<h2>Skills by category</h2>",
    sections,
    "</section>",
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/assessment", "Run the assessment")} · ${a("/careers", "Explore careers")}</p>`,
    "</section>",
  ].join("\n");
}

function contactMain(): string {
  return [
    "<section>",
    "<h1>Contact NAVORA</h1>",
    "<p>Questions about the assessment, saved reports, mentorship, privacy, or a page that looks wrong? Write to the NAVORA guidance team.</p>",
    "</section>",
    "<section>",
    "<h2>Email the guidance team</h2>",
    `<p>Write to <a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a> and include the email address on your account, the page or assessment stage involved, and a short description of the issue.</p>`,
    "</section>",
    "<section>",
    "<h2>Privacy and data requests</h2>",
    `<p>You can ask for access to, correction of, or deletion of your account and associated records from your registered email address. Read the ${a("/privacy", "privacy policy")} for details.</p>`,
    "</section>",
    "<section>",
    "<h2>Mentor requests</h2>",
    `<p>To request a free introductory mentor call or a written question review, use the ${a("/mentor", "mentor page")} so your preferred slot and topic are recorded.</p>`,
    "</section>",
    "<section>",
    "<h2>Corrections</h2>",
    `<p>If a salary range, eligibility stage, university detail, or study-abroad figure looks out of date, send the page link and the official source you are comparing against. See the ${a("/sources", "sources and accuracy policy")}.</p>`,
    "</section>",
    "<section>",
    "<h2>Before you write</h2>",
    "<p>NAVORA provides educational guidance, not admission, visa, legal, or financial guarantees. For application deadlines or visa rules, confirm directly with the official university or government portal.</p>",
    "</section>",
  ].join("\n");
}

function methodologyMain(): string {
  return [
    "<section>",
    "<h1>Career recommendation methodology</h1>",
    "<p>NAVORA uses a stage-aware, rule-based assessment. The goal is to explain why a role appears in your results, not to promise an outcome.</p>",
    "</section>",
    "<section>",
    "<h2>What the assessment does</h2>",
    "<p>You choose your education stage, share your stream or degree context, and answer questions about interests, goals, skills, experience, and entrance-exam plans. NAVORA compares those answers with a curated library of degree families, career roles, and role skill expectations, then ranks roles that fit your current stage.</p>",
    "</section>",
    "<section>",
    "<h2>The six scored signals</h2>",
    "<p>The 100-point allocation is split across interest, skills, goal alignment, specialization fit, education-stage fit, experience, and entrance-exam alignment. Experience and entrance exams count only when they are relevant to your stage and goal.</p>",
    ul([
      "Interest - 30 points",
      "Skills - 25 points",
      "Goal and specialization fit - 25 points",
      "Education-stage fit - 10 points",
      "Experience - 5 points",
      "Entrance-exam alignment - 5 points",
    ]),
    "</section>",
    "<section>",
    "<h2>How the score is calculated</h2>",
    "<p>Only the questions you were actually shown count toward your score. Explicit answers such as \"None yet\" or \"Not sure\" earn zero for that signal but still count in the total.</p>",
    "<p>The result is a fit percentage plus a confidence level. Confidence reflects how much relevant information your answers provided; it does not measure how likely you are to be hired.</p>",
    "</section>",
    "<section>",
    "<h2>What NAVORA does not do</h2>",
    "<p>NAVORA does not guarantee admission, placement, salary, visa approval, or scholarship awards. It does not sell rankings and does not accept payment to move a role higher in your results.</p>",
    `<p>Use the results as a structured starting point for your own research and conversations. See the ${a("/sources", "sources and accuracy policy")} and ${a("/terms", "Terms of Use")}.</p>`,
    "</section>",
  ].join("\n");
}

function sourcesMain(): string {
  return [
    "<section>",
    "<h1>Information sources and accuracy policy</h1>",
    "<p>NAVORA separates its own structured guidance from facts that must be verified on official external sources.</p>",
    "</section>",
    "<section>",
    "<h2>Career and course information</h2>",
    "<p>Career roles, degree families, specializations, and skill expectations come from NAVORA's curated career library. The library is fixed rather than a live job feed, so it may not reflect every current opening.</p>",
    "<p>Salary ranges are planning bands, not offers. Entry-stage labels describe the typical academic stage for a pathway, not a guarantee that every employer hires at that stage.</p>",
    "</section>",
    "<section>",
    "<h2>Study-abroad information</h2>",
    "<p>Country guides link to official government sources, and university profiles link to official institution pages. Figures such as tuition, living costs, visa proof-of-funds requirements, and post-study work rules change over time.</p>",
    "<p>Where a verification date is shown, treat older details as a starting point and confirm the current rule on the linked official portal before applying or making financial commitments.</p>",
    "</section>",
    "<section>",
    "<h2>Skills and roadmap content</h2>",
    "<p>Skill definitions, practical exercises, and roadmap actions are authored by NAVORA as educational guidance. They are not accredited course syllabi or professional certifications.</p>",
    "</section>",
    "<section>",
    "<h2>AI career assistant</h2>",
    "<p>The optional AI assistant uses a third-party language model. It can misunderstand a question or produce an incorrect detail. Use it for brainstorming and explanation, and verify important facts on official sources.</p>",
    "</section>",
    "<section>",
    "<h2>Corrections and feedback</h2>",
    `<p>If you find an error, email <a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a> with the page link, the current wording, and the official source that should replace it.</p>`,
    "</section>",
  ].join("\n");
}

function privateMain(): string {
  return [
    "<section>",
    "<h1>Private NAVORA workspace</h1>",
    "<p>This page contains private, session-specific or account-based career information. Please sign in to view your own dashboard, results, roadmap or saved items.</p>",
    "<p>No personal, assessment or Supabase data is included in this page source.</p>",
    `<p>${a("/", "Return to NAVORA home")} · ${a("/assessment", "Take the career assessment")}</p>`,
    "</section>",
  ].join("\n");
}

function notFoundMain(): string {
  return [
    "<section>",
    "<h1>Page not found</h1>",
    "<p>The requested NAVORA page could not be found.</p>",
    `<p>${a("/", "Return to NAVORA home")} · ${a("/careers", "Browse careers")} · ${a("/assessment", "Take the assessment")}</p>`,
    "</section>",
  ].join("\n");
}

export function renderPrerenderedBody(pathname: string): string {
  const clean = normalizePathname(pathname);

  if (PRIVATE_PATHS.has(clean)) return pageShell(privateMain());

  switch (clean) {
    case "/":
      return pageShell(homeMain());
    case "/assessment":
      return pageShell(assessmentMain());
    case "/careers":
      return pageShell(careersMain());
    case "/skills":
      return pageShell(skillsMain());
    case "/courses":
      return pageShell(coursesMain());
    case "/compare":
      return pageShell(compareMain());
    case "/study-abroad":
      return pageShell(studyAbroadMain());
    case "/mentor":
      return pageShell(mentorMain());
    case "/blog":
      return pageShell(blogMain());
    case "/about":
      return pageShell(aboutMain());
    case "/contact":
      return pageShell(contactMain());
    case "/methodology":
      return pageShell(methodologyMain());
    case "/sources":
      return pageShell(sourcesMain());
    case "/privacy":
      return pageShell(privacyMain());
    case "/terms":
      return pageShell(termsMain());
    default:
      break;
  }

  if (clean.startsWith("/skills/")) {
    const id = clean.slice("/skills/".length);
    const skill = SKILL_PROFILES.find((entry) => entry.id === id);
    return skill ? pageShell(skillDetailMain(skill)) : pageShell(notFoundMain());
  }

  if (clean.startsWith("/careers/")) {
    const id = clean.slice("/careers/".length);
    const job = questionBank.jobLibrary.find((entry) => entry.id === id);
    return job ? pageShell(careerDetailMain(job)) : pageShell(notFoundMain());
  }

  if (clean.startsWith("/study-abroad/universities/")) {
    const id = clean.slice("/study-abroad/universities/".length);
    const university = UNIVERSITIES.find((entry: University) => entry.id === id);
    return university
      ? pageShell(universityDetailMain(university))
      : pageShell(notFoundMain());
  }

  return pageShell(notFoundMain());
}
