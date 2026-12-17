import { useState, type ReactNode } from "react";
import { ChevronDown, ExternalLink, Info, ShieldAlert } from "lucide-react";
import type {
  ResolvedUniversityProfile,
  StudyCountry,
  UniversitySectionVerificationStatus,
} from "../../data/studyAbroad";
import { safeExternalUrl } from "../../lib/text";
import { cn } from "../../lib/utils";

function SectionShell({
  id,
  number,
  title,
  status,
  subtitle,
  children,
}: {
  id: string;
  number: string;
  title: string;
  status: UniversitySectionVerificationStatus;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 card-surface p-6 sm:p-8"
      aria-labelledby={`${id}-heading`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-4">
        <div>
          <p className="tabular-nums text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-primary)]">
            Section {number}
          </p>
          <h2
            id={`${id}-heading`}
            className="mt-1 text-[21px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]"
          >
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{subtitle}</p>
          ) : null}
        </div>
        <span
          className={cn(
            "text-xs font-medium",
            status === "verified"
              ? "text-positive"
              : status === "partial"
                ? "text-caution"
                : "text-[var(--color-text-secondary)]",
          )}
        >
          {status === "verified"
            ? "University-verified"
            : status === "partial"
              ? "Partial / Country benchmark"
              : "Unavailable / Unverified"}
        </span>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function UnverifiedNotice({
  sectionLabel,
  officialUrl,
  countryGuidance,
  siteBlocked,
}: {
  sectionLabel: string;
  officialUrl: string | null;
  countryGuidance?: string;
  siteBlocked?: boolean;
}) {
  return (
    <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-4 sm:p-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
      <p className="flex items-start gap-2.5 text-[var(--color-text-primary)] font-medium">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[var(--color-accent-primary)]" aria-hidden="true" />
        <span>
          {siteBlocked
            ? `${sectionLabel} could not be automatically extracted because the institution's website restricts automated reading.`
            : `${sectionLabel} was not published in machine-readable form on the checked official pages.`}
        </span>
      </p>
      {countryGuidance ? (
        <p className="mt-2.5 pl-6.5 text-xs leading-5 text-[var(--color-text-secondary)]">
          {countryGuidance}
        </p>
      ) : null}
      {officialUrl ? (
        <p className="mt-3 pl-6.5">
          <a
            href={officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline underline-offset-4"
          >
            Check current {sectionLabel.toLowerCase()} on the official portal
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </p>
      ) : null}
    </div>
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[190px_1fr] py-2.5 border-b border-[var(--color-border-subtle)] last:border-b-0">
      <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">
        {label}
      </dt>
      <dd className="text-sm leading-relaxed text-[var(--color-text-primary)] tabular-nums">
        {value}
      </dd>
    </div>
  );
}

function OfficialSourceLink({ url, label }: { url?: string | null; label: string }) {
  const safe = safeExternalUrl(url ?? null);
  if (!safe) return null;
  return (
    <p className="mt-4">
      <a
        href={safe}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline underline-offset-4"
      >
        {label}
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </p>
  );
}

function CountryPolicyBlock({
  title,
  country,
  children,
}: {
  title: string;
  country?: StudyCountry;
  children: ReactNode;
}) {
  if (!country) return null;
  const govUrl = safeExternalUrl(country.sourceUrl);
  return (
    <div className="mt-5 rounded-xl border border-[var(--color-border-subtle)] bg-gradient-to-br from-[var(--color-bg-subtle)] to-[#F4F0FD] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-primary)]">
          Country-Level Policy Benchmark · {country.name}
        </p>
        <span className="text-[11px] text-[var(--color-text-secondary)] tabular-nums">
          National guide verified {country.lastVerified}
        </span>
      </div>
      <h3 className="mt-1.5 text-sm font-semibold text-[var(--color-text-primary)]">{title}</h3>
      <div className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">{children}</div>
      {govUrl ? (
        <p className="mt-3">
          <a
            href={govUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
          >
            Official {country.name} government portal
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </p>
      ) : null}
    </div>
  );
}

function formatRange(range: { min: number; max: number; currency: string }) {
  const fmt = (n: number) => new Intl.NumberFormat("en-IN").format(n);
  return `${range.currency} ${fmt(range.min)}–${fmt(range.max)}`;
}

export function UniversitySections({ resolved }: { resolved: ResolvedUniversityProfile }) {
  const { university, country, countryName, detailedProfile, collectedProfile, sectionStatuses } =
    resolved;
  const officialUrl = safeExternalUrl(
    detailedProfile?.overview.officialPortalUrl ??
      collectedProfile?.officialPortalUrl ??
      university.website,
  );
  const siteBlocked = Boolean(collectedProfile && !collectedProfile.siteReachable);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="space-y-6">
      {/* 01. Overview */}
      <SectionShell
        id="overview"
        number="01"
        title="University Overview & History"
        status={sectionStatuses.overview}
        subtitle={`Verified institutional identity for ${university.name}`}
      >
        {detailedProfile ? (
          <>
            <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
              {detailedProfile.overview.historySummary}
            </p>
            <dl className="mt-5">
              <DataRow label="Official Name" value={detailedProfile.overview.fullName} />
              <DataRow label="Founded" value={detailedProfile.overview.foundedYear} />
              <DataRow label="Institution Type" value={detailedProfile.overview.institutionType} />
              <DataRow label="Location" value={detailedProfile.overview.locationSummary} />
              <DataRow
                label="Campuses"
                value={detailedProfile.overview.campusLocations.join(" · ")}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.overview.officialPortalUrl}
              label="Visit official institution portal"
            />
          </>
        ) : collectedProfile ? (
          <>
            {collectedProfile.institutionalSummary ? (
              <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                {collectedProfile.institutionalSummary}
              </p>
            ) : null}
            <dl className="mt-4">
              <DataRow label="Institution Name" value={university.name} />
              <DataRow label="City & Country" value={`${university.city}, ${countryName}`} />
              {collectedProfile.foundedYear ? (
                <DataRow label="Founded" value={collectedProfile.foundedYear} />
              ) : null}
              {university.ownership ? <DataRow label="Ownership" value={university.ownership} /> : null}
              {university.institutionKind || university.type ? (
                <DataRow
                  label="Institution Category"
                  value={university.institutionKind ?? university.type ?? ""}
                />
              ) : null}
              {collectedProfile.enrollment ? (
                <DataRow label="Student Body" value={collectedProfile.enrollment} />
              ) : null}
              {collectedProfile.rorId ? (
                <DataRow label="ROR Registry ID" value={collectedProfile.rorId} />
              ) : null}
              <DataRow label="Last Checked" value={collectedProfile.lastVerified} />
            </dl>
            <OfficialSourceLink
              url={officialUrl}
              label="Visit official institution portal"
            />
          </>
        ) : (
          <dl>
            <DataRow label="Institution Name" value={university.name} />
            <DataRow label="City & Country" value={`${university.city}, ${countryName}`} />
            {university.ownership ? <DataRow label="Ownership" value={university.ownership} /> : null}
            {university.institutionKind || university.type ? (
              <DataRow
                label="Institution Category"
                value={university.institutionKind ?? university.type ?? ""}
              />
            ) : null}
            {officialUrl ? <DataRow label="Official Website" value={officialUrl} /> : null}
          </dl>
        )}
      </SectionShell>

      {/* 02. Courses & Programmes */}
      <SectionShell
        id="courses"
        number="02"
        title="Courses & Degree Programmes"
        status={sectionStatuses.courses}
      >
        {detailedProfile ? (
          <div className="space-y-5">
            <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
              {detailedProfile.coursesAndProgrammes.summary}
            </p>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-4">
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Undergraduate Tracks
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-[var(--color-text-secondary)]">
                  {detailedProfile.coursesAndProgrammes.undergraduate.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-4">
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Postgraduate &amp; Doctoral
                </h3>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-[var(--color-text-secondary)]">
                  {detailedProfile.coursesAndProgrammes.postgraduate.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  {detailedProfile.coursesAndProgrammes.doctoral.map((item) => (
                    <li key={item} className="font-medium text-[var(--color-text-primary)]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <dl>
              <DataRow
                label="Key Specializations"
                value={detailedProfile.coursesAndProgrammes.specializations.join(" · ")}
              />
              <DataRow
                label="Typical Durations"
                value={detailedProfile.coursesAndProgrammes.durations}
              />
              <DataRow
                label="Language"
                value={detailedProfile.coursesAndProgrammes.languageOfInstruction}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.coursesAndProgrammes.coursesUrl}
              label="Browse complete course catalogue"
            />
          </div>
        ) : collectedProfile && collectedProfile.courses.detectedProgrammes.length > 0 ? (
          <div className="space-y-4">
            {collectedProfile.courses.summary ? (
              <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                {collectedProfile.courses.summary}
              </p>
            ) : null}
            {collectedProfile.courses.levelsOffered.length > 0 ? (
              <DataRow
                label="Degree Levels Found"
                value={collectedProfile.courses.levelsOffered.join(" · ")}
              />
            ) : null}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">
                Extracted Faculties &amp; Programmes
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-text-secondary)]">
                {collectedProfile.courses.detectedProgrammes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <OfficialSourceLink
              url={collectedProfile.courses.sourceUrl ?? officialUrl}
              label="Browse complete official course catalogue"
            />
          </div>
        ) : (
          <UnverifiedNotice
            sectionLabel="Course and programme listings"
            officialUrl={safeExternalUrl(collectedProfile?.courses.sourceUrl ?? null) ?? officialUrl}
            siteBlocked={siteBlocked}
          />
        )}
      </SectionShell>

      {/* 03. Tuition Fees */}
      <SectionShell
        id="tuition"
        number="03"
        title="Tuition Fees & Additional Charges"
        status={sectionStatuses.tuition}
        subtitle={
          detailedProfile
            ? `${detailedProfile.tuitionFees.academicYear} · Currency: ${detailedProfile.tuitionFees.currency}`
            : undefined
        }
      >
        {detailedProfile ? (
          <>
            <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-4 text-sm leading-relaxed text-[var(--color-text-primary)] font-medium tabular-nums">
              {detailedProfile.tuitionFees.annualFeeSummary}
            </div>
            <dl className="mt-4">
              <DataRow
                label="Undergraduate Tuition"
                value={detailedProfile.tuitionFees.undergraduateTuition}
              />
              <DataRow
                label="Postgraduate Tuition"
                value={detailedProfile.tuitionFees.postgraduateTuition}
              />
              <DataRow
                label="Mandatory Fees & Tax"
                value={detailedProfile.tuitionFees.additionalCharges}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.tuitionFees.tuitionUrl}
              label="Verify current fee schedule on university portal"
            />
          </>
        ) : collectedProfile && collectedProfile.tuition.extractedSnippets.length > 0 ? (
          <div className="space-y-4">
            <ul className="space-y-2.5">
              {collectedProfile.tuition.extractedSnippets.map((snippet) => (
                <li
                  key={snippet}
                  className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-4 text-sm leading-relaxed text-[var(--color-text-primary)] tabular-nums"
                >
                  {snippet}
                </li>
              ))}
            </ul>
            {country ? (
              <p className="text-xs text-[var(--color-text-secondary)]">
                Separated national international-tuition benchmark ({country.name}):{" "}
                {formatRange(country.tuitionRange)}/year.
              </p>
            ) : null}
            <OfficialSourceLink
              url={collectedProfile.tuition.sourceUrl ?? officialUrl}
              label="Verify current fee schedule on university portal"
            />
          </div>
        ) : (
          <UnverifiedNotice
            sectionLabel="Institution-specific tuition schedule"
            officialUrl={safeExternalUrl(collectedProfile?.tuition.sourceUrl ?? null) ?? officialUrl}
            siteBlocked={siteBlocked}
            countryGuidance={
              country
                ? `National benchmark (not specific to ${university.name}): typical international annual tuition in ${country.name} falls within ${formatRange(country.tuitionRange)}.`
                : undefined
            }
          />
        )}
      </SectionShell>

      {/* 04. Admission Requirements */}
      <SectionShell
        id="admissions"
        number="04"
        title="Admission Eligibility & Indian Student Requirements"
        status={sectionStatuses.admissions}
      >
        {detailedProfile ? (
          <>
            <dl>
              <DataRow
                label="Undergraduate Entry"
                value={detailedProfile.admissionRequirements.undergraduateEligibility}
              />
              <DataRow
                label="Postgraduate Entry"
                value={detailedProfile.admissionRequirements.postgraduateEligibility}
              />
              <DataRow
                label="Indian Students Guide"
                value={detailedProfile.admissionRequirements.indianStudentsGuidance}
              />
              <DataRow
                label="Required Subjects"
                value={detailedProfile.admissionRequirements.requiredSubjects}
              />
            </dl>
            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">
                Required Documents Checklist
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--color-text-secondary)]">
                {detailedProfile.admissionRequirements.requiredDocuments.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
            </div>
            <OfficialSourceLink
              url={detailedProfile.admissionRequirements.admissionsUrl}
              label="Open official admissions & country entry requirements"
            />
          </>
        ) : collectedProfile && collectedProfile.admissions.extractedRequirements.length > 0 ? (
          <div className="space-y-4">
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {collectedProfile.admissions.extractedRequirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
            <OfficialSourceLink
              url={collectedProfile.admissions.sourceUrl ?? officialUrl}
              label="Open official admissions & eligibility guide"
            />
          </div>
        ) : (
          <UnverifiedNotice
            sectionLabel="Admission & Indian board cutoffs"
            officialUrl={
              safeExternalUrl(collectedProfile?.admissions.sourceUrl ?? null) ?? officialUrl
            }
            siteBlocked={siteBlocked}
          />
        )}
      </SectionShell>

      {/* 05. English Language Requirements */}
      <SectionShell
        id="english"
        number="05"
        title="English Proficiency Requirements"
        status={sectionStatuses.english}
      >
        {detailedProfile ? (
          <>
            <dl>
              <DataRow label="IELTS Academic" value={detailedProfile.englishRequirements.ielts} />
              <DataRow label="TOEFL iBT" value={detailedProfile.englishRequirements.toefl} />
              <DataRow label="PTE Academic" value={detailedProfile.englishRequirements.pte} />
              <DataRow label="Duolingo (DET)" value={detailedProfile.englishRequirements.duolingo} />
              <DataRow
                label="Exemptions & Bridges"
                value={detailedProfile.englishRequirements.acceptedAlternatives}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.englishRequirements.englishUrl}
              label="Confirm accepted English tests & CBSE waivers"
            />
          </>
        ) : collectedProfile && collectedProfile.english.status === "verified" ? (
          <div className="space-y-4">
            <dl>
              <DataRow
                label="IELTS Academic"
                value={collectedProfile.english.ielts ?? "Not specified on crawled page"}
              />
              <DataRow
                label="TOEFL iBT"
                value={collectedProfile.english.toefl ?? "Not specified on crawled page"}
              />
              {collectedProfile.english.pte ? (
                <DataRow label="PTE Academic" value={collectedProfile.english.pte} />
              ) : null}
              {collectedProfile.english.duolingo ? (
                <DataRow label="Duolingo (DET)" value={collectedProfile.english.duolingo} />
              ) : null}
              {collectedProfile.english.notes ? (
                <DataRow label="Language Note" value={collectedProfile.english.notes} />
              ) : null}
            </dl>
            <OfficialSourceLink
              url={collectedProfile.english.sourceUrl ?? officialUrl}
              label="Confirm official language test exemptions & waivers"
            />
          </div>
        ) : (
          <UnverifiedNotice
            sectionLabel="Language score thresholds (IELTS / TOEFL / PTE)"
            officialUrl={safeExternalUrl(collectedProfile?.english.sourceUrl ?? null) ?? officialUrl}
            siteBlocked={siteBlocked}
            countryGuidance={country ? `Country language note: ${country.languageConsiderations}` : undefined}
          />
        )}
      </SectionShell>

      {/* 06. Scholarships & Financial Aid */}
      <SectionShell
        id="scholarships"
        number="06"
        title="Scholarships & Financial Aid"
        status={sectionStatuses.scholarships}
      >
        {detailedProfile ? (
          <div className="space-y-4">
            <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
              {detailedProfile.scholarships.summary}
            </p>
            <div className="grid gap-4">
              {detailedProfile.scholarships.awards.map((award) => {
                const awardUrl = safeExternalUrl(award.url ?? null);
                return (
                  <article
                    key={award.name}
                    className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                        {award.name}
                      </h3>
                      <span className="text-xs font-semibold text-[var(--color-accent-primary)] tabular-nums">
                        {award.deadline}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-[var(--color-text-primary)]">
                      Award: {award.awardAmount}
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                      Eligibility: {award.eligibility}
                    </p>
                    {awardUrl ? (
                      <p className="mt-2.5">
                        <a
                          href={awardUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
                        >
                          Scholarship guidelines <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </p>
                    ) : null}
                  </article>
                );
              })}
            </div>
            <OfficialSourceLink
              url={detailedProfile.scholarships.scholarshipsUrl}
              label="View all institutional scholarships & funding"
            />
          </div>
        ) : collectedProfile && collectedProfile.scholarships.extractedAwards.length > 0 ? (
          <div className="space-y-4">
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {collectedProfile.scholarships.extractedAwards.map((award) => (
                <li key={award}>{award}</li>
              ))}
            </ul>
            {country ? (
              <p className="text-xs text-[var(--color-text-secondary)]">
                National context: {country.scholarshipAvailability}
              </p>
            ) : null}
            <OfficialSourceLink
              url={collectedProfile.scholarships.sourceUrl ?? officialUrl}
              label="View official scholarships & funding portal"
            />
          </div>
        ) : (
          <UnverifiedNotice
            sectionLabel="Institutional scholarships and fee waivers"
            officialUrl={
              safeExternalUrl(collectedProfile?.scholarships.sourceUrl ?? null) ?? officialUrl
            }
            siteBlocked={siteBlocked}
            countryGuidance={
              country ? `Country scholarship context: ${country.scholarshipAvailability}` : undefined
            }
          />
        )}
      </SectionShell>

      {/* 07. Accommodation & Living Costs (Separated Country Benchmark) */}
      <SectionShell
        id="accommodation"
        number="07"
        title="Accommodation & Living Expenses"
        status={sectionStatuses.accommodation}
        subtitle="University campus housing vs separated national living benchmarks"
      >
        {detailedProfile ? (
          <>
            <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
              {detailedProfile.accommodationAndLiving.housingSummary}
            </p>
            <dl className="mt-4">
              <DataRow
                label="Campus Housing"
                value={detailedProfile.accommodationAndLiving.onCampusOptions}
              />
              <DataRow
                label="Off-Campus Options"
                value={detailedProfile.accommodationAndLiving.offCampusOptions}
              />
              <DataRow
                label="Est. Monthly Living"
                value={detailedProfile.accommodationAndLiving.estimatedMonthlyLiving}
              />
              <DataRow
                label="Food & Local Transit"
                value={detailedProfile.accommodationAndLiving.foodAndTransportNote}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.accommodationAndLiving.accommodationUrl}
              label="Explore official university accommodation portal"
            />
          </>
        ) : collectedProfile && collectedProfile.accommodation.summary ? (
          <>
            <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
              {collectedProfile.accommodation.summary}
            </p>
            <OfficialSourceLink
              url={collectedProfile.accommodation.sourceUrl ?? officialUrl}
              label="Explore official university housing portal"
            />
          </>
        ) : (
          <UnverifiedNotice
            sectionLabel="Institution-specific dormitory rates"
            officialUrl={
              safeExternalUrl(collectedProfile?.accommodation.sourceUrl ?? null) ?? officialUrl
            }
            siteBlocked={siteBlocked}
          />
        )}

        <CountryPolicyBlock title={`National Living Cost Benchmark (${countryName})`} country={country}>
          {country ? (
            <div className="space-y-1.5 tabular-nums">
              <p>
                <strong className="text-[var(--color-text-primary)]">Monthly living benchmark:</strong>{" "}
                {formatRange(country.monthlyLivingCost)}/month ({formatRange(country.annualLivingCost)}/year).
              </p>
              <p>
                <strong className="text-[var(--color-text-primary)]">Regional variation:</strong>{" "}
                {country.cityNote}
              </p>
            </div>
          ) : null}
        </CountryPolicyBlock>
      </SectionShell>

      {/* 08. Career Opportunities */}
      <SectionShell
        id="careers"
        number="08"
        title="Career Services & Graduate Outcomes"
        status={sectionStatuses.careers}
      >
        {detailedProfile ? (
          <>
            <dl>
              <DataRow
                label="Career Support"
                value={detailedProfile.careerOpportunities.careerServices}
              />
              <DataRow
                label="Internships & Co-Op"
                value={detailedProfile.careerOpportunities.internshipsAndPlacements}
              />
              <DataRow
                label="Industry Links"
                value={detailedProfile.careerOpportunities.industryConnections}
              />
              <DataRow
                label="Outcomes Note"
                value={detailedProfile.careerOpportunities.graduateEmploymentNote}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.careerOpportunities.careersUrl}
              label="Visit official career services portal"
            />
          </>
        ) : collectedProfile && collectedProfile.careerOpportunities.summary ? (
          <>
            <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
              {collectedProfile.careerOpportunities.summary}
            </p>
            {country ? (
              <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
                Key growth sectors in {country.name}: {country.careerStrengths.join(", ")}.
              </p>
            ) : null}
            <OfficialSourceLink
              url={collectedProfile.careerOpportunities.sourceUrl ?? officialUrl}
              label="Visit official career services & employability portal"
            />
          </>
        ) : (
          <UnverifiedNotice
            sectionLabel="University career services & internship placements"
            officialUrl={
              safeExternalUrl(collectedProfile?.careerOpportunities.sourceUrl ?? null) ?? officialUrl
            }
            siteBlocked={siteBlocked}
            countryGuidance={
              country ? `Sector demand in ${country.name}: ${country.careerStrengths.join(", ")}.` : undefined
            }
          />
        )}
      </SectionShell>

      {/* 09. Rankings & Recognition */}
      <SectionShell
        id="rankings"
        number="09"
        title="Rankings & Official Accreditation"
        status={sectionStatuses.rankings}
      >
        {detailedProfile ? (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {detailedProfile.rankingsAndRecognition.rankings.map((r) => (
                <div
                  key={r.body}
                  className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-accent-primary)]">
                    {r.body}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[var(--color-text-primary)] tabular-nums">
                    {r.rankOrStatus}
                  </p>
                </div>
              ))}
            </div>
            <dl>
              <DataRow
                label="Accreditations"
                value={detailedProfile.rankingsAndRecognition.accreditations.join(" · ")}
              />
              <DataRow
                label="Degree Recognition"
                value={detailedProfile.rankingsAndRecognition.degreeRecognition}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.rankingsAndRecognition.rankingsUrl}
              label="Verify official accreditation & facts"
            />
          </div>
        ) : collectedProfile &&
          (collectedProfile.rankings.accreditations.length > 0 ||
            collectedProfile.rankings.extractedMentions.length > 0) ? (
          <div className="space-y-4">
            {collectedProfile.rankings.accreditations.length > 0 ? (
              <dl>
                <DataRow
                  label="Verified Recognition"
                  value={collectedProfile.rankings.accreditations.join(" · ")}
                />
              </dl>
            ) : null}
            {collectedProfile.rankings.extractedMentions.length > 0 ? (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">
                  Institutional Ranking &amp; Accreditation Notes
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-text-secondary)]">
                  {collectedProfile.rankings.extractedMentions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <OfficialSourceLink
              url={collectedProfile.rankings.sourceUrl ?? officialUrl}
              label="Verify official institutional facts & registry"
            />
          </div>
        ) : (
          <UnverifiedNotice
            sectionLabel="Rankings and statutory accreditation records"
            officialUrl={
              safeExternalUrl(collectedProfile?.rankings.sourceUrl ?? null) ?? officialUrl
            }
            siteBlocked={siteBlocked}
          />
        )}
      </SectionShell>

      {/* 10. Campus & Student Life */}
      <SectionShell
        id="campus-life"
        number="10"
        title="Campus Facilities & Student Community"
        status={sectionStatuses["campus-life"]}
      >
        {detailedProfile ? (
          <>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">
                Key Facilities &amp; Infrastructure
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--color-text-secondary)]">
                {detailedProfile.campusAndStudentLife.facilities.map((fac) => (
                  <li key={fac}>{fac}</li>
                ))}
              </ul>
            </div>
            <dl className="mt-4">
              <DataRow
                label="Clubs & Societies"
                value={detailedProfile.campusAndStudentLife.clubsAndCommunity}
              />
              <DataRow
                label="International Mix"
                value={detailedProfile.campusAndStudentLife.internationalCommunity}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.campusAndStudentLife.campusLifeUrl}
              label="Explore campus life & student clubs"
            />
          </>
        ) : collectedProfile && collectedProfile.campusFacilities.extractedFacilities.length > 0 ? (
          <div className="space-y-4">
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--color-text-secondary)]">
              {collectedProfile.campusFacilities.extractedFacilities.map((fac) => (
                <li key={fac}>{fac}</li>
              ))}
            </ul>
            <OfficialSourceLink
              url={collectedProfile.campusFacilities.sourceUrl ?? officialUrl}
              label="Explore official campus life & facilities"
            />
          </div>
        ) : (
          <UnverifiedNotice
            sectionLabel="Campus facilities and student organizations"
            officialUrl={
              safeExternalUrl(collectedProfile?.campusFacilities.sourceUrl ?? null) ?? officialUrl
            }
            siteBlocked={siteBlocked}
          />
        )}
      </SectionShell>

      {/* 11. Student Support */}
      <SectionShell
        id="support"
        number="11"
        title="International & Academic Support Services"
        status={sectionStatuses.support}
      >
        {detailedProfile ? (
          <>
            <dl>
              <DataRow
                label="International Office"
                value={detailedProfile.studentSupport.internationalOffice}
              />
              <DataRow
                label="Academic Support"
                value={detailedProfile.studentSupport.academicSupport}
              />
              <DataRow
                label="Health & Wellbeing"
                value={detailedProfile.studentSupport.wellbeingAndCounselling}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.studentSupport.supportUrl}
              label="Contact international student support"
            />
          </>
        ) : collectedProfile && collectedProfile.studentSupport.summary ? (
          <>
            <p className="text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
              {collectedProfile.studentSupport.summary}
            </p>
            <OfficialSourceLink
              url={collectedProfile.studentSupport.sourceUrl ?? officialUrl}
              label="Open official student support services"
            />
          </>
        ) : (
          <UnverifiedNotice
            sectionLabel="Student counselling and international onboarding services"
            officialUrl={
              safeExternalUrl(collectedProfile?.studentSupport.sourceUrl ?? null) ?? officialUrl
            }
            siteBlocked={siteBlocked}
          />
        )}
      </SectionShell>

      {/* 12. Visa & Work Opportunities (Strict Separation: University Admin vs National Visa Rules) */}
      <SectionShell
        id="visa-work"
        number="12"
        title="Student Visa & Post-Study Work Opportunities"
        status={sectionStatuses["visa-work"]}
        subtitle="Institutional visa sponsorship kept strictly distinct from government immigration policy"
      >
        {detailedProfile ? (
          <>
            <dl>
              <DataRow
                label="University Visa Desk"
                value={detailedProfile.visaAndWork.universityVisaSupport}
              />
              <DataRow label="Policy Scope Note" value={detailedProfile.visaAndWork.visaNote} />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.visaAndWork.universityComplianceUrl}
              label="Visit official visa compliance portal"
            />
          </>
        ) : (
          <UnverifiedNotice
            sectionLabel="University visa sponsorship desk"
            officialUrl={
              safeExternalUrl(
                collectedProfile?.sectionLinks.visaUrl ??
                  collectedProfile?.studentSupport.sourceUrl ??
                  null,
              ) ?? officialUrl
            }
            siteBlocked={siteBlocked}
          />
        )}

        <CountryPolicyBlock title={`Government Immigration & Work Policy (${countryName})`} country={country}>
          {country ? (
            <dl className="space-y-2">
              <div>
                <dt className="font-semibold text-[var(--color-text-primary)]">Visa proof of funds:</dt>
                <dd>{country.visaFinancialRequirement}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--color-text-primary)]">Work while studying:</dt>
                <dd>{country.workWhileStudying}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--color-text-primary)]">Post-study work route:</dt>
                <dd>
                  {country.postStudyRoute} ({country.postStudyDuration}) — {country.postStudyEligibility}
                </dd>
              </div>
              {country.importantWarnings.length ? (
                <div>
                  <dt className="font-semibold text-[var(--color-text-primary)]">Important cautions:</dt>
                  <dd>{country.importantWarnings.join(" · ")}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
        </CountryPolicyBlock>
      </SectionShell>

      {/* 13. Application Process */}
      <SectionShell
        id="application"
        number="13"
        title="Application Process, Intakes & Deadlines"
        status={sectionStatuses.application}
      >
        {detailedProfile ? (
          <div className="space-y-4">
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {detailedProfile.applicationProcess.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <dl>
              <DataRow
                label="Application Fee"
                value={detailedProfile.applicationProcess.applicationFee}
              />
              <DataRow
                label="Available Intakes"
                value={detailedProfile.applicationProcess.intakes.join(" · ")}
              />
              <DataRow
                label="Key Deadlines"
                value={detailedProfile.applicationProcess.deadlines}
              />
            </dl>
            <OfficialSourceLink
              url={detailedProfile.applicationProcess.applicationPortalUrl}
              label="Go to official application portal"
            />
          </div>
        ) : collectedProfile && collectedProfile.deadlines.extractedIntakesAndDates.length > 0 ? (
          <div className="space-y-4">
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {collectedProfile.deadlines.extractedIntakesAndDates.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <OfficialSourceLink
              url={collectedProfile.deadlines.sourceUrl ?? officialUrl}
              label="Confirm intake schedule & deadlines on official portal"
            />
          </div>
        ) : (
          <UnverifiedNotice
            sectionLabel="Intake schedule, fees, and portal deadlines"
            officialUrl={
              safeExternalUrl(
                collectedProfile?.deadlines.sourceUrl ??
                  collectedProfile?.admissions.sourceUrl ??
                  null,
              ) ?? officialUrl
            }
            siteBlocked={siteBlocked}
          />
        )}
      </SectionShell>

      {/* 14. Advantages & Considerations */}
      <SectionShell
        id="advantages"
        number="14"
        title="Advantages & Key Considerations"
        status={sectionStatuses.advantages}
      >
        {detailedProfile ? (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-positive/25 bg-positive/5 p-5">
              <h3 className="text-sm font-semibold text-positive">Key Advantages</h3>
              <ul className="mt-2.5 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {detailedProfile.advantagesAndConsiderations.advantages.map((adv) => (
                  <li key={adv}>{adv}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-caution/30 bg-caution/5 p-5">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[var(--color-text-primary)]">
                <ShieldAlert className="h-4 w-4 text-caution shrink-0" aria-hidden="true" />
                Practical Considerations
              </h3>
              <ul className="mt-2.5 list-disc space-y-2 pl-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {detailedProfile.advantagesAndConsiderations.considerations.map((con) => (
                  <li key={con}>{con}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : collectedProfile ? (
          <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-5 text-sm leading-relaxed text-[var(--color-text-secondary)] space-y-2">
            <p className="font-medium text-[var(--color-text-primary)]">
              Verified Directory Profile Notes ({resolved.verifiedSectionCount}/15 sections populated)
            </p>
            <p>
              Data above is extracted directly from{" "}
              {collectedProfile.sources.length} official source
              {collectedProfile.sources.length === 1 ? "" : "s"} (official institutional pages,
              ROR Registry, and Wikidata). Sections marked unavailable should be confirmed directly
              via the linked official portals before submitting an application.
            </p>
          </div>
        ) : (
          <UnverifiedNotice
            sectionLabel="Verified comparative trade-offs"
            officialUrl={officialUrl}
          />
        )}
      </SectionShell>

      {/* 15. University FAQs & Official Sources */}
      <SectionShell
        id="faqs"
        number="15"
        title="University FAQs & Official Source Registry"
        status={sectionStatuses.faqs}
      >
        {detailedProfile ? (
          <div className="space-y-6">
            <div className="divide-y divide-[var(--color-border-subtle)] rounded-xl border border-[var(--color-border-subtle)]">
              {detailedProfile.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="p-4 sm:p-5">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`uni-faq-panel-${idx}`}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 text-left text-sm sm:text-[15px] font-semibold text-[var(--color-text-primary)]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-[var(--color-text-secondary)] transition-transform duration-200",
                            isOpen ? "rotate-180" : "",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen ? (
                      <p
                        id={`uni-faq-panel-${idx}`}
                        className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                      >
                        {faq.answer}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
                Verified Official Sources · Checked {detailedProfile.lastVerified}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {detailedProfile.sources.map((src) => {
                  const safe = safeExternalUrl(src.url);
                  if (!safe) return null;
                  return (
                    <li key={safe} className="flex flex-wrap items-baseline justify-between gap-2">
                      <a
                        href={safe}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[var(--color-accent-primary)] hover:underline underline-offset-4"
                      >
                        {src.label}
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      {src.category ? (
                        <span className="text-xs text-[var(--color-text-secondary)]">{src.category}</span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ) : collectedProfile ? (
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
                Official Sources &amp; Registries Checked · {collectedProfile.lastVerified}
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {collectedProfile.sources.map((src) => {
                  const safe = safeExternalUrl(src.url);
                  if (!safe) return null;
                  return (
                    <li key={safe} className="flex flex-wrap items-baseline justify-between gap-2">
                      <a
                        href={safe}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[var(--color-accent-primary)] hover:underline underline-offset-4"
                      >
                        {src.label}
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <span className="text-xs text-[var(--color-text-secondary)]">
                        {src.sourceType} · {src.verifiedAt}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <UnverifiedNotice
              sectionLabel="University-specific FAQs"
              officialUrl={officialUrl}
            />
            {officialUrl ? (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
                  Verified Directory Source
                </h3>
                <p className="mt-2 text-sm">
                  <a
                    href={officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--color-accent-primary)] hover:underline"
                  >
                    Official Institution Website ({officialUrl})
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </p>
              </div>
            ) : null}
          </div>
        )}
      </SectionShell>
    </div>
  );
}
