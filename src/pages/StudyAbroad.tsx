import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Globe2,
  GraduationCap,
  Landmark,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Users,
  WalletCards,
  X,
} from "lucide-react";
import { Badge, Button } from "../components/ui";
import { useApp } from "../context/AppContext";
import {
  annualCostINR,
  BUDGET_RANGES,
  COUNTRIES,
  FIELD_MATRIX,
  FX,
  UNIVERSITIES,
  type StudyCountry,
  type University,
} from "../data/studyAbroad.js";
import { trackEvent } from "../lib/analytics";
import { STUDY_ABROAD_COMPARISON_ROWS } from "../lib/comparisonTables";
import { STUDY_ABROAD_FAQS } from "../lib/faqContent";
import { modalBackdropVariants, modalPanelVariants } from "../lib/motion";
import {
  InteractiveButtonCard,
  InteractiveCard,
  InteractiveLinkCard,
} from "../components/InteractiveCard";
import { safeExternalUrl } from "../lib/text";
import { getEnrichedUniversitySummary } from "../lib/universityProfileResolver";
import { useCollectedProfiles } from "../lib/useCollectedProfiles";
import { UniversityCompareView } from "../components/university/UniversityCompareView";
import { StudyAbroadChatAssessment } from "../components/studyAbroad/StudyAbroadChatAssessment";
import { StudyAbroadAssessmentResults } from "../components/studyAbroad/StudyAbroadAssessmentResults";
import type { StudyAbroadAssessmentResult } from "../services/studyAbroadAssessmentEngine";

function daysSince(dateIso: string): number {
  const t = Date.parse(dateIso);
  return Number.isNaN(t) ? Infinity : Math.floor((Date.now() - t) / 86_400_000);
}

