import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { APPLE_EASE } from "../lib/motion";
import { cn } from "../lib/utils";

export function ShimmerBlock({
  className,
  subtle = false,
}: {
  className?: string;
  subtle?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(subtle ? "skeleton-shimmer-subtle" : "skeleton-shimmer", "rounded-xl", className)}
    />
  );
}

export function ShimmerLine({
  className,
  subtle = false,
}: {
  className?: string;
  subtle?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(subtle ? "skeleton-shimmer-subtle" : "skeleton-shimmer", "h-3.5 rounded-full", className)}
    />
  );
}

export function ShimmerCircle({
  className,
  subtle = false,
}: {
  className?: string;
  subtle?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(subtle ? "skeleton-shimmer-subtle" : "skeleton-shimmer", "rounded-full", className)}
    />
  );
}

function SkeletonRegion({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-busy="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18, ease: APPLE_EASE }}
      className={className}
    >
      <span className="sr-only">{label}</span>
      {children}
    </motion.div>
  );
}

export function DashboardSkeleton({ statusPill }: { statusPill?: string }) {
  return (
    <SkeletonRegion
      label={statusPill ?? "Loading Career Dashboard…"}
      className="flex min-h-screen bg-[#F5F8FD] text-[#0B1729]"
    >
      {/* Desktop Sidebar Skeleton */}
      <aside className="hidden w-[244px] shrink-0 border-r border-[#E6EEF8] bg-white px-4 py-5 lg:block">
        <div className="flex items-center gap-2.5 px-2.5 py-1.5">
          <ShimmerBlock className="h-7 w-7 rounded-lg" />
          <ShimmerLine className="h-5 w-24" />
        </div>

        <div className="mt-7 space-y-2">
          {["w-24", "w-28", "w-20", "w-24", "w-20", "w-28", "w-28", "w-20"].map((widthClass, idx) => (
            <div key={idx} className="flex items-center gap-3 rounded-xl px-3 py-2.5">
              <ShimmerBlock subtle={idx !== 0} className="h-[18px] w-[18px] shrink-0 rounded-md" />
              <ShimmerLine subtle={idx !== 0} className={cn("h-3.5", widthClass)} />
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-[#DCE8FA] bg-gradient-to-b from-[#F4F8FF] to-[#E7F0FD] p-4">
          <ShimmerBlock subtle className="h-7 w-7 rounded-lg" />
          <ShimmerLine className="mt-3 h-3.5 w-32" />
          <ShimmerLine subtle className="mt-2 h-2.5 w-full" />
          <ShimmerLine subtle className="mt-1.5 h-2.5 w-3/4" />
          <ShimmerBlock className="mt-4 h-8 w-full rounded-full" />
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-w-0 flex-1">
        {/* Mobile Bar Skeleton */}
        <div className="flex items-center justify-between border-b border-[#E6EEF8] bg-white px-4 py-3 lg:hidden">
          <ShimmerBlock className="h-9 w-9 rounded-xl" />
          <div className="flex items-center gap-2">
            <ShimmerBlock className="h-6 w-6 rounded-md" />
            <ShimmerLine className="h-4 w-20" />
          </div>
          <ShimmerCircle className="h-8 w-8" />
        </div>

        <div className="mx-auto max-w-[1160px] px-4 py-5 sm:px-7 sm:py-6">
          {statusPill ? (
            <div className="mb-4 flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F5] bg-white/90 px-4 py-1.5 text-xs font-medium text-[#334663] shadow-card backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#1466E8]" aria-hidden="true" />
                {statusPill}
              </div>
            </div>
          ) : null}

          {/* Top Welcome Banner Skeleton */}
          <div className="relative overflow-hidden rounded-[24px] border border-[#DCE8FA] bg-gradient-to-r from-[#DCEBFB] via-[#EAF3FE] to-[#F5F9FF] px-6 py-7 shadow-[0_8px_28px_-12px_rgba(11,23,41,0.08)] sm:px-9 sm:py-9">
            <div className="flex items-center justify-end gap-2.5">
              <ShimmerCircle subtle className="h-9 w-9" />
              <ShimmerCircle subtle className="h-9 w-9" />
            </div>
            <div className="max-w-xl pb-4 pt-2">
              <ShimmerLine className="h-9 w-64 sm:h-10 sm:w-80" />
              <ShimmerLine subtle className="mt-3 h-4 w-72 sm:w-96" />
              <div className="mt-5 flex flex-wrap gap-3">
                <ShimmerBlock className="h-10 w-44 rounded-full" />
                <ShimmerBlock subtle className="h-10 w-36 rounded-full" />
              </div>
            </div>
          </div>

          {/* 4 Stat Pills */}
          <div className="relative z-10 -mt-5 grid grid-cols-2 gap-3.5 px-1 sm:grid-cols-4 sm:gap-4 sm:px-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center gap-3.5 rounded-[18px] border border-[#E6EEF8] bg-white px-4 py-3.5 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)]"
              >
                <ShimmerCircle subtle className="h-10 w-10 shrink-0" />
                <div className="min-w-0 flex-1 space-y-2">
                  <ShimmerLine className="h-4 w-20" />
                  <ShimmerLine subtle className="h-2.5 w-16" />
                </div>
              </div>
            ))}
          </div>

          {/* Bento Rows */}
          <div className="mt-6 space-y-5">
            <div className="grid gap-5 lg:grid-cols-[1.22fr_1fr]">
              {/* Career Matches Card Skeleton */}
              <div className="rounded-[22px] border border-[#E6EEF8] bg-white p-5 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
                <div className="flex items-center justify-between">
                  <ShimmerLine className="h-5 w-40" />
                  <ShimmerLine subtle className="h-3.5 w-16" />
                </div>
                <div className="mt-5 divide-y divide-[#EEF3FA]">
                  {[0, 1, 2].map((row) => (
                    <div key={row} className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1">
                      <div className="flex min-w-0 flex-1 items-center gap-3.5">
                        <ShimmerBlock className="h-12 w-[72px] shrink-0 rounded-xl sm:h-[52px] sm:w-20" />
                        <div className="min-w-0 flex-1 space-y-2">
                          <ShimmerLine className="h-4 w-44 max-w-[85%]" />
                          <ShimmerLine subtle className="h-3 w-32 max-w-[70%]" />
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <ShimmerBlock subtle className="hidden h-5 w-20 rounded-full sm:block" />
                        <ShimmerLine className="h-5 w-10" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Roadmap Card Skeleton */}
              <div className="rounded-[22px] border border-[#E6EEF8] bg-white p-5 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
                <div className="flex items-center justify-between">
                  <ShimmerLine className="h-5 w-44" />
                  <ShimmerLine subtle className="h-3.5 w-20" />
                </div>
                <div className="mt-5 space-y-3.5">
                  {[0, 1, 2, 3].map((step) => (
                    <div key={step} className="flex items-center gap-3 rounded-xl px-2.5 py-2">
                      <ShimmerCircle subtle={step > 0} className="h-5 w-5 shrink-0" />
                      <div className="flex-1 space-y-1.5">
                        <ShimmerLine className="h-3.5 w-40" />
                        <ShimmerLine subtle className="h-2.5 w-32" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-[22px] border border-[#E6EEF8] bg-white p-5 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
                <div className="flex items-center justify-between">
                  <ShimmerLine className="h-5 w-36" />
                  <ShimmerLine subtle className="h-3.5 w-20" />
                </div>
                <div className="mt-4 space-y-2.5">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-xl border border-[#EEF3FA] bg-[#F8FAFE] px-3.5 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <ShimmerBlock className="h-7 w-7 rounded-lg" />
                        <ShimmerLine className="h-3.5 w-32" />
                      </div>
                      <ShimmerBlock subtle className="h-5 w-20 rounded-full" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[22px] border border-[#E6EEF8] bg-white p-5 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
                <ShimmerLine className="h-5 w-28" />
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[0, 1, 2, 3].map((i) => (
                    <ShimmerBlock key={i} subtle className="h-24 w-full rounded-2xl" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function ResultsPageSkeleton({ statusPill }: { statusPill?: string }) {
  return (
    <SkeletonRegion
      label={statusPill ?? "Loading career report…"}
      className="container-content py-10 sm:py-14"
    >
      {statusPill ? (
        <div className="mb-6 flex justify-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F5] bg-white px-4 py-1.5 text-xs font-medium text-[#334663] shadow-card">
            <span className="h-2 w-2 rounded-full bg-[#1466E8]" aria-hidden="true" />
            {statusPill}
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
        <div className="w-full max-w-2xl">
          <ShimmerLine subtle className="h-3 w-28" />
          <ShimmerLine className="mt-3 h-10 w-3/4 sm:h-12" />
          <ShimmerLine subtle className="mt-3 h-4 w-2/3" />
          <div className="mt-6 flex flex-wrap gap-3">
            <ShimmerBlock className="h-11 w-40 rounded-control" />
            <ShimmerBlock subtle className="h-11 w-40 rounded-control" />
            <ShimmerBlock subtle className="h-11 w-44 rounded-control" />
          </div>
        </div>
        <div className="flex gap-2">
          <ShimmerBlock subtle className="h-6 w-24 rounded-full" />
          <ShimmerBlock subtle className="h-6 w-28 rounded-full" />
        </div>
      </div>

      <div className="mt-10 space-y-5">
        <ShimmerLine subtle className="h-3 w-36" />
        <ShimmerLine className="h-8 w-72" />
        {[0, 1].map((card) => (
          <div key={card} className="card-surface p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex gap-2">
                  <ShimmerLine subtle className="h-3 w-16" />
                  <ShimmerBlock subtle className="h-5 w-24 rounded-full" />
                </div>
                <ShimmerLine className="h-6 w-60 sm:w-72" />
                <ShimmerLine subtle className="h-3.5 w-44" />
              </div>
              <div className="flex flex-col items-end space-y-2">
                <ShimmerLine className="h-8 w-16" />
                <ShimmerBlock subtle className="h-5 w-24 rounded-full" />
              </div>
            </div>
            <ShimmerBlock subtle className="mt-5 h-24 w-full rounded-xl" />
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[0, 1, 2, 3].map((bar) => (
                <div key={bar} className="space-y-1.5">
                  <div className="flex justify-between">
                    <ShimmerLine subtle className="h-3 w-24" />
                    <ShimmerLine subtle className="h-3 w-10" />
                  </div>
                  <ShimmerLine className="h-2 w-full" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SkeletonRegion>
  );
}

export function DirectoryGridSkeleton({ columns = 2 }: { columns?: 2 | 3 }) {
  return (
    <SkeletonRegion
      label="Loading directory…"
      className="container-content py-10 sm:py-14"
    >
      <div className="border-b border-line pb-8">
        <ShimmerLine subtle className="h-3 w-32" />
        <ShimmerLine className="mt-3 h-10 w-80 max-w-full sm:h-12" />
        <ShimmerLine subtle className="mt-3 h-4 w-[520px] max-w-full" />
        <ShimmerLine subtle className="mt-2 h-4 w-80 max-w-full" />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_240px]">
        <ShimmerBlock subtle className="h-11 w-full rounded-control" />
        <ShimmerBlock subtle className="h-11 w-full rounded-control" />
      </div>

      <div
        className={cn(
          "mt-6 grid gap-6",
          columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2",
        )}
      >
        {[0, 1, 2, 3, ...(columns === 3 ? [4, 5] : [])].map((item) => (
          <div key={item} className="card-surface p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <ShimmerBlock subtle className="h-11 w-11 shrink-0 rounded-xl" />
                <div className="space-y-2">
                  <ShimmerLine className="h-5 w-40" />
                  <ShimmerLine subtle className="h-3 w-28" />
                </div>
              </div>
              <ShimmerBlock subtle className="h-5 w-16 rounded-full" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <ShimmerBlock subtle className="h-6 w-24 rounded-full" />
              <ShimmerBlock subtle className="h-6 w-28 rounded-full" />
              <ShimmerBlock subtle className="h-6 w-20 rounded-full" />
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
              <ShimmerLine subtle className="h-3.5 w-28" />
              <ShimmerBlock className="h-8 w-24 rounded-control" />
            </div>
          </div>
        ))}
      </div>
    </SkeletonRegion>
  );
}

export function DetailPageSkeleton() {
  return (
    <SkeletonRegion
      label="Loading details…"
      className="container-content py-10 sm:py-14"
    >
      <ShimmerLine subtle className="h-3.5 w-28" />

      <div className="mt-4 border-b border-line pb-8">
        <ShimmerLine subtle className="h-3 w-24" />
        <ShimmerLine className="mt-3 h-10 w-80 max-w-full sm:h-12" />
        <ShimmerLine subtle className="mt-3 h-4 w-72 max-w-full" />
        <div className="mt-5 flex flex-wrap gap-3">
          <ShimmerBlock className="h-11 w-32 rounded-control" />
          <ShimmerBlock subtle className="h-11 w-36 rounded-control" />
          <ShimmerBlock subtle className="h-11 w-28 rounded-control" />
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="card-surface p-6">
            <ShimmerLine subtle className="h-3 w-36" />
            <ShimmerLine className="mt-3 h-6 w-64" />
            <ShimmerLine subtle className="mt-4 h-3.5 w-full" />
            <ShimmerLine subtle className="mt-2 h-3.5 w-5/6" />
            <ShimmerBlock subtle className="mt-4 h-16 w-full rounded-xl" />
          </div>
          <div className="space-y-3">
            <ShimmerLine className="h-5 w-44" />
            <div className="flex flex-wrap gap-2">
              <ShimmerBlock subtle className="h-6 w-24 rounded-full" />
              <ShimmerBlock subtle className="h-6 w-28 rounded-full" />
              <ShimmerBlock subtle className="h-6 w-20 rounded-full" />
              <ShimmerBlock subtle className="h-6 w-32 rounded-full" />
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="card-surface p-6">
            <ShimmerLine subtle className="h-3 w-24" />
            <div className="mt-4 space-y-3.5">
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="flex justify-between gap-4">
                  <ShimmerLine subtle className="h-3.5 w-20" />
                  <ShimmerLine className="h-3.5 w-28" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function FocusedPageSkeleton({ statusPill }: { statusPill?: string }) {
  return (
    <SkeletonRegion
      label={statusPill ?? "Loading page…"}
      className="container-content py-10 sm:py-14"
    >
      <div className="mx-auto max-w-4xl">
        {statusPill ? (
          <div className="mb-6 flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F5] bg-white px-4 py-1.5 text-xs font-medium text-[#334663] shadow-card">
              <span className="h-2 w-2 rounded-full bg-[#1466E8]" aria-hidden="true" />
              {statusPill}
            </div>
          </div>
        ) : null}

        <div className="border-b border-line pb-8">
          <ShimmerLine subtle className="h-3 w-28" />
          <ShimmerLine className="mt-3 h-10 w-80 max-w-full sm:h-12" />
          <ShimmerLine subtle className="mt-3 h-4 w-[480px] max-w-full" />
          <div className="mt-6 flex flex-wrap gap-3">
            <ShimmerBlock className="h-11 w-40 rounded-control" />
            <ShimmerBlock subtle className="h-11 w-36 rounded-control" />
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="card-surface p-6">
              <ShimmerLine subtle className="h-3 w-24" />
              <ShimmerLine className="mt-3 h-5 w-48" />
              <ShimmerLine subtle className="mt-3 h-3.5 w-full" />
              <ShimmerLine subtle className="mt-2 h-3.5 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function MentorRequestsSkeleton() {
  return (
    <div className="mt-4 space-y-3" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading your mentor requests…</span>
      {[0, 1].map((item) => (
        <div key={item} className="rounded-xl border border-[#E6EEF8] bg-[#F8FAFE] p-3">
          <div className="flex items-center justify-between gap-2">
            <ShimmerLine className="h-3.5 w-28" />
            <ShimmerBlock subtle className="h-5 w-16 rounded-full" />
          </div>
          <ShimmerLine subtle className="mt-2 h-3 w-44" />
          <ShimmerLine subtle className="mt-2 h-2.5 w-24" />
        </div>
      ))}
    </div>
  );
}

export function AIChatReplySkeleton() {
  return (
    <div
      className="flex items-start gap-3"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">NAVORA AI is preparing an answer…</span>
      <ShimmerCircle className="h-8 w-8 shrink-0" />
      <div className="w-64 max-w-[80%] space-y-2 rounded-2xl rounded-tl-xs border border-[#E2ECF9] bg-white px-4 py-3.5 shadow-2xs sm:w-80">
        <ShimmerLine className="h-3 w-11/12" />
        <ShimmerLine subtle className="h-3 w-full" />
        <ShimmerLine subtle className="h-3 w-2/3" />
      </div>
    </div>
  );
}

export function SearchResultsSkeleton() {
  return (
    <ul className="divide-y divide-[#F1F5F9]" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Searching NAVORA library…</span>
      {[0, 1, 2, 3].map((row) => (
        <li key={row} className="flex items-center justify-between gap-3 px-3.5 py-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <ShimmerBlock subtle className="h-9 w-9 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <ShimmerLine className="h-3.5 w-44 max-w-[80%]" />
              <ShimmerLine subtle className="h-2.5 w-32 max-w-[60%]" />
            </div>
          </div>
          <ShimmerCircle subtle className="h-4 w-4 shrink-0" />
        </li>
      ))}
    </ul>
  );
}

export function ModalSuspenseSkeleton() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1729]/40 p-4 backdrop-blur-xs"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading dialog…</span>
      <div className="w-full max-w-lg rounded-3xl border border-[#DCE6F5] bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <ShimmerLine className="h-5 w-44" />
          <ShimmerCircle subtle className="h-8 w-8" />
        </div>
        <ShimmerLine subtle className="mt-3 h-3.5 w-64" />
        <div className="mt-6 space-y-3">
          <ShimmerBlock subtle className="h-12 w-full rounded-xl" />
          <ShimmerBlock subtle className="h-12 w-full rounded-xl" />
          <ShimmerBlock className="h-11 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function RouteSkeletonFallback({
  insideLayout = false,
  statusPill,
}: {
  insideLayout?: boolean;
  statusPill?: string;
}) {
  const { pathname } = useLocation();

  if (pathname.startsWith("/dashboard")) {
    return <DashboardSkeleton statusPill={statusPill} />;
  }
  if (pathname.startsWith("/results")) {
    return <ResultsPageSkeleton statusPill={statusPill} />;
  }
  if (pathname.startsWith("/careers/") || pathname.startsWith("/study-abroad/universities/")) {
    return <DetailPageSkeleton />;
  }
  if (
    pathname.startsWith("/careers") ||
    pathname.startsWith("/courses") ||
    pathname.startsWith("/blog")
  ) {
    return <DirectoryGridSkeleton columns={2} />;
  }
  if (pathname.startsWith("/study-abroad")) {
    return <DirectoryGridSkeleton columns={3} />;
  }

  return (
    <div className={insideLayout ? undefined : "min-h-screen bg-paper pt-16"}>
      <FocusedPageSkeleton statusPill={statusPill} />
    </div>
  );
}
