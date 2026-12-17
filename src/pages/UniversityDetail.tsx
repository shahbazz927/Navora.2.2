import { useEffect, useMemo } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { EmptyState, LinkButton } from "../components/ui";
import { useApp } from "../context/AppContext";
import { UniversityHero } from "../components/university/UniversityHero";
import { UniversitySections } from "../components/university/UniversitySections";
import { UniversitySidebar } from "../components/university/UniversitySidebar";
import { COUNTRIES, UNIVERSITIES, type University } from "../data/studyAbroad.js";
import {
  applyDocumentSeo,
  NOT_FOUND_SEO,
  universitySeoFromRecord,
} from "../lib/seo";
import { resolveUniversityProfile } from "../lib/universityProfileResolver";
import { useCollectedProfiles } from "../lib/useCollectedProfiles";

export default function UniversityDetail() {
  const { universityId } = useParams();
  const { requireAuth } = useApp();
  const collectedReady = useCollectedProfiles();

  const university: University | undefined = useMemo(
    () => UNIVERSITIES.find((entry) => entry.id === universityId),
    [universityId],
  );

  const country = useMemo(
    () =>
      university
        ? COUNTRIES.find((entry) => entry.id === university.countryId)
        : undefined,
    [university],
  );

  const resolved = useMemo(
    () => (university ? resolveUniversityProfile(university, country) : null),
    [university, country, collectedReady],
  );

  useEffect(() => {
    if (!university) {
      applyDocumentSeo(NOT_FOUND_SEO);
      return;
    }
    applyDocumentSeo(universitySeoFromRecord(university));
  }, [university]);

  if (!university || !resolved) {
    return (
      <div className="container-content py-12">
        <EmptyState
          title="University not found"
          description="That institution is not in the source directory. Browse the directory to pick an existing record."
          action={<LinkButton to="/study-abroad">Back to Study Abroad</LinkButton>}
        />
      </div>
    );
  }

  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  const canGoBack =
    typeof window !== "undefined" && ((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0;

  const handleBack = () => {
    if (from === "assessment-results") {
      navigate("/study-abroad?view=assessment-results");
      return;
    }
    if (from === "universities") {
      navigate(`/study-abroad?view=universities&country=${encodeURIComponent(university.countryId)}`);
      return;
    }
    if (from === "explore") {
      navigate("/study-abroad?view=explore");
      return;
    }
    if (canGoBack) {
      navigate(-1);
      return;
    }
    navigate("/study-abroad");
  };

  const backLabel =
    from === "assessment-results"
      ? "← Back to Assessment Results"
      : from === "universities"
        ? `← Back to ${resolved.countryName} Universities`
        : from === "explore"
          ? "← Back to Explore Destinations"
          : "← Back to Study Abroad";

  return (
    <div className="container-content py-8 sm:py-12">
      <button
        type="button"
        onClick={handleBack}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-primary,#2D67A5)] hover:underline mb-4 cursor-pointer"
      >
        {backLabel}
      </button>
      <UniversityHero resolved={resolved} />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <UniversitySections resolved={resolved} />
        </div>
        <UniversitySidebar resolved={resolved} />
      </div>

      <div className="mt-10 border-t border-[var(--color-border-subtle)] pt-6 flex flex-wrap items-center justify-between gap-4">
        {from === "assessment-results" ? (
          <Link
            to="/study-abroad?view=assessment-results"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-primary)] hover:underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Assessment Results
          </Link>
        ) : (
          <Link
            to={`/study-abroad?view=universities&country=${encodeURIComponent(university.countryId)}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All {resolved.countryName} Universities
          </Link>
        )}
        <div className="flex items-center gap-4">
          <Link
            to="/dashboard"
            onClick={(event) => {
              if (
                !requireAuth({
                  initialMode: "signin",
                  message: "Log in to open your Career Dashboard and track your matches.",
                  action: { type: "navigate", to: "/dashboard" },
                })
              ) {
                event.preventDefault();
              }
            }}
            className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            Go to Dashboard
          </Link>
          <span className="text-[var(--color-border-subtle)]">·</span>
          <Link
            to="/study-abroad"
            className="text-sm font-medium text-[var(--color-accent-primary)] hover:underline underline-offset-4"
          >
            Study Abroad Overview →
          </Link>
        </div>
      </div>
    </div>
  );
}
