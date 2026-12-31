import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Briefcase, Clock, Compass, GraduationCap } from "lucide-react";
import { AppleSectionReveal } from "../components/AppleTextReveal";
import { InteractiveLinkCard } from "../components/InteractiveCard";
import { Badge, EmptyState, LinkButton } from "../components/ui";
import { trackEvent } from "../lib/analytics";
import { DEGREE_COMPARISON_ROWS } from "../lib/comparisonTables";
import { DEGREE_CATALOG, getDegreeCatalogBySlug } from "../lib/degreeCatalog";
import { CONTENT_REVIEWED, buildCourseFaqs } from "../lib/faqContent";
import { applyDocumentSeo, buildCourseDetailSeo, NOT_FOUND_SEO } from "../lib/seo";
import { formatSalary, titleCase } from "../lib/utils";
import { useApp } from "../context/AppContext";

export default function CourseDetail() {
  const { degreeSlug } = useParams();
  const degree = getDegreeCatalogBySlug(degreeSlug);
  const { requireAuth } = useApp();

  useEffect(() => {
    if (!degree) {
      applyDocumentSeo(NOT_FOUND_SEO);
      return;
    }
    applyDocumentSeo(buildCourseDetailSeo(degree));
  }, [degree]);

  if (!degree) {
    return (
      <div className="container-content py-12">
        <EmptyState
          title="Degree pathway not found"
          description="That degree track is not in NAVORA's course catalog. Browse all 12 degree families to explore verified courses and career pathways."
          action={<LinkButton to="/courses">Browse Courses &amp; Degrees</LinkButton>}
        />
      </div>
    );
  }

  const compareIds = degree.jobs
    .slice(0, 3)
    .map((job) => job.id)
    .join(",");
  const otherDegrees = DEGREE_CATALOG.filter((entry) => entry.id !== degree.id).slice(0, 6);
  const faqs = buildCourseFaqs(degree);

  return (
    <div className="container-content py-10 sm:py-14">
      <Link
        to="/courses"
        className="inline-flex items-center gap-1.5 text-sm text-ink-mute hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Courses &amp; Degrees
      </Link>

      <header className="mt-4 border-b border-line pb-8">
        <p className="eyebrow text-[#1466E8]">Undergraduate Degree Pathway</p>
        <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
          {degree.name}
        </h1>
        <p className="mt-3 max-w-3xl text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-soft">
          Explore {degree.courses.length} structured {degree.courses.length === 1 ? "course" : "courses"}
          {" "}after Class 12, {degree.specializations.length} specialisation areas, and {degree.jobs.length} career
          pathways linked to {degree.name} on NAVORA.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-ink-mute">
          <span>
            {degree.courses.length} {degree.courses.length === 1 ? "course" : "courses"}
          </span>
          <span>·</span>
          <span>{degree.jobs.length} career roles</span>
          {degree.salaryMinLpa !== null && degree.salaryMaxLpa !== null ? (
            <>
              <span>·</span>
              <span>
                Source career salary span: ₹{degree.salaryMinLpa}–{degree.salaryMaxLpa} LPA (planning range, not guaranteed)
              </span>
            </>
          ) : null}
        </div>

        <p className="mt-3 text-xs text-ink-mute">
          Last reviewed {CONTENT_REVIEWED} ·{" "}
          <Link to="/methodology" className="underline hover:text-ink">
            Methodology
          </Link>{" "}
          ·{" "}
          <Link to="/sources" className="underline hover:text-ink">
            Sources &amp; accuracy
          </Link>
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton
            to="/assessment?stage=twelfth"
            onClick={() => trackEvent("course_assessment_cta_clicked", { degree: degree.id })}
          >
            Check fit in Career Assessment
          </LinkButton>
          <LinkButton to={`/careers?degree=${encodeURIComponent(degree.id)}`} variant="secondary">
            Filter {degree.jobs.length} careers in library
          </LinkButton>
          {degree.jobs.length >= 2 ? (
            <LinkButton
              to={`/compare?ids=${compareIds}`}
              variant="ghost"
              onClick={(event) => {
                if (
                  !requireAuth({
                    initialMode: "signup",
                    message: "Create an account to compare careers side by side.",
                    action: { type: "navigate", to: `/compare?ids=${compareIds}` },
                  })
                ) {
                  event.preventDefault();
                }
              }}
            >
              Compare sample roles
            </LinkButton>
          ) : null}
        </div>
      </header>

      <AppleSectionReveal className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-8">
          <section>
            <h2 className="text-[20px] font-semibold tracking-tight text-[#0B1729]">
              Courses &amp; Typical Durations
            </h2>
            <p className="mt-1.5 text-sm text-ink-mute">
              Course structures below come from NAVORA&apos;s structured curriculum library. Always confirm
              current seat intake, entrance exams, and university eligibility on official institutional portals.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {degree.courses.map((course) => (
                <div
                  key={course.name}
                  className="card-surface flex flex-col justify-between p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FE] text-[#1466E8]">
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#0B1729]">{course.name}</h3>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink-mute">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Typical duration: {course.duration_years} years
                      </p>
                      {course.duration_note ? (
                        <p className="mt-1 text-xs leading-5 text-ink-soft">
                          {course.duration_note}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-[20px] font-semibold tracking-tight text-[#0B1729]">
              Specialisations &amp; Focus Areas
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {degree.specializations.map((spec) => (
                <Badge key={spec}>{spec}</Badge>
              ))}
            </div>
            {degree.interests.length > 0 ? (
              <div className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-mute">
                  Common student interests in this track
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-soft">
                  {degree.interests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[20px] font-semibold tracking-tight text-[#0B1729]">
                Career Roles Linked to {degree.name}
              </h2>
              <span className="text-xs text-ink-mute">{degree.jobs.length} roles</span>
            </div>
            <div className="mt-3 divide-y divide-line border-y border-line">
              {degree.jobs.map((job) => (
                <InteractiveLinkCard
                  key={job.id}
                  to={`/careers/${job.id}`}
                  size="large"
                  className="-mx-2 flex flex-wrap items-center justify-between gap-3 rounded-xl px-2 py-3 text-sm transition-colors hover:bg-[#F8FAFE]"
                >
                  <div>
                    <p className="font-semibold text-[#0B1729]">{job.role}</p>
                    <p className="mt-0.5 text-xs text-ink-mute">
                      {job.sector} · Entry from {titleCase(job.min_year)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                    {formatSalary(job.salary_lpa)}
                    <ArrowRight className="h-3.5 w-3.5 text-[#1466E8]" aria-hidden="true" />
                  </span>
                </InteractiveLinkCard>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <div className="card-surface p-5">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-[#1466E8]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#0B1729]">Core Skills Developed</h2>
            </div>
            <p className="mt-1.5 text-xs leading-5 text-ink-mute">
              Open a skill guide to see practical exercises, tools, and how roles use each skill.
            </p>
            {degree.linkedSkills.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {degree.linkedSkills.map((skill) => (
                  <li key={skill.id}>
                    <Link
                      to={`/skills/${skill.id}`}
                      className="flex items-center justify-between rounded-xl border border-[#E3EAF5] bg-[#F8FAFE] px-3 py-2 text-sm font-medium text-[#0B1729] transition-colors hover:border-[#1466E8]/40 hover:text-[#1466E8]"
                    >
                      <span>{skill.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {degree.coreSkillLabels.map((label) => (
                  <Badge key={label}>{label}</Badge>
                ))}
              </div>
            )}
          </div>

          {degree.goalSignals.length > 0 ? (
            <div className="card-surface p-5">
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-[#1466E8]" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#0B1729]">Common Career Goals</h2>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {degree.goalSignals.map((goal) => (
                  <Badge key={goal}>{goal}</Badge>
                ))}
              </div>
            </div>
          ) : null}

          <div className="card-surface p-5">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-[#1466E8]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#0B1729]">Next Steps</h2>
            </div>
            <p className="mt-2 text-xs leading-5 text-ink-soft">
              Not sure whether {degree.name} fits your interests and strengths? Take NAVORA&apos;s stage-aware
              assessment or discuss options with a human career mentor.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <LinkButton to="/assessment" size="sm">
                Start Career Assessment
              </LinkButton>
              <LinkButton to="/mentor" size="sm" variant="secondary">
                Talk to a Human Mentor
              </LinkButton>
              <LinkButton to="/study-abroad" size="sm" variant="ghost">
                Explore Study Abroad
              </LinkButton>
            </div>
          </div>
        </aside>
      </AppleSectionReveal>

      <section id="faqs" className="mt-12 border-t border-line pt-8">
        <h2 className="text-lg font-semibold tracking-tight text-[#0B1729]">
          Frequently Asked Questions
        </h2>
        <dl className="mt-5 space-y-5">
          {faqs.map((item) => (
            <div key={item.id}>
              <dt className="text-[15px] font-semibold text-[#0B1729]">{item.question}</dt>
              <dd className="mt-1.5 text-sm leading-6 text-ink-soft">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-lg font-semibold tracking-tight text-[#0B1729]">
          Compare {degree.name} with other degree families
        </h2>
        <p className="mt-1.5 text-sm text-ink-mute">
          Compare course counts, typical durations, mapped career roles, and salary planning spans. Salary spans are planning bands from NAVORA&apos;s career library, not guarantees.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Undergraduate degree families compared with {degree.name} by course count, typical duration, mapped career roles and salary planning span.
            </caption>
            <thead>
              <tr className="border-b border-line bg-[#F8FAFE]">
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-ink-mute">Degree family</th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-ink-mute">Courses</th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-ink-mute">Typical duration</th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-ink-mute">Mapped careers</th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-ink-mute">Salary planning span (INR LPA)</th>
              </tr>
            </thead>
            <tbody>
              {DEGREE_COMPARISON_ROWS.map((row) => (
                <tr key={row.id} className={`border-b border-line last:border-b-0 ${row.id === degree.id ? "bg-[#F5F9FF]" : ""}`}>
                  <th scope="row" className="px-4 py-3 text-left font-semibold text-[#0B1729]">
                    <Link to={row.path} className="hover:text-[#1466E8] hover:underline">
                      {row.name}
                    </Link>
                  </th>
                  <td className="px-4 py-3 text-ink-soft">{row.courseCount}</td>
                  <td className="px-4 py-3 text-ink-soft">{row.durations}</td>
                  <td className="px-4 py-3 text-ink-soft">{row.roleCount}</td>
                  <td className="px-4 py-3 text-ink-soft">{row.salarySpan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-lg font-semibold tracking-tight text-[#0B1729]">
          Explore Other Degree Families
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {otherDegrees.map((entry) => (
            <Link
              key={entry.id}
              to={entry.path}
              className="flex items-center justify-between rounded-xl border border-[#DCE6F5] bg-white px-4 py-3 text-sm font-medium text-[#0B1729] transition-colors hover:border-[#1466E8]/50 hover:text-[#1466E8]"
            >
              <span>{entry.name}</span>
              <span className="text-xs text-ink-mute">{entry.jobs.length} roles</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
