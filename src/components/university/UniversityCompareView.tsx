import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Plus, Search, X } from "lucide-react";
import { COUNTRIES, UNIVERSITIES, type ResolvedUniversityProfile, type University } from "../../data/studyAbroad.js";
import { safeExternalUrl } from "../../lib/text";
import { resolveUniversityProfile } from "../../lib/universityProfileResolver";
import { VerificationBadge } from "./VerificationBadge";

interface UniversityCompareViewProps {
  selectedIds: string[];
  onAddId: (id: string) => void;
  onRemoveId: (id: string) => void;
  onClear: () => void;
  onBackToDirectory: () => void;
}

function formatRange(range: { min: number; max: number; currency: string }) {
  const fmt = (n: number) => new Intl.NumberFormat("en-IN").format(n);
  return `${range.currency} ${fmt(range.min)}–${fmt(range.max)}`;
}

function extractFieldValue(
  resolved: ResolvedUniversityProfile,
  field:
    | "location"
    | "courses"
    | "tuition"
    | "admissions"
    | "english"
    | "scholarships"
    | "accommodation"
    | "careers"
    | "rankings"
    | "postStudyWork",
): string {
  const { university, country, countryName, detailedProfile, collectedProfile } = resolved;

  if (field === "location") {
    const founded = detailedProfile
      ? `Est. ${detailedProfile.overview.foundedYear.split(" ")[0]}`
      : collectedProfile?.foundedYear
        ? `Est. ${collectedProfile.foundedYear}`
        : null;
    return [
      `${university.city}, ${countryName}`,
      university.ownership,
      founded,
    ]
      .filter(Boolean)
      .join(" · ");
  }

  if (field === "courses") {
    if (detailedProfile) {
      const tracks = [
        ...detailedProfile.coursesAndProgrammes.undergraduate.slice(0, 3),
        ...detailedProfile.coursesAndProgrammes.postgraduate.slice(0, 2),
      ];
      return `${tracks.join(" · ")} (${detailedProfile.coursesAndProgrammes.durations})`;
    }
    if (collectedProfile?.courses.detectedProgrammes.length) {
      return collectedProfile.courses.detectedProgrammes.slice(0, 5).join(" · ");
    }
    return "Not machine-readable on official site — check institutional portal";
  }

  if (field === "tuition") {
    if (detailedProfile) {
      return `${detailedProfile.tuitionFees.annualFeeSummary} (${detailedProfile.tuitionFees.academicYear})`;
    }
    if (collectedProfile?.tuition.extractedSnippets.length) {
      return collectedProfile.tuition.extractedSnippets[0];
    }
    return country
      ? `Unverified at university level · National benchmark: ${formatRange(country.tuitionRange)}/yr`
      : "Unverified — check university website";
  }

  if (field === "admissions") {
    if (detailedProfile) {
      return detailedProfile.admissionRequirements.indianStudentsGuidance;
    }
    if (collectedProfile?.admissions.extractedRequirements.length) {
      return collectedProfile.admissions.extractedRequirements[0];
    }
    return "Unverified — confirm entry criteria on admissions portal";
  }

  if (field === "english") {
    if (detailedProfile) {
      return `IELTS: ${detailedProfile.englishRequirements.ielts} | TOEFL: ${detailedProfile.englishRequirements.toefl}`;
    }
    if (collectedProfile?.english.status === "verified") {
      return [
        collectedProfile.english.ielts ? `IELTS: ${collectedProfile.english.ielts}` : null,
        collectedProfile.english.toefl ? `TOEFL: ${collectedProfile.english.toefl}` : null,
        collectedProfile.english.pte ? `PTE: ${collectedProfile.english.pte}` : null,
        collectedProfile.english.notes ?? null,
      ]
        .filter(Boolean)
        .join(" · ");
    }
    return country ? `Country note: ${country.languageConsiderations}` : "Unverified";
  }

  if (field === "scholarships") {
    if (detailedProfile) {
      return `${detailedProfile.scholarships.awards.map((a) => a.name).slice(0, 3).join(" · ")}`;
    }
    if (collectedProfile?.scholarships.extractedAwards.length) {
      return collectedProfile.scholarships.extractedAwards.slice(0, 3).join(" · ");
    }
    return country
      ? `Unverified university awards · National: ${country.scholarshipAvailability}`
      : "Unverified";
  }

  if (field === "accommodation") {
    const national = country ? `Country avg: ${formatRange(country.monthlyLivingCost)}/mo` : "";
    if (detailedProfile) {
      return `${detailedProfile.accommodationAndLiving.estimatedMonthlyLiving}${national ? ` (${national})` : ""}`;
    }
    if (collectedProfile?.accommodation.summary) {
      return `${collectedProfile.accommodation.summary}${national ? ` · ${national}` : ""}`;
    }
    return national || "Unverified";
  }

  if (field === "careers") {
    if (detailedProfile) {
      return detailedProfile.careerOpportunities.internshipsAndPlacements;
    }
    if (collectedProfile?.careerOpportunities.summary) {
      return collectedProfile.careerOpportunities.summary;
    }
    return country
      ? `Country sector demand: ${country.careerStrengths.slice(0, 3).join(", ")}`
      : "Unverified";
  }

  if (field === "rankings") {
    if (detailedProfile) {
      return detailedProfile.rankingsAndRecognition.rankings
        .slice(0, 2)
        .map((r) => `${r.body}: ${r.rankOrStatus}`)
        .join(" · ");
    }
    if (collectedProfile?.rankings.extractedMentions.length) {
      return collectedProfile.rankings.extractedMentions[0];
    }
    if (collectedProfile?.rankings.accreditations.length) {
      return collectedProfile.rankings.accreditations.join(" · ");
    }
    return "Unverified";
  }

  // postStudyWork (always separated country policy)
  return country
    ? `${country.postStudyRoute} (${country.postStudyDuration}) · Work while studying: ${country.workWhileStudying}`
    : "Check official immigration portal";
}

