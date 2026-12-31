import questionBankRaw from "../data/questionBank.json";
import collectedDataset from "../data/collectedUniversityProfiles.json";
import { BLOG_ARTICLES } from "../data/blogArticles";
import {
  COUNTRIES,
  UNIVERSITIES,
  type CollectedUniversityProfile,
  type StudyCountry,
  type University,
} from "../data/studyAbroad.js";
import { HUMAN_MENTORS } from "../data/mentors";
import { SKILL_CATEGORIES, SKILL_PROFILES } from "../data/skillTaxonomy";
import { getCareerSkillRequirements, getSkillDetail, getSkillProfile } from "../services/skillIntelligence";
import { seedCollectedUniversityProfiles } from "./collectedProfiles";
import {
  DEGREE_COMPARISON_ROWS,
  STUDY_ABROAD_COMPARISON_ROWS,
} from "./comparisonTables";
import { CONTACT_EMAIL } from "./contact";
import {
  DEGREE_CATALOG,
  degreePathForId,
  getDegreeCatalogById,
  getDegreeCatalogBySlug,
  type DegreeCatalogEntry,
} from "./degreeCatalog";
import {
  CONTENT_REVIEWED,
  DATA_COVERAGE,
  NAVORA_FAQS,
  STUDY_ABROAD_FAQS,
  buildCareerFaqs,
  buildCourseFaqs,
  buildSkillFaqs,
  type FaqItem,
} from "./faqContent";
import { PRIVATE_ROUTE_SEO, normalizePathname } from "./seo";
import { stageNotes } from "./stages";
import { formatSalary, safeExternalUrl, titleCase } from "./text";
import { resolveUniversityProfile } from "./universityProfileResolver";

seedCollectedUniversityProfiles(
  (collectedDataset as { profiles?: Record<string, CollectedUniversityProfile> }).profiles ?? {},
);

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
  ["/how-it-works", "How It Works"],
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
  { title: "Career Assessment", href: "/assessment" },
  { title: "Courses & Degrees", href: "/courses" },
  { title: "Career Library", href: "/careers" },
  { title: "Compare Careers", href: "/compare" },
  { title: "Skills Library", href: "/skills" },
  { title: "Human Career Mentor", href: "/mentor" },
  { title: "Study Abroad Guide", href: "/study-abroad" },
  { title: "About NAVORA", href: "/about" },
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
    "<p>NAVORA is an educational exploration and career-guidance platform for students and parents across India.</p>",
    `<p>${a("/faq", "FAQ")} · ${a("/methodology", "Methodology")} · ${a("/sources", "Sources")} · ${a("/disclaimer", "Disclaimer")} · ${a("/privacy", "Privacy Policy")} · ${a("/terms", "Terms of Use")} · ${a("/assessment", "Start the career assessment")}</p>`,
    `<p>© 2026 NAVORA. All rights reserved. Contact: <a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a></p>`,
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

function faqHtml(items: FaqItem[]): string {
  if (!items.length) return "";
  return [
    '<section id="faqs">',
    "<h2>Frequently asked questions</h2>",
    ...items.map((item) => `<h3>${esc(item.question)}</h3><p>${esc(item.answer)}</p>`),
    "</section>",
  ].join("\n");
}

interface DataTableRow {
  head: string;
  headHref?: string;
  cells: string[];
  sourceHref?: string;
}