function formatAsOf(dateIso: string): string {
  const t = Date.parse(dateIso);
  return Number.isNaN(t)
    ? "date unknown"
    : new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

type View = "landing" | "universities" | "explore" | "plan" | "compare" | "assessment" | "assessment-results";

const PAGE_SIZE = 12;

const countryName = (id: string) => COUNTRIES.find((country) => country.id === id)?.name ?? id;

const studyLevels = [
  "Bachelor's after Class 12",
  "Master's after graduation",
  "MBA / Management",
  "PhD / Research",
  "Still exploring",
];

const goals = [
  "Software Engineering",
  "AI / Machine Learning",
  "Data Science",
  "Mechanical",
  "Electrical / Electronics",
  "Finance",
  "Design",
  "Renewable Energy / Sustainability",
  "Not sure yet",
];

function formatINR(value: number) {
  if (!Number.isFinite(value)) return "Flexible";
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
  return `₹${Math.round(value / 100000)}L`;
}

// 5 Core destination cards matching the reference image layout
const PRIMARY_DESTINATIONS = [
  {
    id: "usa",
    name: "USA",
    countryId: "usa",
    fullName: "United States",
    image: "/images/study-abroad/dest-usa.jpg",
  },
  {
    id: "uk",
    name: "UK",
    countryId: "uk",
    fullName: "United Kingdom",
    image: "/images/study-abroad/dest-uk.jpg",
  },
  {
    id: "germany",
    name: "Germany",
    countryId: "germany",
    fullName: "Germany",
    image: "/images/study-abroad/dest-germany.jpg",
  },
  {
    id: "canada",
    name: "Canada",
    countryId: "canada",
    fullName: "Canada",
    image: "/images/study-abroad/dest-canada.jpg",
  },
  {
    id: "australia",
    name: "Australia",
    countryId: "australia",
    fullName: "Australia",
    image: "/images/study-abroad/dest-australia.jpg",
  },
];

// Curated scholarships directory
const SCHOLARSHIPS_TO_EXPLORE = [
  {
    id: "fulbright",
    country: "USA",
    countryId: "usa",
    level: "Master's",
    workExperience: "Work experience required (3+ yrs full-time paid)",
    lastChecked: "2026-11-30",
    name: "Fulbright-Nehru Master's Fellowships",
    provider: "USIEF / US Department of State",
    coverage: "Full tuition, living stipend, airfare & health insurance",
    eligibility: "Indian graduates with at least 3 years full-time paid professional work experience; leadership potential.",
    url: "https://www.usief.org.in",
  },
  {
    id: "chevening",
    country: "UK",
    countryId: "uk",
    level: "Master's",
    workExperience: "Work experience required (min 2 yrs / 2,800 hrs)",
    lastChecked: "2026-11-30",
    name: "Chevening Scholarships",
    provider: "UK Foreign, Commonwealth & Development Office",
    coverage: "Fully funded: 100% university tuition fees, monthly living stipend, return flights",
    eligibility: "Indian passport holders with minimum 2 years (2,800 hours) post-graduation work experience applying to 1-year master's.",
    url: "https://www.chevening.org",
  },
  {
    id: "commonwealth",
    country: "UK",
    countryId: "uk",
    level: "Master's",
    workExperience: "No minimum work experience required",
    lastChecked: "2026-11-30",
    name: "Commonwealth Master's Scholarships",
    provider: "Commonwealth Scholarship Commission",
    coverage: "Full tuition fees, monthly allowance (~£1,452–£1,781+/mo depending on London rate), airfare",
    eligibility: "High-achieving students from Commonwealth countries unable to afford UK study.",
    url: "https://cscuk.fcdo.gov.uk",
  },
  {
    id: "daad",
    country: "Germany",
    countryId: "germany",
    level: "Master's",
    workExperience: "Varies by programme (2 yrs required for EPOS)",
    lastChecked: "2026-11-30",
    name: "DAAD Study Scholarships for Master's",
    provider: "German Academic Exchange Service",
    coverage: "€992/month living stipend, travel allowance, health insurance",
    eligibility: "Graduates with strong academic records; EPOS development-related tracks require 2+ years professional experience.",
    url: "https://www.daad.de",
  },
  {
    id: "deutschlandstipendium",
    country: "Germany",
    countryId: "germany",
    level: "Bachelor's & Master's",
    workExperience: "No work experience required",
    lastChecked: "2026-11-30",
    name: "Deutschlandstipendium Merit Award",
    provider: "Federal Government & Private Sponsors",
    coverage: "€300/month income-independent merit funding for at least 2 semesters",
    eligibility: "High-achieving first-year or enrolled students across participating German universities.",
    url: "https://www.deutschlandstipendium.de",
  },
  {
    id: "pearson",
    country: "Canada",
    countryId: "canada",
    level: "Undergraduate",
    workExperience: "No work experience required (school nomination)",
    lastChecked: "2026-11-30",
    name: "Lester B. Pearson International Scholarship",
    provider: "University of Toronto",
    coverage: "Full tuition, books, incidental fees, and full residence support for 4 years",
    eligibility: "Exceptional academic achievers and school leaders nominated by their high school for undergraduate entry.",
    url: "https://future.utoronto.ca/pearson",
  },
  {
    id: "ontario-trillium",
    country: "Canada",
    countryId: "canada",
    level: "PhD",
    workExperience: "No work experience required (university nomination)",
    lastChecked: "2026-11-30",
    name: "Ontario Graduate & Trillium Awards",
    provider: "Government of Ontario & Partner Universities",
    coverage: "Trillium: CAD $40,000/yr for international PhD students (OGS: $5,000/term)",
    eligibility: "Doctoral students (OTS) or graduate students (OGS) nominated at participating Ontario universities.",
    url: "https://www.ouac.on.ca",
  },
  {
    id: "australia-awards",
    country: "Australia",
    countryId: "australia",
    level: "Master's",
    workExperience: "Work / leadership experience strengthened for target sectors",
    lastChecked: "2026-11-30",
    name: "Australia Awards Scholarships",
    provider: "Department of Foreign Affairs and Trade (DFAT)",
    coverage: "Full tuition, return air travel, establishment allowance, contribution to living expenses",
    eligibility: "Targeted postgraduate applicants committed to national development goals (check current India call).",
    url: "https://www.dfat.gov.au",
  },
  {
    id: "rtp",
    country: "Australia",
    countryId: "australia",
    level: "Master's by Research & PhD",
    workExperience: "No work experience required (research track)",
    lastChecked: "2026-11-30",
    name: "Research Training Program (RTP)",
    provider: "Australian Commonwealth Government",
    coverage: "Full tuition fee offset + annual living stipend (typically AUD $35,000–$44,000+/year)",
    eligibility: "Master by Research or PhD candidates admitted at participating Australian universities.",
    url: "https://www.education.gov.au/research-block-grants/research-training-program",
  },
];

function CountryCard({
  country,
  onOpenUniversities,
}: {
  country: StudyCountry;
  onOpenUniversities?: (countryId: string) => void;
}) {
  const universityCount = UNIVERSITIES.filter((university) => university.countryId === country.id).length;
  const annualCost = annualCostINR(country);
  const tuitionMin = Math.round(country.tuitionRange.min * (FX[country.currency] || 83));

  return (
    <InteractiveCard
      as="article"
      size="large"
      className="overflow-hidden rounded-[20px] border border-[#E3E9F2] bg-white shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-[#CBD5E1] hover:shadow-md"
    >
      <div className="grid lg:grid-cols-[220px_1fr]">
        <div className="flex min-h-40 flex-col justify-between bg-[#E9F0FB] p-5">
          <div>
            <p className="text-[48px] leading-none" aria-hidden="true">
              {String.fromCodePoint(
                ...country.code
                  .toUpperCase()
                  .split("")
                  .map((character) => 127397 + character.charCodeAt(0)),
              )}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#1D6AE5]">
              {country.region}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#52627C]">{universityCount} universities listed</p>
            {onOpenUniversities && universityCount > 0 ? (
              <button
                type="button"
                onClick={() => onOpenUniversities(country.id)}
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#1D6AE5] hover:underline"
              >
                <span>View {country.name} universities</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[24px] font-semibold tracking-tight text-[#0B1729]">{country.name}</h2>
              <p className="mt-1 text-sm text-[#52627C]">
                {country.postStudyRoute} · {country.postStudyDuration}
              </p>
            </div>
            <div>
              {safeExternalUrl(country.sourceUrl) ? (
                <a
                  href={safeExternalUrl(country.sourceUrl)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#1D6AE5] underline underline-offset-4"
                >
                  Official source
                </a>
              ) : null}
              <p className="mt-1 text-xs text-[#52627C]">
                Figures as of {formatAsOf(country.lastVerified)}.
                {daysSince(country.lastVerified) > 90 &&
                  " These may be out of date. Check the official source before you decide."}
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[14px] border border-[#E3E9F2] bg-[#F5F7FA] p-3">
              <p className="text-[11px] uppercase tracking-wide text-[#52627C]">Est. annual total</p>
              <p className="mt-1 font-semibold text-[#0B1729]">{formatINR(annualCost)}</p>
            </div>
            <div className="rounded-[14px] border border-[#E3E9F2] bg-[#F5F7FA] p-3">
              <p className="text-[11px] uppercase tracking-wide text-[#52627C]">Tuition from</p>
              <p className="mt-1 font-semibold text-[#0B1729]">{formatINR(tuitionMin)}</p>
            </div>
            <div className="rounded-[14px] border border-[#E3E9F2] bg-[#F5F7FA] p-3">
              <p className="text-[11px] uppercase tracking-wide text-[#52627C]">Post-study route</p>
              <p className="mt-1 text-sm font-semibold text-[#0B1729]">{country.postStudyDuration}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#0B1729]">Career strengths</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {country.careerStrengths.slice(0, 5).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#E3E9F2] bg-white px-2.5 py-1 text-xs text-[#2A3A55]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0B1729]">Work while studying</p>
              <p className="mt-2 text-xs leading-5 text-[#2A3A55]">{country.workWhileStudying}</p>
            </div>
          </div>

          {country.importantWarnings.length > 0 ? (
            <p className="mt-5 border-t border-[#E3E9F2] pt-4 text-xs leading-5 text-[#52627C]">
              <strong className="text-[#0B1729]">Important:</strong> {country.importantWarnings.join("; ")}
            </p>
          ) : null}
        </div>
      </div>
    </InteractiveCard>
  );
}

function UniversityCard({
  university,
  isCompared,
  onToggleCompare,
}: {
  university: University;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
}) {
  const enriched = getEnrichedUniversitySummary(university);
  return (
    <InteractiveCard
      as="article"
      size="default"
      className="group flex h-full flex-col justify-between rounded-[20px] border border-[#E3E9F2] bg-white p-5 transition-[box-shadow,border-color] duration-200 hover:border-[#CBD5E1] hover:shadow-card"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1D6AE5]">
              {countryName(university.countryId)}
            </p>
            <h3 className="mt-1 text-[17px] font-semibold leading-snug tracking-tight text-[#0B1729]">
              {university.name}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9F0FB] text-[#1D6AE5]"
          >
            <Building2 className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#52627C]">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {university.city}
            {enriched.foundedYear ? ` · Est. ${enriched.foundedYear}` : ""}
          </span>
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {university.ownership ? <Badge>{university.ownership}</Badge> : null}
          {university.institutionKind && university.institutionKind !== "University" ? (
            <Badge>{university.institutionKind}</Badge>
          ) : null}
          {enriched.isVerifiedComplete ? (
            <Badge tone="positive">Verified 15-section dossier</Badge>
          ) : enriched.isAutomatedCollected ? (
            <Badge>Official data ({enriched.verifiedSectionCount}/15)</Badge>
          ) : null}
        </div>

        {enriched.strengths.length ? (
          <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#52627C]">
            {enriched.strengths.slice(0, 4).join(" · ")}
          </p>
        ) : enriched.reputation ? (
          <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#52627C]">
            {enriched.reputation}
          </p>
        ) : null}
        {enriched.tuitionByProgram ? (
          <p className="mt-2 line-clamp-2 text-xs font-medium text-[#2A3A55]">
            {enriched.tuitionByProgram}
          </p>
        ) : null}
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E3E9F2] pt-3">
        <Link
          to={`/study-abroad/universities/${university.id}`}
          state={{ from: "universities" }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D6AE5] hover:underline"
        >
          Details
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleCompare(university.id)}
            aria-pressed={isCompared}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              isCompared
                ? "bg-[#1466E8] text-white"
                : "border border-[#DCE6F5] bg-[#F5F8FE] text-[#1D6AE5] hover:bg-[#E9F1FD]"
            }`}
          >
            {isCompared ? (
              <>
                <Check className="h-3 w-3" aria-hidden="true" /> Compared
              </>
            ) : (
              "+ Compare"
            )}
          </button>
          {safeExternalUrl(university.website) ? (
            <a
              href={safeExternalUrl(university.website)!}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#52627C] hover:text-[#0B1729]"
            >
              Portal
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </InteractiveCard>
  );
}

export default function StudyAbroad() {
  const navigate = useNavigate();
  const { requireAuth } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const collectedReady = useCollectedProfiles();
  const initialViewParam = searchParams.get("view");
  const [assessmentResult, setAssessmentResult] = useState<StudyAbroadAssessmentResult | null>(() => {
    try {
      const saved = window.localStorage.getItem("navora_study_abroad_result_v2");
      return saved ? (JSON.parse(saved) as StudyAbroadAssessmentResult) : null;
    } catch {
      return null;
    }
  });
  const [navOrigin, setNavOrigin] = useState<"results" | null>(null);

  const initialView: View =
    initialViewParam === "universities" ||
    initialViewParam === "explore" ||
    initialViewParam === "plan" ||
    initialViewParam === "compare" ||
    initialViewParam === "assessment"
      ? (initialViewParam as View)
      : initialViewParam === "assessment-results" && assessmentResult
        ? "assessment-results"
        : "landing";

  const [view, setView] = useState<View>(initialView);

  const openCompareView = () => {
    if (
      !requireAuth({
        initialMode: "signup",
        message: "Create an account to compare universities side by side.",
        action: {
          type: "custom",
          run: () => {
            setView("compare");
            window.scrollTo({ top: 0, behavior: "smooth" });
          },
        },
      })
    ) {
      return;
    }
    setView("compare");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Sync view when searchParams change (such as browser back/forward buttons or direct navigation)
  useEffect(() => {
    const currentParam = searchParams.get("view");
    if (currentParam === "assessment-results" && assessmentResult) {
      setView("assessment-results");
    } else if (
      currentParam === "universities" ||
      currentParam === "explore" ||
      currentParam === "plan" ||
      currentParam === "compare" ||
      currentParam === "assessment"
    ) {
      setView(currentParam as View);
    } else if (!currentParam) {
      setView("landing");
    }
  }, [searchParams, assessmentResult]);

  const navigateToView = (nextView: View, origin: "results" | null = null) => {
    setNavOrigin(origin);
    setView(nextView);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (nextView === "landing") {
          next.delete("view");
        } else {
          next.set("view", nextView);
        }
        return next;
      },
      { replace: true }
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const [compareIds, setCompareIds] = useState<string[]>(() => {
    const idsParam = searchParams.get("ids");
    if (idsParam) {
      return idsParam
        .split(",")
        .map((s) => s.trim())
        .filter((id) => UNIVERSITIES.some((u) => u.id === id))
        .slice(0, 4);
    }
    try {
      const saved = window.localStorage.getItem("navora_compare_unis");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((id) => UNIVERSITIES.some((u) => u.id === id)).slice(0, 4);
        }
      }
    } catch {
      // ignore storage access errors
    }
    return [];
  });
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [studyLevel, setStudyLevel] = useState("");
  const [goal, setGoal] = useState("");
  const [budgetId, setBudgetId] = useState("");
  const [sort, setSort] = useState("default");
  const [uniQuery, setUniQuery] = useState("");
  const [uniCountry, setUniCountry] = useState(() => {
    const viewParam = searchParams.get("view");
    const countryParam = searchParams.get("country");
    if (viewParam === "universities" && countryParam && COUNTRIES.some((c) => c.id === countryParam)) {
      return countryParam;
    }
    return "all";
  });
  const [uniSort, setUniSort] = useState("name");
  const [uniPage, setUniPage] = useState(1);

  // Modals / Detail drawers for destinations and scholarships
  const [selectedCountry, setSelectedCountry] = useState<StudyCountry | null>(() => {
    const viewParam = searchParams.get("view");
    const countryParam = searchParams.get("country");
    if (viewParam === "universities" || viewParam === "compare") return null;
    return countryParam ? COUNTRIES.find((c) => c.id === countryParam) ?? null : null;
  });
  const [showScholarships, setShowScholarships] = useState(
    () => searchParams.get("scholarships") === "true",
  );
  const [scholarshipFilter, setScholarshipFilter] = useState("all");

  useEffect(() => {
    try {
      window.localStorage.setItem("navora_compare_unis", JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  const toggleCompareId = (id: string) => {
    const apply = () => {
      setCompareIds((prev) => {
        if (prev.includes(id)) return prev.filter((item) => item !== id);
        if (prev.length >= 4) return [...prev.slice(1), id];
        return [...prev, id];
      });
    };
    if (compareIds.includes(id)) {
      apply();
      return;
    }
    if (
      !requireAuth({
        initialMode: "signup",
        message: "Create an account to compare universities side by side.",
        action: { type: "custom", run: apply, toast: "University added to your compare list." },
      })
    ) {
      return;
    }
    apply();
  };

  useEffect(() => {
    const viewParam = searchParams.get("view");
    const countryParam = searchParams.get("country");
    const idsParam = searchParams.get("ids");

    if (
      viewParam === "universities" ||
      viewParam === "explore" ||
      viewParam === "plan" ||
      viewParam === "compare"
    ) {
      setView(viewParam);
      if (viewParam === "universities" && countryParam && COUNTRIES.some((c) => c.id === countryParam)) {
        setUniCountry(countryParam);
        setUniPage(1);
      }
      if (viewParam === "compare" && idsParam) {
        const incoming = idsParam
          .split(",")
          .map((s) => s.trim())
          .filter((id) => UNIVERSITIES.some((u) => u.id === id));
        if (incoming.length > 0) {
          setCompareIds((prev) => Array.from(new Set([...incoming, ...prev])).slice(0, 4));
        }
      }
    } else if (!viewParam && searchParams.toString() === "") {
      setView("landing");
    }

    if (countryParam && viewParam !== "universities" && viewParam !== "compare") {
      const matched = COUNTRIES.find((c) => c.id === countryParam);
      if (matched) setSelectedCountry(matched);
    }

    if (searchParams.get("scholarships") === "true") {
      setShowScholarships(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!selectedCountry && !showScholarships) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCountry(null);
        setShowScholarships(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedCountry, showScholarships]);

  const filteredCountries = useMemo(() => {
    const search = query.trim().toLowerCase();
    const list = COUNTRIES.filter((country) => {
      if (region !== "all" && country.region !== region) return false;
      if (!search) return true;
      const haystack = [
        country.name,
        country.region,
        country.currency,
        ...country.careerStrengths,
        ...country.studyStrengths,
        country.cityNote,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(search);
    });
    return [...list].sort((a, b) => {
      if (sort === "cost") return annualCostINR(a) - annualCostINR(b);
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [query, region, sort]);

  const rankedCountries = useMemo(() => {
    const budget = BUDGET_RANGES.find((item) => item.id === budgetId);
    return [...COUNTRIES]
      .sort((a, b) => {
        const fieldA = goal && goal !== "Not sure yet" ? FIELD_MATRIX[goal]?.[a.id] ?? 5 : 5;
        const fieldB = goal && goal !== "Not sure yet" ? FIELD_MATRIX[goal]?.[b.id] ?? 5 : 5;
        const affordabilityA = budget?.maxINR ? (annualCostINR(a) <= budget.maxINR ? 5 : -5) : 0;
        const affordabilityB = budget?.maxINR ? (annualCostINR(b) <= budget.maxINR ? 5 : -5) : 0;
        return fieldB + affordabilityB - (fieldA + affordabilityA);
      })
      .slice(0, 6);
  }, [goal, budgetId]);

  const filteredUniversities = useMemo(() => {
    const search = uniQuery.trim().toLowerCase();
    const list = UNIVERSITIES.filter((university) => {
      if (uniCountry !== "all" && university.countryId !== uniCountry) return false;
      if (!search) return true;
      const enriched = getEnrichedUniversitySummary(university);
      const haystack = [
        university.name,
        university.city,
        countryName(university.countryId),
        university.ownership,
        university.type,
        university.institutionKind,
        enriched.reputation,
        ...enriched.strengths,
        ...(university.programs ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(search);
    });
    return [...list].sort((a, b) => {
      if (uniSort === "country") {
        return (
          countryName(a.countryId).localeCompare(countryName(b.countryId)) ||
          a.name.localeCompare(b.name)
        );
      }
      return a.name.localeCompare(b.name);
    });
  }, [uniQuery, uniCountry, uniSort, collectedReady]);

  const uniTotalPages = Math.max(1, Math.ceil(filteredUniversities.length / PAGE_SIZE));
  const uniSafePage = Math.min(uniPage, uniTotalPages);
  const visibleUniversities = filteredUniversities.slice(
    (uniSafePage - 1) * PAGE_SIZE,
    uniSafePage * PAGE_SIZE,
  );

  const featuredUniversities = useMemo(() => {
    const seen = new Set<string>();
    const out: University[] = [];
    for (const university of UNIVERSITIES) {
      if (seen.has(university.countryId)) continue;
      seen.add(university.countryId);
      out.push(university);
      if (out.length === 6) break;
    }
    return out;
  }, []);

  const filteredScholarshipsList = useMemo(() => {
    if (scholarshipFilter === "all") return SCHOLARSHIPS_TO_EXPLORE;
    return SCHOLARSHIPS_TO_EXPLORE.filter((s) => s.countryId === scholarshipFilter);
  }, [scholarshipFilter]);

  const selectedCountryUniversities = useMemo(() => {
    if (!selectedCountry) return [];
    return UNIVERSITIES.filter((university) => university.countryId === selectedCountry.id);
  }, [selectedCountry]);

  const openCountryUniversities = (countryId: string) => {
    setUniCountry(countryId);
    setUniQuery("");
    setUniPage(1);
    setSelectedCountry(null);
    setView("universities");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle clicking a destination card
  const handleDestinationClick = (countryId: string) => {
    const found = COUNTRIES.find((c) => c.id === countryId);
    if (found) {
      setSelectedCountry(found);
    }
  };

  // View: Study Plan Builder
  if (view === "plan") {
    return (
      <div className="container-content py-10 sm:py-14">
        {navOrigin === "results" || assessmentResult ? (
          <button
            type="button"
            onClick={() => navigateToView("assessment-results")}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#1466E8] shadow-2xs hover:bg-[#EEF5FD] hover:border-[#1466E8] transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Assessment Results
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigateToView("landing")}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52627C] hover:text-[#0B1729]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to overview
          </button>
        )}
        <header className="mt-6 border-b border-[#E3E9F2] pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">Study plan builder</p>
          <h1 className="mt-2 text-[32px] font-semibold tracking-tight text-[#0B1729] sm:text-[44px]">
            Find a destination for your profile
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-[#52627C]">
            Compare course fit, estimated cost and post-study options. This is planning guidance, not
            admission or visa advice.
          </p>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-[340px_1fr]">
          <aside className="h-fit rounded-[20px] border border-[#E3E9F2] bg-[#F5F7FA] p-5 lg:sticky lg:top-24">
            <label className="block">
              <span className="text-sm font-semibold text-[#0B1729]">What are you planning to study?</span>
              <select
                className="field mt-2"
                value={studyLevel}
                onChange={(event) => setStudyLevel(event.target.value)}
              >
                <option value="">Choose your level</option>
                {studyLevels.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="mt-5 block">
              <span className="text-sm font-semibold text-[#0B1729]">Career direction</span>
              <select
                className="field mt-2"
                value={goal}
                onChange={(event) => setGoal(event.target.value)}
              >
                <option value="">Choose a direction</option>
                {goals.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="mt-5 block">
              <span className="text-sm font-semibold text-[#0B1729]">Realistic study budget</span>
              <select
                className="field mt-2"
                value={budgetId}
                onChange={(event) => setBudgetId(event.target.value)}
              >
                <option value="">Choose a budget</option>
                {BUDGET_RANGES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </aside>

          <div>
            {studyLevel || goal || budgetId ? (
              <>
                <p className="mb-4 text-sm text-[#52627C]">
                  {rankedCountries.length} destinations ranked from your selections
                </p>
                <div className="space-y-5">
                  {rankedCountries.map((country) => (
                    <CountryCard
                      key={country.id}
                      country={country}
                      onOpenUniversities={openCountryUniversities}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="rounded-[20px] border border-dashed border-[#CBD5E1] p-10 text-center">
                <SlidersHorizontal className="mx-auto h-8 w-8 text-[#1D6AE5]" />
                <h2 className="mt-4 text-xl font-semibold text-[#0B1729]">Add your preferences</h2>
                <p className="mt-2 text-sm text-[#52627C]">Choose at least one option to rank destinations.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // View: Side-by-Side University Comparison
  if (view === "compare") {
    return (
      <UniversityCompareView
        selectedIds={compareIds}
        onAddId={(id) =>
          setCompareIds((prev) =>
            prev.includes(id) ? prev : [...prev, id].slice(0, 4),
          )
        }
        onRemoveId={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onClear={() => setCompareIds([])}
        onBackToDirectory={() => setView("universities")}
      />
    );
  }

  // View: University Directory
  if (view === "universities") {
    const start = filteredUniversities.length ? (uniSafePage - 1) * PAGE_SIZE + 1 : 0;
    const end = Math.min(uniSafePage * PAGE_SIZE, filteredUniversities.length);
    return (
      <div className="container-content py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {navOrigin === "results" || assessmentResult ? (
            <button
              type="button"
              onClick={() => navigateToView("assessment-results")}
              className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#1466E8] shadow-2xs hover:bg-[#EEF5FD] hover:border-[#1466E8] transition-all"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Assessment Results
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigateToView("landing")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52627C] hover:text-[#0B1729]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to overview
            </button>
          )}
          <button
            type="button"
            onClick={openCompareView}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F5F8FE] px-4 py-1.5 text-xs font-semibold text-[#1D6AE5] transition hover:bg-[#E9F1FD]"
          >
            Compare Universities ({compareIds.length}/4)
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
        <header className="mt-6 border-b border-[#E3E9F2] pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">
            {uniCountry === "all"
              ? "Global university directory"
              : `${countryName(uniCountry)} university directory`}
          </p>
          <h1 className="mt-2 text-[32px] font-semibold tracking-tight text-[#0B1729] sm:text-[44px]">
            {uniCountry === "all"
              ? "Explore universities"
              : `Universities in ${countryName(uniCountry)}`}
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-[#52627C]">
            {uniCountry === "all"
              ? `Browse ${UNIVERSITIES.length} institutions across ${COUNTRIES.length} destinations. Every listing shows verified official data and sources where available.`
              : `Showing ${filteredUniversities.length} institutions in ${countryName(uniCountry)}. Select any university for programmes, tuition, entry criteria and campus life.`}
          </p>
          {uniCountry !== "all" ? (
            <button
              type="button"
              onClick={() => {
                setUniCountry("all");
                setUniPage(1);
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F5F8FE] px-3.5 py-1.5 text-xs font-semibold text-[#1D6AE5] transition hover:bg-[#E9F1FD]"
            >
              <span>Show all {UNIVERSITIES.length} universities</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </header>

        <div className="mt-6 grid gap-3 rounded-[20px] border border-[#E3E9F2] bg-[#F5F7FA] p-4 sm:grid-cols-[1fr_220px_180px]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52627C]" />
            <span className="sr-only">Search universities</span>
            <input
              className="field pl-9"
              value={uniQuery}
              onChange={(event) => {
                setUniQuery(event.target.value);
                setUniPage(1);
              }}
              placeholder="University, city, course or country"
            />
          </label>
          <label>
            <span className="sr-only">Country</span>
            <select
              className="field"
              value={uniCountry}
              onChange={(event) => {
                setUniCountry(event.target.value);
                setUniPage(1);
              }}
            >
              <option value="all">All countries</option>
              {COUNTRIES.map((country) => (
                <option key={country.id} value={country.id}>
                  {country.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort</span>
            <select
              className="field"
              value={uniSort}
              onChange={(event) => setUniSort(event.target.value)}
            >
              <option value="name">Name A-Z</option>
              <option value="country">Country A-Z</option>
            </select>
          </label>
        </div>

        <p className="mt-4 text-xs text-[#52627C]">
          Showing {start}–{end} of {filteredUniversities.length} universities
        </p>

        {visibleUniversities.length ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleUniversities.map((university) => (
              <UniversityCard
                key={university.id}
                university={university}
                isCompared={compareIds.includes(university.id)}
                onToggleCompare={toggleCompareId}
              />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-[20px] border border-dashed border-[#CBD5E1] p-10 text-center">
            <Search className="mx-auto h-8 w-8 text-[#1D6AE5]" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-[#0B1729]">No universities match</h2>
            <p className="mt-2 text-sm text-[#52627C]">
              Try a different search term or reset the country filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setUniQuery("");
                setUniCountry("all");
                setUniPage(1);
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-control border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-semibold text-[#0B1729] hover:bg-[#F5F7FA]"
            >
              Clear filters
            </button>
          </div>
        )}

        {uniTotalPages > 1 ? (
          <div className="mt-8 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={uniSafePage <= 1}
              onClick={() => setUniPage((page) => Math.max(1, page - 1))}
              className="inline-flex h-10 items-center gap-1 rounded-control border border-[#E3E9F2] px-3 text-sm font-medium text-[#2A3A55] transition-colors hover:bg-[#F5F7FA] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Previous
            </button>
            <span className="text-xs text-[#52627C]">
              Page {uniSafePage} of {uniTotalPages}
            </span>
            <button
              type="button"
              disabled={uniSafePage >= uniTotalPages}
              onClick={() => setUniPage((page) => Math.min(uniTotalPages, page + 1))}
              className="inline-flex h-10 items-center gap-1 rounded-control border border-[#E3E9F2] px-3 text-sm font-medium text-[#2A3A55] transition-colors hover:bg-[#F5F7FA] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {compareIds.length > 0 ? (
          <div className="sticky bottom-4 z-30 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#BFD6F3] bg-white/95 px-4 py-3 shadow-overlay backdrop-blur-md">
            <p className="text-xs sm:text-sm font-medium text-[#0B1729]">
              <strong>{compareIds.length}</strong>{" "}
              {compareIds.length === 1 ? "university" : "universities"} selected for comparison
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="text-xs font-medium text-[#52627C] hover:text-[#0B1729]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={openCompareView}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1466E8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1054C4]"
              >
                Compare Side by Side <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  // View: Study Abroad Assessment Chat
  if (view === "assessment") {
    return (
      <div className="container-content py-6 sm:py-8">
        <StudyAbroadChatAssessment
          onCancel={() => setView("landing")}
          onComplete={(res) => {
            setAssessmentResult(res);
            trackEvent("study_abroad_assessment_completed", {
              topCountry: res.summary.destinationRecommendations[0]?.id,
            });
            try {
              window.localStorage.setItem("navora_study_abroad_result_v2", JSON.stringify(res));
            } catch {
              // ignore storage errors
            }
            navigateToView("assessment-results", "results");
          }}
        />
      </div>
    );
  }

  // View: Study Abroad Assessment Results
  if (view === "assessment-results" && assessmentResult) {
    return (
      <div className="container-content py-10">
        <StudyAbroadAssessmentResults
          result={assessmentResult}
          onRetake={() => {
            try {
              window.localStorage.removeItem("navora_study_abroad_result_v2");
            } catch {
              // ignore
            }
            setAssessmentResult(null);
            navigateToView("assessment", null);
          }}
          onExploreCountry={(_countryId) => {
            navigateToView("explore", "results");
          }}
          onBrowseUniversities={() => {
            navigateToView("universities", "results");
          }}
          onViewPlan={() => {
            navigateToView("plan", "results");
          }}
          onSelectUniversity={(univId) => {
            navigate(`/study-abroad/universities/${univId}`, {
              state: { from: "assessment-results" },
            });
          }}
        />
      </div>
    );
  }

  // View: Country Explorer
  if (view === "explore") {
    const regions = ["all", ...Array.from(new Set(COUNTRIES.map((country) => country.region)))];
    return (
      <div className="container-content py-10 sm:py-14">
        {navOrigin === "results" || assessmentResult ? (
          <button
            type="button"
            onClick={() => navigateToView("assessment-results")}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#1466E8] shadow-2xs hover:bg-[#EEF5FD] hover:border-[#1466E8] transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Assessment Results
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigateToView("landing")}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52627C] hover:text-[#0B1729]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to overview
          </button>
        )}
        <header className="mt-6 border-b border-[#E3E9F2] pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">Global study directory</p>
          <h1 className="mt-2 text-[32px] font-semibold tracking-tight text-[#0B1729] sm:text-[44px]">
            Explore study destinations
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-[#52627C]">
            Compare tuition ranges, living costs, work rights and post-study routes across {COUNTRIES.length}{" "}
            destinations.
          </p>
        </header>

        <div className="mt-6 grid gap-3 rounded-[20px] border border-[#E3E9F2] bg-[#F5F7FA] p-4 sm:grid-cols-[1fr_220px_160px]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52627C]" />
            <span className="sr-only">Search countries</span>
            <input
              className="field pl-9"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Country, city or career"
            />
          </label>
          <label>
            <span className="sr-only">Region</span>
            <select className="field" value={region} onChange={(event) => setRegion(event.target.value)}>
              {regions.map((item) => (
                <option key={item} value={item}>
                  {item === "all" ? "All regions" : item}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort</span>
            <select className="field" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="default">Recommended</option>
              <option value="cost">Lowest cost</option>
              <option value="name">Name A-Z</option>
            </select>
          </label>
        </div>
        <p className="mt-4 text-xs text-[#52627C]">
          Showing {filteredCountries.length} of {COUNTRIES.length} destinations
        </p>

        <div className="mt-4 space-y-5">
          {filteredCountries.map((country) => (
            <CountryCard
              key={country.id}
              country={country}
              onOpenUniversities={openCountryUniversities}
            />
          ))}
        </div>
      </div>
    );
  }

  // PRIMARY VIEW: Beautiful iOS layout matching the exact attached reference
  return (
    <div className="min-h-screen bg-white text-[#0B1729] antialiased">
      {/* 1. EXPLORE DESTINATIONS SECTION (Matches Phone Screen 1) */}
      <section className="container-content py-7 sm:py-10 lg:py-14">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">
            EXPLORE DESTINATIONS
          </p>
          <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
            Study Abroad Guide
            <br />
            for Indian Students
          </h1>
          <p className="mt-2.5 text-[16px] sm:text-[17px] font-normal leading-[1.6] text-[#52627C]">
            Compare destinations by tuition, living costs, scholarships, eligibility and admission requirements. Dream bigger, go global, and plan with official sources.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={() => {
                trackEvent("study_abroad_assessment_started", { source: "landing" });
                setView("assessment");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2"
            >
              <Sparkles className="h-4 w-4" />
              <span>Take Study Abroad Assessment</span>
            </Button>
            <a
              href="#compare-destinations"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D6AE5] hover:underline"
            >
              Compare all {COUNTRIES.length} destinations ↓
            </a>
          </div>
        </div>

        {/* 2-Column Destination Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-3">
          {PRIMARY_DESTINATIONS.map((dest) => (
            <InteractiveButtonCard
              key={dest.id}
              type="button"
              size="compact"
              onClick={() => handleDestinationClick(dest.countryId)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[#E3E9F2] shadow-sm transition-shadow duration-200 hover:shadow-md"
              aria-label={`Explore ${dest.fullName}`}
            >
              {/* Landmark Photograph */}
              <img
                src={dest.image}
                alt={dest.fullName}
                className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

              {/* Translucent Bottom Glass Pill */}
              <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-md transition-colors group-hover:bg-black/55 sm:inset-x-3 sm:bottom-3 sm:px-3.5 sm:py-2">
                <span className="flex items-center gap-1 text-[13px] font-semibold tracking-tight text-white sm:text-[14px]">
                  {dest.name} →
                </span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3 w-3 stroke-[2.2]" />
                </span>
              </div>
            </InteractiveButtonCard>
          ))}

          {/* Card 6: "More Countries" with Globe Icon */}
          <InteractiveButtonCard
            type="button"
            size="compact"
            onClick={() => setView("explore")}
            className="group flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[20px] border border-[#E2E8F0]/80 bg-[#F0F4F8] p-4 text-center shadow-sm transition-[background-color,box-shadow] duration-200 hover:bg-[#E8EFF6] hover:shadow-md sm:rounded-[24px]"
            aria-label="View more countries"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-[#0B1729] shadow-xs transition-transform group-hover:scale-110 sm:h-12 sm:w-12">
              <Globe className="h-6 w-6 stroke-[1.6] text-[#0B1729]" />
            </div>
            <div className="mt-2.5">
              <span className="block text-[14px] font-bold leading-tight text-[#0B1729] sm:text-[15px]">
                More
              </span>
              <span className="flex items-center justify-center gap-1 text-[14px] font-bold leading-tight text-[#0B1729] sm:text-[15px]">
                Countries <ArrowRight className="h-3 w-3 stroke-[2.2] transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </InteractiveButtonCard>
        </div>

        {/* Light-Blue Promotional Banner: "Your Global Education Partner" */}
        <div className="relative mt-5 overflow-hidden rounded-[22px] border border-[#D5E3F5] bg-gradient-to-r from-[#DFEEFD] via-[#E8F2FC] to-[#EFF6FD] p-5 shadow-sm sm:mt-7 sm:p-7">
          {/* Subtle World Map Silhouette Watermark SVG */}
          <svg
            className="pointer-events-none absolute right-4 top-1/2 h-44 w-auto -translate-y-1/2 opacity-20 text-[#1D6AE5]"
            viewBox="0 0 1000 500"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M150,120 Q180,80 230,100 T310,110 T380,180 T290,240 T210,210 Z" />
            <path d="M230,260 Q270,270 290,320 T280,410 T240,430 T220,350 Z" />
            <path d="M470,80 Q530,60 590,90 T640,150 T560,180 T480,130 Z" />
            <path d="M480,200 Q540,210 570,280 T560,380 T500,390 T470,290 Z" />
            <path d="M620,100 Q720,70 820,110 T900,200 T820,270 T710,230 T640,160 Z" />
            <path d="M740,310 Q830,300 870,350 T830,420 T760,400 Z" />
          </svg>

          <div className="relative z-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="max-w-md">
              <h2 className="text-[19px] sm:text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#0B1729]">
                Your Global
                <br />
                Education Partner
              </h2>
              <p className="mt-1 text-[14px] font-normal text-[#4A5D78]">
                Study anywhere. Achieve more.
              </p>
            </div>

            {/* Realistic Passenger Airplane Graphic */}
            <div className="flex shrink-0 items-center justify-end">
              <img
                src="/images/study-abroad/airplane-banner.png"
                alt="Airplane flying global"
                width={208}
                height={117}
                loading="lazy"
                decoding="async"
                className="w-32 object-contain mix-blend-multiply drop-shadow-sm select-none sm:w-44 md:w-52"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TOP UNIVERSITIES SECTION (Matches Phone Screen 2) */}
      <section className="container-content py-6 sm:py-10 lg:py-12 border-t border-[#E3E9F2]/60">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">
            TOP UNIVERSITIES
          </p>
          <h2 className="mt-2 text-[30px] sm:text-[38px] lg:text-[42px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
            Find Your
            <br />
            Dream University
          </h2>
          <p className="mt-2.5 text-[16px] sm:text-[17px] font-normal leading-[1.6] text-[#52627C]">
            Explore world-renowned universities, courses and programs.
          </p>
        </div>

        {/* Large University Campus Photograph with Smooth Rounded Corners */}
        <div className="relative mt-5 aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-[22px] sm:rounded-[26px] bg-[#E3E9F2] shadow-sm">
          <img
            src="/images/study-abroad/campus-hero.jpg"
            alt="World-renowned historic university campus palace"
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </div>

        {/* Three Equally Spaced Feature Columns with Elegant Navy Icons & Subtle Dividers */}
        <div className="mt-5 grid grid-cols-3 divide-x divide-[#E3E9F2] rounded-[18px] border border-[#E3E9F2] bg-white py-4 shadow-xs sm:py-5">
          {/* Column 1: Top Global Rankings */}
          <div className="flex flex-col items-center justify-center px-2 text-center">
            <Trophy className="h-6 w-6 stroke-[1.75] text-[#0B1729] sm:h-7 sm:w-7" />
            <p className="mt-2 text-[12px] font-bold leading-tight text-[#0B1729] sm:text-[14px]">
              Top Global
              <br />
              Rankings
            </p>
          </div>

          {/* Column 2: Wide Range of Courses */}
          <div className="flex flex-col items-center justify-center px-2 text-center">
            <BookOpen className="h-6 w-6 stroke-[1.75] text-[#0B1729] sm:h-7 sm:w-7" />
            <p className="mt-2 text-[12px] font-bold leading-tight text-[#0B1729] sm:text-[14px]">
              Wide Range
              <br />
              of Courses
            </p>
          </div>

          {/* Column 3: Easy Admission Guidance */}
          <div className="flex flex-col items-center justify-center px-2 text-center">
            <ShieldCheck className="h-6 w-6 stroke-[1.75] text-[#0B1729] sm:h-7 sm:w-7" />
            <p className="mt-2 text-[12px] font-bold leading-tight text-[#0B1729] sm:text-[14px]">
              Easy Admission
              <br />
              Guidance
            </p>
          </div>
        </div>

        {/* Quick University Directory Showcase */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-[20px] font-bold tracking-tight text-[#0B1729]">
                Featured Institutions
              </h3>
              <p className="text-xs text-[#52627C]">
                Universities from {COUNTRIES.length} study destinations
              </p>
            </div>
            <button
              type="button"
              onClick={() => setView("universities")}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1D6AE5] hover:underline"
            >
              View directory ({UNIVERSITIES.length}) <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredUniversities.slice(0, 3).map((university) => (
              <UniversityCard
                key={university.id}
                university={university}
                isCompared={compareIds.includes(university.id)}
                onToggleCompare={toggleCompareId}
              />
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATION COMPARISON TABLE */}
      <section id="compare-destinations" className="container-content py-8 sm:py-12 border-t border-[#E3E9F2]/60">
        <div className="max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">
            COMPARE DESTINATIONS
          </p>
          <h2 className="mt-2 text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#0B1729]">
            Costs, Work Routes &amp; Official Sources
          </h2>
          <p className="mt-2 text-[15px] leading-[1.6] text-[#52627C]">
            Tuition, living costs, estimated annual cost in INR, post-study work routes, and
            official government sources for every destination. Figures are planning benchmarks —
            confirm current rules on the linked official portal.
          </p>
        </div>

        <div className="mt-5 overflow-x-auto rounded-[20px] border border-[#E3E9F2] bg-white">
          <table className="w-full min-w-[980px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Study-abroad destinations compared by tuition, living cost, estimated annual cost in
              INR, post-study work route, and official source verification date.
            </caption>
            <thead>
              <tr className="border-b border-[#E3E9F2] bg-[#F7FAFE]">
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#52627C]">
                  Destination
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#52627C]">
                  Tuition (per year)
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#52627C]">
                  Living cost (per month)
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#52627C]">
                  Est. annual cost (INR)
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#52627C]">
                  Post-study work route
                </th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#52627C]">
                  Official source
                </th>
              </tr>
            </thead>
            <tbody>
              {STUDY_ABROAD_COMPARISON_ROWS.map((row) => (
                <tr key={row.id} className="border-b border-[#EDF2F8] last:border-b-0">
                  <th scope="row" className="px-4 py-3 text-left font-semibold text-[#0B1729]">
                    {row.name}
                  </th>
                  <td className="px-4 py-3 text-[#334663]">{row.tuition}</td>
                  <td className="px-4 py-3 text-[#334663]">{row.living}</td>
                  <td className="px-4 py-3 text-[#334663]">{row.annualCostInr}</td>
                  <td className="px-4 py-3 text-[#334663]">{row.postStudy}</td>
                  <td className="px-4 py-3 text-xs text-[#52627C]">
                    <a
                      href={safeExternalUrl(row.sourceUrl) ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1466E8] hover:underline"
                    >
                      Official source
                    </a>
                    <span className="mt-0.5 block">Verified {row.lastVerified}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-[#52627C]">
          Est. annual cost in INR uses NAVORA&rsquo;s indicative planning exchange rates; actual
          costs depend on the university, city, course, and exchange rate. Verify proof-of-funds
          and post-study work rules on the linked official portal.
        </p>
      </section>

      {/* 3. SCHOLARSHIPS & FUNDING SECTION (Matches Lower Half of Screen 2) */}
      <section className="container-content py-8 sm:py-12 border-t border-[#E3E9F2]/60">
        <div className="relative overflow-hidden rounded-[24px] border border-[#E3E9F2] bg-white p-5 shadow-xs sm:p-8">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_220px] lg:grid-cols-[1fr_260px]">
            {/* Left Content Area */}
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">
                SCHOLARSHIPS &amp; FUNDING
              </p>
              <h2 className="mt-2 text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#0B1729]">
                Turn Your Dreams
                <br />
                Into Reality
              </h2>
              <p className="mt-2 text-[15px] sm:text-[16px] font-normal leading-[1.55] text-[#52627C]">
                Discover scholarship opportunities and financial aid options.
              </p>

              {/* Dark Navy Rounded CTA Button */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowScholarships(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm transition-[transform,background-color] duration-150 ease-out hover:bg-[#1054C4] active:scale-[0.98]"
                >
                  <span>Explore Scholarships</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setView("plan")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#0B1729] transition hover:bg-[#F5F7FA] active:scale-[0.98]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#1D6AE5]" />
                  <span>Build Study Plan</span>
                </button>
              </div>
            </div>

            {/* Right Image: Realistic Graduation Cap & Books */}
            <div className="flex items-center justify-center">
              <img
                src="/images/study-abroad/graduation-cap-books.png"
                alt="Graduation Cap and Academic Books"
                width={208}
                height={208}
                loading="lazy"
                decoding="async"
                className="w-36 sm:w-44 lg:w-52 object-contain mix-blend-multiply drop-shadow-sm select-none"
              />
            </div>
          </div>

          {/* Light-Blue Rounded Guidance Banner: "Get Expert Guidance" */}
          <InteractiveLinkCard
            to="/mentor"
            size="large"
            className="group mt-6 flex items-center gap-3.5 rounded-[18px] border border-[#D5E3F5] bg-[#E8F1FC] p-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#BFD6F3] hover:bg-[#DFEDFA] hover:shadow-sm sm:p-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1D6AE5]/15 text-[#1D6AE5] sm:h-12 sm:w-12">
              <Users className="h-6 w-6 stroke-[2]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold text-[#0B1729] sm:text-[16px]">
                Get Expert Guidance
              </p>
              <p className="text-xs text-[#52627C] sm:text-sm">
                From our NAVORA mentors
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#1D6AE5] transition-transform group-hover:translate-x-1" />
          </InteractiveLinkCard>
        </div>
      </section>

      {/* STUDY ABROAD FAQS */}
      <section id="study-abroad-faqs" className="container-content py-8 sm:py-12 border-t border-[#E3E9F2]/60">
        <div className="max-w-2xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">
            STUDY ABROAD FAQS
          </p>
          <h2 className="mt-2 text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#0B1729]">
            Costs, Scholarships &amp; Admission Answers
          </h2>
          <p className="mt-2 text-[15px] leading-[1.6] text-[#52627C]">
            Clear answers for Indian students planning undergraduate or postgraduate study abroad.
          </p>
        </div>
        <dl className="mt-5 grid gap-4 md:grid-cols-2">
          {STUDY_ABROAD_FAQS.map((item) => (
            <div key={item.id} className="rounded-[18px] border border-[#E3E9F2] bg-white p-5">
              <dt className="text-[15px] font-semibold text-[#0B1729]">{item.question}</dt>
              <dd className="mt-2 text-sm leading-6 text-[#52627C]">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* FOOTER NOTICE */}
      <section className="container-content pb-14 pt-4 text-center">
        <p className="mx-auto max-w-3xl text-xs leading-6 text-[#52627C]">
          Tuition, living costs, admission requirements and immigration rules can change. NAVORA
          provides planning support, not a guarantee of admission or visa approval. Always verify
          requirements with relevant university and government authorities.
        </p>
      </section>

      {/* DESTINATION DETAIL MODAL / DRAWER (OPTION 1 HYBRID: COUNTRY OVERVIEW + TOP UNIVERSITIES) */}
      <AnimatePresence>
        {selectedCountry && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCountry.name} overview and top universities`}
            variants={modalBackdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={() => setSelectedCountry(null)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B1729]/50 p-0 sm:p-4 backdrop-blur-xs"
          >
            <motion.div
              variants={modalPanelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[26px] sm:rounded-[26px] bg-white p-6 sm:p-8 shadow-overlay"
            >
              <button
                type="button"
                onClick={() => setSelectedCountry(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7FA] text-[#52627C] transition-[transform,background-color,color] duration-150 hover:bg-[#EAF0F8] hover:text-[#0B1729] active:scale-95"
                aria-label="Close details"
              >
                <X className="h-5 w-5" />
              </button>

            <div className="flex items-center gap-3 pr-10">
              <span className="text-4xl" aria-hidden="true">
                {String.fromCodePoint(
                  ...selectedCountry.code
                    .toUpperCase()
                    .split("")
                    .map((c) => 127397 + c.charCodeAt(0)),
                )}
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">
                  Study Destination
                </p>
                <h3 className="text-2xl font-bold text-[#0B1729]">{selectedCountry.name}</h3>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-[14px] border border-[#E3E9F2] bg-[#F5F7FA] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52627C]">
                  Est. Annual Cost
                </p>
                <p className="mt-1 text-base font-bold text-[#0B1729]">
                  {formatINR(annualCostINR(selectedCountry))}
                </p>
              </div>
              <div className="rounded-[14px] border border-[#E3E9F2] bg-[#F5F7FA] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52627C]">
                  Post-Study Work
                </p>
                <p className="mt-1 text-sm font-bold text-[#0B1729]">
                  {selectedCountry.postStudyDuration}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-[14px] border border-[#E3E9F2] bg-[#F5F7FA] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52627C]">
                  Work Rights
                </p>
                <p className="mt-1 text-xs font-semibold text-[#0B1729]">
                  {selectedCountry.workWhileStudying}
                </p>
              </div>
            </div>

            {/* Top Universities in Selected Country (Hybrid Preview) */}
            <div className="mt-6 rounded-[18px] border border-[#DCE6F5] bg-[#F8FBFF] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1D6AE5]">
                    Institutions listed
                  </p>
                  <h4 className="mt-0.5 text-[16px] font-bold text-[#0B1729]">
                    Top Universities in {selectedCountry.name}
                  </h4>
                </div>
                <span className="rounded-full bg-[#E9F0FB] px-2.5 py-1 text-[11px] font-semibold text-[#1D6AE5]">
                  {selectedCountryUniversities.length} total
                </span>
              </div>

              {selectedCountryUniversities.length > 0 ? (
                <>
                  <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                    {selectedCountryUniversities.slice(0, 6).map((university) => (
                      <InteractiveLinkCard
                        key={university.id}
                        to={`/study-abroad/universities/${university.id}`}
                        state={{ from: "explore" }}
                        size="default"
                        onClick={() => setSelectedCountry(null)}
                        className="group flex items-start justify-between gap-2.5 rounded-[14px] border border-[#E3E9F2] bg-white p-3 transition-[border-color,box-shadow] duration-200 hover:border-[#1466E8]/45 hover:shadow-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-semibold text-[#0B1729] group-hover:text-[#1D6AE5]">
                            {university.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 truncate text-[11.5px] text-[#52627C]">
                            <MapPin className="h-3 w-3 shrink-0 text-[#1D6AE5]" aria-hidden="true" />
                            <span className="truncate">{university.city}</span>
                          </p>
                          {university.ownership || university.reputation ? (
                            <p className="mt-1 truncate text-[10.5px] font-medium text-[#64748B]">
                              {[university.ownership, university.reputation].filter(Boolean).join(" · ")}
                            </p>
                          ) : null}
                        </div>
                        <ArrowRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D6AE5]"
                          aria-hidden="true"
                        />
                      </InteractiveLinkCard>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openCountryUniversities(selectedCountry.id)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#1466E8] px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(20,102,232,0.5)] transition hover:bg-[#1054C4] active:scale-[0.99]"
                  >
                    <span>
                      View all {selectedCountryUniversities.length} {selectedCountry.name} Universities
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              ) : (
                <p className="mt-3 text-xs text-[#52627C]">
                  No universities listed for {selectedCountry.name} yet. Browse the full directory for
                  other destinations.
                </p>
              )}
            </div>

            <div className="mt-5 space-y-4 text-xs sm:text-sm text-[#2A3A55]">
              <div>
                <p className="font-semibold text-[#0B1729]">Career Strengths</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedCountry.careerStrengths.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#E3E9F2] bg-[#F5F7FA] px-2.5 py-1 text-xs text-[#0B1729]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-semibold text-[#0B1729]">Visa &amp; Financial Requirement</p>
                <p className="mt-1 leading-relaxed text-[#52627C]">
                  {selectedCountry.visaFinancialRequirement}
                </p>
              </div>

              {selectedCountry.scholarshipAvailability ? (
                <div>
                  <p className="font-semibold text-[#0B1729]">Scholarships</p>
                  <p className="mt-1 leading-relaxed text-[#52627C]">
                    {selectedCountry.scholarshipAvailability}
                  </p>
                </div>
              ) : null}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E9F2] pt-4">
              <div>
                {safeExternalUrl(selectedCountry.sourceUrl) ? (
                  <a
                    href={safeExternalUrl(selectedCountry.sourceUrl)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D6AE5] underline underline-offset-4"
                  >
                    Official Government Portal <ExternalLink className="h-3 w-3" />
                  </a>
                ) : null}
                <p className="mt-1 text-xs text-[#52627C]">
                  Figures as of {formatAsOf(selectedCountry.lastVerified)}.
                  {daysSince(selectedCountry.lastVerified) > 90 &&
                    " These may be out of date. Check the official source before you decide."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openCountryUniversities(selectedCountry.id)}
                className="rounded-full bg-[#1466E8] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#1054C4]"
              >
                Browse {selectedCountry.name} Directory
              </button>
            </div>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>

      {/* SCHOLARSHIPS & FUNDING MODAL / DRAWER */}
      <AnimatePresence>
        {showScholarships && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Scholarships to explore"
            variants={modalBackdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={() => setShowScholarships(false)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B1729]/50 p-0 sm:p-4 backdrop-blur-xs"
          >
            <motion.div
              variants={modalPanelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-[26px] sm:rounded-[26px] bg-white p-6 sm:p-8 shadow-overlay"
            >
              <button
                type="button"
                onClick={() => setShowScholarships(false)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7FA] text-[#52627C] transition-[transform,background-color,color] duration-150 hover:bg-[#EAF0F8] hover:text-[#0B1729] active:scale-95"
                aria-label="Close scholarships"
              >
                <X className="h-5 w-5" />
              </button>

            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1D6AE5]/15 text-[#1D6AE5]">
                <Award className="h-6 w-6 stroke-[2]" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1D6AE5]">
                  SCHOLARSHIPS &amp; FUNDING
                </p>
                <h3 className="text-2xl font-bold text-[#0B1729]">
                  Scholarships to explore
                </h3>
              </div>
            </div>

            {/* Country filter tabs */}
            <div className="mt-5 flex flex-wrap gap-2 border-b border-[#E3E9F2] pb-3">
              {[
                { id: "all", label: "All Destinations" },
                { id: "usa", label: "USA" },
                { id: "uk", label: "UK" },
                { id: "germany", label: "Germany" },
                { id: "canada", label: "Canada" },
                { id: "australia", label: "Australia" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScholarshipFilter(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    scholarshipFilter === tab.id
                      ? "bg-[#1466E8] text-white"
                      : "bg-[#F5F7FA] text-[#52627C] hover:text-[#0B1729]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#52627C]">
              Many of these are for postgraduate applicants. Undergraduate funding is usually offered by the university itself, so check each university&apos;s website.
            </p>

            {/* Scholarship Cards List */}
            <div className="mt-3.5 space-y-3.5">
              {filteredScholarshipsList.map((scholarship) => (
                <InteractiveCard
                  key={scholarship.id}
                  size="default"
                  className="rounded-[18px] border border-[#E3E9F2] bg-[#F5F7FA]/70 p-4 sm:p-5 transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#CBD5E1] hover:bg-white hover:shadow-card"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-block rounded-full bg-[#E9F0FB] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D6AE5]">
                          {scholarship.country}
                        </span>
                        <span className="inline-block rounded-full border border-[#DCE6F5] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#2A3A55]">
                          {scholarship.level}
                        </span>
                        {scholarship.workExperience.startsWith("Work experience required") ? (
                          <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                            {scholarship.workExperience}
                          </span>
                        ) : null}
                      </div>
                      <h4 className="mt-1.5 text-[16px] font-bold text-[#0B1729]">
                        {scholarship.name}
                      </h4>
                      <p className="text-xs text-[#52627C]">{scholarship.provider}</p>
                    </div>
                    {safeExternalUrl(scholarship.url) ? (
                      <a
                        href={safeExternalUrl(scholarship.url)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#E3E9F2] bg-white px-3 py-1.5 text-xs font-semibold text-[#1D6AE5] shadow-xs hover:bg-[#F5F7FA]"
                      >
                        Official details <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : null}
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs text-[#2A3A55]">
                    <p>
                      <strong className="text-[#0B1729]">Coverage:</strong> {scholarship.coverage}
                    </p>
                    <p>
                      <strong className="text-[#0B1729]">Eligibility:</strong> {scholarship.eligibility}
                    </p>
                    {!scholarship.workExperience.startsWith("Work experience required") ? (
                      <p className="text-[#52627C]">
                        <strong className="text-[#0B1729]">Experience note:</strong> {scholarship.workExperience}
                      </p>
                    ) : null}
                    <p className="text-[11px] text-[#52627C]">
                      Checked {formatAsOf(scholarship.lastChecked)}.
                    </p>
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
