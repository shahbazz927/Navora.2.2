import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { AppleSectionReveal } from "../components/AppleTextReveal";
import { Badge, EmptyState, LinkButton } from "../components/ui";
import { COUNTRIES, UNIVERSITIES, type University } from "../data/studyAbroad.js";
import {
  applyDocumentSeo,
  buildUniversityDetailSeo,
  NOT_FOUND_SEO,
} from "../lib/seo";
import { safeExternalUrl } from "../lib/text";

const countryName = (id: string) => COUNTRIES.find((country) => country.id === id)?.name ?? id;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-ink-mute">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

function TagGroup({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div>
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <Badge key={item}>{item}</Badge>
        ))}
      </div>
    </div>
  );
}

export default function UniversityDetail() {
  const { universityId } = useParams();
  const university: University | undefined = UNIVERSITIES.find((entry) => entry.id === universityId);

  useEffect(() => {
    if (!university) {
      applyDocumentSeo(NOT_FOUND_SEO);
      return;
    }
    applyDocumentSeo(
      buildUniversityDetailSeo({
        id: university.id,
        name: university.name,
        city: university.city,
        countryName: countryName(university.countryId),
      }),
    );
  }, [university]);

  if (!university) {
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

  const country = countryName(university.countryId);
  const hasDetails =
    Boolean(university.reputation) ||
    Boolean(university.tuitionByProgram) ||
    Boolean(university.entryRequirements) ||
    Boolean(university.languageRequirements) ||
    Boolean(university.strengths?.length) ||
    Boolean(university.programs?.length) ||
    Boolean(university.scholarships?.length);

  return (
    <div className="container-content py-10 sm:py-14">
      <Link to="/study-abroad" className="text-sm text-ink-mute hover:text-ink">
        ← University directory
      </Link>

      <header className="mt-4 border-b border-line pb-8">
        <p className="eyebrow text-accent">{country}</p>
        <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">{university.name}</h1>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-ink-mute">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {university.city}, {country}
          </span>
          {university.ownership ? <span>{university.ownership}</span> : null}
          {university.institutionKind ? <span>{university.institutionKind}</span> : null}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {safeExternalUrl(university.website) ? (
            <a
              href={safeExternalUrl(university.website)!}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-control bg-[#1466E8] px-4 text-[15px] font-semibold tracking-[-0.007em] text-white transition-[background-color,transform,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1054C4] hover:shadow-[0_6px_18px_-6px_rgba(20,102,232,0.35)] active:scale-[0.97]"
            >
              Official website
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
          <LinkButton to="/study-abroad" variant="secondary">
            Explore more universities
          </LinkButton>
        </div>
      </header>

      <AppleSectionReveal className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <section className="space-y-8">
          {hasDetails ? (
            <>
              {university.reputation ? (
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">Source summary</h2>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{university.reputation}</p>
                </div>
              ) : null}

              <TagGroup title="Known strengths" items={university.strengths ?? []} />
              <TagGroup title="Programs listed" items={university.programs ?? []} />

              {university.entryRequirements || university.languageRequirements ? (
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">Requirements</h2>
                  <dl className="mt-3 space-y-3 text-sm">
                    {university.entryRequirements ? (
                      <Row label="Entry" value={university.entryRequirements} />
                    ) : null}
                    {university.languageRequirements ? (
                      <Row label="Language" value={university.languageRequirements} />
                    ) : null}
                  </dl>
                </div>
              ) : null}

              {university.scholarships?.length ? (
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">Scholarships</h2>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink-soft">
                    {university.scholarships.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </>
          ) : (
            <div className="rounded-card border border-line bg-mist p-6">
              <p className="text-sm leading-6 text-ink-soft">
                The official listing for this institution lists only its name, location, ownership and
                website. No program, tuition or scholarship data has been published for it yet — open
                the official website to confirm current details.
              </p>
            </div>
          )}

          {university.sourceUrls?.length ? (
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Sources</h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                {university.sourceUrls
                  .map((url) => safeExternalUrl(url))
                  .filter((safeUrl): safeUrl is string => Boolean(safeUrl))
                  .map((safeUrl) => (
                    <li key={safeUrl}>
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 break-all text-accent-strong hover:underline"
                      >
                        {safeUrl}
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ) : null}
        </section>

        <aside className="space-y-4">
          <div className="card-surface p-6">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-3 space-y-3 text-sm">
              <Row label="Country" value={country} />
              <Row label="City" value={university.city} />
              {university.ownership ? <Row label="Ownership" value={university.ownership} /> : null}
              {university.institutionKind || university.type ? (
                <Row label="Institution" value={university.institutionKind ?? university.type ?? ""} />
              ) : null}
              {university.tuitionByProgram ? (
                <Row label="Tuition" value={university.tuitionByProgram} />
              ) : null}
              {university.lastVerified ? (
                <Row label="Last verified" value={university.lastVerified} />
              ) : null}
            </dl>
            {university.verificationStatus ? (
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-positive">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {university.verificationStatus === "verified" ? "Verified record" : university.verificationStatus}
              </p>
            ) : null}
          </div>
          <div className="rounded-card border border-caution/30 bg-caution/5 p-5 text-sm leading-6 text-ink-soft">
            Tuition, requirements and scholarship availability change. Confirm current details with the
            university before applying.
          </div>
        </aside>
      </AppleSectionReveal>

      <div className="mt-10">
        <Link to="/study-abroad" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-mute hover:text-ink">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Study Abroad
        </Link>
      </div>
    </div>
  );
}
