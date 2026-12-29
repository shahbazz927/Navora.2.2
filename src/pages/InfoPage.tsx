import { Link, useLocation } from "react-router-dom";
import { CONTACT_EMAIL } from "../lib/contact";
import { CONTENT_REVIEWED, DATA_COVERAGE } from "../lib/faqContent";
import { normalizePathname } from "../lib/seo";

interface InfoSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

interface InfoPageContent {
  eyebrow: string;
  title: string;
  intro: string;
  reviewed?: string;
  sections: InfoSection[];
}

const CONTENT: Record<string, InfoPageContent> = {
  "/contact": {
    eyebrow: "Guidance & Support",
    title: "Contact NAVORA",
    intro:
      "Questions about the assessment, saved reports, mentorship, privacy, or a page that looks wrong? Write to the NAVORA guidance team.",
    sections: [
      {
        heading: "Email the guidance team",
        paragraphs: [
          `Write to ${CONTACT_EMAIL} and include the email address on your account, the page or assessment stage involved, and a short description of the issue.`,
        ],
      },
      {
        heading: "Privacy and data requests",
        paragraphs: [
          "You can ask for access to, correction of, or deletion of your account and associated records from your registered email address.",
          "Read the privacy policy for details on data handling, under-18 consent, and deletion rights.",
        ],
      },
      {
        heading: "Mentor requests",
        paragraphs: [
          "To request a free introductory mentor call or a written question review, use the mentor page rather than email so your preferred slot and topic are recorded.",
        ],
      },
      {
        heading: "Corrections",
        paragraphs: [
          "If a salary range, eligibility stage, university detail, or study-abroad figure looks out of date, send the page link and the official source you are comparing against.",
        ],
      },
      {
        heading: "Before you write",
        paragraphs: [
          "NAVORA provides educational guidance, not admission, visa, legal, or financial guarantees. For application deadlines or visa rules, confirm directly with the official university or government portal.",
        ],
      },
    ],
  },
  "/methodology": {
    eyebrow: "How It Works",
    title: "Career recommendation methodology",
    intro:
      "NAVORA uses a stage-aware, rule-based assessment. The goal is to explain why a role appears in your results, not to promise an outcome.",
    reviewed: CONTENT_REVIEWED,
    sections: [
      {
        heading: "What the assessment does",
        paragraphs: [
          "You choose your education stage, share your stream or degree context, and answer questions about interests, goals, skills, experience, and entrance-exam plans.",
          "NAVORA compares those answers with a curated library of degree families, career roles, and role skill expectations, then ranks roles that fit your current stage.",
        ],
      },
      {
        heading: "The six scored signals",
        paragraphs: [
          "The 100-point allocation is split across interest, skills, goal alignment, specialization fit, education-stage fit, experience, and entrance-exam alignment. Experience and entrance exams count only when they are relevant to your stage and goal.",
        ],
        list: [
          "Interest — 30 points",
          "Skills — 25 points",
          "Goal and specialization fit — 25 points",
          "Education-stage fit — 10 points",
          "Experience — 5 points",
          "Entrance-exam alignment — 5 points",
        ],
      },
      {
        heading: "How the score is calculated",
        paragraphs: [
          "Only the questions you were actually shown count toward your score. Explicit answers such as “None yet” or “Not sure” earn zero for that signal but still count in the total.",
          "The result is a fit percentage plus a confidence level. Confidence reflects how much relevant information your answers provided; it does not measure how likely you are to be hired.",
        ],
      },
      {
        heading: "What NAVORA does not do",
        paragraphs: [
          "NAVORA does not guarantee admission, placement, salary, visa approval, or scholarship awards. It does not sell rankings and does not accept payment to move a role higher in your results.",
          "Use the results as a structured starting point for your own research and conversations with teachers, family, and mentors.",
        ],
      },
      {
        heading: "Check the underlying information",
        paragraphs: [
          "Career profiles, salary bands, and study-abroad figures are planning aids. Review the sources and accuracy policy to see how that information is maintained and how to report a correction.",
        ],
      },
    ],
  },
  "/sources": {
    eyebrow: "Trust & Accuracy",
    title: "Information sources and accuracy policy",
    intro:
      "NAVORA separates its own structured guidance from facts that must be verified on official external sources.",
    reviewed: CONTENT_REVIEWED,
    sections: [
      {
        heading: "What NAVORA covers",
        paragraphs: [
          "Coverage figures are generated from NAVORA's own structured libraries, so they always match the pages you can browse.",
        ],
        list: [
          `${DATA_COVERAGE.degrees} undergraduate degree families and ${DATA_COVERAGE.courses} courses`,
          `${DATA_COVERAGE.roles} structured career roles with core and supporting skill expectations`,
          `${DATA_COVERAGE.skills} documented skills across ${DATA_COVERAGE.skillCategories} categories`,
          `${DATA_COVERAGE.countries} study-abroad destination guides and ${DATA_COVERAGE.universities} university directory records`,
        ],
      },
      {
        heading: "Career and course information",
        paragraphs: [
          "Career roles, degree families, specializations, and skill expectations come from NAVORA's curated career library. The library is fixed rather than a live job feed, so it may not reflect every current opening.",
          "Salary ranges are planning bands, not offers. Entry-stage labels describe the typical academic stage for a pathway, not a guarantee that every employer hires at that stage.",
        ],
      },
      {
        heading: "Study-abroad information",
        paragraphs: [
          "Country guides link to official government sources, and university profiles link to official institution pages. Figures such as tuition, living costs, visa proof-of-funds requirements, and post-study work rules change over time.",
          "Where a verification date is shown, treat older details as a starting point and confirm the current rule on the linked official portal before applying or making financial commitments.",
        ],
      },
      {
        heading: "Skills and roadmap content",
        paragraphs: [
          "Skill definitions, practical exercises, and roadmap actions are authored by NAVORA as educational guidance. They are not accredited course syllabi or professional certifications.",
        ],
      },
      {
        heading: "AI career assistant",
        paragraphs: [
          "The optional AI assistant uses a third-party language model. It can misunderstand a question or produce an incorrect detail. Use it for brainstorming and explanation, and verify important facts on official sources.",
        ],
      },
      {
        heading: "How to cite NAVORA",
        paragraphs: [
          "Cite pages with their canonical URL and attribute salary bands, fit scores, and course summaries as NAVORA planning guidance rather than official statistics.",
          "For study-abroad costs, visas, and university facts, cite the official government or institution source linked from the page and confirm the current rule there.",
        ],
      },
      {
        heading: "Corrections and feedback",
        paragraphs: [
          `If you find an error, email ${CONTACT_EMAIL} with the page link, the current wording, and the official source that should replace it. Corrections are reviewed before the content is updated.`,
        ],
      },
    ],
  },
  "/disclaimer": {
    eyebrow: "Educational Guidance Scope",
    title: "Educational guidance disclaimer",
    intro:
      "NAVORA helps students and parents explore options and compare trade-offs calmly. Use all information on NAVORA as planning guidance alongside official portals.",
    sections: [
      {
        heading: "Not a guarantee of admission, visas, jobs, or salaries",
        paragraphs: [
          "Assessment fit scores, career recommendations, degree notes, salary planning ranges (INR LPA), scholarship notes, and study-abroad cost benchmarks are informational planning aids only.",
          "NAVORA does not guarantee university admission, seat allotment, visa approval, scholarship awards, job offers, or starting salaries.",
        ],
      },
      {
        heading: "Not legal, immigration, financial, or medical advice",
        paragraphs: [
          "NAVORA does not provide formal legal, immigration, tax, medical, or investment advice. For visa proof-of-funds, post-study work eligibility, regulatory licensing, or fee commitments, verify directly with official government immigration portals, educational regulators, or university admissions offices.",
        ],
      },
      {
        heading: "Independent and unsponsored",
        paragraphs: [
          "NAVORA does not sell higher placement in assessment results, career profiles, or country comparisons. University listings indicate verification dates and link to official portals whenever available.",
        ],
      },
      {
        heading: "Human mentorship and optional chat assistant",
        paragraphs: [
          "Free introductory mentor calls and written reviews are scheduled subject to human advisor availability and do not create a binding advisory contract. If you use the optional chat tool, double-check critical deadlines, fees, and eligibility rules against primary official sources.",
        ],
      },
    ],
  },
};

