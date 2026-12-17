import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  COUNTRIES,
  UNIVERSITIES,
  type ResolvedUniversityProfile,
} from "../../data/studyAbroad.js";
import { getDetailedProfile } from "../../lib/universityProfileResolver";
import { safeExternalUrl } from "../../lib/text";
import { UniversitySectionNav } from "./UniversitySectionNav";
import { VerificationBadge } from "./VerificationBadge";

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-1.5 border-b border-[var(--color-border-subtle)] last:border-b-0">
      <dt className="text-xs text-[var(--color-text-secondary)]">{label}</dt>
      <dd className="text-right text-xs font-semibold text-[var(--color-text-primary)] tabular-nums">
        {value}
      </dd>
    </div>
  );
}

function formatRange(range: { min: number; max: number; currency: string }) {
  const fmt = (n: number) => new Intl.NumberFormat("en-IN").format(n);
  return `${range.currency} ${fmt(range.min)}–${fmt(range.max)}`;
}

export function UniversitySidebar({ resolved }: { resolved: ResolvedUniversityProfile }) {
  const {
    university,
    country,
    countryName,
    detailedProfile,
    collectedProfile,
    verificationState,
    lastVerified,
    verifiedSectionCount,
    totalSectionCount,
    sectionStatuses,
  } = resolved;

  const sameCountryPeers = UNIVERSITIES.filter(
    (entry) => entry.countryId === university.countryId && entry.id !== university.id,
  )
    .sort((a, b) => {
      const aHas = getDetailedProfile(a.id) ? 1 : 0;
      const bHas = getDetailedProfile(b.id) ? 1 : 0;
      if (aHas !== bHas) return bHas - aHas;
      return a.name.localeCompare(b.name);
    })
    .slice(0, 5);

  const countryPortalUrl = country ? safeExternalUrl(country.sourceUrl) : null;

  return (
    <aside className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:self-start">
      <UniversitySectionNav sectionStatuses={sectionStatuses} />

      {/* Quick Institutional Facts */}
      <div className="card-surface p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
          Institution At a Glance
        </p>
        <dl className="mt-3">
          <FactRow label="Country" value={countryName} />
          <FactRow label="City" value={university.city} />
          {university.ownership ? <FactRow label="Ownership" value={university.ownership} /> : null}
          {university.institutionKind || university.type ? (
            <FactRow label="Institution" value={university.institutionKind ?? university.type ?? ""} />
          ) : null}
          {detailedProfile ? (
            <FactRow label="Founded" value={detailedProfile.overview.foundedYear.split(" ")[0]} />
          ) : collectedProfile?.foundedYear ? (
            <FactRow label="Founded" value={collectedProfile.foundedYear} />
          ) : null}
          {detailedProfile ? (
            <FactRow label="Currency" value={detailedProfile.tuitionFees.currency} />
          ) : country ? (
            <FactRow label="Currency" value={country.currency} />
          ) : null}
          <FactRow label="Last Checked" value={lastVerified} />
        </dl>
        <div className="mt-3.5 pt-3 border-t border-[var(--color-border-subtle)]">
          <VerificationBadge
            compact
            state={verificationState}
            lastVerified={lastVerified}
            verifiedSectionCount={verifiedSectionCount}
            totalSectionCount={totalSectionCount}
          />
        </div>
      </div>

      {/* Separated Country Context Card */}
      {country ? (
        <div className="rounded-card border border-[var(--color-border-subtle)] bg-gradient-to-br from-[var(--color-bg-subtle)] to-[#F4F0FD] p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-primary)]">
            Country Context ({country.name})
          </p>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            National rules independent of {university.name}. Verified {country.lastVerified}.
          </p>
          <dl className="mt-3">
            <FactRow label="Living / mo" value={formatRange(country.monthlyLivingCost)} />
            <FactRow label="Post-Study Work" value={country.postStudyDuration} />
            <FactRow label="National Tuition" value={formatRange(country.tuitionRange)} />
          </dl>
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <Link
              to={`/study-abroad?country=${encodeURIComponent(country.id)}`}
              className="font-semibold text-[var(--color-accent-primary)] hover:underline"
            >
              View {country.name} country guide
            </Link>
            {countryPortalUrl ? (
              <a
                href={countryPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                Gov link <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Same-country related institutions */}
      {sameCountryPeers.length ? (
        <div className="card-surface p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
            More in {countryName}
          </p>
          <ul className="mt-3 space-y-2.5">
            {sameCountryPeers.map((peer) => {
              const peerVerified = Boolean(getDetailedProfile(peer.id));
              return (
                <li key={peer.id}>
                  <Link
                    to={`/study-abroad/universities/${peer.id}`}
                    className="group flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-[var(--color-text-brand)] group-hover:text-[var(--color-accent-primary)]">
                        {peer.name}
                      </span>
                      <span className="text-[11px] text-[var(--color-text-secondary)]">
                        {peer.city} · {peerVerified ? "Verified dossier" : "Directory listing"}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent-primary)]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-3.5 pt-3 border-t border-[var(--color-border-subtle)] text-xs">
            <Link
              to={`/study-abroad?view=universities&country=${encodeURIComponent(university.countryId)}`}
              className="font-semibold text-[var(--color-accent-primary)] hover:underline"
            >
              Browse all {COUNTRIES.find((c) => c.id === university.countryId)?.name ?? countryName} institutions →
            </Link>
          </p>
        </div>
      ) : null}

      <div className="rounded-card border border-caution/30 bg-caution/5 p-4 text-xs leading-relaxed text-[var(--color-text-secondary)]">
        Tuition schedules, visa deposits, and scholarships change annually. Always confirm current offers directly with{" "}
        <span className="font-semibold text-[var(--color-text-primary)]">{university.name}</span> before paying fees or applying.
      </div>
    </aside>
  );
}
