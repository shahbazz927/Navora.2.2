import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Bookmark, Check, ExternalLink, Scale, X } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { confidenceBadgeTone, matchCategoryPillClass } from "../../lib/matchCategory";
import { modalBackdropVariants, modalPanelVariants } from "../../lib/motion";
import { formatSalary, titleCase } from "../../lib/utils";
import { getDegree } from "../../services/questionBank";
import type { CareerRecommendation } from "../../types";
import { Badge } from "../ui";
import { getCareerThumbnail } from "./dashboardHelpers";

interface CareerReportModalProps {
  rec: CareerRecommendation | null;
  onClose: () => void;
  onOpenCompare?: (jobId: string) => void;
}

export function CareerReportModal({ rec, onClose, onOpenCompare }: CareerReportModalProps) {
  return (
    <AnimatePresence>
      {rec && (
        <CareerReportModalContent
          key={rec.job.id}
          rec={rec}
          onClose={onClose}
          onOpenCompare={onOpenCompare}
        />
      )}
    </AnimatePresence>
  );
}

function CareerReportModalContent({
  rec,
  onClose,
  onOpenCompare,
}: {
  rec: CareerRecommendation;
  onClose: () => void;
  onOpenCompare?: (jobId: string) => void;
}) {
  const { isSaved, saveCareer, removeCareer } = useApp();

  const saved = isSaved(rec.job.id);
  const degree = getDegree(rec.job.degree_id);
  const thumb = getCareerThumbnail(rec.job);

  const badgeClass = matchCategoryPillClass(rec.matchCategory);

  return (
    <motion.div
      variants={modalBackdropVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Career Report: ${rec.job.role}`}
    >
      <div
        className="fixed inset-0 bg-[#0B1729]/45 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        variants={modalPanelVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="relative z-10 my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DCE6F5] bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E8EFF8] bg-gradient-to-r from-[#EEF5FD] to-white p-6">
          <div className="flex items-center gap-4">
            <img
              src={thumb}
              alt={`${rec.job.role} career visual`}
              className="h-14 w-20 shrink-0 rounded-xl border border-[#DCE6F5] object-cover"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}>
                  {rec.matchCategory}
                </span>
                {rec.confidence ? (
                  <Badge tone={confidenceBadgeTone(rec.confidence)}>{rec.confidence}</Badge>
                ) : null}
                <span className="text-xs font-medium text-[#52627C]">
                  {rec.eligible ? "Open at your stage" : `Opens from ${titleCase(rec.job.min_year)}`}
                </span>
              </div>
              <h2 className="mt-1.5 text-[20px] sm:text-[22px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">{rec.job.role}</h2>
              <p className="text-xs text-[#52627C]">
                {degree?.name ?? rec.job.degree_id} · {rec.job.sector} · {formatSalary(rec.job.salary_lpa)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[24px] sm:text-[26px] font-semibold tabular-nums text-[#0B1729]">{rec.score}%</p>
              <p className="text-[11px] font-medium text-[#52627C]">Career Fit</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close career report"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#52627C] hover:text-[#0B1729]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6 text-sm">
          <div className="grid gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E2ECF9] bg-[#F8FAFE] p-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#64748B]">
                Education Eligibility
              </p>
              <p className="mt-1 text-xs font-bold text-[#0B1729]">{rec.educationEligibilityStatus}</p>
              <p className="mt-0.5 text-[11px] text-[#52627C]">{rec.eligibilityNote}</p>
            </div>
            <div className="rounded-xl border border-[#E2ECF9] bg-[#F8FAFE] p-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#64748B]">
                Job Readiness
              </p>
              <p className="mt-1 text-xs font-bold text-[#0B1729]">{rec.readinessStatus}</p>
              <p className="mt-0.5 text-[11px] text-[#52627C]">{rec.futurePotentialNote}</p>
            </div>
            <div className="rounded-xl border border-[#E2ECF9] bg-[#F8FAFE] p-3">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#64748B]">
                Before Applying
              </p>
              <p className="mt-1 text-xs font-medium text-[#334663]">
                {rec.missingQualifications.length
                  ? rec.missingQualifications.join(" · ")
                  : "Core stage and skill requirements met"}
              </p>
            </div>
          </div>

          {rec.matchCategory === "Skills to Develop" && rec.categoryReason ? (
            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-xs leading-5 text-[#92400E]">
              <strong className="font-semibold text-[#78350F]">Why “Skills to Develop”:</strong>{" "}
              {rec.categoryReason}
            </div>
          ) : null}

          <div className="rounded-2xl border border-[#E2ECF9] bg-[#F6FAFF] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1466E8]">
              Why This Career Matches You
            </p>
            <p className="mt-1.5 leading-6 text-[#0B1729]">{rec.whyMatches}</p>
            <p className="mt-1.5 text-xs leading-5 text-[#52627C]">
              <strong>Readiness &amp; Stage:</strong> {rec.readinessSummary}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {rec.contributions.map((c) => (
              <div key={c.key} className="rounded-xl border border-[#E8EFF8] bg-white p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#334663]">{c.label}</span>
                  <span className="font-semibold tabular-nums text-[#0B1729]">
                    {c.points} / {c.max}
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#EDF3FC]">
                  <div
                    className="h-full rounded-full bg-[#1466E8]"
                    style={{ width: `${Math.round((c.points / Math.max(1, c.max)) * 100)}%` }}
                  />
                </div>
                {c.detail ? (
                  <p className="mt-1.5 text-[11px] leading-4 text-[#64748B]">{c.detail}</p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E8EFF8] p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                Relevant Interests
              </p>
              <p className="mt-1.5 text-xs leading-5 text-[#1E2F4D]">
                {rec.relevantInterests.length ? rec.relevantInterests.join(", ") : "Aligned with your specialization"}
              </p>
            </div>
            <div className="rounded-xl border border-[#E8EFF8] p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                Your Strengths
              </p>
              <p className="mt-1.5 text-xs leading-5 text-[#1E2F4D]">
                {rec.strengths.length ? rec.strengths.join(" · ") : "Early exploration stage"}
              </p>
            </div>
            <div className="rounded-xl border border-[#E8EFF8] p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                Relevant Skills
              </p>
              <p className="mt-1.5 text-xs leading-5 text-[#1E2F4D]">
                {rec.relevantSkills.length ? rec.relevantSkills.join(", ") : "Core degree competencies"}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Skills That Need Improvement
            </p>
            {rec.skillsToDevelop.length ? (
              <div className="mt-2.5 space-y-2.5">
                {rec.skillsToDevelop.map((gap) => (
                  <div key={gap.skill} className="rounded-xl border border-[#E8EFF8] bg-[#FAFBFD] p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#0B1729]">{gap.skill}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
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
                    <p className="mt-1 text-xs text-[#52627C]">{gap.whyMatters}</p>
                    <p className="mt-1 text-xs font-medium text-[#1466E8]">
                      Action: {gap.recommendedAction}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-[#52627C]">All key role skills covered.</p>
            )}
          </div>

          {rec.nextSteps.length > 0 && (
            <div className="rounded-2xl border border-[#E2ECF9] bg-[#F8FAFE] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Recommended Next Steps
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-[#1E2F4D]">
                {rec.nextSteps.slice(0, 4).map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1466E8]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EFF8] bg-[#F8FAFE] px-6 py-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => (saved ? removeCareer(rec.job.id) : saveCareer(rec.job.id, rec.job.role))}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                saved
                  ? "border border-[#BBF7D0] bg-[#ECFDF5] text-[#15803D]"
                  : "bg-[#0B1729] text-white hover:bg-[#172B49]"
              }`}
            >
              {saved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
              {saved ? "Saved Role" : "Save Role"}
            </button>
            {onOpenCompare && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCompare(rec.job.id);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 py-2 text-xs font-semibold text-[#0B1729] hover:bg-[#F3F7FD]"
              >
                <Scale className="h-3.5 w-3.5" /> Compare
              </button>
            )}
          </div>

          <Link
            to={`/careers/${rec.job.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] hover:underline"
          >
            Open Role Library Page <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
