import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { AppleSectionReveal } from "../components/AppleTextReveal";
import { Badge, Button, EmptyState, LinkButton, Toast } from "../components/ui";
import { InteractiveLinkCard } from "../components/InteractiveCard";
import { UndoToast } from "../components/UndoToast";
import { useApp } from "../context/AppContext";
import { latestDegreeAssessment } from "../lib/assessmentSync";
import { matchCategoryBadgeTone } from "../lib/matchCategory";
import { applyDocumentSeo, buildCareerDetailSeo, NOT_FOUND_SEO } from "../lib/seo";
import { formatSalary, titleCase } from "../lib/utils";
import { getDegree, getJob, questionBank } from "../services/questionBank";
import { buildCareerSkillGaps } from "../services/skillIntelligence";
import type { SavedCareer } from "../types";

function TagGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-ink-mute">{title}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {items.length ? (
          items.map((item) => <Badge key={item}>{item}</Badge>)
        ) : (
          <span className="text-sm text-ink-mute">Not listed.</span>
        )}
      </div>
    </div>
  );
}

export default function CareerDetail() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const job = getJob(jobId);
  const degree = job ? getDegree(job.degree_id) : undefined;
  const {
    isSaved,
    saveCareer,
    removeCareer,
    restoreCareer,
    saved: savedEntries,
    results,
    skillProgress,
  } = useApp();
  const latest = latestDegreeAssessment(results);
  const [undo, setUndo] = useState<SavedCareer | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!job) {
      applyDocumentSeo(NOT_FOUND_SEO);
      return;
    }
    applyDocumentSeo(buildCareerDetailSeo(job, degree?.name));
  }, [job, degree?.name]);

  if (!job) {
    return (
      <div className="container-content py-12">
        <EmptyState
          title="Role not found"
          description="That role is not in our career library. Browse the library to pick an existing role."
          action={<LinkButton to="/careers">Back to careers</LinkButton>}
        />
      </div>
    );
  }

  const from = (location.state as { from?: string } | null)?.from;
  const fromResults = from === "results";
  const canGoBack =
    typeof window !== "undefined" && ((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0;
  const backLabel = fromResults
    ? "← Back to your results"
    : from === "library" || !from
      ? "← Career library"
      : "← Back";

  const goBack = () => {
    if (canGoBack) {
      navigate(-1);
      return;
    }
    navigate(fromResults ? "/results" : "/careers");
  };

  const saved = isSaved(job.id);
  const personalizedMatch = latest
    ? [...latest.result.recommendations.ranked, ...latest.result.recommendations.futureRoles].find(
        (entry) => entry.job.id === job.id,
      )
    : undefined;
  const related = questionBank.jobLibrary
    .filter((entry) => entry.id !== job.id && entry.degree_id === job.degree_id)
    .map((entry) => ({
      job: entry,
      overlap: entry.spec_tags.filter((tag) => job.spec_tags.includes(tag)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap || a.job.role.localeCompare(b.job.role))
    .slice(0, 4);
  const skillGaps = latest?.result.profile
    ? buildCareerSkillGaps(job.id, latest.result.profile, skillProgress)
    : [];

  return (
    <div className="container-content py-10 sm:py-14">
      <Button variant="ghost" size="sm" onClick={goBack} className="-ml-3">
        {backLabel}
      </Button>

      <header className="mt-4 border-b border-line pb-8">
        <p className="eyebrow">{job.sector}</p>
        <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
          {job.role}
        </h1>
        <p className="mt-3 text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-mute">
          {degree?.name ?? job.degree_id} · {formatSalary(job.salary_lpa)} · Entry from{" "}
          {titleCase(job.min_year)}
        </p>
        <p className="mt-1 text-xs leading-5 text-ink-mute">
          Salary is a source range, not an offer. Confirm current openings, eligibility, and pay on
          official employer pages.
        </p>
        {personalizedMatch ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-lg font-semibold tabular-nums text-[#0B1729]">
              {personalizedMatch.score}% Career Fit
            </span>
            <Badge tone={matchCategoryBadgeTone(personalizedMatch.matchCategory)}>
              {personalizedMatch.matchCategory}
            </Badge>
          </div>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            variant={saved ? "primary" : "secondary"}
            onClick={() => {
              if (saved) {
                const entry = savedEntries.find((item) => item.jobId === job.id);
                removeCareer(job.id);
                if (entry) setUndo(entry);
              } else {
                saveCareer(job.id, job.role);
                setToast("Added to Saved items");
                window.setTimeout(() => setToast(null), 2200);
              }
            }}
          >
            {saved ? "Saved ✓" : "Save role"}
          </Button>
          <LinkButton to="/mentor" variant="secondary">
            Ask the mentor
          </LinkButton>
          <LinkButton to={`/compare?ids=${job.id}`} variant="ghost">
            Compare
          </LinkButton>
        </div>
      </header>

      {skillGaps.length ? (
        <AppleSectionReveal className="mt-8 card-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Career Skill Plan</p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight">
                Skills to build for {job.role}
              </h2>
            </div>
            <Badge tone="accent">{skillGaps.length} to develop</Badge>
          </div>
          <ul className="mt-4 space-y-2.5">
            {skillGaps.slice(0, 6).map((gap) => (
              <li
                key={gap.skillId}
                className="rounded-xl border border-[#E6EEF8] bg-[#F8FAFE] p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    to={`/skills/${gap.skillId}`}
                    className="text-sm font-semibold text-[#0B1729] hover:text-accent-strong"
                  >
                    {gap.skillName}
                  </Link>
                  <div className="flex items-center gap-1.5">
                    <Badge tone={gap.requirement === "core" ? "accent" : "neutral"}>
                      {gap.requirement === "core" ? "Core" : "Supporting"}
                    </Badge>
                    <Badge tone={gap.priority === "High Priority" ? "caution" : "neutral"}>
                      {gap.priority}
                    </Badge>
                  </div>
                </div>
                <p className="mt-1 text-xs leading-5 text-ink-mute">{gap.explanation}</p>
                <p className="mt-1 text-xs leading-5 text-ink-soft">{gap.nextAction}</p>
              </li>
            ))}
          </ul>
          <LinkButton to="/skills" variant="secondary" size="sm" className="mt-4">
            Explore all skills
          </LinkButton>
        </AppleSectionReveal>
      ) : null}

      <div className="mt-8 space-y-8">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Role tags</h2>
          <div className="mt-4 space-y-4">
            <TagGroup title="Specializations" items={job.spec_tags} />
            <TagGroup title="Goals" items={job.goal_tags} />
          </div>
        </div>

        {related.length ? (
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Related roles in {degree?.name ?? "this degree"}
            </h2>
            <div className="mt-3 divide-y divide-line border-y border-line">
              {related.map(({ job: entry }) => (
                <InteractiveLinkCard
                  key={entry.id}
                  to={`/careers/${entry.id}`}
                  size="large"
                  className="-mx-2 flex items-center justify-between gap-4 rounded-xl px-2 py-3 text-sm transition-[background-color,color,box-shadow] duration-200 hover:bg-[#F8FAFE] hover:text-accent-strong hover:shadow-xs"
                >
                  <span>{entry.role}</span>
                  <span className="text-xs text-ink-mute">{formatSalary(entry.salary_lpa)}</span>
                </InteractiveLinkCard>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <Toast message={toast} />

      <AnimatePresence>
        {undo ? (
          <UndoToast
            key={undo.jobId}
            message={`Removed ${undo.role}`}
            onUndo={() => {
              restoreCareer(undo);
              setUndo(null);
            }}
            onDismiss={() => setUndo(null)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
