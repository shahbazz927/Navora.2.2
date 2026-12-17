import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Lock, LogIn, ShieldCheck, UserPlus } from "lucide-react";
import { useApp } from "../context/AppContext";
import {
  applyDocumentSeo,
  normalizePathname,
  PRIVATE_ROUTE_SEO,
} from "../lib/seo";
import { AuthModal } from "./AuthModal";
import { RouteSkeletonFallback } from "./Skeletons";

interface ProtectedRouteProps {
  children: ReactNode;
  areaLabel?: string;
}

export function ProtectedRoute({ children, areaLabel = "Career Dashboard" }: ProtectedRouteProps) {
  const { pathname } = useLocation();
  const { user, authLoading, latest } = useApp();
  const [authOpen, setAuthOpen] = useState(true);
  const [initialMode, setInitialMode] = useState<"signup" | "signin">("signup");

  useEffect(() => {
    const clean = normalizePathname(pathname);
    applyDocumentSeo(PRIVATE_ROUTE_SEO[clean] ?? PRIVATE_ROUTE_SEO["/dashboard"]);
  }, [pathname]);

  if (authLoading) {
    return (
      <RouteSkeletonFallback
        insideLayout
        statusPill="Restoring your NAVORA session…"
      />
    );
  }

  if (user.isGuest) {
    return (
      <div className="flex min-h-[78vh] items-center justify-center bg-gradient-to-b from-[#F4F8FE] to-white px-4 py-12">
        <div className="w-full max-w-lg rounded-3xl border border-[#DCE6F5] bg-white p-7 text-center shadow-[0_18px_48px_-16px_rgba(11,23,41,0.1)] sm:p-9">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF5FD] text-[#1466E8]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1466E8]">
            Protected Workspace
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0B1729]">
            Create an account or log in to open {areaLabel}
          </h1>
          <p className="mx-auto mt-2.5 max-w-md text-sm leading-6 text-[#52627C]">
            {latest
              ? "Your latest career assessment, fit percentages, skill gaps, and roadmap are preserved and will be saved to your account immediately after sign in."
              : "Your career matches, saved reports, roadmap progress, and profile settings are isolated strictly to your authenticated account."}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setInitialMode("signup");
                setAuthOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1054C4]"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              Create Account
            </button>
            <button
              type="button"
              onClick={() => {
                setInitialMode("signin");
                setAuthOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F5] bg-white px-6 py-3 text-sm font-semibold text-[#0B1729] transition hover:bg-[#F5F8FE]"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Log In
            </button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#52627C]">
            <ShieldCheck className="h-4 w-4 text-[#1466E8]" aria-hidden="true" />
            <span>Protected by Supabase Authentication &amp; Row-Level Security</span>
          </div>

          <div className="mt-5 border-t border-[#EEF3FA] pt-4 text-xs">
            {latest ? (
              <Link to="/results" className="font-semibold text-[#1466E8] hover:underline">
                ← Back to your assessment results
              </Link>
            ) : (
              <Link to="/assessment" className="font-semibold text-[#1466E8] hover:underline">
                ← Complete an assessment first
              </Link>
            )}
          </div>
        </div>

        <AuthModal
          isOpen={authOpen}
          onClose={() => setAuthOpen(false)}
          initialMode={initialMode}
        />
      </div>
    );
  }

  return <>{children}</>;
}
