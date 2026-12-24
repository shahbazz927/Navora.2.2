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
  const isShareAlike = Boolean(uniImage.license?.includes("BY-SA"));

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

        <figure
          aria-label={isVerifiedPhoto ? uniImage.attribution : undefined}
          className="overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white shadow-sm"
        >
          <div className="relative aspect-[16/10] w-full bg-[var(--color-bg-subtle)]">
            <img
              src={imageSrc}
              alt={
                showPlaceholder
                  ? `${university.name} — university photograph unavailable`
                  : `${university.name} campus photograph: ${uniImage.title}`
              }
              width={uniImage.width ?? 800}
              height={uniImage.height ?? 500}
              className="h-full w-full object-contain"
              referrerPolicy={showPlaceholder ? undefined : "no-referrer"}
              loading="eager"
              decoding="async"
              fetchPriority={showPlaceholder ? "low" : "high"}
              onError={() => {
                if (!showPlaceholder) setImageFailed(true);
              }}
            />
            {!isVerifiedPhoto ? (
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-1 text-[11px] font-medium text-[#334155]">
                <ImageOff className="h-3 w-3 shrink-0" aria-hidden="true" />
                Image unavailable
              </div>
            ) : null}
          </div>

          {isVerifiedPhoto &&
          uniImage.title &&
          uniImage.author &&
          uniImage.license &&
          uniImage.licenseUrl &&
          uniImage.sourceUrl &&
          uniImage.modificationStatus ? (
            <figcaption className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]/60 p-3.5 text-xs text-[var(--color-text-secondary)]">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-primary)]">
                <Camera className="h-3 w-3 shrink-0" aria-hidden="true" />
                Wikimedia Commons
              </p>
              <p className="mt-1.5 break-words text-[13px] font-semibold leading-snug text-[var(--color-text-primary)]">
                {uniImage.title}
              </p>
              <p className="mt-1.5 break-words leading-relaxed">
                Photo by{" "}
                <a
                  href={uniImage.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-text-primary)] underline decoration-[var(--color-border-subtle)] underline-offset-2 hover:decoration-current"
                >
                  {uniImage.author}
                </a>
                {" · "}
                <a
                  href={uniImage.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-text-primary)] underline decoration-[var(--color-border-subtle)] underline-offset-2 hover:decoration-current"
                >
                  {uniImage.license}
                </a>
              </p>
              <p className="mt-1.5 leading-relaxed">{uniImage.modificationStatus}</p>
              {isShareAlike ? (
                <p className="mt-1 leading-relaxed">
                  ShareAlike: adaptations must be shared under the same licence ({uniImage.license}).
                </p>
              ) : null}
              <p className="mt-2 flex flex-wrap items-center gap-1.5">
                <a
                  href={uniImage.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--color-accent-primary)] underline-offset-2 hover:underline"
                >
                  View source on Wikimedia Commons
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </p>
              <p className="mt-1.5 text-[10px] leading-relaxed">
                No endorsement by the photographer, university, or Wikimedia is implied.
              </p>
            </figcaption>
          ) : (
            <figcaption className="bg-[var(--color-bg-subtle)]/60 p-3 text-xs text-[var(--color-text-secondary)]">
              <p className="font-medium text-[var(--color-text-primary)]">{university.name}</p>
              <p className="mt-0.5 text-[11px]">
                Neutral placeholder — verified photo not available
              </p>
            </figcaption>
          )}
        </figure>
      </div>
    </header>
  );
}
