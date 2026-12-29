import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { AppleSectionReveal } from "../components/AppleTextReveal";
import { Badge, Button, EmptyState, LinkButton, Toast } from "../components/ui";
import { InteractiveLinkCard } from "../components/InteractiveCard";
import { UndoToast } from "../components/UndoToast";
import { useApp } from "../context/AppContext";
import { trackEvent } from "../lib/analytics";
import { latestDegreeAssessment } from "../lib/assessmentSync";
import { degreePathForId } from "../lib/degreeCatalog";
import { CONTENT_REVIEWED, buildCareerFaqs } from "../lib/faqContent";
import { matchCategoryBadgeTone } from "../lib/matchCategory";
import { applyDocumentSeo, buildCareerDetailSeo, NOT_FOUND_SEO } from "../lib/seo";
import { formatSalary, titleCase } from "../lib/utils";
import { getDegree, getJob, questionBank } from "../services/questionBank";
import {
  buildCareerSkillGaps,
  getCareerSkillRequirements,
  getSkillProfile,
} from "../services/skillIntelligence";
import { getCareerIntelligence, type CareerToolTier } from "../services/careerIntelligence";
import type { SavedCareer } from "../types";
import { ExternalLink, CheckCircle2, BookOpen, Wrench, GraduationCap, Award, Briefcase, TrendingUp, Compass, MessageSquare, HelpCircle } from "lucide-react";

const TOOL_TIER_GROUPS: Array<{
  tier: CareerToolTier;
  label: string;
  description: string;
  tone: "positive" | "accent" | "neutral";
}> = [
  {
    tier: "Essential",
    label: "Essential",
    description: "Core tools you must learn first for daily work in this role.",
    tone: "positive",
  },
  {
    tier: "Recommended",
    label: "Recommended",
    description: "Strongly valued tools that broaden your job options and productivity.",
    tone: "accent",
  },
  {
    tier: "Advanced",
    label: "Advanced",
    description: "Specialist or leadership-level tools to learn once your core stack is solid.",
    tone: "neutral",
  },
];