export default function InfoPage() {
  const { pathname } = useLocation();
  const content = CONTENT[normalizePathname(pathname)] ?? CONTENT["/contact"];

  return (
    <section className="container-content py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow text-[#1466E8]">{content.eyebrow}</p>
        <h1 className="mt-2 text-[28px] sm:text-[36px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#0B1729]">
          {content.title}
        </h1>
        <p className="mt-3 text-[15px] leading-7 text-[#334663]">{content.intro}</p>
        {content.reviewed ? (
          <p className="mt-2 text-xs text-[#52627C]">Last reviewed: {content.reviewed}</p>
        ) : null}

        <div className="mt-8 space-y-8 text-[15px] leading-7 text-[#2A3A55]">
          {content.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#0B1729]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.list ? (
                <ul className="list-disc space-y-1 pl-5">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="space-y-2 rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-5">
            <h2 className="text-[18px] font-semibold text-[#0B1729]">Related pages</h2>
            <p className="text-sm text-[#334663]">
              Read the{" "}
              <Link to="/privacy" className="font-semibold text-[#1466E8] underline">
                Privacy Policy
              </Link>
              ,{" "}
              <Link to="/terms" className="font-semibold text-[#1466E8] underline">
                Terms of Use
              </Link>
              ,{" "}
              <Link to="/disclaimer" className="font-semibold text-[#1466E8] underline">
                Disclaimer
              </Link>
              ,{" "}
              <Link to="/faq" className="font-semibold text-[#1466E8] underline">
                FAQ
              </Link>
              ,{" "}
              <Link to="/methodology" className="font-semibold text-[#1466E8] underline">
                Methodology
              </Link>
              , or{" "}
              <Link to="/sources" className="font-semibold text-[#1466E8] underline">
                Sources &amp; Accuracy Policy
              </Link>
              .
            </p>
            <p className="text-sm text-[#334663]">
              Email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#1466E8] underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              for support or corrections.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
