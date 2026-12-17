import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AppleSectionReveal } from "../components/AppleTextReveal";
import { Badge, Button, EmptyState, LinkButton } from "../components/ui";
import { UndoToast } from "../components/UndoToast";
import { useApp } from "../context/AppContext";
import { formatDate, formatSalary } from "../lib/utils";
import { getJob } from "../services/questionBank";
import type { SavedCareer } from "../types";

export default function Saved() {
  const { saved, savedReports, removeCareer, restoreCareer, removeReport } = useApp();
  const [undo, setUndo] = useState<SavedCareer | null>(null);

  const remove = (entry: SavedCareer) => {
    removeCareer(entry.jobId);
    setUndo(entry);
  };

  if (!saved.length && !savedReports.length) {
    return (
      <>
        <div className="container-content py-12">
          <EmptyState
            title="Nothing saved yet"
            description="Save a career role or full assessment report from your Results or Dashboard to keep it here."
            action={<LinkButton to="/assessment">Start the assessment</LinkButton>}
          />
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
      </>
    );
  }

  return (
    <div className="container-content py-10 sm:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-ink-mute hover:text-ink mb-4"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Dashboard
      </Link>
      <header className="border-b border-line pb-8">
        <p className="eyebrow">Saved items</p>
        <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
          Shortlisted roles &amp; saved reports
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-mute">
          Items you chose to keep from your assessments and career library.
        </p>
      </header>

      {savedReports.length > 0 && (
        <AppleSectionReveal className="mt-8">
          <h2 className="text-lg font-semibold text-[#0B1729]">Saved Assessment Reports</h2>
          <div className="mt-3 divide-y divide-line border-y border-line">
            {savedReports.map((report) => (
              <div key={report.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/results?reportId=${encodeURIComponent(report.id)}`}
                      className="text-[15px] font-medium hover:text-accent-strong"
                    >
                      {report.title}
                    </Link>
                    <Badge tone="accent">{report.stageLabel}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-ink-mute">
                    {report.subtitle} · Saved {formatDate(report.savedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <LinkButton to="/dashboard" variant="ghost" size="sm">
                    Open in Dashboard
                  </LinkButton>
                  <Button variant="secondary" size="sm" onClick={() => removeReport(report.id)}>
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </AppleSectionReveal>
      )}

      {saved.length > 0 && (
        <AppleSectionReveal className="mt-8">
          <h2 className="text-lg font-semibold text-[#0B1729]">Saved Career Roles</h2>
          <div className="mt-3 divide-y divide-line border-y border-line">
            {saved.map((entry) => {
              const job = getJob(entry.jobId);
              return (
                <div
                  key={entry.jobId}
                  className="flex flex-wrap items-center justify-between gap-4 py-5"
                >
                  <div>
                    <Link
                      to={`/careers/${entry.jobId}`}
                      className="text-[15px] font-medium hover:text-accent-strong"
                    >
                      {job?.role ?? entry.role}
                    </Link>
                    <p className="mt-0.5 text-xs text-ink-mute">
                      {job ? `${job.sector} · ${formatSalary(job.salary_lpa)}` : "Role details unavailable"}
                      {" · "}
                      Saved {formatDate(entry.savedAt)}
                    </p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => remove(entry)}>
                    Remove
                  </Button>
                </div>
              );
            })}
          </div>
        </AppleSectionReveal>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        <LinkButton to="/dashboard" variant="primary">
          Open Career Dashboard
        </LinkButton>
        <LinkButton to="/results" variant="secondary">
          Back to results
        </LinkButton>
        {saved.length >= 2 ? (
          <LinkButton
            to={`/compare?ids=${saved.map((entry) => entry.jobId).slice(0, 3).join(",")}`}
            variant="ghost"
          >
            Compare saved roles
          </LinkButton>
        ) : null}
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
