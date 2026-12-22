import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ExternalLink, Globe, MapPin, Camera, ImageOff } from "lucide-react";
import type { ResolvedUniversityProfile } from "../../data/studyAbroad";
import { useApp } from "../../context/AppContext";
import { safeExternalUrl } from "../../lib/text";
import {
  getUniversityImage,
  UNIVERSITY_IMAGE_PLACEHOLDER,
} from "../../lib/universityImageResolver";
import { VerificationBadge } from "./VerificationBadge";

interface UniversityHeroProps {
  resolved: ResolvedUniversityProfile;
}

export function UniversityHero({ resolved }: UniversityHeroProps) {
  const { requireAuth } = useApp();
  const {
    university,
    countryName,
    detailedProfile,
    collectedProfile,
    verificationState,
    lastVerified,
    verifiedSectionCount,
    totalSectionCount,
  } = resolved;
  const compareTo = `/study-abroad?view=compare&ids=${encodeURIComponent(university.id)}`;
  const officialUrl = safeExternalUrl(
    detailedProfile?.overview.officialPortalUrl ??
      collectedProfile?.officialPortalUrl ??
      university.website,
  );
  const foundedText = detailedProfile
    ? `Est. ${detailedProfile.overview.foundedYear.split(" ")[0]}`
    : collectedProfile?.foundedYear
      ? `Est. ${collectedProfile.foundedYear}`
      : null;

  const metaParts = [
    `${university.city}, ${countryName}`,
    university.ownership,
    university.institutionKind ?? university.type,
    foundedText,
    collectedProfile?.enrollment ? collectedProfile.enrollment.replace(/\s*\(Wikidata.*\)$/, "") : null,
  ].filter(Boolean);

  const heroSummary = detailedProfile
    ? detailedProfile.overview.historySummary
    : collectedProfile?.institutionalSummary
      ? collectedProfile.institutionalSummary
      : `NAVORA directory profile for ${university.name} in ${university.city}, ${countryName}.`;

  const uniImage = getUniversityImage(university.id, university.countryId);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [university.id]);

  const showPlaceholder = uniImage.isPlaceholder || imageFailed;
  const imageSrc = showPlaceholder ? UNIVERSITY_IMAGE_PLACEHOLDER : uniImage.src;
  const isVerifiedPhoto = !showPlaceholder;

  return (
    <header className="relative overflow-hidden rounded-[22px] border border-[var(--color-border-subtle)] bg-gradient-to-br from-[var(--color-bg-canvas)] via-[var(--color-bg-subtle)] to-[#F4F0FD] p-6 sm:p-8 lg:p-10 shadow-card">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--color-accent-primary)]/10 blur-3xl"
      />

      <nav aria-label="Breadcrumb" className="relative z-10 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
        <Link to="/study-abroad" className="hover:text-[var(--color-text-primary)] hover:underline underline-offset-4">
          Study Abroad
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          to={`/study-abroad?view=universities&country=${encodeURIComponent(university.countryId)}`}
          className="hover:text-[var(--color-text-primary)] hover:underline underline-offset-4"
        >
          {countryName} Universities
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-[var(--color-text-primary)]" aria-current="page">
          {university.name}
        </span>
      </nav>

      <div className="relative z-10 mt-6 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-center">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-primary)]">
            {countryName} · Institutional Research Dossier
          </p>
          <h1 className="mt-2 text-[30px] sm:text-[38px] lg:text-[42px] font-semibold leading-[1.12] tracking-[-0.028em] text-[var(--color-text-primary)]">
            {detailedProfile?.overview.fullName ?? university.name}
          </h1>

          <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[var(--color-text-secondary)]">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--color-accent-primary)]" aria-hidden="true" />
            <span>{metaParts.join(" · ")}</span>
          </p>

          <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
            {heroSummary}
          </p>

          <div className="mt-4">
            <VerificationBadge
              state={verificationState}
              lastVerified={lastVerified}
              verifiedSectionCount={verifiedSectionCount}
              totalSectionCount={totalSectionCount}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {officialUrl ? (
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-control bg-[var(--btn-primary-bg)] px-4 text-[15px] font-semibold tracking-[-0.007em] text-white shadow-[0_1px_2px_rgba(20,102,232,0.16)] transition-[background-color,transform,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[var(--btn-primary-hover)] hover:shadow-[0_8px_18px_-6px_rgba(20,102,232,0.35)] active:scale-[0.97]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                Official Portal
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            <Link
              to={compareTo}
              onClick={(event) => {
                if (
                  !requireAuth({
                    initialMode: "signup",
                    message: "Create an account to compare universities side by side.",
                    action: { type: "navigate", to: compareTo },
                  })
                ) {
                  event.preventDefault();
                }
              }}
              className="inline-flex h-11 items-center gap-2 rounded-control border border-[var(--color-accent-primary)] bg-[var(--color-bg-canvas)] px-4 text-[15px] font-semibold tracking-[-0.007em] text-[var(--color-accent-primary)] transition-colors hover:bg-[var(--color-bg-subtle)]"
            >
              Compare University
            </Link>
          </div>
        </div>

        {/* Campus Photograph Card with Open License Attribution */}
        <div className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-sm">
          <div className="relative aspect-[16/10] w-full bg-[var(--color-bg-subtle)]">
            <img
              src={imageSrc}
              alt={
                showPlaceholder
                  ? `${university.name} — university photograph unavailable`
                  : `${university.name} campus photograph`
              }
              width={800}
              height={500}
              className="h-full w-full object-cover"
              referrerPolicy={showPlaceholder ? undefined : "no-referrer"}
              loading="eager"
              decoding="async"
              fetchPriority={showPlaceholder ? "low" : "high"}
              onError={() => {
                if (!showPlaceholder) setImageFailed(true);
              }}
            />
            {isVerifiedPhoto ? (
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            ) : null}
            <div
              className={`absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-medium ${
                isVerifiedPhoto ? "text-white" : "text-[#334155]"
              }`}
            >
              <span className={`flex items-center gap-1 ${isVerifiedPhoto ? "drop-shadow-sm" : ""}`}>
                {isVerifiedPhoto ? (
                  <Camera className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <ImageOff className="h-3 w-3" aria-hidden="true" />
                )}
                {isVerifiedPhoto ? "Wikimedia Commons verified" : "Image unavailable"}
              </span>
              {isVerifiedPhoto && uniImage.sourceUrl && uniImage.license ? (
                <a
                  href={uniImage.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-white/90 hover:bg-black/70 hover:underline"
                >
                  {uniImage.license}
                </a>
              ) : null}
            </div>
          </div>
          <div className="p-3 bg-[var(--color-bg-subtle)]/60 text-xs text-[var(--color-text-secondary)]">
            <p className="font-medium text-[var(--color-text-primary)] truncate">{university.name}</p>
            <p className="mt-0.5 truncate text-[11px]">
              {isVerifiedPhoto
                ? `Photo credit: ${uniImage.author ?? "Open commons license"}`
                : "Neutral placeholder — verified photo not available"}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
