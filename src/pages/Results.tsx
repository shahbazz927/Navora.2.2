import { useCallback, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Bookmark, Check, ChevronDown, Info, LayoutDashboard, X } from "lucide-react";
import { ParentClaimInviteCard, StudentParentInviteCard } from "../components/ParentInvitePanel";
import { AppleCardReveal, AppleSectionReveal } from "../components/AppleTextReveal";
import { ResultsPageSkeleton } from "../components/Skeletons";
import { InteractiveCard, InteractiveLinkCard } from "../components/InteractiveCard";
import {
  Badge,
  Button,
  EmptyState,
  LinkButton,
  ScoreBar,
  SectionHeading,
  Toast,
} from "../components/ui";
import { useApp } from "../context/AppContext";
import { confidenceBadgeTone, matchCategoryBadgeTone } from "../lib/matchCategory";
import { formatDate, formatSalary, titleCase } from "../lib/utils";
import { getMappedJobsForCourse } from "../services/class12CareerMapping";
import { canonicalSkillIds, displaySkillName } from "../services/skillIntelligence";
import {
  buildFamilyAlignmentReport,
  findLatestParent12Outcome,
  findLatestStudentClass12Outcome,
} from "../services/familyAlignment";
import type {
  AssessmentOutcome,
  AssessmentResult,
  CareerRecommendation,
  Class12CourseRecommendation,
  FamilyAlignmentReport,
  ParentAssessmentResult,
  StreamAssessmentResult,
} from "../types";

const VISIBLE_SCORE_KEYS = new Set(["interest", "skill", "goal_specialization", "stage"]);

