import { AlertCircle, CheckCircle2, Clock } from "lucide-react";
import type { UniversityVerificationState } from "../../data/studyAbroad";
import { cn } from "../../lib/utils";

interface VerificationBadgeProps {
  state: UniversityVerificationState;
  lastVerified: string;
  verifiedSectionCount?: number;
  totalSectionCount?: number;
  compact?: boolean;
  className?: string;
}

export function VerificationBadge({
  state,
  lastVerified,
  verifiedSectionCount,
  totalSectionCount = 15,
  compact = false,
  className,
}: VerificationBadgeProps) {
  if (state === "verified-complete") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 text-xs font-medium text-positive",
          className,
        )}
      >
        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {compact
            ? `Verified · ${lastVerified}`
            : `Verified institutional profile (${verifiedSectionCount ?? totalSectionCount}/${totalSectionCount} sections) · Checked ${lastVerified}`}
        </span>
      </span>
    );
  }

  if (state === "automated-verified") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-primary)]",
          className,
        )}
      >
        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {compact
            ? `Official sources · ${verifiedSectionCount ?? 1}/${totalSectionCount}`
            : `Official portals & registries checked (${verifiedSectionCount ?? 1}/${totalSectionCount} sections populated) · Checked ${lastVerified}`}
        </span>
      </span>
    );
  }

  if (state === "legacy-verified") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 text-xs font-medium text-caution",
          className,
        )}
      >
        <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {compact
            ? `Partial record · ${lastVerified}`
            : `Partial institutional profile (${verifiedSectionCount ?? 1}/${totalSectionCount} sections verified · ${lastVerified})`}
        </span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)]",
        className,
      )}
    >
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        {compact
          ? "Directory listing · Pending research"
          : `Directory base record verified (${verifiedSectionCount ?? 1}/${totalSectionCount} sections) · Institutional research pending`}
      </span>
    </span>
  );
}