function dataTableHtml(caption: string, headers: string[], rows: DataTableRow[]): string {
  return [
    '<div style="overflow-x:auto">',
    "<table>",
    `<caption>${esc(caption)}</caption>`,
    "<thead><tr>",
    ...headers.map((header) => `<th scope="col">${esc(header)}</th>`),
    "</tr></thead>",
    "<tbody>",
    ...rows.map((row) => {
      const cells = [
        `<th scope="row">${row.headHref ? a(row.headHref, row.head) : esc(row.head)}</th>`,
        ...row.cells.map((cell, index) =>
          index === row.cells.length - 1 && row.sourceHref
            ? `<td><a href="${esc(row.sourceHref)}" rel="noopener noreferrer">Official source</a></td>`
            : `<td>${esc(cell)}</td>`,
        ),
      ];
      return `<tr>${cells.join("")}</tr>`;
    }),
    "</tbody>",
    "</table>",
    "</div>",
  ].join("\n");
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
    "<p><strong>Your Future. Your Path. Your Next Step.</strong></p>",
    "<h1>Free Career Guidance &amp; Study Abroad for Indian Students</h1>",
    "<p>Explore courses after Class 10 and Class 12, career pathways, skills and global study opportunities. Understand your options, discover where they can lead and make informed decisions about your future.</p>",
    "<p>NAVORA's mission is to make career guidance free and transparent for Indian students and parents: start with a stage-aware career assessment, compare degrees and careers, and check study-abroad costs, scholarships and admission requirements before you commit.</p>",
    `<p>${a("/assessment", "Start your journey")} · ${a("/how-it-works", "How It Works")} · ${a("/mentor", "Talk to a human mentor")}</p>`,
    "<p>Free to start · Transparent guidance · No account needed to explore.</p>",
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

function howItWorksMain(): string {
  const mentors = HUMAN_MENTORS.map(
    (mentor) =>
      `<li><strong>${esc(mentor.name)}</strong> — ${esc(mentor.role)} (${esc(mentor.format)})</li>`,
  ).join("");

  return [
    "<section>",
    "<h1>A Clearer Way to Discover Your Future</h1>",
    "<p>Your future doesn’t have to be a guessing game. NAVORA helps you understand your interests, explore career possibilities and take your next step with confidence.</p>",
    `<p>${a("/assessment", "Start Your Journey")} · ${a("/careers", "Explore Careers")}</p>`,
    "</section>",
    "<section>",
    "<h2>Step 01: Start With Understanding Yourself</h2>",
    "<p>Answer carefully designed questions about your education, interests, strengths, skills and career aspirations across Class 10, Class 11, Class 12, College, Recent Graduates, and Parents.</p>",
    "</section>",
    "<section>",
    "<h2>Step 02: Discover Careers That Match You</h2>",
    "<p>Explore career recommendations based on your assessment responses, interests, educational background and goals. Matches show transparent scoring across interests, skills, goals, specialization fit, stage fit, experience, and entrance readiness, and do not guarantee admission or hiring.</p>",
    "</section>",
    "<section>",
    "<h2>Step 03: Understand Your Education Options</h2>",
    `<p>Explore ${questionBank.degrees.length} relevant degree families, courses, and ${questionBank.jobLibrary.length} mapped career roles from NAVORA's curated curriculum library.</p>`,
    "</section>",
    "<section>",
    "<h2>Step 04: Know What to Do Next</h2>",
    `<p>Identify priority skill gaps across ${SKILL_PROFILES.length} documented skills and follow a practical, trackable career roadmap.</p>`,
    "</section>",
    "<section>",
    "<h2>Step 05: You Don’t Have to Decide Alone</h2>",
    "<p>Speak directly with real human career mentors — never an automated chatbot — for calm, practical guidance.</p>",
    `<ul>${mentors}</ul>`,
    "</section>",
    "<section>",
    "<h2>Your Future Starts With One Step.</h2>",
    "<p>Discover your possibilities, understand your options and make informed decisions about your future.</p>",
    `<p>${a("/assessment", "Start Your Journey")} · ${a("/careers", "Explore Careers")}</p>`,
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
    `<p>Explore ${questionBank.jobLibrary.length} structured career roles across ${questionBank.degrees.length} degree families from NAVORA's career library. Salary bands are indicative Indian LPA ranges, not job offers.</p>`,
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
  const degreePath = degreePathForId(job.degree_id);
  const roleRequirements = getCareerSkillRequirements(job.id)
    .map((req) => ({ ...req, skill: getSkillProfile(req.skillId) }))
    .filter((req) => req.skill !== null);
  const related = questionBank.jobLibrary
    .filter((entry) => entry.id !== job.id && entry.degree_id === job.degree_id)
    .map((entry) => ({
      job: entry,
      overlap: entry.spec_tags.filter((tag) => job.spec_tags.includes(tag)).length,
    }))
    .sort((left, right) => right.overlap - left.overlap || left.job.role.localeCompare(right.job.role))
    .slice(0, 4);

  return [
    `<nav aria-label="Breadcrumb">${a("/careers", "Career library")} · ${a(degreePath, degree)}</nav>`,
    "<header>",
    `<p>${esc(job.sector)}</p>`,
    `<h1>${esc(job.role)}</h1>`,
    `<p>${a(degreePath, degree)} · ${esc(salary(job.salary_lpa))} · Entry from ${esc(titleCase(job.min_year))}</p>`,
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
    roleRequirements.length
      ? [
          "<section>",
          `<h2>Core &amp; supporting skills for ${esc(job.role)}</h2>`,
          `<ul>${roleRequirements
            .map(
              (req) =>
                `<li>${a(`/skills/${req.skillId}`, req.skill!.name)} — ${esc(req.requirement === "core" ? "Core" : "Supporting")} (${esc(req.expectedLevel)})</li>`,
            )
            .join("")}</ul>`,
          "</section>",
        ].join("\n")
      : "",
    "<section>",
    "<h2>Role tags &amp; pathway signals</h2>",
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
    faqHtml(
      buildCareerFaqs(
        job,
        degree,
        roleRequirements
          .filter((req) => req.requirement === "core")
          .map((req) => req.skill!.name)
          .slice(0, 5),
      ),
    ),
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/careers", "Browse the career library")} · ${a(`/compare?ids=${job.id}`, "Compare this role")} · ${a("/assessment", "Run the assessment")} · ${a("/mentor", "Ask the mentor")}</p>`,
    "</section>",
    "<p>Salary figures show an indicative Indian LPA planning range from NAVORA's career library, not a job offer or guarantee. Confirm current openings, eligibility, and compensation on official employer pages.</p>",
    `<p>See ${a("/methodology", "Methodology")} and ${a("/sources", "Sources & Accuracy Policy")}. Content reviewed ${esc(CONTENT_REVIEWED)}.</p>`,
  ].join("\n");
}

function coursesMain(): string {
  const sections = questionBank.degrees
    .map((degree) => {
      const catalog = getDegreeCatalogById(degree.id);
      const roleCount = catalog?.jobs.length ?? 0;
      const degreePath = catalog?.path ?? `/careers?degree=${encodeURIComponent(degree.id)}`;
      const linkedSkills = catalog?.linkedSkills ?? [];
      const skillsMarkup = linkedSkills.length
        ? `<ul>${linkedSkills.slice(0, 6).map((skill) => `<li>${a(`/skills/${skill.id}`, skill.name)}</li>`).join("")}</ul>`
        : ul((degree.banks.K ?? []).slice(0, 6));
      return [
        "<section>",
        `<h2>${a(degreePath, degree.name)}</h2>`,
        `<p>${degree.courses.length} course${degree.courses.length === 1 ? "" : "s"} · ${roleCount} mapped career roles</p>`,
        `<ul>${degree.courses
          .map(
            (course) =>
              `<li>${esc(course.name)} — ${course.duration_years} years${
                course.duration_note ? ` (${esc(course.duration_note)})` : ""
              }</li>`,
          )
          .join("")}</ul>`,
        skillsMarkup ? `<h3>Core skills covered</h3>${skillsMarkup}` : "",
        `<p>${a(degreePath, `Degree overview`)} · ${a(`/careers?degree=${encodeURIComponent(degree.id)}`, `Explore ${roleCount} career paths`)} · ${a("/assessment?stage=twelfth", "Check eligibility")}</p>`,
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
    "<h2>Compare degree families</h2>",
    dataTableHtml(
      "Undergraduate degree families on NAVORA compared by course count, typical duration, mapped career roles and salary planning span.",
      ["Degree family", "Courses", "Typical duration", "Mapped careers", "Salary planning span (INR LPA)"],
      DEGREE_COMPARISON_ROWS.map((row) => ({
        head: row.name,
        headHref: row.path,
        cells: [String(row.courseCount), row.durations, String(row.roleCount), row.salarySpan],
      })),
    ),
    "<p>Salary spans are planning bands from NAVORA's career library, not guarantees. Confirm current fees, eligibility, and placements on official portals.</p>",
    "</section>",
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/assessment", "Take the career assessment")} · ${a("/study-abroad", "Explore global universities")}</p>`,
    "</section>",
  ].join("\n");
}

function courseDetailMain(degree: DegreeCatalogEntry): string {
  return [
    `<nav aria-label="Breadcrumb">${a("/courses", "Courses & Degrees")}</nav>`,
    "<header>",
    "<p>Undergraduate Degree Pathway</p>",
    `<h1>${esc(degree.name)}</h1>`,
    `<p>Explore ${degree.courses.length} course${degree.courses.length === 1 ? "" : "s"}, ${degree.specializations.length} specialisations, and ${degree.jobs.length} career pathways linked to ${esc(degree.name)} on NAVORA.</p>`,
    degree.salaryMinLpa !== null && degree.salaryMaxLpa !== null
      ? `<p>Source career salary span: ₹${degree.salaryMinLpa}–${degree.salaryMaxLpa} LPA (planning range, not guaranteed).</p>`
      : "",
    "</header>",
    "<section>",
    "<h2>Courses &amp; Typical Durations</h2>",
    `<ul>${degree.courses
      .map(
        (course) =>
          `<li>${esc(course.name)} — ${course.duration_years} years${
            course.duration_note ? ` (${esc(course.duration_note)})` : ""
          }</li>`,
      )
      .join("")}</ul>`,
    "</section>",
    "<section>",
    "<h2>Specialisations &amp; Focus Areas</h2>",
    ul(degree.specializations),
    "</section>",
    degree.linkedSkills.length
      ? [
          "<section>",
          "<h2>Core Skills Developed</h2>",
          `<ul>${degree.linkedSkills
            .map((skill) => `<li>${a(`/skills/${skill.id}`, skill.name)}</li>`)
            .join("")}</ul>`,
          "</section>",
        ].join("\n")
      : "",
    "<section>",
    `<h2>Career Roles Linked to ${esc(degree.name)}</h2>`,
    `<ul>${degree.jobs
      .map(
        (job) =>
          `<li>${a(jobUrl(job.id), job.role)} — ${esc(job.sector)} · ${esc(salary(job.salary_lpa))} · Entry from ${esc(titleCase(job.min_year))}</li>`,
      )
      .join("")}</ul>`,
    "</section>",
    faqHtml(buildCourseFaqs(degree)),
    "<section>",
    `<h2>Compare ${esc(degree.name)} with other degree families</h2>`,
    dataTableHtml(
      `Undergraduate degree families compared with ${degree.name} by course count, typical duration, mapped career roles and salary planning span.`,
      ["Degree family", "Courses", "Typical duration", "Mapped careers", "Salary planning span (INR LPA)"],
      DEGREE_COMPARISON_ROWS.map((row) => ({
        head: row.name,
        headHref: row.path,
        cells: [String(row.courseCount), row.durations, String(row.roleCount), row.salarySpan],
      })),
    ),
    "<p>Salary spans are planning bands from NAVORA's career library, not guarantees. Confirm current fees, eligibility, and placements on official portals.</p>",
    "</section>",
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/assessment?stage=tenth", "Class 10 stream assessment")} · ${a("/assessment?stage=twelfth", "Check Class 12 fit in Career Assessment")} · ${a("/mentor", "Talk to a Human Mentor")} · ${a("/courses", "Browse all degree families")}</p>`,
    `<p>See ${a("/methodology", "Methodology")} and ${a("/sources", "Sources & Accuracy Policy")}. Content reviewed ${esc(CONTENT_REVIEWED)}.</p>`,
    "</section>",
  ].join("\n");
}

function compareMain(): string {
  const samples = ["eng_01", "med_01", "ca_01", "com_01", "law_01", "des_01"]
    .map((id) => questionBank.jobLibrary.find((job) => job.id === id))
    .filter((job): job is PrerenderJob => Boolean(job));

  return [
    "<section>",
    "<h1>Compare Career Roles Side by Side</h1>",
    "<p>Compare career options across degree family, sector, salary range, entry stage, specialisations and goals to make confident choices.</p>",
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
    "<h2>Sample comparison table</h2>",
    dataTableHtml(
      "Side-by-side comparison of six sample career roles across degree family, sector, salary planning band, entry point, specialisations and goals.",
      ["Field", ...samples.map((job) => job.role)],
      [
        { head: "Degree", cells: samples.map((job) => degreeName(job.degree_id)) },
        { head: "Sector", cells: samples.map((job) => job.sector) },
        { head: "Salary planning span", cells: samples.map((job) => salary(job.salary_lpa)) },
        { head: "Entry point", cells: samples.map((job) => titleCase(job.min_year)) },
        { head: "Specialisations", cells: samples.map((job) => job.spec_tags.join(", ")) },
        { head: "Goals", cells: samples.map((job) => job.goal_tags.join(", ")) },
      ],
    ),
    "<p>A higher salary span does not make a role a better fit. Use the assessment to compare your own interests, skills, and goals.</p>",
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
    "<h1>Study Abroad Guide for Indian Students</h1>",
    `<p>Compare ${COUNTRIES.length} study-abroad destinations for Indian students by tuition and living costs, scholarships, eligibility and admission requirements, visa proof-of-funds rules, post-study work routes, and official government links.</p>`,
    "<p>Each destination guide shows its own verification date. A visa financial requirement is not the same as living cost. Confirm current rules on the linked official government portal before applying.</p>",
    `<p>${a("/assessment", "Run the career assessment")} · ${a("/mentor", "Talk to a mentor")} · ${a("/blog", "Read study-abroad guides")}</p>`,
    "</section>",
    "<section>",
    "<h2>Compare destinations</h2>",
    dataTableHtml(
      "Study-abroad destinations compared by tuition, living cost, estimated annual cost in INR, post-study work route and official source verification date.",
      [
        "Destination",
        "Tuition (per year)",
        "Living cost (per month)",
        "Estimated annual cost (INR)",
        "Post-study work route",
        "Source verified",
        "Official source",
      ],
      STUDY_ABROAD_COMPARISON_ROWS.map((row) => ({
        head: row.name,
        cells: [row.tuition, row.living, row.annualCostInr, row.postStudy, row.lastVerified, ""],
        sourceHref: row.sourceUrl,
      })),
    ),
    "<p>Annual cost in INR is an indicative conversion using NAVORA's planning exchange rates; actual costs depend on the university, city, course, and exchange rate. Verify visa proof-of-funds and post-study work rules on the linked official government portal.</p>",
    "</section>",
    "<section>",
    "<h2>Destination guides</h2>",
    countrySections,
    "</section>",
    faqHtml(STUDY_ABROAD_FAQS),
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/assessment", "Run the assessment")} · ${a("/mentor", "Talk to a mentor")} · ${a("/blog", "Read study-abroad guides")}</p>`,
    "</section>",
  ].join("\n");
}

function collectedLinkHtml(url: string | undefined, label: string): string {
  const safe = safeExternalUrl(url);
  return safe ? `<p><a href="${esc(safe)}" rel="noopener noreferrer">${esc(label)}</a></p>` : "";
}

function collectedMissingHtml(
  uniName: string,
  sectionSubject: string,
  profile: CollectedUniversityProfile,
  directUrl?: string,
  fallbackLabel = "Verify directly on official portal",
): string {
  const reason =
    !profile.siteReachable || !profile.robotsAllowed
      ? `The official website for ${uniName} currently restricts automated reading or could not be reached during the ${profile.lastVerified} check.`
      : `${sectionSubject} for ${uniName} was not published in machine-readable form across the inspected official pages (checked ${profile.lastVerified}).`;
  const target = safeExternalUrl(directUrl) ?? safeExternalUrl(profile.officialPortalUrl);
  return `<p>${esc(reason)}</p>${target ? `<p><a href="${esc(target)}" rel="noopener noreferrer">${esc(fallbackLabel)}</a></p>` : ""}`;
}

function universityDetailMain(university: University): string {
  const resolved = resolveUniversityProfile(university);
  const { country, countryName, detailedProfile, collectedProfile, lastVerified } = resolved;
  const website = safeExternalUrl(
    detailedProfile?.overview.officialPortalUrl ??
      collectedProfile?.officialPortalUrl ??
      university.website,
  );

  const glance: Array<[string, string]> = [
    ["Country", countryName],
    ["City", university.city],
  ];
  if (collectedProfile?.foundedYear) glance.push(["Founded", collectedProfile.foundedYear]);
  if (collectedProfile?.enrollment) glance.push(["Enrollment", collectedProfile.enrollment]);
  if (university.ownership) glance.push(["Ownership", university.ownership]);
  if (university.institutionKind || university.type) {
    glance.push(["Institution", university.institutionKind ?? university.type ?? ""]);
  }
  glance.push(["Last verified", lastVerified]);

  const headerMeta = [
    `${university.city}, ${countryName}`,
    university.ownership,
    university.institutionKind ?? university.type,
  ]
    .filter(Boolean)
    .join(" · ");

  if (!detailedProfile && collectedProfile) {
    const englishRows: Array<[string, string]> = [];
    if (collectedProfile.english.ielts) englishRows.push(["IELTS", collectedProfile.english.ielts]);
    if (collectedProfile.english.toefl) englishRows.push(["TOEFL", collectedProfile.english.toefl]);
    if (collectedProfile.english.pte) englishRows.push(["PTE", collectedProfile.english.pte]);
    if (collectedProfile.english.duolingo) {
      englishRows.push(["Duolingo", collectedProfile.english.duolingo]);
    }
    if (collectedProfile.english.notes) englishRows.push(["Notes", collectedProfile.english.notes]);

    const overviewRows: Array<[string, string]> = [
      ["Official Name", university.name],
      ["Country", countryName],
      ["City", university.city],
    ];
    if (collectedProfile.foundedYear) overviewRows.push(["Founded", collectedProfile.foundedYear]);
    if (collectedProfile.enrollment) {
      overviewRows.push(["Enrollment", collectedProfile.enrollment]);
    }
    if (university.ownership) overviewRows.push(["Ownership", university.ownership]);
    if (collectedProfile.rorId) overviewRows.push(["ROR Registry ID", collectedProfile.rorId]);
    overviewRows.push(["Official Portal", collectedProfile.officialPortalUrl]);
    overviewRows.push(["Last Checked", collectedProfile.lastVerified]);

    const rankingItems = [
      ...collectedProfile.rankings.accreditations,
      ...collectedProfile.rankings.extractedMentions,
    ];

    const sourcesHtml = collectedProfile.sources
      .map((src) => {
        const safe = safeExternalUrl(src.url);
        return safe
          ? `<li><a href="${esc(safe)}" rel="noopener noreferrer">${esc(src.label)}</a> — ${esc(src.sourceType)} (checked ${esc(src.verifiedAt)})</li>`
          : "";
      })
      .join("");

    const tradeOffItems: string[] = [];
    if (collectedProfile.foundedYear) {
      tradeOffItems.push(
        `Established in ${collectedProfile.foundedYear}${university.ownership ? ` as a ${university.ownership.toLowerCase()} institution` : ""} in ${university.city}, ${countryName}.`,
      );
    }
    if (collectedProfile.rorId) {
      tradeOffItems.push(
        `Registered in the Research Organization Registry (${collectedProfile.rorId}) with official institutional domain verification.`,
      );
    }
    if (country) {
      tradeOffItems.push(
        `Separated ${country.name} national living benchmark: ${formatRange(country.monthlyLivingCost)}/month; post-study route: ${country.postStudyRoute} (${country.postStudyDuration}).`,
      );
    }
    if (!collectedProfile.siteReachable || !collectedProfile.robotsAllowed) {
      tradeOffItems.push(
        "Official website restricts automated content reading; verify tuition fees and intake deadlines directly on the linked official portal.",
      );
    }

    return [
      `<nav aria-label="Breadcrumb">${a("/study-abroad", "Study Abroad")} · ${a(`/study-abroad?view=universities&country=${encodeURIComponent(university.countryId)}`, `${countryName} Universities`)}</nav>`,
      "<header>",
      `<p>${esc(countryName)} · Official Source Profile (Checked ${esc(lastVerified)})</p>`,
      `<h1>${esc(university.name)}</h1>`,
      `<p>${esc(headerMeta)}${collectedProfile.foundedYear ? ` · Founded ${esc(collectedProfile.foundedYear)}` : ""}</p>`,
      collectedProfile.institutionalSummary
        ? `<p>${esc(collectedProfile.institutionalSummary)}</p>`
        : "",
      website
        ? `<p><a href="${esc(website)}" rel="noopener noreferrer">Official institutional portal</a></p>`
        : "",
      "</header>",
      `<section id="overview"><h2>01. University Overview</h2>${dl(overviewRows)}</section>`,
      `<section id="courses"><h2>02. Courses &amp; Programmes</h2>${
        collectedProfile.courses.detectedProgrammes.length > 0 ||
        collectedProfile.courses.levelsOffered.length > 0 ||
        collectedProfile.courses.summary
          ? `${
              collectedProfile.courses.levelsOffered.length > 0
                ? `<p>Levels offered: ${esc(collectedProfile.courses.levelsOffered.join(" · "))}</p>`
                : ""
            }${collectedProfile.courses.summary ? `<p>${esc(collectedProfile.courses.summary)}</p>` : ""}${
              collectedProfile.courses.detectedProgrammes.length > 0
                ? ul(collectedProfile.courses.detectedProgrammes)
                : ""
            }${collectedLinkHtml(
              collectedProfile.courses.sourceUrl ?? collectedProfile.sectionLinks.coursesUrl,
              "Official courses & programmes page",
            )}`
          : collectedMissingHtml(
              university.name,
              "Detailed course catalogues",
              collectedProfile,
              collectedProfile.sectionLinks.coursesUrl,
              "Browse courses on official website",
            )
      }</section>`,
      `<section id="tuition"><h2>03. Tuition Fees</h2>${
        collectedProfile.tuition.extractedSnippets.length > 0
          ? `${ul(collectedProfile.tuition.extractedSnippets)}${collectedLinkHtml(
              collectedProfile.tuition.sourceUrl ?? collectedProfile.sectionLinks.tuitionUrl,
              "Official tuition & fees schedule",
            )}`
          : collectedMissingHtml(
              university.name,
              "International tuition schedules",
              collectedProfile,
              collectedProfile.sectionLinks.tuitionUrl,
              "Open official fees page",
            )
      }${country ? `<h3>Country-Level Tuition Benchmark (${esc(country.name)})</h3><p>National range: ${esc(formatRange(country.tuitionRange))} per year.</p>` : ""}</section>`,
      `<section id="admissions"><h2>04. Admission Requirements</h2>${
        collectedProfile.admissions.extractedRequirements.length > 0
          ? `${ul(collectedProfile.admissions.extractedRequirements)}${collectedLinkHtml(
              collectedProfile.admissions.sourceUrl ?? collectedProfile.sectionLinks.admissionsUrl,
              "Official admissions page",
            )}`
          : collectedMissingHtml(
              university.name,
              "Published admission entry criteria",
              collectedProfile,
              collectedProfile.sectionLinks.admissionsUrl,
              "Open official admissions page",
            )
      }</section>`,
      `<section id="english"><h2>05. English Requirements</h2>${
        englishRows.length > 0
          ? `${dl(englishRows)}${collectedLinkHtml(
              collectedProfile.english.sourceUrl ?? collectedProfile.sectionLinks.englishUrl,
              "Official English proficiency page",
            )}`
          : collectedMissingHtml(
              university.name,
              "Minimum IELTS / TOEFL / PTE cutoffs",
              collectedProfile,
              collectedProfile.sectionLinks.englishUrl,
              "Check language requirements",
            )
      }${country ? `<p>Country note: ${esc(country.languageConsiderations)}</p>` : ""}</section>`,
      `<section id="scholarships"><h2>06. Scholarships &amp; Financial Aid</h2>${
        collectedProfile.scholarships.extractedAwards.length > 0
          ? `${ul(collectedProfile.scholarships.extractedAwards)}${collectedLinkHtml(
              collectedProfile.scholarships.sourceUrl ??
                collectedProfile.sectionLinks.scholarshipsUrl,
              "Official scholarships portal",
            )}`
          : collectedMissingHtml(
              university.name,
              "Institution-specific scholarship awards",
              collectedProfile,
              collectedProfile.sectionLinks.scholarshipsUrl,
              "Open scholarships & aid page",
            )
      }</section>`,
      `<section id="accommodation"><h2>07. Accommodation &amp; Living Expenses</h2>${
        collectedProfile.accommodation.summary
          ? `<p>${esc(collectedProfile.accommodation.summary)}</p>${collectedLinkHtml(
              collectedProfile.accommodation.sourceUrl ??
                collectedProfile.sectionLinks.accommodationUrl,
              "Official campus housing page",
            )}`
          : collectedMissingHtml(
              university.name,
              "Campus housing fee breakdown",
              collectedProfile,
              collectedProfile.sectionLinks.accommodationUrl,
              "Open housing page",
            )
      }${country ? `<h3>Country-Level Policy Benchmark (${esc(country.name)})</h3><p>Monthly living benchmark: ${esc(formatRange(country.monthlyLivingCost))}/month (${esc(formatRange(country.annualLivingCost))}/year). ${esc(country.cityNote)}</p>` : ""}</section>`,
      `<section id="careers"><h2>08. Career Services &amp; Outcomes</h2>${
        collectedProfile.careerOpportunities.summary
          ? `<p>${esc(collectedProfile.careerOpportunities.summary)}</p>${collectedLinkHtml(
              collectedProfile.careerOpportunities.sourceUrl ??
                collectedProfile.sectionLinks.careersUrl,
              "Official career services page",
            )}`
          : collectedMissingHtml(
              university.name,
              "Career placement & internship details",
              collectedProfile,
              collectedProfile.sectionLinks.careersUrl,
              "Open careers page",
            )
      }</section>`,
      `<section id="rankings"><h2>09. Rankings &amp; Accreditation</h2>${
        rankingItems.length > 0
          ? `${ul(rankingItems)}${collectedLinkHtml(
              collectedProfile.rankings.sourceUrl,
              "Official accreditation / registry reference",
            )}`
          : collectedMissingHtml(
              university.name,
              "Verified statutory accreditation details",
              collectedProfile,
            )
      }</section>`,
      `<section id="campus-life"><h2>10. Campus &amp; Student Life</h2>${
        collectedProfile.campusFacilities.extractedFacilities.length > 0
          ? `${ul(collectedProfile.campusFacilities.extractedFacilities)}${collectedLinkHtml(
              collectedProfile.campusFacilities.sourceUrl ??
                collectedProfile.sectionLinks.campusLifeUrl,
              "Official campus facilities page",
            )}`
          : collectedMissingHtml(
              university.name,
              "Campus facilities & student clubs",
              collectedProfile,
              collectedProfile.sectionLinks.campusLifeUrl,
              "Open campus life page",
            )
      }</section>`,
      `<section id="support"><h2>11. Student Support Services</h2>${
        collectedProfile.studentSupport.summary
          ? `<p>${esc(collectedProfile.studentSupport.summary)}</p>${collectedLinkHtml(
              collectedProfile.studentSupport.sourceUrl ??
                collectedProfile.sectionLinks.supportUrl,
              "Official student support page",
            )}`
          : collectedMissingHtml(
              university.name,
              "International student support services",
              collectedProfile,
              collectedProfile.sectionLinks.supportUrl,
              "Open student support page",
            )
      }</section>`,
      `<section id="visa-work"><h2>12. Student Visa &amp; Post-Study Work Opportunities</h2>${
        collectedProfile.sectionLinks.visaUrl
          ? collectedLinkHtml(
              collectedProfile.sectionLinks.visaUrl,
              "University international visa & immigration support",
            )
          : ""
      }${country ? `<p>Country-level policy benchmark (${esc(country.name)}, verified ${esc(country.lastVerified)}): ${esc(country.visaFinancialRequirement)} · ${esc(country.workWhileStudying)} · Post-study route: ${esc(country.postStudyRoute)} (${esc(country.postStudyDuration)}).</p>` : "<p>Check official immigration portal.</p>"}</section>`,
      `<section id="application"><h2>13. Application Process &amp; Deadlines</h2>${
        collectedProfile.deadlines.extractedIntakesAndDates.length > 0
          ? `${ul(collectedProfile.deadlines.extractedIntakesAndDates)}${collectedLinkHtml(
              collectedProfile.deadlines.sourceUrl ??
                collectedProfile.sectionLinks.deadlinesUrl ??
                collectedProfile.sectionLinks.admissionsUrl,
              "Official deadlines & application portal",
            )}`
          : collectedMissingHtml(
              university.name,
              "Specific intake dates and deadlines",
              collectedProfile,
              collectedProfile.sectionLinks.deadlinesUrl ??
                collectedProfile.sectionLinks.admissionsUrl,
              "Open application portal",
            )
      }</section>`,
      `<section id="advantages"><h2>14. Advantages &amp; Key Considerations</h2>${ul(tradeOffItems)}</section>`,
      `<section id="faqs"><h2>15. University FAQs &amp; Official Sources</h2><ul>${sourcesHtml}</ul><p>Automated source extraction checked on ${esc(collectedProfile.lastVerified)}. Unavailable sections are shown explicitly rather than fabricated.</p></section>`,
      `<section><h2>At a glance</h2>${dl(glance)}</section>`,
    ].join("\n");
  }

  if (!detailedProfile) {
    return [
      `<nav aria-label="Breadcrumb">${a("/study-abroad", "Study Abroad")} · ${a(`/study-abroad?view=universities&country=${encodeURIComponent(university.countryId)}`, `${countryName} Universities`)}</nav>`,
      "<header>",
      `<p>${esc(countryName)} · Directory Listing</p>`,
      `<h1>${esc(university.name)}</h1>`,
      `<p>${esc(headerMeta)}</p>`,
      website ? `<p><a href="${esc(website)}" rel="noopener noreferrer">Official website</a></p>` : "",
      "</header>",
      `<section id="overview"><h2>01. University Overview</h2>${dl(glance)}</section>`,
      `<section id="courses"><h2>02. Courses &amp; Programmes</h2><p>Course and programme listings for ${esc(university.name)} have not yet been independently verified. Visit the official website to inspect active degrees.</p></section>`,
      `<section id="tuition"><h2>03. Tuition Fees</h2><p>Institution-specific tuition has not yet been verified.${country ? ` Separated ${esc(country.name)} country tuition benchmark: ${esc(formatRange(country.tuitionRange))} per year.` : ""}</p></section>`,
      `<section id="admissions"><h2>04. Admission Requirements</h2><p>Admission thresholds and Indian student requirements for ${esc(university.name)} are pending verification.</p></section>`,
      `<section id="english"><h2>05. English Requirements</h2><p>Verified IELTS/TOEFL thresholds are pending.${country ? ` Country note: ${esc(country.languageConsiderations)}` : ""}</p></section>`,
      `<section id="scholarships"><h2>06. Scholarships &amp; Financial Aid</h2><p>University-specific scholarships are pending verification.</p></section>`,
      `<section id="accommodation"><h2>07. Accommodation &amp; Living Expenses</h2><p>Campus housing details are pending verification.</p>${country ? `<h3>Country-Level Policy Benchmark (${esc(country.name)})</h3><p>Monthly living benchmark: ${esc(formatRange(country.monthlyLivingCost))}/month (${esc(formatRange(country.annualLivingCost))}/year). ${esc(country.cityNote)}</p>` : ""}</section>`,
      `<section id="careers"><h2>08. Career Services &amp; Outcomes</h2><p>Institutional career data is pending verification.</p></section>`,
      `<section id="rankings"><h2>09. Rankings &amp; Accreditation</h2><p>Institutional rankings and statutory accreditation notes are pending verification.</p></section>`,
      `<section id="campus-life"><h2>10. Campus &amp; Student Life</h2><p>Campus facility details are pending verification.</p></section>`,
      `<section id="support"><h2>11. Student Support Services</h2><p>International office details are pending verification.</p></section>`,
      `<section id="visa-work"><h2>12. Student Visa &amp; Post-Study Work Opportunities</h2>${country ? `<p>Country-level policy benchmark (${esc(country.name)}, verified ${esc(country.lastVerified)}): ${esc(country.visaFinancialRequirement)} · ${esc(country.workWhileStudying)} · Post-study route: ${esc(country.postStudyRoute)} (${esc(country.postStudyDuration)}).</p>` : "<p>Check official immigration portal.</p>"}</section>`,
      `<section id="application"><h2>13. Application Process &amp; Deadlines</h2><p>Intake timelines and portal steps are pending verification.</p></section>`,
      `<section id="advantages"><h2>14. Advantages &amp; Key Considerations</h2><p>Institutional comparison notes are pending verification.</p></section>`,
      `<section id="faqs"><h2>15. University FAQs &amp; Official Sources</h2>${website ? `<p><a href="${esc(website)}" rel="noopener noreferrer">${esc(website)}</a></p>` : ""}</section>`,
      `<section><h2>At a glance</h2>${dl(glance)}</section>`,
    ].join("\n");
  }

  const scholarshipHtml = detailedProfile.scholarships.awards
    .map(
      (item) =>
        `<li><strong>${esc(item.name)}</strong> — ${esc(item.awardAmount)} (${esc(item.deadline)}). ${esc(item.eligibility)}</li>`,
    )
    .join("");

  const rankingsHtml = detailedProfile.rankingsAndRecognition.rankings
    .map((r) => `<li><strong>${esc(r.body)}:</strong> ${esc(r.rankOrStatus)}</li>`)
    .join("");

  const faqHtml = detailedProfile.faqs
    .map((f) => `<dt>${esc(f.question)}</dt><dd>${esc(f.answer)}</dd>`)
    .join("");

  const sourceLinksHtml = detailedProfile.sources
    .map((src) => {
      const safe = safeExternalUrl(src.url);
      return safe
        ? `<li><a href="${esc(safe)}" rel="noopener noreferrer">${esc(src.label)}</a>${src.category ? ` (${esc(src.category)})` : ""}</li>`
        : "";
    })
    .join("");

  return [
    `<nav aria-label="Breadcrumb">${a("/study-abroad", "Study Abroad")} · ${a(`/study-abroad?view=universities&country=${encodeURIComponent(university.countryId)}`, `${countryName} Universities`)}</nav>`,
    "<header>",
    `<p>${esc(countryName)} · Verified Institutional Research Dossier (Checked ${esc(lastVerified)})</p>`,
    `<h1>${esc(detailedProfile.overview.fullName)}</h1>`,
    `<p>${esc(headerMeta)} · Founded ${esc(detailedProfile.overview.foundedYear)}</p>`,
    `<p>${esc(detailedProfile.overview.historySummary)}</p>`,
    website ? `<p><a href="${esc(website)}" rel="noopener noreferrer">Official institutional portal</a></p>` : "",
    "</header>",
    `<section id="overview"><h2>01. University Overview &amp; History</h2>${dl([
      ["Official Name", detailedProfile.overview.fullName],
      ["Founded", detailedProfile.overview.foundedYear],
      ["Type", detailedProfile.overview.institutionType],
      ["Location", detailedProfile.overview.locationSummary],
      ["Campuses", detailedProfile.overview.campusLocations.join(" · ")],
    ])}</section>`,
    `<section id="courses"><h2>02. Courses &amp; Degree Programmes</h2><p>${esc(detailedProfile.coursesAndProgrammes.summary)}</p><h3>Undergraduate</h3>${ul(detailedProfile.coursesAndProgrammes.undergraduate)}<h3>Postgraduate &amp; Doctoral</h3>${ul([...detailedProfile.coursesAndProgrammes.postgraduate, ...detailedProfile.coursesAndProgrammes.doctoral])}<p>Durations: ${esc(detailedProfile.coursesAndProgrammes.durations)} · Language: ${esc(detailedProfile.coursesAndProgrammes.languageOfInstruction)}</p></section>`,
    `<section id="tuition"><h2>03. Tuition Fees (${esc(detailedProfile.tuitionFees.academicYear)})</h2><p>${esc(detailedProfile.tuitionFees.annualFeeSummary)}</p>${dl([
      ["Undergraduate", detailedProfile.tuitionFees.undergraduateTuition],
      ["Postgraduate", detailedProfile.tuitionFees.postgraduateTuition],
      ["Additional Charges", detailedProfile.tuitionFees.additionalCharges],
    ])}</section>`,
    `<section id="admissions"><h2>04. Admission Eligibility &amp; Indian Student Requirements</h2>${dl([
      ["Undergraduate", detailedProfile.admissionRequirements.undergraduateEligibility],
      ["Postgraduate", detailedProfile.admissionRequirements.postgraduateEligibility],
      ["Indian Students", detailedProfile.admissionRequirements.indianStudentsGuidance],
      ["Required Subjects", detailedProfile.admissionRequirements.requiredSubjects],
    ])}<h3>Documents Checklist</h3>${ul(detailedProfile.admissionRequirements.requiredDocuments)}</section>`,
    `<section id="english"><h2>05. English Proficiency Requirements</h2>${dl([
      ["IELTS", detailedProfile.englishRequirements.ielts],
      ["TOEFL", detailedProfile.englishRequirements.toefl],
      ["PTE", detailedProfile.englishRequirements.pte],
      ["Duolingo", detailedProfile.englishRequirements.duolingo],
      ["Alternatives", detailedProfile.englishRequirements.acceptedAlternatives],
    ])}</section>`,
    `<section id="scholarships"><h2>06. Scholarships &amp; Financial Aid</h2><p>${esc(detailedProfile.scholarships.summary)}</p><ul>${scholarshipHtml}</ul></section>`,
    `<section id="accommodation"><h2>07. Accommodation &amp; Living Expenses</h2><p>${esc(detailedProfile.accommodationAndLiving.housingSummary)}</p>${dl([
      ["On-Campus", detailedProfile.accommodationAndLiving.onCampusOptions],
      ["Off-Campus", detailedProfile.accommodationAndLiving.offCampusOptions],
      ["Monthly Living", detailedProfile.accommodationAndLiving.estimatedMonthlyLiving],
      ["Food & Transport", detailedProfile.accommodationAndLiving.foodAndTransportNote],
    ])}${country ? `<h3>Country-Level Living Benchmark (${esc(country.name)})</h3><p>National monthly range: ${esc(formatRange(country.monthlyLivingCost))}/month (${esc(formatRange(country.annualLivingCost))}/year). ${esc(country.cityNote)}</p>` : ""}</section>`,
    `<section id="careers"><h2>08. Career Services &amp; Graduate Outcomes</h2>${dl([
      ["Career Services", detailedProfile.careerOpportunities.careerServices],
      ["Internships & Co-Op", detailedProfile.careerOpportunities.internshipsAndPlacements],
      ["Industry Links", detailedProfile.careerOpportunities.industryConnections],
      ["Graduate Outcomes", detailedProfile.careerOpportunities.graduateEmploymentNote],
    ])}</section>`,
    `<section id="rankings"><h2>09. Rankings &amp; Official Accreditation</h2><ul>${rankingsHtml}</ul><p>Accreditations: ${esc(detailedProfile.rankingsAndRecognition.accreditations.join(" · "))}. ${esc(detailedProfile.rankingsAndRecognition.degreeRecognition)}</p></section>`,
    `<section id="campus-life"><h2>10. Campus Facilities &amp; Student Life</h2>${ul(detailedProfile.campusAndStudentLife.facilities)}<p>${esc(detailedProfile.campusAndStudentLife.clubsAndCommunity)} ${esc(detailedProfile.campusAndStudentLife.internationalCommunity)}</p></section>`,
    `<section id="support"><h2>11. Student Support Services</h2>${dl([
      ["International Office", detailedProfile.studentSupport.internationalOffice],
      ["Academic Support", detailedProfile.studentSupport.academicSupport],
      ["Wellbeing", detailedProfile.studentSupport.wellbeingAndCounselling],
    ])}</section>`,
    `<section id="visa-work"><h2>12. Student Visa &amp; Post-Study Work Opportunities</h2>${dl([
      ["University Visa Desk", detailedProfile.visaAndWork.universityVisaSupport],
      ["Scope Note", detailedProfile.visaAndWork.visaNote],
    ])}${country ? `<h3>Country-Level Policy Benchmark (${esc(country.name)}, verified ${esc(country.lastVerified)})</h3><p>${esc(country.visaFinancialRequirement)} · ${esc(country.workWhileStudying)} · Post-study route: ${esc(country.postStudyRoute)} (${esc(country.postStudyDuration)}).</p>` : ""}</section>`,
    `<section id="application"><h2>13. Application Process, Intakes &amp; Deadlines</h2><ol>${detailedProfile.applicationProcess.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>${dl([
      ["Application Fee", detailedProfile.applicationProcess.applicationFee],
      ["Intakes", detailedProfile.applicationProcess.intakes.join(" · ")],
      ["Deadlines", detailedProfile.applicationProcess.deadlines],
    ])}</section>`,
    `<section id="advantages"><h2>14. Advantages &amp; Key Considerations</h2><h3>Advantages</h3>${ul(detailedProfile.advantagesAndConsiderations.advantages)}<h3>Considerations</h3>${ul(detailedProfile.advantagesAndConsiderations.considerations)}</section>`,
    `<section id="faqs"><h2>15. University FAQs &amp; Official Sources</h2><dl>${faqHtml}</dl><h3>Official Sources</h3><ul>${sourceLinksHtml}</ul></section>`,
    `<section><h2>At a glance</h2>${dl(glance)}</section>`,
    "<p>Tuition, requirements and scholarship availability change. Confirm current details directly with the university before applying.</p>",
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
    faqHtml(
      buildSkillFaqs(
        skill,
        getSkillDetail(skill.id)?.relatedRoles.map((role) => role.role) ?? [],
      ),
    ),
    "<section>",
    "<h2>Next steps</h2>",
    `<p>${a("/skills", "Browse all skills")} · ${a("/assessment", "Run the assessment")} · ${a("/careers", "Explore careers")}</p>`,
    `<p>See ${a("/methodology", "Methodology")} and ${a("/sources", "Sources & Accuracy Policy")}. Content reviewed ${esc(CONTENT_REVIEWED)}.</p>`,
    "</section>",
  ].join("\n");
}

function skillsMain(): string {
  const sections = SKILL_CATEGORIES.map((category) => {
    const skills = SKILL_PROFILES.filter((skill) => skill.category === category);
    if (!skills.length) return "";
    return `<section><h2>${esc(category)}</h2><ul>${skills
      .map((skill) => `<li>${a(`/skills/${skill.id}`, skill.name)} — ${esc(skill.definition)}</li>`)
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
    `<p>${a("/assessment", "Run the assessment")} · ${a("/careers", "Explore careers")} · ${a("/courses", "Explore courses")}</p>`,
    "</section>",
  ].join("\n");
}

function faqMain(): string {
  return [
    "<section>",
    "<h1>Frequently Asked Questions</h1>",
    "<p>Clear answers on how NAVORA helps Class 10, Class 11, Class 12, college students, graduates, and parents across India explore courses, careers, skills, and study-abroad pathways.</p>",
    "</section>",
    ...NAVORA_FAQS.map(
      (item) => `<section><h2>${esc(item.question)}</h2><p>${esc(item.answer)}</p></section>`,
    ),
    "<section>",
    "<h2>Related pages</h2>",
    `<p>${a("/methodology", "Methodology")} · ${a("/sources", "Sources & Accuracy Policy")} · ${a("/disclaimer", "Disclaimer")} · ${a("/mentor", "Ask a Human Mentor")}</p>`,
    "</section>",
  ].join("\n");
}

function disclaimerMain(): string {
  return [
    "<section>",
    "<h1>Educational guidance disclaimer</h1>",
    "<p>NAVORA helps students and parents explore options and compare trade-offs calmly. Use all information on NAVORA as planning guidance alongside official portals.</p>",
    "</section>",
    "<section><h2>Not a guarantee of admission, visas, jobs, or salaries</h2><p>Assessment fit scores, career recommendations, degree notes, salary planning ranges (INR LPA), scholarship notes, and study-abroad cost benchmarks are informational planning aids only. NAVORA does not guarantee university admission, seat allotment, visa approval, scholarship awards, job offers, or starting salaries.</p></section>",
    "<section><h2>Not legal, immigration, financial, or medical advice</h2><p>NAVORA does not provide formal legal, immigration, tax, medical, or investment advice. Always confirm official rules directly with government immigration portals, educational regulators, or university admissions offices.</p></section>",
    "<section><h2>Independent and unsponsored</h2><p>NAVORA does not sell higher placement in assessment results, career profiles, or country comparisons.</p></section>",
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
    `<p>Last reviewed: ${esc(CONTENT_REVIEWED)}.</p>`,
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
    `<p>Content reviewed: ${esc(CONTENT_REVIEWED)}.</p>`,
    "</section>",
    "<section>",
    "<h2>What NAVORA covers</h2>",
    ul([
      `${DATA_COVERAGE.degrees} undergraduate degree families and ${DATA_COVERAGE.courses} courses`,
      `${DATA_COVERAGE.roles} structured career roles with core and supporting skill expectations`,
      `${DATA_COVERAGE.skills} documented skills across ${DATA_COVERAGE.skillCategories} categories`,
      `${DATA_COVERAGE.countries} study-abroad destination guides and ${DATA_COVERAGE.universities} university directory records`,
    ]),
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
    "<h2>How to cite NAVORA</h2>",
    "<p>Cite pages with their canonical URL and attribute salary bands, fit scores, and course summaries as NAVORA planning guidance rather than official statistics. For study-abroad costs, visas, and university facts, cite the official government or institution source linked from the page and confirm the current rule there.</p>",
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
    case "/how-it-works":
      return pageShell(howItWorksMain());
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
    case "/faq":
      return pageShell(faqMain());
    case "/disclaimer":
      return pageShell(disclaimerMain());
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

  if (clean.startsWith("/courses/")) {
    const slug = clean.slice("/courses/".length);
    const degree = getDegreeCatalogBySlug(slug);
    return degree ? pageShell(courseDetailMain(degree)) : pageShell(notFoundMain());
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
