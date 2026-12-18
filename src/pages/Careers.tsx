import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Badge, LinkButton } from "../components/ui";
import { InteractiveLinkCard } from "../components/InteractiveCard";
import { formatSalary, normalise, titleCase } from "../lib/utils";
import { getDegree, questionBank } from "../services/questionBank";
import { useApp } from "../context/AppContext";

export default function Careers() {
  const { requireAuth } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const paramDegree = searchParams.get("degree");
  const validParamDegree =
    paramDegree && questionBank.degrees.some((d) => d.id === paramDegree) ? paramDegree : "all";
  const [degreeId, setDegreeId] = useState(validParamDegree);

  useEffect(() => {
    setDegreeId(validParamDegree);
  }, [validParamDegree]);

  const handleDegreeChange = (nextId: string) => {
    setDegreeId(nextId);
    const nextParams = new URLSearchParams(searchParams);
    if (nextId === "all") {
      nextParams.delete("degree");
    } else {
      nextParams.set("degree", nextId);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const jobs = useMemo(() => {
    const tokens = normalise(query).split(/\s+/).filter(Boolean);
    return questionBank.jobLibrary
      .filter((job) => degreeId === "all" || job.degree_id === degreeId)
      .filter((job) => {
        if (!tokens.length) return true;
        const degree = getDegree(job.degree_id);
        const haystack = normalise(
          [job.role, job.sector, degree?.name ?? "", ...job.spec_tags, ...job.goal_tags].join(" "),
        );
        return tokens.every((token) => haystack.includes(token));
      })
      .sort((a, b) => a.role.localeCompare(b.role));
  }, [query, degreeId]);

  return (
    <div className="container-content py-10 sm:py-14">
      <header className="border-b border-line pb-8">
        <p className="eyebrow">Career library</p>
        <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
          Career Library
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-mute">
          Explore {questionBank.jobLibrary.length} structured career roles across{" "}
          {questionBank.degrees.length} degree families from NAVORA&apos;s career library. Salary
          bands are indicative Indian LPA ranges, not job offers.
        </p>
      </header>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_240px]">
        <label className="block">
          <span className="sr-only">Search roles</span>
          <input
            className="field"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search role, sector, skill, or goal"
          />
        </label>
        <label className="block">
          <span className="sr-only">Filter by degree</span>
          <select
            className="field"
            value={degreeId}
            onChange={(event) => handleDegreeChange(event.target.value)}
          >
            <option value="all">All degrees</option>
            {questionBank.degrees.map((degree) => (
              <option key={degree.id} value={degree.id}>
                {degree.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-xs text-ink-mute">
        {jobs.length} {jobs.length === 1 ? "role" : "roles"}
      </p>

      <div className="mt-2 divide-y divide-line border-y border-line">
        {jobs.map((job) => {
          const degree = getDegree(job.degree_id);
          return (
            <InteractiveLinkCard
              key={job.id}
              to={`/careers/${job.id}`}
              state={{ from: "library" }}
              size="large"
              className="group -mx-2 block rounded-xl px-2 py-5 transition-[background-color,box-shadow] duration-200 hover:bg-[#F8FAFE] hover:shadow-xs"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[15px] font-medium transition-colors duration-150 group-hover:text-accent-strong">
                  {job.role}
                </p>
                <p className="text-xs text-ink-mute">{formatSalary(job.salary_lpa)}</p>
              </div>
              <p className="mt-0.5 text-xs text-ink-mute">
                {degree?.name ?? job.degree_id} · {job.sector} · from {titleCase(job.min_year)}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {job.spec_tags.slice(0, 4).map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </InteractiveLinkCard>
          );
        })}
      </div>

      {!jobs.length ? (
        <p className="py-10 text-sm text-ink-mute">No roles match those filters.</p>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-3">
        <LinkButton to="/assessment">Run the assessment</LinkButton>
        <LinkButton
          to="/compare"
          variant="ghost"
          onClick={(event) => {
            if (
              !requireAuth({
                initialMode: "signup",
                message: "Create an account to compare careers side by side.",
                action: { type: "navigate", to: "/compare" },
              })
            ) {
              event.preventDefault();
            }
          }}
        >
          Compare saved roles
        </LinkButton>
      </div>
    </div>
  );
}
