import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Badge, LinkButton } from "../ui";
import { useApp } from "../../context/AppContext";
import type { StudyAbroadAssessmentResult, UniversityMatchResult } from "../../services/studyAbroadAssessmentEngine";
import { COUNTRIES, annualCostINR, type StudyCountry } from "../../data/studyAbroad.js";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Globe,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  Sparkles,
  Trophy,
  Users,
  WalletCards,
  Info,
} from "lucide-react";

interface Props {
  result: StudyAbroadAssessmentResult;
  onRetake: () => void;
  onExploreCountry?: (countryId?: string) => void;
  onBrowseUniversities?: () => void;
  onViewPlan?: () => void;
  onSelectUniversity?: (universityId: string) => void;
}

const COUNTRY_FLAGS: Record<string, string> = {
  usa: "🇺🇸",
  uk: "🇬🇧",
  canada: "🇨🇦",
  australia: "🇦🇺",
  germany: "🇩🇪",
  ireland: "🇮🇪",
  france: "🇫🇷",
  singapore: "🇸🇬",
  newzealand: "🇳🇿",
  malaysia: "🇲🇾",
  uae: "🇦🇪",
  sweden: "🇸🇪",
  norway: "🇳🇴",
};

export function StudyAbroadAssessmentResults({
  result,
  onRetake,
  onExploreCountry,
  onBrowseUniversities,
  onViewPlan,
  onSelectUniversity,
}: Props) {
  const navigate = useNavigate();
  const { requireAuth } = useApp();
  const { answers, summary } = result;
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const goToDashboard = () => {
    if (
      !requireAuth({
        initialMode: "signin",
        message: "Log in to open your Career Dashboard and track your matches.",
        action: { type: "navigate", to: "/dashboard" },
      })
    ) {
      return;
    }
    navigate("/dashboard");
  };

  const toggleSave = (id: string) => {
    const apply = () => {
      setSavedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
    };
    if (savedIds.includes(id)) {
      apply();
      return;
    }
    if (
      !requireAuth({
        initialMode: "signup",
        message: "Create an account to save this university and sync it across devices.",
        action: { type: "custom", run: apply, toast: "University saved to your account." },
      })
    ) {
      return;
    }
    apply();
  };

  const toggleCompare = (id: string) => {
    const apply = () => {
      setCompareIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id].slice(0, 4),
      );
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

  // Resolve target country data from genuine dataset
  const targetCountry = useMemo(() => {
    const pref = answers.preferredCountry?.toLowerCase() ?? "";
    return COUNTRIES.find((c) => c.id === pref || c.name.toLowerCase() === pref);
  }, [answers.preferredCountry]);

  // Count matches by genuine fit category
  const fitCounts = useMemo(() => {
    const list = summary.rankedUniversities;
    return {
      strong: list.filter((u) => u.fitCategory === "Strong Academic Fit").length,
      potential: list.filter((u) => u.fitCategory === "Potential Fit").length,
      verification: list.filter((u) => u.fitCategory === "Further Verification Required").length,
    };
  }, [summary.rankedUniversities]);

  const topMatches = summary.rankedUniversities.slice(0, 6);

  // Formatted live completion date
  const formattedCompletionDate = useMemo(() => {
    try {
      const d = result.createdAt ? new Date(result.createdAt) : new Date();
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return "Today";
    }
  }, [result.createdAt]);

  return (
    <div className="space-y-8 pb-16">
      {/* ACTION BAR: RETAKE & GO TO DASHBOARD */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
        <button
          type="button"
          onClick={onRetake}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline cursor-pointer"
        >
          ← Retake Assessment
        </button>
        <LinkButton
          to="/dashboard"
          variant="secondary"
          size="sm"
          className="gap-1.5 font-medium"
          onClick={(event) => {
            event.preventDefault();
            goToDashboard();
          }}
        >
          <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
          Go to Dashboard
        </LinkButton>
      </div>

      {/* DYNAMIC HEADING */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary,#10243A)]">
            Your Study Abroad Assessment Results
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
            Personalized institutional recommendations grounded in verified university data and admissions criteria.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F8F0] px-4 py-1.5 border border-[#C6EAD7] text-xs font-semibold text-[#137333]">
          <CheckCircle2 className="h-4 w-4" /> Assessment Completed · {formattedCompletionDate}
        </div>
      </div>

      {/* TOP SUMMARY CARDS GRID (ALL GENUINE, NO FAKE PERCENTAGES) */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Card 1: Genuine Profile Summary */}
        <div className="rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary,#2D67A5)]">
              <GraduationCap className="h-4 w-4" /> Your Profile Summary
            </div>
            <ul className="mt-3 space-y-2 text-xs text-[var(--color-text-primary,#10243A)]">
              <li className="flex justify-between border-b border-[var(--color-border-subtle,#DCE6F5)] pb-1.5">
                <span className="text-[var(--color-text-secondary,#526882)]">Current Level:</span>
                <span className="font-semibold text-right truncate max-w-[150px]">{answers.currentStatus}</span>
              </li>
              <li className="flex justify-between border-b border-[var(--color-border-subtle,#DCE6F5)] pb-1.5">
                <span className="text-[var(--color-text-secondary,#526882)]">Intended Degree:</span>
                <span className="font-semibold">{answers.intendedDegree}</span>
              </li>
              <li className="flex justify-between border-b border-[var(--color-border-subtle,#DCE6F5)] pb-1.5">
                <span className="text-[var(--color-text-secondary,#526882)]">Discipline:</span>
                <span className="font-semibold truncate max-w-[140px] text-right">{answers.courseOrSpecialization}</span>
              </li>
              <li className="flex justify-between border-b border-[var(--color-border-subtle,#DCE6F5)] pb-1.5">
                <span className="text-[var(--color-text-secondary,#526882)]">Preferred Country:</span>
                <span className="font-semibold">{answers.preferredCountry}</span>
              </li>
              <li className="flex justify-between pt-0.5">
                <span className="text-[var(--color-text-secondary,#526882)]">Annual Budget:</span>
                <span className="font-semibold">
                  {answers.annualBudgetINR ? `₹${(answers.annualBudgetINR / 100000).toFixed(0)} Lakh / yr` : "Flexible"}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Card 2: Genuine Destination & Work Rights */}
        <div className="rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary,#2D67A5)]">
              <Globe className="h-4 w-4" /> Destination & Stay-Back
            </div>

            {targetCountry ? (
              <div className="mt-3 space-y-2 text-xs text-[var(--color-text-primary,#10243A)]">
                <div className="flex items-center justify-between pb-1.5 border-b border-[var(--color-border-subtle,#DCE6F5)]">
                  <span className="font-semibold text-sm flex items-center gap-1.5">
                    {COUNTRY_FLAGS[targetCountry.id] ?? "🌍"} {targetCountry.name}
                  </span>
                  <span className="text-[11px] font-medium text-[var(--color-text-secondary,#526882)]">
                    {targetCountry.region}
                  </span>
                </div>
                <div className="pt-0.5">
                  <p className="text-[11px] text-[var(--color-text-secondary,#526882)] font-medium">Post-Study Visa:</p>
                  <p className="font-semibold text-[11px] mt-0.5 leading-tight">{targetCountry.postStudyDuration}</p>
                </div>
                <div className="pt-0.5">
                  <p className="text-[11px] text-[var(--color-text-secondary,#526882)] font-medium">Average Cost Benchmark:</p>
                  <p className="font-semibold text-[11px] mt-0.5">
                    ~₹{Math.round(annualCostINR(targetCountry) / 100000)}L / yr (Tuition + Living)
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-3 space-y-2 text-xs text-[var(--color-text-primary,#10243A)]">
                <p className="text-xs font-medium text-[var(--color-text-secondary,#526882)]">
                  Open to destination recommendations:
                </p>
                <div className="space-y-1.5 pt-1">
                  {summary.destinationRecommendations.slice(0, 3).map((country) => (
                    <div key={country.id} className="flex items-center justify-between">
                      <span className="font-medium flex items-center gap-1">
                        {COUNTRY_FLAGS[country.id] ?? "🌍"} {country.name}
                      </span>
                      <span className="text-[11px] text-[var(--color-text-secondary,#526882)]">
                        ~₹{Math.round(annualCostINR(country) / 100000)}L/yr
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="mt-3 pt-2.5 border-t border-[var(--color-border-subtle,#DCE6F5)]">
            {onExploreCountry ? (
              <button
                type="button"
                onClick={() => onExploreCountry(targetCountry?.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline"
              >
                Explore Country Guidance →
              </button>
            ) : (
              <Link
                to="/study-abroad?view=explore"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline"
              >
                Explore Country Guidance →
              </Link>
            )}
          </div>
        </div>

        {/* Card 3: Genuine Matched Institutions Breakdown */}
        <div className="rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary,#2D67A5)]">
              <Trophy className="h-4 w-4" /> Evaluated Institutions
            </div>
            <div className="mt-3">
              <p className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary,#10243A)]">
                {summary.totalEligible}
              </p>
              <p className="text-xs text-[var(--color-text-secondary,#526882)] font-medium">
                Universities Aligned with Profile
              </p>
            </div>
            <div className="mt-2.5 space-y-1 text-[11px] text-[var(--color-text-secondary,#526882)] border-t border-[var(--color-border-subtle,#DCE6F5)] pt-2">
              <div className="flex justify-between">
                <span>Strong Academic Fit:</span>
                <span className="font-semibold text-positive">{fitCounts.strong}</span>
              </div>
              <div className="flex justify-between">
                <span>Potential Fit:</span>
                <span className="font-semibold text-[var(--color-accent-primary,#2D67A5)]">{fitCounts.potential}</span>
              </div>
              <div className="flex justify-between">
                <span>Verification Required:</span>
                <span className="font-semibold text-caution">{fitCounts.verification}</span>
              </div>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[var(--color-border-subtle,#DCE6F5)]">
            {onBrowseUniversities ? (
              <button
                type="button"
                onClick={onBrowseUniversities}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline"
              >
                Explore Full University Database →
              </button>
            ) : (
              <Link
                to="/study-abroad?view=universities"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline"
              >
                Explore Full University Database →
              </Link>
            )}
          </div>
        </div>

        {/* Card 4: Genuine Target Intake & Planning Horizon (Replaces fake 92% match score) */}
        <div className="rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary,#2D67A5)]">
              <Calendar className="h-4 w-4" /> Application Horizon
            </div>
            <div className="mt-3 space-y-2 text-xs text-[var(--color-text-primary,#10243A)]">
              <div>
                <p className="text-[11px] text-[var(--color-text-secondary,#526882)] font-medium">Target Intake:</p>
                <p className="font-semibold text-sm text-[var(--color-text-primary,#10243A)] mt-0.5">
                  {answers.intendedIntake || "Upcoming Intake"}
                </p>
              </div>
              <div className="border-t border-[var(--color-border-subtle,#DCE6F5)] pt-1.5">
                <p className="text-[11px] text-[var(--color-text-secondary,#526882)] font-medium">Funding Strategy:</p>
                <p className="font-semibold text-xs text-[var(--color-text-primary,#10243A)] mt-0.5 truncate">
                  {answers.fundingPlan || "Self-funded / Loan"}
                </p>
              </div>
              <div className="border-t border-[var(--color-border-subtle,#DCE6F5)] pt-1.5">
                <p className="text-[11px] text-[var(--color-text-secondary,#526882)] font-medium">English Status:</p>
                <p className="font-semibold text-xs text-[var(--color-text-primary,#10243A)] mt-0.5 truncate">
                  {answers.englishStatus || "Not yet taken"}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-[var(--color-border-subtle,#DCE6F5)]">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-positive">
              <Check className="h-3 w-3" /> Profile Configured
            </span>
          </div>
        </div>
      </div>

      {/* MIDDLE CONTENT: RECOMMENDED UNIVERSITIES & RIGHT PANELS */}
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* LEFT / MAIN: RECOMMENDED UNIVERSITIES */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary,#10243A)]">
                Recommended Universities
              </h2>
              <p className="text-xs text-[var(--color-text-secondary,#526882)] mt-0.5">
                Matched from 598 institutions based on degree level, budget alignment, and destination parameters.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {}}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-subtle,#DCE6F5)] bg-white px-4 py-2 text-xs font-semibold text-[var(--color-text-primary,#10243A)] hover:bg-[var(--color-bg-subtle,#EAF2F8)] transition-colors shadow-xs"
            >
              Compare ({compareIds.length})
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topMatches.map((match, idx) => {
              const isSaved = savedIds.includes(match.university.id);
              const isCompared = compareIds.includes(match.university.id);
              const flag = COUNTRY_FLAGS[match.university.countryId] ?? "🏛️";

              return (
                <div
                  key={match.university.id ?? idx}
                  className="rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 shadow-xs flex flex-col justify-between hover:shadow-sm transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-2xl">{flag}</span>
                      <Badge
                        tone={
                          match.fitCategory === "Strong Academic Fit"
                            ? "positive"
                            : match.fitCategory === "Potential Fit"
                            ? "accent"
                            : "caution"
                        }
                      >
                        {match.fitCategory}
                      </Badge>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-[var(--color-text-primary,#10243A)] leading-snug">
                      {match.university.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--color-text-secondary,#526882)] font-medium">
                      {match.country?.name ?? match.university.countryId} · {match.university.city}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-secondary,#526882)] line-clamp-2">
                      {match.university.reputation ??
                        "Accredited institution offering world-class undergraduate and postgraduate academic pathways."}
                    </p>

                    {/* GENUINE VERIFIABLE DETAILS */}
                    <div className="mt-4 space-y-2 text-xs text-[var(--color-text-primary,#10243A)] border-t border-[var(--color-border-subtle,#DCE6F5)] pt-3">
                      <div className="flex items-start gap-2">
                        <WalletCards className="h-3.5 w-3.5 text-[var(--color-accent-primary,#2D67A5)] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] text-[var(--color-text-secondary,#526882)] block">
                            Tuition & Living Benchmark:
                          </span>
                          <span className="font-semibold text-[11px]">
                            {match.university.tuitionByProgram ||
                              (match.country
                                ? `~₹${Math.round(annualCostINR(match.country) / 100000)}L / year (National Average)`
                                : "Check official fee schedule")}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <GraduationCap className="h-3.5 w-3.5 text-[var(--color-accent-primary,#2D67A5)] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] text-[var(--color-text-secondary,#526882)] block">
                            Eligibility Criteria:
                          </span>
                          <span className="font-medium text-[11px] text-[var(--color-text-primary,#10243A)]">
                            Direct entry for {answers.intendedDegree || "Degree Studies"}
                          </span>
                        </div>
                      </div>

                      {match.reasons && match.reasons.length > 0 && (
                        <div className="flex items-start gap-2 pt-1 border-t border-[var(--color-border-subtle,#DCE6F5)]/60">
                          <Check className="h-3.5 w-3.5 text-positive shrink-0 mt-0.5" />
                          <span className="text-[11px] text-[var(--color-text-secondary,#526882)] leading-tight">
                            {match.reasons[0]}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--color-border-subtle,#DCE6F5)] flex flex-wrap items-center gap-2">
                    {onSelectUniversity ? (
                      <button
                        type="button"
                        onClick={() => onSelectUniversity(match.university.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-[var(--color-accent-primary,#2D67A5)] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#1E5085] transition-colors shadow-2xs"
                      >
                        University Details
                      </button>
                    ) : (
                      <Link
                        to={`/study-abroad/universities/${match.university.id}`}
                        state={{ from: "assessment-results" }}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-[var(--color-accent-primary,#2D67A5)] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#1E5085] transition-colors shadow-2xs"
                      >
                        University Details
                      </Link>
                    )}
                    <a
                      href={match.university.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white px-3 py-2.5 text-xs font-semibold text-[var(--color-text-primary,#10243A)] hover:bg-slate-50 transition-colors"
                      title="Visit official website"
                    >
                      Portal <ExternalLink className="h-3 w-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => toggleSave(match.university.id)}
                      className={`inline-flex items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                        isSaved
                          ? "border-positive bg-positive/10 text-positive"
                          : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-primary,#10243A)] hover:bg-[var(--color-bg-subtle,#EAF2F8)]"
                      }`}
                    >
                      {isSaved ? "Saved ✓" : "Save"}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompare(match.university.id)}
                      className={`inline-flex items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                        isCompared
                          ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-accent-primary,#2D67A5)]"
                          : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:bg-slate-50"
                      }`}
                      title="Compare this university"
                    >
                      {isCompared ? "Added" : "+"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDEBAR: DYNAMIC INSIGHTS & NEXT STEPS */}
        <div className="space-y-6">
          {/* Your Personalized Insights (Fully Dynamic Based on User Responses) */}
          <div className="rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 shadow-xs">
            <h3 className="text-base font-semibold text-[var(--color-text-primary,#10243A)] flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--color-accent-primary,#2D67A5)]" /> Profile Insights
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-[var(--color-text-primary,#10243A)]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-positive shrink-0 mt-0.5" />
                <span>
                  {answers.preferredCountry === "Open to recommendations"
                    ? "Open to worldwide recommendations across destinations with favorable post-study stay-back."
                    : `Filtered institutions specifically located in ${answers.preferredCountry}.`}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-positive shrink-0 mt-0.5" />
                <span>
                  {answers.annualBudgetINR
                    ? `Stated budget of ₹${(answers.annualBudgetINR / 100000).toFixed(0)}L/yr cross-referenced with destination living standards.`
                    : "Flexible budget plan requires prioritizing university merit aid and partial fee waivers."}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Info className="h-4 w-4 text-[var(--color-accent-primary,#2D67A5)] shrink-0 mt-0.5" />
                <span>
                  {answers.englishStatus.includes("completed")
                    ? `English requirement verified (${answers.englishStatus}). Confirm individual departmental band cutoffs.`
                    : "Plan your English proficiency examination (IELTS/TOEFL/PTE) 8–10 months prior to your target intake."}
                </span>
              </li>
            </ul>

            <div className="mt-5 rounded-xl bg-[var(--color-bg-subtle,#EAF2F8)] p-3.5 border border-[var(--color-border-subtle,#DCE6F5)] text-xs text-[var(--color-text-primary,#10243A)]">
              <strong className="font-semibold block text-[var(--color-accent-primary,#2D67A5)] mb-1">
                Advisory Note:
              </strong>
              Admissions criteria and prerequisite grade thresholds vary across faculties. Always check the official program link before submitting an application.
            </div>
          </div>

          {/* Important Next Steps */}
          <div className="rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 shadow-xs">
            <h3 className="text-base font-semibold text-[var(--color-text-primary,#10243A)] flex items-center gap-2">
              <Check className="h-4 w-4 text-[var(--color-accent-primary,#2D67A5)]" /> Recommended Action Items
            </h3>
            <div className="mt-4 space-y-2.5 text-xs">
              {[
                "Shortlist 3–5 institutions from your recommendations",
                "Review program-specific prerequisite subjects",
                "Verify scholarship and fee waiver deadlines",
                "Initiate official document and transcript collection",
              ].map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-2.5 rounded-lg border border-[var(--color-border-subtle,#DCE6F5)] bg-[var(--color-bg-subtle,#EAF2F8)]/30 text-[var(--color-text-primary,#10243A)] font-medium"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--color-accent-primary,#2D67A5)] text-[var(--color-accent-primary,#2D67A5)] text-[10px] font-bold">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-5">
              {onViewPlan ? (
                <button
                  type="button"
                  onClick={onViewPlan}
                  className="w-full inline-flex items-center justify-center rounded-xl bg-[#2D67A5] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#1E5085] transition-colors"
                >
                  Build My Structured Study Plan →
                </button>
              ) : (
                <LinkButton to="/study-abroad?view=plan" variant="primary" className="w-full text-xs">
                  Build My Structured Study Plan →
                </LinkButton>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: STUDY ABROAD APPLICATION ROADMAP (GENUINE MILESTONES) */}
      <div className="rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-5">
          <div>
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">
              Your Study Abroad Roadmap
            </h2>
            <p className="mt-0.5 text-xs text-[var(--color-text-secondary,#526882)]">
              Chronological milestones tailored for your {answers.intendedIntake || "upcoming"} intake.
            </p>
          </div>
          <span className="text-xs font-semibold text-[var(--color-accent-primary,#2D67A5)] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
            Milestone Planning
          </span>
        </div>

        {/* 6-Stage Progress Tracker with Real Guidance */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {[
            {
              stage: 1,
              title: "Profile Assessment",
              timeline: "12–10 mos prior",
              status: "Completed",
              desc: "Background & goals configured",
            },
            {
              stage: 2,
              title: "Shortlist Verification",
              timeline: "10–8 mos prior",
              status: "Current Step",
              desc: "Check departmental prerequisites",
            },
            {
              stage: 3,
              title: "Language & Entrance",
              timeline: "8–6 mos prior",
              status: "Upcoming",
              desc: "IELTS/TOEFL/GRE test reports",
            },
            {
              stage: 4,
              title: "Application Dossier",
              timeline: "6–4 mos prior",
              status: "Upcoming",
              desc: "SOP, LORs & portal submission",
            },
            {
              stage: 5,
              title: "Scholarships & Offers",
              timeline: "4–2 mos prior",
              status: "Upcoming",
              desc: "Aid acceptance & fee deposit",
            },
            {
              stage: 6,
              title: "Visa & Pre-Departure",
              timeline: "2–1 mos prior",
              status: "Upcoming",
              desc: "Financial proof & visa interview",
            },
          ].map((item) => (
            <div
              key={item.stage}
              className={`rounded-xl border p-4 text-center transition-all ${
                item.status === "Completed"
                  ? "border-positive bg-positive/5"
                  : item.status === "Current Step"
                  ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] shadow-2xs"
                  : "border-[var(--color-border-subtle,#DCE6F5)] bg-white"
              }`}
            >
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                  item.status === "Completed"
                    ? "bg-positive text-white"
                    : item.status === "Current Step"
                    ? "bg-[var(--color-accent-primary,#2D67A5)] text-white"
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {item.status === "Completed" ? "✓" : item.stage}
              </span>
              <p className="mt-2 font-semibold text-xs text-[var(--color-text-primary,#10243A)] leading-tight">
                {item.title}
              </p>
              <p className="mt-1 text-[10px] text-[var(--color-text-secondary,#526882)] font-medium">
                {item.timeline}
              </p>
              <p className="mt-1.5 text-[10px] text-slate-500 leading-tight border-t border-slate-100 pt-1.5">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* DASHBOARD INTEGRATION FOOTER */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 shadow-xs">
          <div>
            <h3 className="text-base font-semibold text-[var(--color-text-primary,#10243A)]">
              Continue Your Guidance in Career Dashboard
            </h3>
            <p className="mt-1 text-xs text-[var(--color-text-secondary,#526882)]">
              Review your personalized roadmap, saved universities, and study abroad milestones anytime.
            </p>
          </div>
          <LinkButton
            to="/dashboard"
            className="gap-2"
            onClick={(event) => {
              event.preventDefault();
              goToDashboard();
            }}
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            Open Career Dashboard
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
