import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  MessageSquare,
  Scale,
  ShieldCheck,
  Trash2,
  UserCheck,
  Video,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { CONTACT_EMAIL } from "../../lib/contact";
import { confidenceBadgeTone, matchCategoryPillClass } from "../../lib/matchCategory";
import { formatDate, formatSalary, titleCase } from "../../lib/utils";
import { getDegree, getJob, questionBank } from "../../services/questionBank";
import type { CareerRecommendation, Job, SkillGapItem, StageId } from "../../types";
import { Badge } from "../ui";
import { AnimatePresence, motion } from "motion/react";
import { MentorBookingModal } from "../MentorBookingModal";
import { MentorRequestsSkeleton } from "../Skeletons";
import { APPLE_EASE, DURATIONS } from "../../lib/motion";
import {
  InteractiveButtonCard,
  InteractiveCard,
  InteractiveLinkCard,
} from "../InteractiveCard";
import { getCareerThumbnail } from "./dashboardHelpers";

export function MatchesSubView({
  onSelectCareer,
}: {
  onSelectCareer: (rec: CareerRecommendation) => void;
}) {
  const { latest, isSaved, saveCareer, removeCareer } = useApp();

  if (!latest) {
    return (
      <div className="rounded-2xl border border-[#E6EEF8] bg-white p-5 text-center shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-8">
        <h2 className="text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">No Career Matches Generated Yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#52627C]">
          Complete your stage-specific assessment to generate explainable career matches, fit scores, and stage suitability reports.
        </p>
        <Link
          to="/assessment"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1054C4]"
        >
          Take Assessment <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const isLegacy = (latest.result.version ?? 1) < 3;

  if (latest.kind === "degree") {
    const { ranked, futureRoles, confidence } = latest.result.recommendations;
    const list = ranked.length ? ranked : futureRoles;

    return (
      <div className="space-y-6">
        {isLegacy ? (
          <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-xs leading-5 text-[#92400E]">
            <strong className="font-semibold text-[#78350F]">Legacy Report (v{latest.result.version ?? 1}):</strong>{" "}
            Preserved under earlier scoring weights without recalculating.{" "}
            <Link to="/assessment" className="font-semibold underline">
              Run a new assessment
            </Link>{" "}
            for v3 Confidence indicators and updated weights.
          </div>
        ) : null}

        <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">
                  {ranked.length ? "Your Ranked Career Matches" : "Target Roles to Prepare Toward"}
                </h2>
                {confidence ? (
                  <Badge tone={confidenceBadgeTone(confidence.level)}>{confidence.level}</Badge>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-[#52627C]">
                {latest.result.profile.degreeName} · {latest.result.profile.course} ·{" "}
                {titleCase(latest.result.profile.yearStage ?? latest.result.profile.stage)}
              </p>
            </div>
            <Link
              to="/results"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F8FAFE] px-4 py-2 text-xs font-semibold text-[#1466E8] hover:bg-[#EAF2FE]"
            >
              View Full Results Page <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 divide-y divide-[#EEF3FA]">
            {list.map((rec) => {
              const degree = getDegree(rec.job.degree_id);
              const saved = isSaved(rec.job.id);
              return (
                <InteractiveCard
                  key={rec.job.id}
                  size="large"
                  className="flex flex-col gap-4 rounded-xl px-2 py-4 transition-[background-color,box-shadow] duration-200 hover:bg-[#FAFBFD] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={getCareerThumbnail(rec.job)}
                      alt={rec.job.role}
                      className="h-14 w-20 shrink-0 rounded-xl border border-[#E6EEF8] object-cover"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-semibold text-[#0B1729]">{rec.job.role}</h3>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${matchCategoryPillClass(rec.matchCategory)}`}
                        >
                          {rec.matchCategory}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            rec.eligible
                              ? "bg-[#ECFDF5] text-[#15803D]"
                              : "bg-[#F8FAFE] text-[#334663] border border-[#DCE6F5]"
                          }`}
                        >
                          {rec.eligible ? "Eligible Now" : `Future Target · From ${titleCase(rec.job.min_year)}`}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#52627C]">
                        {degree?.name} · {rec.job.sector} · {formatSalary(rec.job.salary_lpa)} · {rec.readinessStatus}
                      </p>
                      {rec.matchCategory === "Skills to Develop" && rec.categoryReason ? (
                        <p className="mt-1.5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1.5 text-[11.5px] leading-5 text-[#92400E]">
                          <strong>Why “Skills to Develop”:</strong> {rec.categoryReason}
                        </p>
                      ) : null}
                      <p className="mt-1.5 text-xs leading-5 text-[#334663]">{rec.whyMatches}</p>
                      <p className="mt-1 text-xs leading-5 text-[#52627C]">
                        {rec.readinessSummary}
                        {!rec.eligible && rec.futurePotentialNote ? ` ${rec.futurePotentialNote}` : ""}
                      </p>
                      {rec.missingQualifications.length > 0 && (
                        <p className="mt-1 text-[11.5px] font-medium text-[#334663]">
                          Before applying: {rec.missingQualifications.join(" · ")}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                    <div className="text-right">
                      <span className="text-xl font-bold tabular-nums text-[#0B1729]">
                        {rec.score}%
                      </span>
                      <span className="ml-1 text-xs text-[#52627C]">Career Fit</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          saved ? removeCareer(rec.job.id) : saveCareer(rec.job.id, rec.job.role)
                        }
                        className="rounded-full border border-[#DCE6F5] px-3 py-1.5 text-xs font-semibold text-[#334663] transition duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F5F8FE] active:scale-[0.97]"
                      >
                        {saved ? "Saved" : "Save"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectCareer(rec)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#1466E8] px-3.5 py-1.5 text-xs font-semibold text-white transition duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1054C4] active:scale-[0.97]"
                      >
                        Full Report <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </InteractiveCard>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (latest.kind === "stream") {
    const { guidance, profile } = latest.result;
    return (
      <div className="space-y-4">
        {isLegacy ? (
          <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-xs leading-5 text-[#92400E]">
            <strong className="font-semibold text-[#78350F]">Legacy Report (v{latest.result.version ?? 1}):</strong>{" "}
            Saved under an earlier version without recalculating.
          </div>
        ) : null}
        <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-[#0B1729]">{guidance.headline}</h2>
            <Link
              to="/results"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F8FAFE] px-4 py-2 text-xs font-semibold text-[#1466E8] hover:bg-[#EAF2FE]"
            >
              View Full Report <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-2 text-sm text-[#52627C]">{guidance.summary}</p>
          {guidance.isClass10StreamDiscovery && guidance.mathsGuidance ? (
            <div className="mt-4 rounded-xl border border-[#DCE6F5] bg-[#F5F9FF] p-3.5 text-xs leading-5 text-[#1E2F4D]">
              <strong className="font-semibold text-[#0B1729]">Maths vs Non-Maths Clarity:</strong>{" "}
              {guidance.mathsGuidance}
            </div>
          ) : null}
          {guidance.isClass10StreamDiscovery && guidance.streamDirections?.length ? (
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {guidance.streamDirections.map((dir) => (
                <div key={dir.streamId} className="rounded-xl border border-[#E6EEF8] bg-[#FAFBFD] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#0B1729]">{dir.streamName}</p>
                    <span className="rounded-full bg-[#EAF2FE] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1466E8]">
                      {dir.fitLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-5 text-[#52627C]">{dir.reason}</p>
                  <p className="mt-1.5 text-[11px] text-[#334663]">{dir.mathsTrack}</p>
                </div>
              ))}
            </div>
          ) : null}
          {guidance.class12Report?.courseRecommendations?.length ? (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {guidance.class12Report.courseRecommendations.map((courseRec) => (
                <InteractiveLinkCard
                  key={courseRec.id}
                  to={`/careers?degree=${courseRec.degreeId}`}
                  size="default"
                  className="group block rounded-xl border border-[#E6EEF8] bg-[#F8FAFE] p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#BFD5F5] hover:bg-[#F2F7FF] hover:shadow-card"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-[#EAF2FE] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1466E8]">
                      {courseRec.tier} · {courseRec.eligibilityStatus}
                    </span>
                    <span className="text-sm font-bold tabular-nums text-[#0B1729]">
                      {courseRec.fitScore}%
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#0B1729] group-hover:text-[#1466E8]">
                    {courseRec.courseName}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-[#52627C]">{courseRec.whyFits}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] group-hover:underline">
                    Explore {courseRec.degreeName} roles <ArrowRight className="h-3 w-3" />
                  </span>
                </InteractiveLinkCard>
              ))}
            </div>
          ) : (
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {guidance.degreeDirections.map((dir) => (
                <InteractiveLinkCard
                  key={dir.degreeId}
                  to={`/careers?degree=${dir.degreeId}`}
                  size="default"
                  className="group block rounded-xl border border-[#E6EEF8] bg-[#F8FAFE] p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#BFD5F5] hover:bg-[#F2F7FF] hover:shadow-card"
                >
                  <p className="text-sm font-semibold text-[#0B1729] group-hover:text-[#1466E8]">
                    {dir.degreeName}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-[#52627C]">{dir.reason}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] group-hover:underline">
                    Explore roles <ArrowRight className="h-3 w-3" />
                  </span>
                </InteractiveLinkCard>
              ))}
            </div>
          )}
          <div className="mt-5 text-xs text-[#52627C]">
            Stage: {profile.stageLabel}{profile.streamLabel ? ` · Stream: ${profile.streamLabel}` : ""}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
      <h2 className="text-xl font-bold text-[#0B1729]">{latest.result.guidance.headline}</h2>
      <p className="mt-2 text-sm text-[#52627C]">{latest.result.guidance.summary}</p>
      <div className="mt-4 space-y-2 text-sm text-[#1E2F4D]">
        {latest.result.guidance.nextSteps.map((s) => (
          <p key={s} className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1466E8]" />
            {s}
          </p>
        ))}
      </div>
    </div>
  );
}

export function RoadmapSubView() {
  const { latest, roadmapCompleted, toggleRoadmapStage } = useApp();
  const roadmap = latest?.result.roadmap;

  if (!latest || !roadmap) {
    return (
      <div className="rounded-2xl border border-[#E6EEF8] bg-white p-5 text-center shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-8">
        <h2 className="text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">Personalized Roadmap Locked</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#52627C]">
          Take your assessment first so NAVORA can tailor milestones and monthly actions to your current class or degree year.
        </p>
        <Link
          to="/assessment"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1054C4]"
        >
          Take Assessment <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            {roadmap.stageBadge && (
              <span className="inline-block rounded-full bg-[#EAF2FE] px-3 py-0.5 text-xs font-semibold text-[#1466E8]">
                {roadmap.stageBadge}
              </span>
            )}
            <h2 className="mt-2 text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">{roadmap.headline}</h2>
            <p className="mt-1 text-sm text-[#52627C]">{roadmap.summary}</p>
          </div>
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] hover:underline"
          >
            Open Full-Page View <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {roadmap.stageNodes.map((node, idx) => {
            const done =
              node.key === "complete_assessment" || roadmapCompleted.includes(node.key);
            return (
              <InteractiveButtonCard
                key={node.key}
                type="button"
                size="default"
                onClick={() => {
                  if (node.key !== "complete_assessment") toggleRoadmapStage(node.key);
                }}
                className={`rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-200 ${
                  done
                    ? "border-[#1466E8]/35 bg-[#F2F7FF] shadow-[0_4px_16px_-6px_rgba(20,102,232,0.12)]"
                    : "border-[#E6EEF8] bg-white hover:border-[#BFD5F5] hover:shadow-card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1466E8]">
                    Stage {idx + 1}
                  </span>
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 text-[#0B1729]" />
                  ) : (
                    <Circle className="h-4 w-4 text-[#94A3B8]" />
                  )}
                </div>
                <p className="mt-2 text-sm font-semibold text-[#0B1729]">{node.title}</p>
                <p className="mt-1 text-xs text-[#52627C]">{node.subtitle}</p>
                <p className="mt-2.5 text-xs leading-5 text-[#334663]">{node.stageGuidance}</p>
              </InteractiveButtonCard>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
        <h3 className="text-lg font-bold text-[#0B1729]">Month-by-Month Execution Plan</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {roadmap.months.map((m) => (
            <div key={m.month} className="rounded-xl border border-[#E6EEF8] bg-[#FAFBFD] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1466E8]">Month {m.month}</span>
                <span className="text-xs font-medium text-[#52627C]">{m.focus}</span>
              </div>
              <h4 className="mt-1 text-sm font-semibold text-[#0B1729]">{m.title}</h4>
              <ul className="mt-2 space-y-1 text-xs leading-5 text-[#334663]">
                {m.actions.map((act) => (
                  <li key={act}>• {act}</li>
                ))}
              </ul>
              <p className="mt-2 border-t border-[#E6EEF8] pt-2 text-[11px] text-[#52627C]">
                <strong>Outcome proof:</strong> {m.evidence}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkillGapsSubView({ gaps }: { gaps: SkillGapItem[] }) {
  if (!gaps.length) {
    return (
      <div className="rounded-2xl border border-[#E6EEF8] bg-white p-5 text-center shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-8">
        <h2 className="text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">No Skill Gaps Computed Yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#52627C]">
          Skill gaps are derived directly from your assessment skills and top matched career requirements.
        </p>
        <Link
          to="/assessment"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1054C4]"
        >
          Take Assessment <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
      <h2 className="text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">Priority Skill Gaps</h2>
      <p className="mt-1 text-xs text-[#52627C]">
        Synced directly from the requirements of your matched career roles.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {gaps.map((gap) => (
          <InteractiveCard
            key={gap.skill}
            size="default"
            className="rounded-2xl border border-[#E6EEF8] bg-[#FAFBFD] p-5 transition-[border-color,box-shadow] duration-200 hover:border-[#BFD5F5] hover:shadow-card"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[15px] font-bold text-[#0B1729]">{gap.skill}</h3>
                {gap.relatedRoles.length > 0 && (
                  <p className="mt-0.5 text-[11px] text-[#52627C]">
                    Required for: {gap.relatedRoles.slice(0, 3).join(", ")}
                  </p>
                )}
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  gap.priority === "High Priority"
                    ? "bg-red-50 text-red-700"
                    : gap.priority === "Medium Priority"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-slate-100 text-slate-600"
                }`}
              >
                {gap.priority}
              </span>
            </div>

            <div className="mt-3 space-y-2 text-xs leading-5 text-[#334663]">
              <p>
                <strong className="text-[#0B1729]">Current skill gap:</strong> {gap.currentGap}
              </p>
              <p>
                <strong className="text-[#0B1729]">Why it matters:</strong> {gap.whyMatters}
              </p>
              <p className="rounded-xl bg-[#EAF2FE]/70 px-3 py-2 font-medium text-[#1466E8]">
                Recommended action: {gap.recommendedAction}
              </p>
            </div>
          </InteractiveCard>
        ))}
      </div>
    </div>
  );
}

export function CompareSubView({ initialJobId }: { initialJobId?: string | null }) {
  const { saved, latest } = useApp();

  const defaultIds = useMemo(() => {
    const candidates: string[] = [];
    if (initialJobId) candidates.push(initialJobId);
    for (const s of saved) {
      if (!candidates.includes(s.jobId)) candidates.push(s.jobId);
    }
    if (latest?.kind === "degree") {
      const list = latest.result.recommendations.ranked.length
        ? latest.result.recommendations.ranked
        : latest.result.recommendations.futureRoles;
      for (const r of list) {
        if (!candidates.includes(r.job.id)) candidates.push(r.job.id);
      }
    }
    for (const j of questionBank.jobLibrary.slice(0, 5)) {
      if (!candidates.includes(j.id)) candidates.push(j.id);
    }
    return candidates.slice(0, 3);
  }, [initialJobId, saved, latest]);

  const [selectedIds, setSelectedIds] = useState<string[]>(defaultIds);
  const [manualOverride, setManualOverride] = useState(false);
  const latestResultId = latest?.result.id;

  useEffect(() => {
    setManualOverride(false);
  }, [latestResultId]);

  useEffect(() => {
    if (initialJobId) {
      setSelectedIds((prev) => {
        if (prev.includes(initialJobId)) return prev;
        return [initialJobId, prev[0] ?? defaultIds[1], prev[1] ?? defaultIds[2]].filter(Boolean);
      });
      return;
    }
    if (!manualOverride) {
      setSelectedIds(defaultIds);
    }
  }, [initialJobId, defaultIds, manualOverride]);

  const jobs = selectedIds.map((id) => getJob(id)).filter((j): j is Job => Boolean(j));

  function updateSlot(slotIdx: number, jobId: string) {
    setManualOverride(true);
    setSelectedIds((prev) => {
      const next = [...prev];
      next[slotIdx] = jobId;
      return next;
    });
  }

  return (
    <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">Compare Career Options</h2>
          <p className="mt-1 text-xs text-[#52627C]">
            Select any two or three roles from the source job library to compare side by side.
          </p>
        </div>
        <Link
          to={`/compare?ids=${selectedIds.join(",")}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] px-4 py-2 text-xs font-semibold text-[#1466E8] hover:bg-[#EAF2FE]"
        >
          <Scale className="h-3.5 w-3.5" /> Open Full Comparison Page
        </Link>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((slot) => (
          <label key={slot} className="block">
            <span className="mb-1 block text-xs font-semibold text-[#52627C]">
              Option {slot + 1}
            </span>
            <select
              className="field"
              value={selectedIds[slot] ?? ""}
              onChange={(e) => updateSlot(slot, e.target.value)}
            >
              {questionBank.jobLibrary.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.role} ({getDegree(j.degree_id)?.name})
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      {jobs.length >= 2 && (
        <div className="-mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <p className="mb-2 text-[11px] text-[#64748B] sm:hidden">Swipe sideways to see all columns.</p>
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6EEF8]">
                <th className="w-36 py-3 pr-4 text-xs font-semibold uppercase text-[#64748B]">
                  Attribute
                </th>
                {jobs.map((job) => (
                  <th key={job.id} className="py-3 pr-4 font-bold text-[#0B1729]">
                    <Link to={`/careers/${job.id}`} className="hover:text-[#1466E8]">
                      {job.role}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF3FA] text-xs">
              <tr>
                <td className="py-3 pr-4 font-semibold text-[#52627C]">Degree</td>
                {jobs.map((j) => (
                  <td key={j.id} className="py-3 pr-4 text-[#0B1729]">
                    {getDegree(j.degree_id)?.name}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-[#52627C]">Sector</td>
                {jobs.map((j) => (
                  <td key={j.id} className="py-3 pr-4 text-[#334663]">
                    {j.sector}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-[#52627C]">Salary Range</td>
                {jobs.map((j) => (
                  <td key={j.id} className="py-3 pr-4 font-semibold tabular-nums text-[#0B1729]">
                    {formatSalary(j.salary_lpa)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-[#52627C]">Earliest Stage</td>
                {jobs.map((j) => (
                  <td key={j.id} className="py-3 pr-4 text-[#334663]">
                    {titleCase(j.min_year)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-[#52627C]">Specializations</td>
                {jobs.map((j) => (
                  <td key={j.id} className="py-3 pr-4 text-[#334663]">
                    {j.spec_tags.join(", ")}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-[#52627C]">Career Goals</td>
                {jobs.map((j) => (
                  <td key={j.id} className="py-3 pr-4 text-[#334663]">
                    {j.goal_tags.join(", ")}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function SavedSubView() {
  const { saved, savedReports, removeCareer, removeReport } = useApp();

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[19px] sm:text-[21px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">Saved Assessment Reports</h2>
            <p className="text-xs text-[#52627C]">Snapshots saved using Save Report.</p>
          </div>
          <span className="rounded-full bg-[#EAF2FE] px-2.5 py-0.5 text-xs font-semibold text-[#1466E8]">
            {savedReports.length}
          </span>
        </div>

        {savedReports.length === 0 ? (
          <p className="mt-4 text-xs text-[#52627C]">
            No reports saved yet. Complete an assessment and click Save Report in Quick Actions.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#EEF3FA]">
            {savedReports.map((rep) => (
              <div key={rep.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-semibold text-[#0B1729]">{rep.title}</p>
                  <p className="text-xs text-[#52627C]">
                    {rep.stageLabel} · {rep.subtitle} · Saved {formatDate(rep.savedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/results?reportId=${encodeURIComponent(rep.id)}`}
                    className="rounded-full border border-[#DCE6F5] px-3 py-1.5 text-xs font-semibold text-[#1466E8] hover:bg-[#EAF2FE]"
                  >
                    Open Report
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeReport(rep.id)}
                    aria-label="Remove saved report"
                    className="rounded-full p-1.5 text-[#64748B] hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[19px] sm:text-[21px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">Saved Career Roles</h2>
            <p className="text-xs text-[#52627C]">Shortlisted career paths from your matches.</p>
          </div>
          <span className="rounded-full bg-[#EAF2FE] px-2.5 py-0.5 text-xs font-semibold text-[#1466E8]">
            {saved.length}
          </span>
        </div>

        {saved.length === 0 ? (
          <p className="mt-4 text-xs text-[#52627C]">
            No roles saved yet. Open any Career Match and click Save Role.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#EEF3FA]">
            {saved.map((item) => {
              const job = getJob(item.jobId);
              return (
                <div key={item.jobId} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <Bookmark className="h-4 w-4 text-[#1466E8]" />
                    <div>
                      <Link
                        to={`/careers/${item.jobId}`}
                        className="text-sm font-semibold text-[#0B1729] hover:text-[#1466E8]"
                      >
                        {job?.role ?? item.role}
                      </Link>
                      <p className="text-xs text-[#52627C]">
                        {job ? `${job.sector} · ${formatSalary(job.salary_lpa)}` : "Role record"}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCareer(item.jobId)}
                    className="rounded-full border border-[#DCE6F5] px-3 py-1 text-xs font-medium text-[#52627C] hover:border-red-200 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function CareerMentorSubView() {
  const { user, authLoading, latest, mentorRequests, addMentorRequest } = useApp();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingMounted, setBookingMounted] = useState(false);
  const [name, setName] = useState(user.isGuest ? "" : user.name);
  const [contact, setContact] = useState(user.email || "");
  const [topic, setTopic] = useState("Career Matches & Roadmap Review");
  const [question, setQuestion] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{ persistedToDb: boolean } | null>(null);

  useEffect(() => {
    setName(user.isGuest ? "" : user.name);
    setContact(user.email || "");
  }, [user.id, user.isGuest, user.name, user.email]);

  const handleQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !question.trim()) return;
    const cleanContact = contact.trim();
    const digits = cleanContact.replace(/\D/g, "");
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact) || (digits.length >= 7 && digits.length <= 15);
    if (!valid) {
      setErrorMsg("Enter a valid email address or 7–15 digit WhatsApp number.");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    const res = await addMentorRequest({
      type: "question",
      name: name.trim(),
      contact: cleanContact,
      stage: latest?.result.profile.stageLabel ?? "General",
      topic,
      question: question.trim(),
      mentorName: "NAVORA Human Career Counsellor",
      status: "Submitted",
    });
    setSubmitting(false);

    if (!res.ok) {
      setErrorMsg(res.error ?? "Unable to save mentor request right now.");
      return;
    }
    setQuestion("");
    setSubmittedInfo({ persistedToDb: res.persistedToDb });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2FE] px-3 py-1 text-xs font-semibold text-[#1466E8]">
              <UserCheck className="h-3.5 w-3.5" /> Real Human Career Mentor Service
            </span>
            <h2 className="mt-2.5 text-xl font-bold text-[#0B1729]">
              Talk to a Human Career Counsellor
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#52627C]">
              Book a free 15-minute 1-on-1 video call with a dedicated NAVORA mentor, or submit your dilemma for human counselor feedback. No automated chatbots.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setBookingMounted(true);
              setBookingOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-5 py-2.5 text-xs font-semibold text-white transition duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1054C4] active:scale-[0.97]"
          >
            <Video className="h-4 w-4" /> Book Free 15-Min Call
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <form onSubmit={(e) => void handleQuestion(e)} className="space-y-3 rounded-2xl border border-[#E6EEF8] bg-[#FAFBFD] p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B1729]">
              <MessageSquare className="h-4 w-4 text-[#1466E8]" /> Send a Question to a Mentor
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                className="field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
              />
              <input
                type="text"
                required
                className="field"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Email or WhatsApp number"
              />
            </div>
            <select className="field" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="Career Matches & Roadmap Review">Career Matches &amp; Roadmap Review</option>
              <option value="College & Stream Decision">College &amp; Stream Decision</option>
              <option value="Internship & Skill Gaps">Internship &amp; Skill Gaps</option>
              <option value="Parent Discussion Support">Parent Discussion Support</option>
            </select>
            <textarea
              required
              rows={3}
              className="field min-h-[92px]"
              value={question}
              onChange={(e) => {
                setQuestion(e.target.value);
                setSubmittedInfo(null);
              }}
              placeholder="Write your question for our career counsellor..."
            />
            <AnimatePresence mode="wait">
              {errorMsg ? (
                <motion.p
                  key="error"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: DURATIONS.micro, ease: APPLE_EASE }}
                  className="text-xs font-medium text-red-700"
                >
                  {errorMsg}
                </motion.p>
              ) : null}
              {submittedInfo ? (
                <motion.p
                  key="submitted"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: DURATIONS.micro, ease: APPLE_EASE }}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#15803D]"
                >
                  <Check className="h-4 w-4" />
                  {submittedInfo.persistedToDb
                    ? "Saved to your account for human mentor review."
                    : `Recorded locally. Email ${CONTACT_EMAIL} directly for follow-up if using local mode.`}
                </motion.p>
              ) : null}
            </AnimatePresence>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-[#1466E8] px-5 py-2.5 text-xs font-semibold text-white transition duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1054C4] active:scale-[0.97] disabled:opacity-60"
            >
              {submitting ? "Submitting…" : "Submit Mentor Request"}
            </button>
          </form>

          <div className="rounded-2xl border border-[#E6EEF8] bg-white p-5">
            <h3 className="text-sm font-bold text-[#0B1729]">
              Your Mentor Sessions ({mentorRequests.length})
            </h3>
            {authLoading && mentorRequests.length === 0 ? (
              <MentorRequestsSkeleton />
            ) : mentorRequests.length === 0 ? (
              <p className="mt-3 text-xs text-[#52627C]">
                No sessions booked yet. Schedule your free 15-minute call above.
              </p>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {mentorRequests.slice(0, 4).map((req) => (
                  <li key={req.id}>
                    <InteractiveCard
                      size="default"
                      className="rounded-xl border border-[#E6EEF8] bg-[#F8FAFE] p-3 text-xs transition-[border-color,box-shadow] duration-200 hover:border-[#BFD5F5] hover:shadow-xs"
                    >
                      <div className="flex items-center justify-between font-semibold text-[#0B1729]">
                        <span>{req.type === "call" ? "1-on-1 Call" : "Mentor Review"}</span>
                        <span className="text-[#1466E8]">{req.status}</span>
                      </div>
                      <p className="mt-0.5 text-[#334663]">{req.topic}</p>
                      {req.slot && (
                        <p className="mt-1 flex items-center gap-1 text-[#52627C]">
                          <Clock className="h-3 w-3" /> {req.slot}
                        </p>
                      )}
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-[#8092AB]">
                        <Calendar className="h-3 w-3" /> {formatDate(req.createdAt)}
                      </p>
                    </InteractiveCard>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {bookingMounted ? (
        <MentorBookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      ) : null}
    </div>
  );
}

export function SettingsSubView({ onOpenAuth }: { onOpenAuth: () => void }) {
  const { user, persistenceMode, updateProfile, signOut, clearResults } = useApp();
  const [name, setName] = useState(user.isGuest ? "" : user.name);
  const [countryCode, setCountryCode] = useState(user.countryCode ?? "+91");
  const [mobile, setMobile] = useState(user.mobile ?? "");
  const [role, setRole] = useState<"student" | "parent">(
    user.role === "parent" ? "parent" : "student",
  );
  const [stagePreference, setStagePreference] = useState<StageId>(
    user.stagePreference ?? "graduation",
  );
  const [savedNotice, setSavedNotice] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setName(user.isGuest ? "" : user.name);
    setCountryCode(user.countryCode ?? "+91");
    setMobile(user.mobile ?? "");
    setRole(user.role === "parent" ? "parent" : "student");
    setStagePreference(user.stagePreference ?? "graduation");
  }, [user.id, user.isGuest, user.name, user.mobile, user.countryCode, user.role, user.stagePreference]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const trimmedMobile = mobile.replace(/\D/g, "");
    if (trimmedMobile && (trimmedMobile.length < 7 || trimmedMobile.length > 15)) {
      setSavedNotice({ ok: false, text: "Please enter a valid 7 to 15 digit mobile number." });
      return;
    }
    const res = await updateProfile({
      name: name || user.name,
      mobile: trimmedMobile,
      countryCode,
      role,
      stagePreference,
    });
    if (res.ok) setSavedNotice({ ok: true, text: "Profile preferences updated." });
    else setSavedNotice({ ok: false, text: res.error ?? "Could not save profile." });
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
        <h2 className="text-xl font-bold text-[#0B1729]">Account &amp; Profile Settings</h2>
        <p className="mt-1 text-xs text-[#52627C]">
          Manage how NAVORA personalizes your career guidance and stores your data.
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#DCE6F5] bg-[#F5F9FF] p-3.5 text-xs text-[#334663]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1466E8]" />
          <div>
            <p className="font-semibold text-[#0B1729]">
              {persistenceMode === "supabase"
                ? "Connected to Supabase Auth & Database"
                : "Supabase Configuration Required"}
            </p>
            <p className="mt-0.5 text-[#52627C]">
              {user.isGuest
                ? "Sign in or create an account to save your career results, mobile profile, and roadmap progress under your name."
                : `Signed in as ${user.name}${user.email ? ` (${user.email})` : ""}${user.mobile ? ` · ${user.countryCode ?? "+91"} ${user.mobile}` : ""}. Data is strictly scoped to your user ID.`}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-[#334663]">Full Name</span>
            <input
              type="text"
              className="field"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSavedNotice(null);
              }}
              placeholder={user.isGuest ? "Sign in to set custom profile name" : "Your full name"}
              disabled={user.isGuest}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-[#334663]">Profile Type</span>
            <select
              className="field"
              value={role}
              onChange={(e) => {
                setRole(e.target.value as "student" | "parent");
                setSavedNotice(null);
              }}
              disabled={user.isGuest}
            >
              <option value="student">Student</option>
              <option value="parent">Parent</option>
            </select>
          </label>
          <div>
            <span className="mb-1 block text-xs font-semibold text-[#334663]">Mobile Number</span>
            <div className="flex gap-2">
              <select
                aria-label="Country code"
                className="field w-24 shrink-0"
                value={countryCode}
                onChange={(e) => {
                  setCountryCode(e.target.value);
                  setSavedNotice(null);
                }}
                disabled={user.isGuest}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+971">+971</option>
                <option value="+65">+65</option>
                <option value="+61">+61</option>
              </select>
              <input
                type="tel"
                inputMode="numeric"
                className="field flex-1"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  setSavedNotice(null);
                }}
                placeholder="9876543210"
                disabled={user.isGuest}
              />
            </div>
          </div>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-[#334663]">
              Default Education Stage
            </span>
            <select
              className="field"
              value={stagePreference}
              onChange={(e) => {
                setStagePreference(e.target.value as StageId);
                setSavedNotice(null);
              }}
            >
              {questionBank.stages.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>

          <AnimatePresence>
            {savedNotice ? (
              <motion.p
                key={savedNotice.text}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: DURATIONS.micro, ease: APPLE_EASE }}
                className={`sm:col-span-2 text-xs font-semibold ${
                  savedNotice.ok ? "text-[#15803D]" : "text-red-700"
                }`}
              >
                {savedNotice.text}
              </motion.p>
            ) : null}
          </AnimatePresence>

          <div className="flex flex-wrap gap-3 sm:col-span-2">
            {!user.isGuest ? (
              <button
                type="submit"
                className="rounded-full bg-[#1466E8] px-5 py-2.5 text-xs font-semibold text-white transition duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1054C4] active:scale-[0.97]"
              >
                Save Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="rounded-full bg-[#1466E8] px-5 py-2.5 text-xs font-semibold text-white transition duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1054C4] active:scale-[0.97]"
              >
                Sign In / Create Account
              </button>
            )}

            {!user.isGuest && (
              <button
                type="button"
                onClick={() => void signOut()}
                className="rounded-full border border-[#DCE6F5] px-5 py-2.5 text-xs font-semibold text-[#334663] transition duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F5F8FE] active:scale-[0.97]"
              >
                Sign Out
              </button>
            )}

            <button
              type="button"
              onClick={clearResults}
              className="rounded-full border border-red-200 px-5 py-2.5 text-xs font-semibold text-red-700 transition duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-red-50 active:scale-[0.97]"
            >
              Clear Assessment History
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
