import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, GraduationCap, Search } from "lucide-react";
import { AppleStaggerGroup, AppleStaggerItem } from "../components/AppleTextReveal";
import { Badge, LinkButton } from "../components/ui";
import { InteractiveCard } from "../components/InteractiveCard";
import { DEGREE_COMPARISON_ROWS } from "../lib/comparisonTables";
import { getDegreeCatalogById } from "../lib/degreeCatalog";
import { normalise } from "../lib/utils";
import { questionBank } from "../services/questionBank";

export default function Courses() {
  const [query, setQuery] = useState("");
  const [selectedDuration, setSelectedDuration] = useState<string>("all");

  const filteredDegrees = useMemo(() => {
    const q = normalise(query);
    return questionBank.degrees
      .map((degree) => {
        const matchingCourses = degree.courses.filter((course) => {
          if (selectedDuration !== "all" && String(course.duration_years) !== selectedDuration) {
            return false;
          }
          if (!q) return true;
          const haystack = normalise(
            [
              degree.name,
              course.name,
              ...(degree.banks.K ?? []),
              ...(degree.banks.S ?? []),
            ].join(" "),
          );
          return haystack.includes(q);
        });
        return { degree, matchingCourses };
      })
      .filter(({ matchingCourses }) => matchingCourses.length > 0);
  }, [query, selectedDuration]);

  const totalCourses = useMemo(
    () => filteredDegrees.reduce((acc, item) => acc + item.matchingCourses.length, 0),
    [filteredDegrees],
  );

  return (
    <div className="container-content py-10 sm:py-14">
      <header className="border-b border-line pb-8">
        <p className="eyebrow text-[#1466E8]">Courses &amp; Degrees</p>
        <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
          Explore Undergraduate &amp; Degree Pathways
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] sm:text-[17px] font-normal leading-[1.6] text-[#52627C]">
          Browse {questionBank.degrees.length} degree families, specialisations, core skills, and
          target roles from NAVORA&apos;s structured career library.
        </p>
      </header>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_220px]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52627C]" />
          <span className="sr-only">Search courses and degrees</span>
          <input
            className="field pl-10"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search B.Tech, BBA, Psychology, Data Science, skill..."
          />
        </label>
        <label className="block">
          <span className="sr-only">Filter by duration</span>
          <select
            className="field"
            value={selectedDuration}
            onChange={(event) => setSelectedDuration(event.target.value)}
          >
            <option value="all">All durations</option>
            <option value="2">2-year degrees</option>
            <option value="3">3-year degrees</option>
            <option value="4">4-year degrees</option>
            <option value="5">5-year integrated</option>
          </select>
        </label>
      </div>

      <p className="mt-4 text-xs text-[#52627C]">
        Showing {totalCourses} courses across {filteredDegrees.length} degree streams
      </p>

      <AppleStaggerGroup className="mt-6 grid gap-6 md:grid-cols-2">
        {filteredDegrees.map(({ degree, matchingCourses }) => {
          const catalog = getDegreeCatalogById(degree.id);
          const roleCount = catalog?.jobs.length ?? 0;
          const degreePath = catalog?.path ?? `/careers?degree=${encodeURIComponent(degree.id)}`;
          const linkedSkills = catalog?.linkedSkills ?? [];

          return (
            <AppleStaggerItem key={degree.id} className="flex">
              <InteractiveCard
                as="article"
                size="default"
                className="card-interactive flex w-full flex-col justify-between rounded-[20px] p-6"
              >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FE] text-[#1466E8]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-[19px] sm:text-[21px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#0B1729]">
                        <Link to={degreePath} className="transition-colors hover:text-[#1466E8]">
                          {degree.name}
                        </Link>
                      </h2>
                      <p className="mt-0.5 text-xs text-[#52627C]">
                        {matchingCourses.length} course{matchingCourses.length === 1 ? "" : "s"} ·{" "}
                        {roleCount} mapped career roles
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {matchingCourses.map((course) => (
                    <span
                      key={course.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E2EAF5] bg-[#F6F9FE] px-3 py-1 text-xs font-medium text-[#0B1729]"
                    >
                      <BookOpen className="h-3 w-3 text-[#1466E8]" />
                      {course.name}
                      <span className="inline-flex items-center gap-0.5 text-[11px] text-[#52627C]">
                        <Clock className="h-2.5 w-2.5" />
                        {course.duration_years}y
                      </span>
                    </span>
                  ))}
                </div>

                {(linkedSkills.length > 0 || (degree.banks.K ?? []).length > 0) && (
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52627C]">
                      Core skills covered
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {linkedSkills.length > 0
                        ? linkedSkills.slice(0, 6).map((skill) => (
                            <Link
                              key={skill.id}
                              to={`/skills/${skill.id}`}
                              className="inline-flex items-center rounded-full border border-[#DCE6F5] bg-[#F8FAFE] px-2.5 py-0.5 text-xs font-medium text-[#1E2F4D] transition-colors hover:border-[#1466E8]/40 hover:text-[#1466E8]"
                            >
                              {skill.name}
                            </Link>
                          ))
                        : (degree.banks.K ?? []).slice(0, 6).map((skill) => (
                            <Badge key={skill}>{skill}</Badge>
                          ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E9F2] pt-4">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to={degreePath}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] hover:underline"
                  >
                    Degree overview
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to={`/careers?degree=${encodeURIComponent(degree.id)}`}
                    className="text-xs font-medium text-[#52627C] hover:text-[#0B1729] hover:underline"
                  >
                    {roleCount} career paths
                  </Link>
                </div>
                <LinkButton to="/assessment?stage=twelfth" size="sm" variant="secondary">
                  Check eligibility
                </LinkButton>
              </div>
              </InteractiveCard>
            </AppleStaggerItem>
          );
        })}
      </AppleStaggerGroup>

      {!filteredDegrees.length && (
        <div className="mt-8 rounded-2xl border border-dashed border-[#CBD5E1] p-10 text-center">
          <p className="text-sm font-medium text-[#0B1729]">No matching courses found.</p>
          <p className="mt-1 text-xs text-[#52627C]">
            Try clearing the search query or changing the duration filter.
          </p>
        </div>
      )}

      <section className="mt-12 border-t border-line pt-8">
        <h2 className="text-lg font-semibold tracking-tight text-[#0B1729]">
          Compare Degree Families
        </h2>
        <p className="mt-1.5 text-sm text-[#52627C]">
          Course counts, typical durations, mapped career roles, and salary planning spans side by
          side. Salary spans are planning bands from NAVORA&apos;s career library, not guarantees.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Undergraduate degree families on NAVORA compared by course count, typical duration,
              mapped career roles, and salary planning span.
            </caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-3 pr-4 text-xs font-medium uppercase tracking-wide text-ink-mute">
                  Degree family
                </th>
                <th scope="col" className="py-3 pr-4 text-xs font-medium uppercase tracking-wide text-ink-mute">
                  Courses
                </th>
                <th scope="col" className="py-3 pr-4 text-xs font-medium uppercase tracking-wide text-ink-mute">
                  Typical duration
                </th>
                <th scope="col" className="py-3 pr-4 text-xs font-medium uppercase tracking-wide text-ink-mute">
                  Mapped careers
                </th>
                <th scope="col" className="py-3 pr-4 text-xs font-medium uppercase tracking-wide text-ink-mute">
                  Salary planning span
                </th>
              </tr>
            </thead>
            <tbody>
              {DEGREE_COMPARISON_ROWS.map((row) => (
                <tr key={row.id} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 text-left font-medium text-[#0B1729]">
                    <Link to={row.path} className="hover:text-[#1466E8] hover:underline">
                      {row.name}
                    </Link>
                  </th>
                  <td className="py-3 pr-4 text-ink-soft">{row.courseCount}</td>
                  <td className="py-3 pr-4 text-ink-soft">{row.durations}</td>
                  <td className="py-3 pr-4 text-ink-soft">{row.roleCount}</td>
                  <td className="py-3 pr-4 text-ink-soft">{row.salarySpan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <LinkButton to="/assessment">Take Career Assessment</LinkButton>
        <LinkButton to="/study-abroad" variant="secondary">
          Explore Global Universities
        </LinkButton>
      </div>
    </div>
  );
}
