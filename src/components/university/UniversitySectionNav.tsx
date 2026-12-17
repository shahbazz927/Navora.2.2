import { cn } from "../../lib/utils";
import { UNIVERSITY_SECTION_ANCHORS } from "../../lib/universityProfileResolver";
import type { UniversitySectionVerificationStatus } from "../../data/studyAbroad";

interface UniversitySectionNavProps {
  sectionStatuses: Record<string, UniversitySectionVerificationStatus>;
}

export function UniversitySectionNav({ sectionStatuses }: UniversitySectionNavProps) {
  return (
    <>
      {/* Compact single-row horizontal mobile rail respecting <=15% viewport height cap */}
      <nav
        aria-label="University dossier sections"
        className="lg:hidden sticky top-16 z-20 -mx-5 sm:-mx-8 border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)]/90 px-5 sm:px-8 py-2.5 backdrop-blur-md"
      >
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {UNIVERSITY_SECTION_ANCHORS.map((sec) => {
            const status = sectionStatuses[sec.id];
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={cn(
                  "shrink-0 rounded-control border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap",
                  status === "verified"
                    ? "border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)] hover:border-[var(--color-accent-primary)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
                )}
              >
                <span className="tabular-nums text-[var(--color-accent-primary)] mr-1">{sec.number}</span>
                {sec.shortLabel}
              </a>
            );
          })}
        </div>
      </nav>

      {/* Desktop persistent jump index (placed inside left rail alongside sidebar cards) */}
      <nav
        aria-label="Section index"
        className="hidden lg:block card-surface p-5"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
          Dossier Index · 15 Sections
        </p>
        <ol className="mt-3 space-y-1">
          {UNIVERSITY_SECTION_ANCHORS.map((sec) => {
            const status = sectionStatuses[sec.id];
            return (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="group flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors hover:bg-[var(--color-bg-subtle)]"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="tabular-nums text-[11px] font-semibold text-[var(--color-accent-primary)]">
                      {sec.number}
                    </span>
                    <span className="truncate font-medium text-[var(--color-text-brand)] group-hover:text-[var(--color-text-primary)]">
                      {sec.label}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-medium shrink-0",
                      status === "verified"
                        ? "text-positive"
                        : status === "partial"
                          ? "text-caution"
                          : "text-[var(--color-text-secondary)]",
                    )}
                  >
                    {status === "verified" ? "Verified" : status === "partial" ? "Country" : "Pending"}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
