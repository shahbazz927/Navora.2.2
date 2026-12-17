import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AppleSectionReveal } from "../components/AppleTextReveal";
import { EmptyState, LinkButton } from "../components/ui";
import { useApp } from "../context/AppContext";
import { formatSalary, titleCase } from "../lib/utils";
import { getDegree, getJob } from "../services/questionBank";
import type { Job } from "../types";

function CompareRow({
  label,
  jobs,
  render,
}: {
  label: string;
  jobs: Job[];
  render: (job: Job) => string;
}) {
  return (
    <tr className="border-b border-line">
      <th className="py-3 pr-4 text-xs font-medium uppercase tracking-wide text-ink-mute">{label}</th>
      {jobs.map((job) => (
        <td key={job.id} className="py-3 pr-4 leading-6 text-ink-soft">
          {render(job)}
        </td>
      ))}
    </tr>
  );
}

export default function Compare() {
  const [params] = useSearchParams();
  const { saved } = useApp();

  const fromQuery = (params.get("ids") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  const ids = (fromQuery.length ? fromQuery : saved.map((entry) => entry.jobId)).slice(0, 3);
  const jobs = ids.map((id) => getJob(id)).filter((job): job is Job => Boolean(job));

  if (jobs.length < 2) {
    return (
      <div className="container-content py-12">
        <EmptyState
          title="Pick at least two roles"
          description="Open the career library or save roles from your results, then compare them here. Comparison uses only the details we have in our career library."
          action={<LinkButton to="/careers">Browse careers</LinkButton>}
        />
      </div>
    );
  }

  return (
    <div className="container-content py-10 sm:py-14">
      <Link
        to="/careers"
        className="inline-flex items-center gap-1.5 text-sm text-ink-mute hover:text-ink mb-4"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Career Library
      </Link>
      <header className="border-b border-line pb-8">
        <p className="eyebrow">Compare</p>
        <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
          Compare Career Roles Side by Side
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-mute">
          This compares source fields across degree family, sector, salary range, entry stage,
          specialisations, and goals. A higher salary range is not a better fit; use the assessment
          to see how your answers match.
        </p>
      </header>

      <AppleSectionReveal className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th className="w-40 py-3 pr-4 text-xs font-medium uppercase tracking-wide text-ink-mute">
                Field
              </th>
              {jobs.map((job) => (
                <th key={job.id} className="py-3 pr-4 align-bottom">
                  <Link to={`/careers/${job.id}`} className="font-medium hover:text-accent-strong">
                    {job.role}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="align-top">
            <CompareRow
              label="Degree"
              jobs={jobs}
              render={(job) => getDegree(job.degree_id)?.name ?? job.degree_id}
            />
            <CompareRow label="Sector" jobs={jobs} render={(job) => job.sector} />
            <CompareRow
              label="Salary range"
              jobs={jobs}
              render={(job) => formatSalary(job.salary_lpa)}
            />
            <CompareRow
              label="Entry point"
              jobs={jobs}
              render={(job) => titleCase(job.min_year)}
            />
            <CompareRow
              label="Specializations"
              jobs={jobs}
              render={(job) => job.spec_tags.join(", ")}
            />
            <CompareRow label="Goals" jobs={jobs} render={(job) => job.goal_tags.join(", ")} />
          </tbody>
        </table>
      </AppleSectionReveal>

      <div className="mt-8 flex flex-wrap gap-3">
        <LinkButton to="/careers" variant="secondary">
          Back to careers
        </LinkButton>
        <LinkButton to="/assessment" variant="ghost">
          Run the assessment
        </LinkButton>
      </div>
    </div>
  );
}