export default function CareerDetail() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const job = getJob(jobId);
  const degree = job ? getDegree(job.degree_id) : undefined;
  const intel = job ? getCareerIntelligence(job) : undefined;
  const {
    isSaved,
    saveCareer,
    removeCareer,
    restoreCareer,
    saved: savedEntries,
    results,
    skillProgress,
    requireAuth,
  } = useApp();
  const latest = latestDegreeAssessment(results);
  const [undo, setUndo] = useState<SavedCareer | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!job || !intel) {
      applyDocumentSeo(NOT_FOUND_SEO);
      return;
    }
    applyDocumentSeo(buildCareerDetailSeo(job, degree?.name));
  }, [job, intel, degree?.name]);

  if (!job || !intel) {
    return (
      <div className="container-content py-12">
        <EmptyState
          title="Role not found"
          description="That role is not in our career library. Browse the library to pick an existing role."
          action={<LinkButton to="/careers">Back to careers</LinkButton>}
        />
      </div>
    );
  }

  const from = (location.state as { from?: string } | null)?.from;
  const fromResults = from === "results";
  const canGoBack =
    typeof window !== "undefined" && ((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0;
  const backLabel = fromResults
    ? "← Back to your results"
    : from === "library" || !from
      ? "← Career library"
      : "← Back";

  const goBack = () => {
    if (canGoBack) {
      navigate(-1);
      return;
    }
    navigate(fromResults ? "/results" : "/careers");
  };

  const saved = isSaved(job.id);
  const personalizedMatch = latest
    ? [...latest.result.recommendations.ranked, ...latest.result.recommendations.futureRoles].find(
        (entry) => entry.job.id === job.id,
      )
    : undefined;

  const related = questionBank.jobLibrary
    .filter((entry) => entry.id !== job.id && entry.degree_id === job.degree_id)
    .map((entry) => ({
      job: entry,
      overlap: entry.spec_tags.filter((tag) => job.spec_tags.includes(tag)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap || a.job.role.localeCompare(b.job.role))
    .slice(0, 4);

  const skillGaps = latest?.result.profile
    ? buildCareerSkillGaps(job.id, latest.result.profile, skillProgress)
    : [];

  const roleRequirements = getCareerSkillRequirements(job.id)
    .map((req) => ({
      ...req,
      skill: getSkillProfile(req.skillId),
    }))
    .filter((req) => req.skill !== null);

  const degreePath = degreePathForId(job.degree_id);
  const faqs = buildCareerFaqs(
    job,
    degree?.name,
    roleRequirements
      .filter((req) => req.requirement === "core")
      .map((req) => req.skill!.name)
      .slice(0, 5),
  );

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary,#FAF9F7)] text-[var(--color-text-primary,#10243A)] py-10 sm:py-14">
      <div className="container-content max-w-6xl mx-auto px-4 sm:px-6">
        <Button variant="ghost" size="sm" onClick={goBack} className="-ml-3 text-[var(--color-accent-primary,#2D67A5)]">
          {backLabel}
        </Button>

        {/* HERO BANNER */}
        <header className="mt-4 rounded-3xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-8 sm:p-10 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[var(--color-bg-subtle,#EAF2F8)] to-transparent rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] px-3 py-1 rounded-full">
                  {job.sector}
                </span>
                <span className="text-xs font-medium text-[var(--color-text-secondary,#526882)]">
                  Entry from {titleCase(job.min_year)}
                </span>
              </div>
              <h1 className="mt-3 text-[32px] sm:text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--color-text-primary,#10243A)]">
                {job.role}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[var(--color-text-secondary,#526882)] leading-relaxed">
                {intel.overviewSummary}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm font-medium text-[var(--color-text-primary,#10243A)]">
                <Link to={degreePath} className="text-[var(--color-accent-primary,#2D67A5)] hover:underline font-semibold">
                  {degree?.name ?? job.degree_id}
                </Link>
                <span>·</span>
                <span className="tabular-nums font-semibold text-[var(--color-text-primary,#10243A)]">{formatSalary(job.salary_lpa)}</span>
                <span>·</span>
                <span className="text-[var(--color-text-secondary,#526882)]">Career Library salary planning band</span>
              </div>
            </div>

            {/* FIT CARD OR ACTIONS */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between lg:justify-center gap-6 p-6 rounded-2xl bg-[var(--color-bg-subtle,#EAF2F8)] border border-[var(--color-border-subtle,#DCE6F5)] min-w-[280px]">
              {personalizedMatch ? (
                <div className="text-left lg:text-right">
                  <div className="flex items-baseline lg:justify-end gap-2">
                    <span className="text-3xl font-semibold tabular-nums text-[var(--color-text-primary,#10243A)]">
                      {personalizedMatch.score}%
                    </span>
                    <span className="text-xs font-semibold uppercase text-[var(--color-text-secondary,#526882)]">Career Fit</span>
                  </div>
                  <div className="mt-1">
                    <Badge tone={matchCategoryBadgeTone(personalizedMatch.matchCategory)}>
                      {personalizedMatch.matchCategory}
                    </Badge>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-semibold uppercase text-[var(--color-text-secondary,#526882)]">Career Library</p>
                  <p className="text-sm font-semibold text-[var(--color-text-primary,#10243A)]">Structured Career Dossier</p>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 w-full">
                <Button
                  variant={saved ? "primary" : "secondary"}
                  size="sm"
                  className="flex-1"
                  onClick={() => {
                    if (saved) {
                      const entry = savedEntries.find((item) => item.jobId === job.id);
                      removeCareer(job.id);
                      trackEvent("career_unsaved", { role: job.id });
                      if (entry) setUndo(entry);
                    } else {
                      if (
                        !requireAuth({
                          initialMode: "signup",
                          message: `Create an account to save ${job.role} to your shortlist.`,
                          action: { type: "save-career", jobId: job.id, role: job.role },
                        })
                      ) {
                        return;
                      }
                      saveCareer(job.id, job.role);
                      trackEvent("career_saved", { role: job.id });
                      setToast("Added to Saved items");
                      window.setTimeout(() => setToast(null), 2200);
                    }
                  }}
                >
                  {saved ? "Saved ✓" : "Save role"}
                </Button>
                <LinkButton to="/mentor" variant="ghost" size="sm" className="flex-1">
                  Ask Mentor
                </LinkButton>
              </div>
              <LinkButton
                to="/assessment"
                variant="primary"
                size="sm"
                className="w-full"
                onClick={() => trackEvent("career_assessment_cta_clicked", { role: job.id })}
              >
                Check your fit in the assessment
              </LinkButton>
            </div>
          </div>
        </header>

        {/* SECTION 1: CAREER OVERVIEW */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <BookOpen className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">1. Career Overview &amp; Responsibilities</h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary,#526882)]">What this professional does</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--color-text-primary,#10243A)]">
                {intel.whatTheyDo.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-positive mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary,#526882)]">Core Responsibilities</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--color-text-primary,#10243A)]">
                {intel.mainResponsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-primary,#2D67A5)] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 rounded-xl bg-[var(--color-bg-subtle,#EAF2F8)] p-5 border border-[var(--color-border-subtle,#DCE6F5)]">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-primary,#2D67A5)]">Typical Working Day &amp; Problems Solved</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary,#10243A)]">{intel.typicalWorkingDay}</p>
            <div className="mt-4 pt-4 border-t border-[var(--color-border-subtle,#DCE6F5)] grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-[var(--color-text-secondary,#526882)]">Industries</p>
                <p className="mt-1 text-sm font-medium text-[var(--color-text-primary,#10243A)]">{intel.industries.join(" · ")}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--color-text-secondary,#526882)]">Key Collaborators</p>
                <p className="mt-1 text-sm font-medium text-[var(--color-text-primary,#10243A)]">{intel.whoTheyWorkWith.join(" · ")}</p>
              </div>
            </div>
          </div>
        </AppleSectionReveal>

        {/* SECTION 2: REQUIRED SKILLS & SKILL GAPS */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center justify-between border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
              <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">2. Required Skills &amp; Competencies</h2>
            </div>
            <Badge tone="accent">{intel.skills.length} Key Competencies</Badge>
          </div>
          {skillGaps.length > 0 && (
            <div className="mt-6 rounded-xl border border-caution/30 bg-caution/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-caution">Personalized Skill Gaps to Close</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {skillGaps.map((gap) => (
                  <div key={gap.skillId} className="bg-white rounded-lg p-3 border border-caution/20">
                    <p className="font-semibold text-sm text-[var(--color-text-primary,#10243A)]">{gap.skillName}</p>
                    <p className="mt-1 text-xs text-[var(--color-text-secondary,#526882)]">{gap.explanation}</p>
                    <p className="mt-1 text-xs font-medium text-[var(--color-accent-primary,#2D67A5)]">{gap.nextAction}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {intel.skills.map((skill, idx) => (
              <div key={idx} className="rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] bg-[var(--color-bg-subtle,#EAF2F8)]/40 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-[var(--color-text-primary,#10243A)]">{skill.name}</span>
                  <Badge tone={skill.importance === "Critical" ? "accent" : "neutral"}>{skill.importance}</Badge>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary,#526882)]">{skill.whyRequired}</p>
                <div className="mt-3 flex items-center justify-between text-xs font-medium text-[var(--color-text-secondary,#526882)] border-t border-[var(--color-border-subtle,#DCE6F5)] pt-2.5">
                  <span>Level: {skill.level}</span>
                  <span className="text-[var(--color-accent-primary,#2D67A5)]">{skill.learningResource}</span>
                </div>
              </div>
            ))}
          </div>
        </AppleSectionReveal>

        {/* SECTION 3: ESSENTIAL TOOLS & SOFTWARE */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <Wrench className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">3. Essential Tools &amp; Software</h2>
          </div>
          <div className="mt-6 space-y-6">
            {TOOL_TIER_GROUPS.map(({ tier, label, description, tone }) => {
              const tierTools = intel.tools.filter((tool) => tool.tier === tier);
              if (!tierTools.length) return null;
              return (
                <div key={tier}>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={tone}>{label}</Badge>
                    <p className="text-xs text-[var(--color-text-secondary,#526882)]">{description}</p>
                  </div>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {tierTools.map((tool, idx) => (
                      <div key={idx} className="rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-5 shadow-xs flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-2xl">{tool.iconSymbol}</span>
                            {tool.pricing ? (
                              <Badge tone={tool.pricing === "Free" || tool.pricing === "Open Source" ? "positive" : "neutral"}>
                                {tool.pricing}
                              </Badge>
                            ) : null}
                          </div>
                          <h3 className="mt-3 font-semibold text-base text-[var(--color-text-primary,#10243A)]">{tool.name}</h3>
                          <p className="mt-1 text-xs font-medium text-[var(--color-accent-primary,#2D67A5)]">{tool.category}</p>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary,#526882)]">{tool.purpose}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-[var(--color-border-subtle,#DCE6F5)] flex items-center justify-between">
                          <span className="text-[11px] text-[var(--color-text-secondary,#526882)]">Level: {tool.level}</span>
                          {tool.websiteUrl ? (
                            <a
                              href={tool.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline"
                            >
                              Official Portal <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </AppleSectionReveal>

        {/* SECTION 4: EDUCATION, ELIGIBILITY & ENTRANCE */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <GraduationCap className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">4. Education, Eligibility &amp; Pathways</h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary,#526882)]">Recommended Degrees</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {intel.educationRequirements.degrees.map((deg, i) => (
                    <Badge key={i} tone="accent">{deg}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary,#526882)]">Eligible Streams</p>
                <p className="mt-1 text-sm font-medium text-[var(--color-text-primary,#10243A)]">{intel.educationRequirements.streams.join(" · ")}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary,#526882)]">Minimum Eligibility</p>
                <p className="mt-1 text-sm text-[var(--color-text-primary,#10243A)]">{intel.educationRequirements.minEligibility}</p>
              </div>
            </div>
            <div className="space-y-4 rounded-xl bg-[var(--color-bg-subtle,#EAF2F8)] p-5 border border-[var(--color-border-subtle,#DCE6F5)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-primary,#2D67A5)]">Fresh Graduates</p>
                <p className="mt-1 text-sm font-medium text-[var(--color-text-primary,#10243A)]">
                  {intel.educationRequirements.freshGradAllowed ? "Eligible to enter directly upon graduation." : "Requires prior work experience or specialization."}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-primary,#2D67A5)]">Entrance Examinations</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {intel.educationRequirements.entranceExams.map((exam, i) => (
                    <span key={i} className="text-xs bg-white px-2.5 py-1 rounded-md border border-[var(--color-border-subtle,#DCE6F5)] font-medium text-[var(--color-text-primary,#10243A)]">{exam}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-primary,#2D67A5)]">Alternative Pathways</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary,#526882)]">{intel.educationRequirements.alternativePathways.join(". ")}</p>
              </div>
            </div>
          </div>
        </AppleSectionReveal>

        {/* SECTION 5: CERTIFICATIONS & QUALIFICATIONS */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <Award className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">5. Certifications &amp; Professional Credentials</h2>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {intel.certifications.map((cert, idx) => (
              <div key={idx} className="rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-5 shadow-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-base text-[var(--color-text-primary,#10243A)]">{cert.name}</h3>
                    <p className="mt-0.5 text-xs font-medium text-[var(--color-accent-primary,#2D67A5)]">{cert.issuer}</p>
                  </div>
                  <Badge tone="neutral">{cert.level}</Badge>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-secondary,#526882)]">{cert.whatItTeaches}</p>
                <div className="mt-4 pt-3 border-t border-[var(--color-border-subtle,#DCE6F5)] flex flex-wrap items-center justify-between text-xs text-[var(--color-text-secondary,#526882)] gap-2">
                  <span>Duration: {cert.duration}</span>
                  <span className="font-semibold text-[var(--color-text-primary,#10243A)]">{cert.cost}</span>
                </div>
                <div className="mt-2">
                  <a
                    href={cert.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline"
                  >
                    Official Certification Portal <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </AppleSectionReveal>

        {/* SECTION 6: PRACTICAL PROJECTS & EXPERIENCE */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <BookOpen className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">6. Practical Projects &amp; Portfolio Guidance</h2>
          </div>
          <div className="mt-6 space-y-4">
            {intel.projects.map((proj, idx) => (
              <div key={idx} className="rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] bg-[var(--color-bg-subtle,#EAF2F8)]/50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-base text-[var(--color-text-primary,#10243A)]">{proj.title}</h3>
                  <Badge tone={proj.level === "Beginner" ? "neutral" : "accent"}>{proj.level} Level</Badge>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary,#526882)]">{proj.objective}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.tools.map((t, i) => (
                    <span key={i} className="text-xs bg-white px-2 py-0.5 rounded-md border border-[var(--color-border-subtle,#DCE6F5)] font-medium text-[var(--color-text-primary,#10243A)]">{t}</span>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-[var(--color-border-subtle,#DCE6F5)] grid sm:grid-cols-2 gap-3 text-xs text-[var(--color-text-secondary,#526882)]">
                  <div>
                    <span className="font-semibold text-[var(--color-text-primary,#10243A)]">Expected Outcome:</span> {proj.expectedOutcome}
                  </div>
                  <div>
                    <span className="font-semibold text-[var(--color-text-primary,#10243A)]">Portfolio Tip:</span> {proj.portfolioTip}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AppleSectionReveal>

        {/* SECTION 7: JOB OPPORTUNITIES & SALARY */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <TrendingUp className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">7. Job Opportunities &amp; Salary Planning Band (India)</h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] bg-[var(--color-bg-subtle,#EAF2F8)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-primary,#2D67A5)]">Entry-level</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--color-text-primary,#10243A)]">{intel.salary.entryLpa}</p>
              <p className="mt-1 text-xs text-[var(--color-text-secondary,#526882)]">Fresh graduates / 0–2 yrs experience</p>
            </div>
            <div className="rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] bg-[var(--color-bg-subtle,#EAF2F8)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-primary,#2D67A5)]">Mid-career (3–7 years)</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--color-text-primary,#10243A)]">{intel.salary.midLpa}</p>
              <p className="mt-1 text-xs text-[var(--color-text-secondary,#526882)]">Specialist / Lead individual contributor</p>
            </div>
            <div className="rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] bg-[var(--color-bg-subtle,#EAF2F8)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-primary,#2D67A5)]">Senior &amp; Leadership packages</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--color-text-primary,#10243A)]">{intel.salary.seniorLpa}</p>
              <p className="mt-1 text-xs text-[var(--color-text-secondary,#526882)]">Director / Principal consultant level</p>
            </div>
          </div>
          <div className="mt-6 rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] p-5 bg-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-secondary,#526882)]">Salary Factors &amp; Market Source</p>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--color-text-primary,#10243A)]">
              {intel.salary.factors.map((f, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[var(--color-accent-primary,#2D67A5)]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] leading-5 text-[var(--color-text-secondary,#526882)]">
              Source: {intel.salary.source} · Library review {intel.salary.lastVerified}. These are
              planning ranges, not verified market statistics or offers. See{" "}
              <Link to="/methodology" className="font-semibold underline">
                Methodology
              </Link>{" "}
              and{" "}
              <Link to="/sources" className="font-semibold underline">
                Sources &amp; Accuracy
              </Link>
              .
            </p>
          </div>
          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary,#526882)]">Job Title Progression</h3>
            <div className="mt-3 grid sm:grid-cols-5 gap-3">
              <div className="bg-[var(--color-bg-subtle,#EAF2F8)] p-3 rounded-lg text-center">
                <p className="text-[11px] font-semibold text-[var(--color-accent-primary,#2D67A5)]">Entry</p>
                <p className="mt-1 text-xs font-medium text-[var(--color-text-primary,#10243A)]">{intel.jobProgression.entryLevel.join(", ")}</p>
              </div>
              <div className="bg-[var(--color-bg-subtle,#EAF2F8)] p-3 rounded-lg text-center">
                <p className="text-[11px] font-semibold text-[var(--color-accent-primary,#2D67A5)]">Junior</p>
                <p className="mt-1 text-xs font-medium text-[var(--color-text-primary,#10243A)]">{intel.jobProgression.juniorLevel.join(", ")}</p>
              </div>
              <div className="bg-[var(--color-bg-subtle,#EAF2F8)] p-3 rounded-lg text-center">
                <p className="text-[11px] font-semibold text-[var(--color-accent-primary,#2D67A5)]">Mid</p>
                <p className="mt-1 text-xs font-medium text-[var(--color-text-primary,#10243A)]">{intel.jobProgression.midLevel.join(", ")}</p>
              </div>
              <div className="bg-[var(--color-bg-subtle,#EAF2F8)] p-3 rounded-lg text-center">
                <p className="text-[11px] font-semibold text-[var(--color-accent-primary,#2D67A5)]">Senior</p>
                <p className="mt-1 text-xs font-medium text-[var(--color-text-primary,#10243A)]">{intel.jobProgression.seniorLevel.join(", ")}</p>
              </div>
              <div className="bg-[var(--color-bg-subtle,#EAF2F8)] p-3 rounded-lg text-center">
                <p className="text-[11px] font-semibold text-[var(--color-accent-primary,#2D67A5)]">Leadership</p>
                <p className="mt-1 text-xs font-medium text-[var(--color-text-primary,#10243A)]">{intel.jobProgression.leadershipLevel.join(", ")}</p>
              </div>
            </div>
          </div>
        </AppleSectionReveal>

        {/* SECTION 8: PERSONALIZED LEARNING ROADMAP */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <Compass className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">8. Personalized Learning Roadmap (5 Stages)</h2>
          </div>
          <div className="mt-6 space-y-4">
            {intel.roadmap.map((stage) => (
              <div key={stage.stage} className="rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-accent-primary,#2D67A5)] text-white text-xs font-semibold">
                      {stage.stage}
                    </span>
                    <h3 className="font-semibold text-base text-[var(--color-text-primary,#10243A)]">{stage.title}</h3>
                    <span className="text-xs text-[var(--color-text-secondary,#526882)]">({stage.duration})</span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-text-secondary,#526882)]">{stage.objective}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {stage.skills.map((s, i) => (
                      <Badge key={i} tone="neutral">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="text-xs font-semibold text-[var(--color-accent-primary,#2D67A5)]">Key Tools</p>
                  <p className="text-xs font-medium text-[var(--color-text-primary,#10243A)] mt-0.5">{stage.tools.join(", ")}</p>
                </div>
              </div>
            ))}
          </div>
        </AppleSectionReveal>

        {/* SECTION 9: INTERVIEW & JOB PREP */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <MessageSquare className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">9. Interview &amp; Job Preparation</h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary,#526882)]">Top Common Interview Questions</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--color-text-primary,#10243A)]">
                {intel.interviewPrep.commonQuestions.map((q, i) => (
                  <li key={i} className="rounded-lg bg-[var(--color-bg-subtle,#EAF2F8)] p-3 border border-[var(--color-border-subtle,#DCE6F5)]">
                    <span className="font-semibold text-[var(--color-accent-primary,#2D67A5)]">Q{i + 1}:</span> {q}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-secondary,#526882)]">Technical &amp; Case Prep</h3>
                <ul className="mt-2 space-y-1.5 text-xs text-[var(--color-text-primary,#10243A)]">
                  {intel.interviewPrep.technicalPrep.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-primary,#2D67A5)] mt-1.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] p-4 bg-[var(--color-bg-subtle,#EAF2F8)]/50">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent-primary,#2D67A5)]">Resume &amp; Portfolio Guidance</p>
                <p className="mt-1 text-xs text-[var(--color-text-secondary,#526882)]">{intel.interviewPrep.portfolioGuidance}</p>
                <ul className="mt-2 space-y-1 text-xs text-[var(--color-text-primary,#10243A)]">
                  {intel.interviewPrep.resumeTips.map((tip, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-positive shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AppleSectionReveal>

        {/* SECTION 10: RELATED CAREER ALTERNATIVES */}
        {related.length > 0 && (
          <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">10. Related Career Alternatives</h2>
            <p className="mt-1 text-xs text-[var(--color-text-secondary,#526882)]">Explore similar career tracks within {degree?.name ?? "this degree field"}.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map(({ job: entry }) => (
                <InteractiveLinkCard
                  key={entry.id}
                  to={`/careers/${entry.id}`}
                  size="large"
                  className="flex items-center justify-between gap-4 rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] p-4 bg-[var(--color-bg-subtle,#EAF2F8)]/30 hover:border-[var(--color-accent-primary,#2D67A5)] transition-colors"
                >
                  <div>
                    <p className="font-semibold text-sm text-[var(--color-text-primary,#10243A)]">{entry.role}</p>
                    <p className="mt-0.5 text-xs text-[var(--color-text-secondary,#526882)]">{entry.sector}</p>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[var(--color-accent-primary,#2D67A5)]">{formatSalary(entry.salary_lpa)}</span>
                </InteractiveLinkCard>
              ))}
            </div>
          </AppleSectionReveal>
        )}

        {/* FAQ */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <HelpCircle className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">Frequently Asked Questions</h2>
          </div>
          <dl className="mt-5 space-y-5">
            {faqs.map((item) => (
              <div key={item.id}>
                <dt className="text-sm font-semibold text-[var(--color-text-primary,#10243A)]">{item.question}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary,#526882)]">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </AppleSectionReveal>

        {/* SECTION 11: SOURCES & TRANSPARENCY */}
        <AppleSectionReveal className="mt-8 rounded-2xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-[var(--color-border-subtle,#DCE6F5)] pb-4">
            <HelpCircle className="h-5 w-5 text-[var(--color-accent-primary,#2D67A5)]" />
            <h2 className="text-xl font-semibold text-[var(--color-text-primary,#10243A)]">11. Sources &amp; Data Transparency</h2>
          </div>
          <div className="mt-4 space-y-3 text-xs leading-6 text-[var(--color-text-secondary,#526882)]">
            <p>
              This dossier combines NAVORA&rsquo;s curated career library, skill taxonomy, and publicly
              available professional frameworks. Salary figures are planning bands, not verified market
              statistics, and reference links below are starting points for your own verification.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              {intel.sources.map((src, i) => (
                <a
                  key={i}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline"
                >
                  {src.organization} (Reviewed {src.lastVerified}) <ExternalLink className="h-3 w-3" />
                </a>
              ))}
              <Link
                to="/methodology"
                className="font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline"
              >
                Assessment Methodology
              </Link>
              <Link
                to="/sources"
                className="font-semibold text-[var(--color-accent-primary,#2D67A5)] hover:underline"
              >
                Sources &amp; Accuracy Policy
              </Link>
            </div>
            <p className="pt-2">Content reviewed {CONTENT_REVIEWED}.</p>
          </div>
        </AppleSectionReveal>
      </div>

      <Toast message={toast} />

      <AnimatePresence>
        {undo ? (
          <UndoToast
            key={undo.jobId}
            message={`Removed ${undo.role}`}
            onUndo={() => {
              restoreCareer(undo);
              setUndo(null);
            }}
            onDismiss={() => setUndo(null)}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
