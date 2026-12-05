import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Link, useParams } from "react-router-dom";
import { AppleSectionReveal } from "../components/AppleTextReveal";
import { Badge, Button, EmptyState, LinkButton } from "../components/ui";
import { InteractiveLinkCard } from "../components/InteractiveCard";
import { UndoToast } from "../components/UndoToast";
import { useApp } from "../context/AppContext";
import { latestDegreeAssessment } from "../lib/assessmentSync";
import { confidenceBadgeTone, matchCategoryBadgeTone } from "../lib/matchCategory";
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

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-ink-mute">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

export default function CareerDetail() {
  const { jobId } = useParams();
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
          description="That role is not in the source library. Browse the library to pick an existing record."
          action={<LinkButton to="/careers">Back to careers</LinkButton>}
        />
      </div>
    );
  }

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
      <Link to="/careers" className="text-sm text-ink-mute hover:text-ink">
        ← Career library
      </Link>

      <header className="mt-4 border-b border-line pb-8">
        <p className="eyebrow">{job.sector}</p>
        <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">{job.role}</h1>
        <p className="mt-3 text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-mute">
          {degree?.name ?? job.degree_id} · {formatSalary(job.salary_lpa)} · Entry from{" "}
          {titleCase(job.min_year)}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            variant={saved ? "secondary" : "primary"}
            onClick={() => {
              if (saved) {
                const entry = savedEntries.find((item) => item.jobId === job.id);
                removeCareer(job.id);
                if (entry) setUndo(entry);
              } else {
                saveCareer(job.id, job.role);
              }
            }}
          >
            {saved ? "Saved" : "Save role"}
          </Button>
          <LinkButton to="/mentor" variant="secondary">
            Ask the mentor
          </LinkButton>
          <LinkButton to={`/compare?ids=${job.id}`} variant="ghost">
            Compare
          </LinkButton>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section className="space-y-8">
          {personalizedMatch ? (
            <AppleSectionReveal className="card-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="eyebrow">Your Assessment Fit &amp; Readiness</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold tracking-tight">
                      {personalizedMatch.score}% Career Fit
                    </h2>
                    <Badge tone={matchCategoryBadgeTone(personalizedMatch.matchCategory)}>
                      {personalizedMatch.matchCategory}
                    </Badge>
                    {personalizedMatch.confidence ? (
                      <Badge tone={confidenceBadgeTone(personalizedMatch.confidence)}>
                        {personalizedMatch.confidence}
                      </Badge>
                    ) : null}
                  </div>
                </div>
                <Badge tone={personalizedMatch.eligible ? "positive" : "neutral"}>
                  {personalizedMatch.educationEligibilityStatus}
                </Badge>
              </div>
              {personalizedMatch.matchCategory === "Skills to Develop" &&
              personalizedMatch.categoryReason ? (
                <p className="mt-2.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2 text-xs leading-5 text-[#92400E]">
                  <strong className="font-semibold text-[#78350F]">Why “Skills to Develop”:</strong>{" "}
                  {personalizedMatch.categoryReason}
                </p>
              ) : null}
              <p className="mt-3 text-sm leading-6 text-ink-soft">{personalizedMatch.whyMatches}</p>
              <p className="mt-2 rounded-xl bg-[#F5F8FE] px-3.5 py-2.5 text-xs leading-5 text-[#334663]">
                <strong className="text-[#0B1729]">{personalizedMatch.readinessStatus}:</strong>{" "}
                {personalizedMatch.readinessSummary}
              </p>
              {personalizedMatch.missingSkills.length > 0 && (
                <div className="mt-3 text-xs text-ink-mute">
                  <strong className="text-ink-soft">Priority skills to build:</strong>{" "}
                  {personalizedMatch.missingSkills.slice(0, 4).join(", ")}
                </div>
              )}
              {personalizedMatch.missingQualifications.length > 0 && (
                <div className="mt-1.5 text-xs text-ink-mute">
                  <strong className="text-ink-soft">Required qualifications:</strong>{" "}
                  {personalizedMatch.missingQualifications.join(" · ")}
                </div>
              )}
              {personalizedMatch.nextSteps.length > 0 && (
                <div className="mt-3 border-t border-line pt-3">
                  <p className="text-xs font-semibold text-ink-soft">Recommended next steps</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-ink-mute">
                    {personalizedMatch.nextSteps.slice(0, 3).map((step) => (
                      <li key={step}>· {step}</li>
                    ))}
                  </ul>
                </div>
              )}
            </AppleSectionReveal>
          ) : null}

          {skillGaps.length ? (
            <AppleSectionReveal className="card-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="eyebrow">Career skill plan</p>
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

          <div>
            <h2 className="text-lg font-semibold tracking-tight">Signals from the source library</h2>
            <p className="mt-2 text-sm leading-6 text-ink-mute">
              The source record lists these tags. It does not include a long role description, so
              this page does not invent one.
            </p>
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
                {related.map(({ job: entry, overlap }) => (
                  <InteractiveLinkCard
                    key={entry.id}
                    to={`/careers/${entry.id}`}
                    size="large"
                    className="-mx-2 flex items-center justify-between gap-4 rounded-xl px-2 py-3 text-sm transition-[background-color,color,box-shadow] duration-200 hover:bg-[#F8FAFE] hover:text-accent-strong hover:shadow-xs"
                  >
                    <span>{entry.role}</span>
                    <span className="text-xs text-ink-mute">
                      {overlap
                        ? `${overlap} shared signal${overlap === 1 ? "" : "s"}`
                        : formatSalary(entry.salary_lpa)}
                    </span>
                  </InteractiveLinkCard>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        <aside className="space-y-4">
          <div className="card-surface p-6">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-3 space-y-3 text-sm">
              <Row label="Degree" value={degree?.name ?? job.degree_id} />
              <Row label="Sector" value={job.sector} />
              <Row label="Salary range" value={formatSalary(job.salary_lpa)} />
              <Row label="Entry point" value={titleCase(job.min_year)} />
              {personalizedMatch ? (
                <Row label="Readiness" value={personalizedMatch.educationEligibilityStatus} />
              ) : null}
            </dl>
          </div>
          <div className="rounded-xl border border-caution/30 bg-caution/5 p-5 text-sm leading-6 text-ink-soft">
            Salary is a source range, not an offer. Confirm current openings, eligibility, and pay on
            official employer pages.
          </div>
        </aside>
      </div>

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