const COMPARE_ROWS: Array<{
  key:
    | "location"
    | "courses"
    | "tuition"
    | "admissions"
    | "english"
    | "scholarships"
    | "accommodation"
    | "careers"
    | "rankings"
    | "postStudyWork";
  label: string;
}> = [
  { key: "location", label: "City, Country & Founded" },
  { key: "courses", label: "Courses & Programmes" },
  { key: "tuition", label: "Tuition Fees" },
  { key: "admissions", label: "Admission Requirements" },
  { key: "english", label: "English (IELTS / TOEFL)" },
  { key: "scholarships", label: "Scholarships & Aid" },
  { key: "accommodation", label: "Living & Housing" },
  { key: "careers", label: "Career Services & Co-Op" },
  { key: "rankings", label: "Rankings & Recognition" },
  { key: "postStudyWork", label: "Post-Study Work (Country)" },
];

export function UniversityCompareView({
  selectedIds,
  onAddId,
  onRemoveId,
  onClear,
  onBackToDirectory,
}: UniversityCompareViewProps) {
  const [pickerQuery, setPickerQuery] = useState("");

  const resolvedList = useMemo(() => {
    return selectedIds
      .map((id) => UNIVERSITIES.find((u) => u.id === id))
      .filter((u): u is University => Boolean(u))
      .map((u) => resolveUniversityProfile(u));
  }, [selectedIds]);

  const searchSuggestions = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    const selectedSet = new Set(selectedIds);
    const pool = UNIVERSITIES.filter((u) => !selectedSet.has(u.id));
    if (!q) {
      return pool.slice(0, 8);
    }
    return pool
      .filter((u) => {
        const cName = COUNTRIES.find((c) => c.id === u.countryId)?.name ?? u.countryId;
        return `${u.name} ${u.city} ${cName}`.toLowerCase().includes(q);
      })
      .slice(0, 10);
  }, [pickerQuery, selectedIds]);

  return (
    <div className="container-content py-10 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToDirectory}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to university directory
        </button>

        {resolvedList.length > 0 ? (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            Clear selection ({resolvedList.length})
          </button>
        ) : null}
      </div>

      <header className="mt-6 border-b border-[var(--color-border-subtle)] pb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-primary)]">
          Side-by-Side University Comparison
        </p>
        <h1 className="mt-2 text-[30px] sm:text-[40px] font-semibold tracking-tight text-[var(--color-text-primary)]">
          Compare Universities Directly
        </h1>
        <p className="mt-2.5 max-w-3xl text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
          Compare up to 4 of NAVORA&apos;s {UNIVERSITIES.length} listed universities across courses,
          tuition, admissions, English scores, scholarships, living costs, and country post-study work routes.
        </p>
      </header>

      {/* University picker bar */}
      {resolvedList.length < 4 ? (
        <section
          aria-label="Add university to comparison"
          className="mt-6 rounded-[20px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-4 sm:p-5"
        >
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
              Add university ({resolvedList.length}/4 selected)
            </span>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-secondary)]"
                aria-hidden="true"
              />
              <input
                type="search"
                className="field pl-9"
                value={pickerQuery}
                onChange={(e) => setPickerQuery(e.target.value)}
                placeholder="Search any of 598 universities by name, city, or country..."
              />
            </div>
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {searchSuggestions.map((uni) => {
              const cName = COUNTRIES.find((c) => c.id === uni.countryId)?.name ?? uni.countryId;
              return (
                <button
                  key={uni.id}
                  type="button"
                  onClick={() => {
                    onAddId(uni.id);
                    setPickerQuery("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-control border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)] transition hover:border-[var(--color-accent-primary)] hover:text-[var(--color-accent-primary)]"
                >
                  <Plus className="h-3.5 w-3.5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  <span>{uni.name}</span>
                  <span className="text-[11px] text-[var(--color-text-secondary)]">({cName})</span>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {resolvedList.length === 0 ? (
        <div className="mt-8 rounded-[20px] border border-dashed border-[var(--color-border-subtle)] p-10 text-center">
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
            No universities selected yet
          </h2>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            Use the search bar above to pick up to 4 universities to compare side by side.
          </p>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-[20px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] shadow-card">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]">
                <th className="w-48 p-4 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)] align-top">
                  Criteria
                </th>
                {resolvedList.map((resolved) => {
                  const officialUrl = safeExternalUrl(
                    resolved.detailedProfile?.overview.officialPortalUrl ??
                      resolved.collectedProfile?.officialPortalUrl ??
                      resolved.university.website,
                  );
                  return (
                    <th key={resolved.university.id} className="p-4 align-top min-w-[230px]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-primary)]">
                            {resolved.countryName}
                          </p>
                          <Link
                            to={`/study-abroad/universities/${resolved.university.id}`}
                            className="mt-1 block text-base font-semibold leading-snug text-[var(--color-text-primary)] hover:text-[var(--color-accent-primary)] hover:underline"
                          >
                            {resolved.detailedProfile?.overview.fullName ?? resolved.university.name}
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveId(resolved.university.id)}
                          aria-label={`Remove ${resolved.university.name} from comparison`}
                          className="rounded-full p-1 text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-canvas)] hover:text-[var(--color-text-primary)]"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-2.5">
                        <VerificationBadge
                          compact
                          state={resolved.verificationState}
                          lastVerified={resolved.lastVerified}
                          verifiedSectionCount={resolved.verifiedSectionCount}
                          totalSectionCount={resolved.totalSectionCount}
                        />
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                        <Link
                          to={`/study-abroad/universities/${resolved.university.id}`}
                          className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent-primary)] hover:underline"
                        >
                          Full profile <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                        {officialUrl ? (
                          <a
                            href={officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                          >
                            Portal <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)] text-sm">
              {COMPARE_ROWS.map((row) => (
                <tr key={row.key} className="align-top">
                  <th
                    scope="row"
                    className="p-4 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--color-text-secondary)] bg-[var(--color-bg-subtle)]/50"
                  >
                    {row.label}
                  </th>
                  {resolvedList.map((resolved) => (
                    <td
                      key={`${row.key}-${resolved.university.id}`}
                      className="p-4 leading-relaxed text-[var(--color-text-primary)] tabular-nums"
                    >
                      {extractFieldValue(resolved, row.key)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