function Class12CourseCareers({ courseRec }: { courseRec: Class12CourseRecommendation }) {
  const [showAll, setShowAll] = useState(false);
  const jobs = useMemo(
    () => getMappedJobsForCourse({ degreeId: courseRec.degreeId, courseName: courseRec.courseName }),
    [courseRec.degreeId, courseRec.courseName],
  );
  if (!jobs.length) return null;
  const visibleJobs = showAll ? jobs : jobs.slice(0, 5);
  const hasMore = jobs.length > 5;

  return (
    <div className="mt-4 border-t border-line pt-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-[#0B1729]">Jobs after this degree</p>
        <span className="text-[11px] text-ink-mute">
          {jobs.length} mapped career {jobs.length === 1 ? "path" : "paths"}
        </span>
      </div>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {visibleJobs.map((job) => (
          <li key={job.id}>
            <Link
              to={`/careers/${job.id}`}
              state={{ from: "results" }}
              className="focus-ring group flex items-center justify-between gap-3 rounded-control border border-line bg-white px-3 py-2 transition hover:border-[#1466E8] hover:bg-[#F4F8FF]"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-[#0B1729]">{job.role}</span>
                <span className="block text-[11px] text-ink-mute">
                  {job.sector} · {formatSalary(job.salary_lpa)}
                </span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-[#1466E8] transition group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      {hasMore ? (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="focus-ring mt-2 inline-flex items-center gap-1 rounded-control px-1 py-1 text-xs font-semibold text-[#1466E8] hover:underline"
          aria-expanded={showAll}
        >
          {showAll ? "Show Top 5 Careers" : `View All Careers (${jobs.length})`}
          <ChevronDown
            className={`size-3.5 transition-transform ${showAll ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      ) : null}
    </div>
  );
}

function CareerCard({
  rec,
  rank,
  saved,
  onSave,
  onRemove,
}: {
  rec: CareerRecommendation;
  rank: number;
  saved: boolean;
  onSave: () => void;
  onRemove: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const categoryTone = matchCategoryBadgeTone(rec.matchCategory);

  const missingSkills = [...new Set(rec.missingSkills.map(displaySkillName))];
  const matchingSkills = [...new Set(rec.matchingSkills.map(displaySkillName))];

  const firstWhySentence =
    rec.whyMatches.split(". ")[0]?.replace(/\.$/, "").trim() || rec.whyMatches;
  const shortWhy = [
    firstWhySentence,
    missingSkills.length
      ? `Learn ${missingSkills.slice(0, 2).join(" and ")} to become a strong match.`
      : null,
  ]
    .filter(Boolean)
    .join(" ");
  const visibleScores = rec.contributions.filter(
    (contribution) =>
      VISIBLE_SCORE_KEYS.has(contribution.key) &&
      !contribution.detail?.startsWith("Not asked"),
  );
  const strengths = matchingSkills.length ? matchingSkills : rec.strengths;

  return (
    <AppleCardReveal delay={Math.min(rank - 1, 3) * 0.05}>
      <InteractiveCard
        as="article"
        size="large"
        className="card-surface p-6 sm:p-7 hover:border-[#C5D8F5] hover:shadow-lift"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow">Match {rank}</p>
            <h3 className="mt-1.5 text-[20px] sm:text-[22px] lg:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">
              {rec.job.role}
            </h3>
            <p className="mt-1 text-sm text-ink-mute">
              {rec.job.sector} · {formatSalary(rec.job.salary_lpa)}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {missingSkills.length ? (
                missingSkills.slice(0, 3).map((skill) => (
                  <Badge key={skill} tone="accent">
                    {skill}
                  </Badge>
                ))
              ) : (
                <Badge tone="positive">Core role skills covered</Badge>
              )}
            </div>
          </div>
          <div className="text-right">
            <p className="text-[26px] sm:text-[28px] font-semibold tabular-nums leading-none tracking-[-0.02em] text-[#0B1729]">
              {rec.score}%
            </p>
            <p className="text-[11px] font-medium text-ink-mute">Career Fit</p>
            <Badge tone={categoryTone}>{rec.matchCategory}</Badge>
            <p className="mt-1 text-[11px] text-ink-mute">
              {rec.eligible ? "Eligible now" : `From ${titleCase(rec.job.min_year)}`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-4 inline-flex touch-manipulation items-center gap-1.5 rounded-control text-sm font-semibold text-[#1466E8] transition-colors hover:text-[#1054C4] active:scale-[0.98] focus-ring"
        >
          {expanded ? "Hide details" : "Details"}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>

        {expanded ? (
          <div className="mt-3 space-y-5">
            <p className="line-clamp-2 rounded-xl bg-[#F5F8FE] px-4 py-3 text-sm leading-6 text-[#1E2F4D]">
              <strong className="font-semibold text-[#0B1729]">Why this fits:</strong> {shortWhy}
            </p>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {visibleScores.map((contribution) => (
                <ScoreBar
                  key={contribution.key}
                  label={contribution.label}
                  points={contribution.points}
                  max={contribution.max}
                  detail={contribution.detail}
                />
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-mute">
                  Relevant interests
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {rec.relevantInterests.length ? (
                    rec.relevantInterests.map((item) => <Badge key={item}>{item}</Badge>)
                  ) : (
                    <Badge>Aligned via degree track</Badge>
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-mute">
                  Your strengths
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {strengths.length ? (
                    strengths.map((item) => <Badge key={item}>{item}</Badge>)
                  ) : (
                    <Badge>Foundation stage</Badge>
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-mute">
                  Skills to develop
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {missingSkills.length ? (
                    missingSkills.slice(0, 3).map((item) => <Badge key={item}>{item}</Badge>)
                  ) : (
                    <Badge tone="positive">Core role skills covered</Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button
            variant={saved ? "primary" : "secondary"}
            size="sm"
            onClick={saved ? onRemove : onSave}
          >
            {saved ? "Saved ✓" : "Save role"}
          </Button>
          <LinkButton
            to={`/careers/${rec.job.id}`}
            state={{ from: "results" }}
            variant="secondary"
            size="sm"
          >
            View Full Role Details
          </LinkButton>
        </div>
      </InteractiveCard>
    </AppleCardReveal>
  );
}

function Panel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="card-surface p-6">
      <p className="eyebrow">{title}</p>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-soft">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReportActionsBar({ outcome }: { outcome: AssessmentOutcome }) {
  const navigate = useNavigate();
  const { saveReport, isReportSaved, requireAuth } = useApp();
  const [feedback, setFeedback] = useState(false);
  const alreadySaved = isReportSaved(outcome.result.id);

  function handleGoToDashboard() {
    if (
      !requireAuth({
        initialMode: "signin",
        message: "Log in to open your Career Dashboard and track your matches.",
        action: { type: "navigate", to: "/dashboard" },
      })
    ) {
      return;
    }
    navigate("/dashboard");
  }

  function handleSaveReport() {
    if (
      !requireAuth({
        initialMode: "signup",
        message: "Create an account to save your assessment results.",
        action: { type: "save-report", outcome },
      })
    ) {
      return;
    }
    saveReport(outcome);
    setFeedback(true);
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <Button variant="ghost" onClick={handleGoToDashboard}>
        <LayoutDashboard className="h-4 w-4" /> Go to Dashboard
      </Button>
      <Button variant="secondary" onClick={handleSaveReport}>
        {alreadySaved || feedback ? (
          <>
            <Check className="h-4 w-4 text-positive" /> Report Saved
          </>
        ) : (
          <>
            <Bookmark className="h-4 w-4" /> Save Full Report
          </>
        )}
      </Button>
      <LinkButton
        to="/roadmap"
        onClick={(event) => {
          if (
            !requireAuth({
              initialMode: "signin",
              message: "Log in to open your personalized 6-month roadmap.",
              action: { type: "navigate", to: "/roadmap" },
            })
          ) {
            event.preventDefault();
          }
        }}
      >
        Open Personalized Roadmap
      </LinkButton>
    </div>
  );
}

function LegacyVersionBanner({ version }: { version?: number }) {
  if ((version ?? 1) >= 3) return null;
  return (
    <div className="mt-6 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-xs leading-5 text-[#92400E]">
      <strong className="font-semibold text-[#78350F]">Legacy Report (v{version ?? 1}):</strong>{" "}
      This saved assessment was generated under NAVORA&apos;s earlier scoring version and is preserved as-is without recalculating scores.{" "}
      <Link to="/assessment" className="font-semibold underline hover:text-[#0B1729]">
        Run a new assessment
      </Link>{" "}
      to generate a v3 report with clearer confidence indicators and updated scoring.
    </div>
  );
}

function DegreeResults({ outcome, result }: { outcome: AssessmentOutcome; result: AssessmentResult }) {
  const { profile, recommendations, roadmap } = result;
  const { saveCareer, removeCareer, isSaved, requireAuth } = useApp();
  const [toast, setToast] = useState<string | null>(null);
  const [calcOpen, setCalcOpen] = useState(false);
  const primary = recommendations.ranked.length
    ? recommendations.ranked
    : recommendations.futureRoles;
  const top = primary.slice(0, 4);
  const rest = recommendations.ranked.slice(4);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  };

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
        <div>
          <p className="eyebrow">{profile.stageLabel}</p>
          <h1 className="mt-2 max-w-2xl text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
            {profile.degreeName} Career Report
          </h1>
          <p className="mt-3 text-[15px] sm:text-[16px] text-ink-mute">
            {[
              profile.course,
              profile.yearStage ? titleCase(profile.yearStage) : undefined,
              profile.specialization.length ? profile.specialization.join(", ") : undefined,
              formatDate(result.createdAt),
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <ReportActionsBar outcome={outcome} />
        </div>
      </header>

      <LegacyVersionBanner version={result.version} />

      {recommendations.confidence ? (
        <section className="mt-6 rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#52627C]">
                Confidence
              </span>
              <Badge tone={confidenceBadgeTone(recommendations.confidence.level)}>
                {recommendations.confidence.level}
              </Badge>
            </div>
            <button
              type="button"
              onClick={() => setCalcOpen(true)}
              className="inline-flex touch-manipulation items-center gap-1.5 rounded-control text-xs font-semibold text-[#1466E8] transition-colors hover:text-[#1054C4] active:scale-[0.98] focus-ring"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              How is this calculated?
            </button>
          </div>
          {recommendations.confidence.reasons.length ? (
            <p className="mt-2.5 text-sm leading-6 text-[#1E2F4D]">
              {recommendations.confidence.reasons.join(" ")}
            </p>
          ) : null}
          {recommendations.confidence.level !== "High Confidence" &&
          recommendations.confidence.improvementTips.length ? (
            <ul className="mt-2.5 space-y-1 text-xs leading-5 text-[#52627C]">
              {recommendations.confidence.improvementTips.map((tip) => (
                <li key={tip}>• To improve recommendation confidence: {tip}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      {calcOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0B1729]/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setCalcOpen(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="calc-title"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-paper p-6 shadow-overlay sm:rounded-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="calc-title" className="text-lg font-semibold text-[#0B1729]">
                How is this calculated?
              </h2>
              <button
                type="button"
                onClick={() => setCalcOpen(false)}
                aria-label="Close"
                className="-m-2 flex h-10 w-10 items-center justify-center rounded-control text-ink-mute hover:bg-mist hover:text-ink focus-ring"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              Your match score compares your answers with what each role needs. It looks at your
              interests, the skills you already have, your goal and specialization, and your current
              education stage. Only questions you were actually shown count toward your score.
            </p>
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              Scores reflect six transparent pillars: Interest (30 pts), Skill readiness (25 pts),
              Goal + Specialization (25 pts combined: Goal 15 + Specialization 10),
              Education-stage fit (10 pts), Experience (5 pts), and Entrance Exam alignment (5 pts).
            </p>
            {recommendations.normalizationNote ? (
              <p className="mt-3 border-t border-line pt-3 text-sm leading-6 text-ink-soft">
                {recommendations.normalizationNote}
              </p>
            ) : null}
            <p className="mt-3 text-xs leading-5 text-ink-mute">
              A high score means your profile fits well. It is not a promise of a job offer.
            </p>
          </div>
        </div>
      ) : null}

      {recommendations.ranked.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#DCE6F5] bg-[#EEF5FD] p-5 text-sm leading-6 text-[#1E2F4D]">
          These roles open from Final Year or Graduation, so treat them as roles to prepare for
          while you are still studying. Build the right skills now and you will be ready when they
          open.
        </div>
      ) : null}

      <section className="mt-10">
        <SectionHeading title="Top roles to prepare for" />
        <div className="mt-6 space-y-5">
          {top.map((rec, index) => (
            <CareerCard
              key={rec.job.id}
              rec={rec}
              rank={index + 1}
              saved={isSaved(rec.job.id)}
              onSave={() => {
                if (
                  !requireAuth({
                    initialMode: "signup",
                    message: `Create an account to save ${rec.job.role} to your shortlist.`,
                    action: { type: "save-career", jobId: rec.job.id, role: rec.job.role },
                  })
                ) {
                  return;
                }
                saveCareer(rec.job.id, rec.job.role);
                showToast("Added to Saved items");
              }}
              onRemove={() => {
                removeCareer(rec.job.id);
                showToast("Removed from Saved items");
              }}
            />
          ))}
        </div>
      </section>

      {rest.length ? (
        <section className="mt-12">
          <SectionHeading eyebrow="Also open" title="Additional eligible matches" />
          <div className="mt-5 divide-y divide-line border-y border-line">
            {rest.map((rec) => (
              <div key={rec.job.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div>
                  <Link
                    to={`/careers/${rec.job.id}`}
                    state={{ from: "results" }}
                    className="text-sm font-medium hover:text-accent-strong"
                  >
                    {rec.job.role}
                  </Link>
                  <p className="text-xs text-ink-mute">
                    {rec.job.sector} · {formatSalary(rec.job.salary_lpa)} · {rec.matchCategory}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold tabular-nums text-[#0B1729]">{rec.score}%</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      if (isSaved(rec.job.id)) {
                        removeCareer(rec.job.id);
                        showToast("Removed from Saved items");
                      } else {
                        if (
                          !requireAuth({
                            initialMode: "signup",
                            message: `Create an account to save ${rec.job.role} to your shortlist.`,
                            action: { type: "save-career", jobId: rec.job.id, role: rec.job.role },
                          })
                        ) {
                          return;
                        }
                        saveCareer(rec.job.id, rec.job.role);
                        showToast("Added to Saved items");
                      }
                    }}
                  >
                    {isSaved(rec.job.id) ? "Saved ✓" : "Save role"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <AppleSectionReveal className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <p className="eyebrow">Priority Skill Gaps</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">Skills worth building next</h2>
          {recommendations.prioritySkillGaps.length ? (
            <ul className="mt-4 space-y-3">
              {recommendations.prioritySkillGaps.slice(0, 4).map((gap) => (
                <li key={gap.skill} className="rounded-xl border border-[#E6EEF8] bg-[#F8FAFE] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    {canonicalSkillIds(gap.skill)[0] ? (
                      <Link
                        to={`/skills/${canonicalSkillIds(gap.skill)[0]}`}
                        className="text-sm font-semibold text-[#0B1729] hover:text-accent-strong"
                      >
                        {displaySkillName(gap.skill)}
                      </Link>
                    ) : (
                      <span className="text-sm font-semibold text-[#0B1729]">
                        {displaySkillName(gap.skill)}
                      </span>
                    )}
                    <Badge tone={gap.priority === "High Priority" ? "caution" : "neutral"}>
                      {gap.priority}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-ink-mute">{gap.currentGap}</p>
                  <p className="mt-1 text-xs leading-5 text-ink-mute">{gap.recommendedAction}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-ink-mute">
              You already selected the core skills for this track.
            </p>
          )}
          <LinkButton to="/skills" variant="secondary" size="sm" className="mt-4">
            Open skills dashboard
          </LinkButton>
        </div>
        <div className="card-surface p-6">
          <p className="eyebrow">Personalized Roadmap</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">{roadmap.headline}</h2>
          <p className="mt-3 text-sm leading-6 text-ink-mute">{roadmap.summary}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <LinkButton
              to="/roadmap"
              size="sm"
              onClick={(event) => {
                if (
                  !requireAuth({
                    initialMode: "signin",
                    message: "Log in to open your personalized 6-month roadmap.",
                    action: { type: "navigate", to: "/roadmap" },
                  })
                ) {
                  event.preventDefault();
                }
              }}
            >
              Open the 6-month roadmap
            </LinkButton>
            <LinkButton to="/mentor" variant="secondary" size="sm">
              Talk to Human Mentor
            </LinkButton>
          </div>
        </div>
      </AppleSectionReveal>

      {recommendations.futureRoles.length && recommendations.ranked.length > 0 ? (
        <section className="mt-12">
          <SectionHeading
            eyebrow="Upcoming stages"
            title="Roles that open at the next academic milestone"
            description="Keep these on your long-term horizon while focusing first on eligible roles."
          />
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {recommendations.futureRoles.slice(0, 6).map((rec) => (
              <InteractiveLinkCard
                key={rec.job.id}
                to={`/careers/${rec.job.id}`}
                state={{ from: "results" }}
                size="default"
                className="group block rounded-xl border border-line bg-paper p-4 transition-[border-color,box-shadow] duration-200 hover:border-[#1466E8]/40 hover:shadow-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-sm font-medium text-[#0B1729] group-hover:text-accent-strong">
                      {rec.job.role}
                    </span>
                    <p className="mt-0.5 text-xs text-ink-mute">{rec.eligibilityNote}</p>
                  </div>
                  <span className="text-sm font-medium tabular-nums text-ink-mute">{rec.score}%</span>
                </div>
              </InteractiveLinkCard>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-8">
        <LinkButton to="/assessment" variant="secondary">
          Run another assessment
        </LinkButton>
        <LinkButton
          to="/saved"
          variant="ghost"
          onClick={(event) => {
            if (
              !requireAuth({
                initialMode: "signin",
                message: "Log in to see your saved roles and reports.",
                action: { type: "navigate", to: "/saved" },
              })
            ) {
              event.preventDefault();
            }
          }}
        >
          View saved roles
        </LinkButton>
      </div>

      <Toast message={toast} />
    </div>
  );
}

function eligibilityTone(status: string): "positive" | "accent" | "caution" | "neutral" {
  switch (status) {
    case "Eligible":
      return "positive";
    case "Conditionally Eligible":
    case "Provisional (Results Awaited)":
      return "accent";
    case "Prerequisite Missing":
      return "caution";
    default:
      return "neutral";
  }
}

function alignmentBadgeTone(status: string): "positive" | "accent" | "caution" {
  if (status === "Aligned") return "positive";
  if (status === "Partial Alignment" || status === "Discuss Together") return "accent";
  return "caution";
}

function FamilyAlignmentCard({ report }: { report: FamilyAlignmentReport }) {
  return (
    <section className="mt-10 rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow text-[#1466E8]">Optional Family Alignment Report</p>
          <h3 className="mt-1 text-lg sm:text-xl font-semibold text-[#0B1729]">
            Student &amp; Parent Perspective Comparison
          </h3>
        </div>
        <div className="flex items-center gap-2.5">
          <Badge tone={alignmentBadgeTone(report.overallAlignment)}>
            {report.overallAlignment}
          </Badge>
          <span className="text-sm font-semibold tabular-nums text-[#0B1729]">
            {report.alignmentScore}% aligned
          </span>
        </div>
      </div>

      <p className="mt-2.5 text-sm leading-6 text-[#1E2F4D]">{report.summary}</p>
      <p className="mt-1 text-xs font-medium text-ink-mute">
        Fairness guarantee: Parent responses help guide family discussion and never overwrite student interests, abilities, or fit scores.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {report.discussionTopics.map((item) => (
          <div key={item.topic} className="rounded-xl border border-line bg-paper p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#0B1729]">{item.topic}</p>
              <Badge tone={alignmentBadgeTone(item.status)}>{item.status}</Badge>
            </div>
            <p className="mt-2 text-xs text-ink-soft">
              <strong className="text-[#0B1729]">Student:</strong> {item.studentView}
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              <strong className="text-[#0B1729]">Parent:</strong> {item.parentView}
            </p>
            <p className="mt-2 border-t border-line pt-2 text-xs leading-5 text-ink-mute">
              {item.guidance}
            </p>
          </div>
        ))}
      </div>

      {report.conversationPrompts.length ? (
        <div className="mt-4 rounded-xl border border-[#DCE6F5] bg-paper p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#52627C]">
            Recommended Family Conversation Prompts
          </p>
          <ul className="mt-2 space-y-1 text-xs leading-5 text-ink-soft">
            {report.conversationPrompts.map((prompt) => (
              <li key={prompt}>• {prompt}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

function StreamResults({ outcome, result }: { outcome: AssessmentOutcome; result: StreamAssessmentResult }) {
  const { results, savedReports } = useApp();
  const { profile, guidance } = result;
  const isClass10 = Boolean(guidance.isClass10StreamDiscovery);
  const c12 = guidance.class12Report;
  const [remoteParent12, setRemoteParent12] = useState<ParentAssessmentResult | null>(null);
  const handleRemoteParent = useCallback((parentResult: ParentAssessmentResult | null) => {
    setRemoteParent12(parentResult);
  }, []);

  const localParent12Result =
    profile.stage === "twelfth"
      ? findLatestParent12Outcome([...results, ...savedReports.map((r) => r.outcome)])
      : null;
  const effectiveParent12 = remoteParent12 ?? localParent12Result;
  const familyAlignment =
    profile.stage === "twelfth" && effectiveParent12
      ? buildFamilyAlignmentReport(result, effectiveParent12)
      : null;

  return (
    <div>
      <header className="border-b border-line pb-8">
        <p className="eyebrow">
          {profile.stageLabel}
          {profile.streamLabel ? ` · ${profile.streamLabel}` : ""}
        </p>
        <h1 className="mt-2 max-w-3xl text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
          {guidance.headline}
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-soft">{guidance.summary}</p>
        <ReportActionsBar outcome={outcome} />
      </header>

      <LegacyVersionBanner version={result.version} />

      {c12 ? (
        <div className="mt-8 space-y-10">
          <section className="rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#52627C]">
                  Report Confidence
                </span>
                <Badge tone={confidenceBadgeTone(c12.confidence.level)}>
                  {c12.confidence.level}
                </Badge>
              </div>
              <span className="text-xs text-ink-mute">
                Version {c12.questionBankVersion} · Eligibility separated from interest
              </span>
            </div>
            {c12.confidence.reasons.length ? (
              <p className="mt-2.5 text-sm leading-6 text-[#1E2F4D]">
                {c12.confidence.reasons.join(" ")}
              </p>
            ) : null}
            {c12.confidence.improvementTips.length ? (
              <ul className="mt-2 space-y-1 text-xs leading-5 text-[#52627C]">
                {c12.confidence.improvementTips.map((tip) => (
                  <li key={tip}>• {tip}</li>
                ))}
              </ul>
            ) : null}
          </section>

          <section>
            <SectionHeading
              eyebrow="Separated Profile Signals"
              title="Academic context, ability, interests & skills"
              description="Interests, board ability, and self-reported practical skills are evaluated separately so strong marks never trap you and interests never hide subject prerequisites."
            />
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="card-surface p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-mute">Stream & Maths</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1729]">{c12.profileSummary.streamLabel}</p>
                <p className="mt-0.5 text-xs text-ink-soft">{c12.profileSummary.mathsStatus}</p>
              </div>
              <div className="card-surface p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-mute">Board Marks Status</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1729]">{c12.profileSummary.marksSummary}</p>
                <p className="mt-0.5 text-xs text-ink-soft">Clarity: {c12.profileSummary.clarityLabel}</p>
              </div>
              <div className="card-surface p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-mute">Academic Ability vs Friction</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1729]">{c12.profileSummary.strongestAbility}</p>
                <p className="mt-0.5 text-xs text-ink-soft">Challenging: {c12.profileSummary.difficultArea}</p>
              </div>
              <div className="card-surface p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-mute">Genuine Interests</p>
                <p className="mt-1 text-xs leading-5 text-[#0B1729]">{c12.profileSummary.interests.join(" · ")}</p>
              </div>
              <div className="card-surface p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-mute">Practical Skills</p>
                <p className="mt-1 text-xs leading-5 text-[#0B1729]">{c12.profileSummary.skills.join(" · ")}</p>
              </div>
              <div className="card-surface p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-mute">Destination & Annual Budget</p>
                <p className="mt-1 text-sm font-semibold text-[#0B1729]">{c12.profileSummary.destinationLabel}</p>
                <p className="mt-0.5 text-xs text-ink-soft">{c12.profileSummary.budgetLabel}</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[#DCE6F5] bg-[#F5F9FF] p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1466E8]">
                Interest vs. Ability Insight
              </p>
              <p className="mt-1.5 text-sm leading-6 text-[#1E2F4D]">{c12.interestVsAbilityNote}</p>
            </div>
          </section>

          <section>
            <SectionHeading
              eyebrow="Undergraduate Recommendations"
              title="Primary fit, parallel options & safe backup"
              description="Each course is scored transparently out of 100 across interest, academic eligibility/ability, skills, goals/exams, and budget/destination feasibility. Courses missing mandatory subjects never rank here."
            />
            <div className="mt-6 space-y-5">
              {c12.courseRecommendations.map((courseRec) => (
                <article key={courseRec.id} className="card-surface p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={courseRec.tier === "Primary Fit" ? "positive" : courseRec.tier === "Parallel Option" ? "accent" : "neutral"}>
                          {courseRec.tier}
                        </Badge>
                        <Badge tone={eligibilityTone(courseRec.eligibilityStatus)}>
                          {courseRec.eligibilityStatus}
                        </Badge>
                      </div>
                      <h3 className="mt-2.5 text-lg sm:text-xl font-semibold text-[#0B1729]">
                        {courseRec.courseName}
                      </h3>
                      <p className="mt-1 text-xs text-ink-mute">
                        Degree family:{" "}
                        <Link
                          to={`/careers?degree=${encodeURIComponent(courseRec.degreeId)}`}
                          className="font-medium text-[#1466E8] hover:underline"
                        >
                          {courseRec.degreeName}
                        </Link>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl sm:text-3xl font-semibold tabular-nums leading-none text-[#0B1729]">
                        {courseRec.fitScore}%
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-ink-mute">Course Fit</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-ink-soft">{courseRec.whyFits}</p>

                  {courseRec.cautionNote ? (
                    <p className="mt-2.5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-xs leading-5 text-[#92400E]">
                      {courseRec.cautionNote}
                    </p>
                  ) : null}

                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    <ScoreBar label="Interest" points={courseRec.breakdown.interest} max={30} />
                    <ScoreBar label="Ability & Stream" points={courseRec.breakdown.ability} max={30} />
                    <ScoreBar label="Skills & Style" points={courseRec.breakdown.skills} max={15} />
                    <ScoreBar label="Goal & Exams" points={courseRec.breakdown.practical} max={15} />
                    <ScoreBar label="Feasibility" points={courseRec.breakdown.feasibility} max={10} />
                  </div>

                  <div className="mt-4 border-t border-line pt-3 text-xs text-ink-mute">
                    <span>
                      <strong className="text-[#0B1729]">Entrances:</strong>{" "}
                      {courseRec.requiredExams.join(", ") || "Merit-based admission"}
                    </span>
                  </div>

                  <Class12CourseCareers courseRec={courseRec} />
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading
              eyebrow="Subject & Stream Gate"
              title="Eligibility status across all 12 degree families"
              description="Based strictly on your Class 12 stream, Mathematics status, and board results. Always confirm exact institution cutoffs on official admission portals."
            />
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {c12.eligibilityMatrix.map((entry) => (
                <div key={entry.degreeId} className="card-surface flex flex-col justify-between p-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/careers?degree=${encodeURIComponent(entry.degreeId)}`}
                        className="text-sm font-semibold text-[#0B1729] hover:text-[#1466E8]"
                      >
                        {entry.degreeName}
                      </Link>
                      <Badge tone={eligibilityTone(entry.status)}>{entry.status}</Badge>
                    </div>
                    <p className="mt-2 text-xs font-medium text-ink-soft">{entry.prerequisiteSummary}</p>
                    <p className="mt-1 text-xs leading-5 text-ink-mute">{entry.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {c12.abroadBridge?.enabled ? (
            <section className="rounded-2xl border border-[#DCE6F5] bg-[#F5F9FF] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="eyebrow text-[#1466E8]">International Pathway</p>
                  <h3 className="mt-1 text-lg font-semibold text-[#0B1729]">
                    {c12.abroadBridge.headline}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-[#1E2F4D]">
                    {c12.abroadBridge.note}
                  </p>
                </div>
                <LinkButton to="/study-abroad" size="sm">
                  Explore Study Abroad
                </LinkButton>
              </div>
            </section>
          ) : null}
        </div>
      ) : null}

      {isClass10 && guidance.mathsGuidance ? (
        <section className="mt-8 rounded-2xl border border-[#DCE6F5] bg-[#F5F9FF] p-5 sm:p-6">
          <p className="eyebrow text-[#1466E8]">Maths vs Non-Maths Subject Clarity</p>
          <p className="mt-2 text-sm leading-6 text-[#1E2F4D]">{guidance.mathsGuidance}</p>
        </section>
      ) : null}

      {!c12 && guidance.mathsGuidance && !isClass10 ? (
        <section className="mt-8 rounded-2xl border border-[#DCE6F5] bg-[#F5F9FF] p-5 sm:p-6">
          <p className="eyebrow text-[#1466E8]">Mathematics Eligibility Note</p>
          <p className="mt-2 text-sm leading-6 text-[#1E2F4D]">{guidance.mathsGuidance}</p>
        </section>
      ) : null}

      {isClass10 && guidance.streamDirections?.length ? (
        <section className="mt-10">
          <SectionHeading
            eyebrow="Stream Discovery Comparison"
            title="Class 11–12 streams to compare"
            description="Class 10 focuses on stream and subject-combination discovery rather than premature job-role percentages."
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {guidance.streamDirections.map((streamOpt) => (
              <div key={streamOpt.streamId} className="card-surface p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#0B1729]">{streamOpt.streamName}</h3>
                  <Badge tone={streamOpt.fitLabel === "Primary Stream to Explore" ? "positive" : streamOpt.fitLabel === "Strong Alternative" ? "accent" : "neutral"}>
                    {streamOpt.fitLabel}
                  </Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{streamOpt.reason}</p>
                <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-ink-mute">
                  <strong className="text-[#0B1729]">Maths track:</strong> {streamOpt.mathsTrack}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {!c12 ? (
        <section className="mt-10">
          <SectionHeading
            eyebrow="Directions to check"
            title={isClass10 ? "Compatible degree families to preview" : "Recommended degree directions"}
          />
          <AppleSectionReveal className="mt-6 grid gap-4 md:grid-cols-3">
            {guidance.degreeDirections.map((direction) => (
              <InteractiveLinkCard
                key={direction.degreeId}
                to={`/careers?degree=${encodeURIComponent(direction.degreeId)}`}
                size="default"
                className="card-interactive group block p-5"
              >
                <p className="text-[15px] font-semibold text-[#0B1729] group-hover:text-[#1466E8]">
                  {direction.degreeName}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink-mute">{direction.reason}</p>
              </InteractiveLinkCard>
            ))}
          </AppleSectionReveal>
        </section>
      ) : null}

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-6">
          <p className="eyebrow">Exams to verify</p>
          {c12 ? (
            <ul className="mt-3 space-y-2.5 text-sm text-ink-soft">
              {c12.entranceChecklist.map((item) => (
                <li key={item.exam} className="rounded-lg border border-line bg-[#FAFBFD] px-3 py-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#0B1729]">{item.exam}</span>
                    <Badge tone={item.status === "Active / Planned" ? "positive" : "neutral"}>
                      {item.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-ink-mute">{item.relevanceNote}</p>
                </li>
              ))}
            </ul>
          ) : guidance.exams.length ? (
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {guidance.exams.map((exam) => (
                <li key={exam}>{exam}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-ink-mute">
              No exam list for this stream yet. Check official sources.
            </p>
          )}
          <p className="mt-4 text-xs text-ink-mute">
            Exam names are references. Always confirm official dates and eligibility on official portals.
          </p>
        </div>
        <div className="card-surface p-6">
          <p className="eyebrow">Next steps</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-soft">
            {guidance.nextSteps.map((step) => (
              <li key={step} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {step}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {familyAlignment ? <FamilyAlignmentCard report={familyAlignment} /> : null}
      {profile.stage === "twelfth" ? (
        <StudentParentInviteCard
          hasAlignmentAlready={Boolean(familyAlignment)}
          onRemoteParentOutcome={handleRemoteParent}
        />
      ) : null}

      <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
        <LinkButton to="/assessment" variant="secondary">
          {isClass10 ? "Retake Class 10 discovery" : "Try another stream"}
        </LinkButton>
        <LinkButton to="/mentor" variant="ghost">
          Talk to Human Mentor
        </LinkButton>
      </div>
    </div>
  );
}

function ParentResults({ outcome, result }: { outcome: AssessmentOutcome; result: ParentAssessmentResult }) {
  const { results, savedReports } = useApp();
  const { profile, guidance } = result;
  const [remoteStudent12, setRemoteStudent12] = useState<StreamAssessmentResult | null>(null);
  const handleRemoteStudent = useCallback((studentResult: StreamAssessmentResult | null) => {
    setRemoteStudent12(studentResult);
  }, []);
  const localStudent12Result =
    profile.parentSectionId === "in_12th"
      ? findLatestStudentClass12Outcome([...results, ...savedReports.map((r) => r.outcome)])
      : null;
  const effectiveStudent12 = remoteStudent12 ?? localStudent12Result;
  const familyAlignment =
    effectiveStudent12 ? buildFamilyAlignmentReport(effectiveStudent12, result) : null;

  return (
    <div>
      <header className="border-b border-line pb-8">
        <p className="eyebrow">
          {profile.stageLabel}
          {profile.parentSectionLabel ? ` · ${profile.parentSectionLabel}` : ""}
        </p>
        <h1 className="mt-2 max-w-3xl text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
          {guidance.headline}
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-soft">{guidance.summary}</p>
        <ReportActionsBar outcome={outcome} />
      </header>

      <LegacyVersionBanner version={result.version} />

      <AppleSectionReveal className="mt-10 grid gap-6 lg:grid-cols-3">
        <Panel title="Keep in view" items={guidance.focus} />
        <Panel title="Watch for" items={guidance.warningSigns} />
        <Panel title="Next steps" items={guidance.nextSteps} />
      </AppleSectionReveal>

      {familyAlignment ? <FamilyAlignmentCard report={familyAlignment} /> : null}
      {profile.parentSectionId === "in_12th" ? (
        <ParentClaimInviteCard
          hasLocalStudentOutcome={Boolean(localStudent12Result)}
          onRemoteStudentOutcome={handleRemoteStudent}
        />
      ) : null}

      <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
        <LinkButton to="/assessment" variant="secondary">
          Try another section
        </LinkButton>
        <LinkButton to="/mentor" variant="ghost">
          Talk to Human Mentor
        </LinkButton>
      </div>
    </div>
  );
}

export default function Results() {
  const [params] = useSearchParams();
  const { latest, savedReports, authLoading } = useApp();
  const reportId = params.get("reportId");
  const activeOutcome = reportId
    ? savedReports.find((r) => r.id === reportId)?.outcome ?? latest
    : latest;

  if (authLoading && !activeOutcome) {
    return <ResultsPageSkeleton statusPill="Syncing your assessment results…" />;
  }

  if (!activeOutcome) {
    return (
      <div className="container-content py-12">
        <EmptyState
          title="No result yet"
          description="Run the assessment first. It takes a few minutes and unlocks your personalized dashboard and career report."
          action={<LinkButton to="/assessment">Start the assessment</LinkButton>}
        />
      </div>
    );
  }

  return (
    <div className="container-content py-10 sm:py-14">
      {activeOutcome.kind === "degree" ? (
        <DegreeResults outcome={activeOutcome} result={activeOutcome.result} />
      ) : null}
      {activeOutcome.kind === "stream" ? (
        <StreamResults outcome={activeOutcome} result={activeOutcome.result} />
      ) : null}
      {activeOutcome.kind === "parent" ? (
        <ParentResults outcome={activeOutcome} result={activeOutcome.result} />
      ) : null}
    </div>
  );
}
