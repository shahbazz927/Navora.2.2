import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  Compass,
  GraduationCap,
  Layers,
  MessageSquare,
  Scale,
  UserCheck,
  Video,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { HUMAN_MENTORS } from "../data/mentors";
import { SKILL_PROFILES } from "../data/skillTaxonomy";
import { APPLE_EASE, VIEWPORT_ONCE } from "../lib/motion";
import { formatSalary, titleCase } from "../lib/utils";
import { getDegree, getJob, getJobsForDegree, questionBank } from "../services/questionBank";
import type { StageId } from "../types";

interface HowItWorksSectionProps {
  onBookMentor: () => void;
  asPage?: boolean;
}

interface StepDefinition {
  id: string;
  number: string;
  shortLabel: string;
  label: string;
  title: string;
  description: string;
}

const STEPS: StepDefinition[] = [
  {
    id: "step-understand-yourself",
    number: "01",
    shortLabel: "Understand Yourself",
    label: "Step 01 · Understand Yourself",
    title: "Start With Understanding Yourself",
    description:
      "Answer carefully designed questions about your education, interests, strengths, skills and career aspirations.",
  },
  {
    id: "step-career-matches",
    number: "02",
    shortLabel: "Career Matches",
    label: "Step 02 · Discover Your Career Matches",
    title: "Discover Careers That Match You",
    description:
      "Explore career recommendations based on your assessment responses, interests, educational background and goals.",
  },
  {
    id: "step-courses-degrees",
    number: "03",
    shortLabel: "Courses & Degrees",
    label: "Step 03 · Explore Courses and Degrees",
    title: "Understand Your Education Options",
    description:
      "Explore relevant degrees, courses and specializations that can help you move towards your preferred career.",
  },
  {
    id: "step-career-roadmap",
    number: "04",
    shortLabel: "Career Roadmap",
    label: "Step 04 · Build Your Career Roadmap",
    title: "Know What to Do Next",
    description:
      "Understand your skill gaps, discover what you need to improve and follow a practical roadmap towards your goals.",
  },
  {
    id: "step-real-mentors",
    number: "05",
    shortLabel: "Real Mentors",
    label: "Step 05 · Get Guidance From Real Mentors",
    title: "You Don’t Have to Decide Alone",
    description:
      "Connect with a real career mentor when you need personal guidance, clarification or help making important decisions.",
  },
];

const STAGE_PREVIEWS: Array<{
  id: StageId;
  shortLabel: string;
  question: string;
  progressText: string;
  progressPercent: number;
  options: string[];
}> = [
  {
    id: "tenth",
    shortLabel: "Class 10",
    question:
      questionBank.tenthQuestions?.[0]?.text ??
      "Which school subjects do you enjoy or feel strongest in right now?",
    progressText: "Question 1 of 6",
    progressPercent: 17,
    options: (questionBank.tenthQuestions?.[0]?.options ?? []).slice(0, 5),
  },
  {
    id: "twelfth",
    shortLabel: "Class 12",
    question: "Which degree paths or entrance directions are you considering after Class 12?",
    progressText: "Question 2 of 6",
    progressPercent: 33,
    options: [
      "Engineering & Technology",
      "Commerce, Finance & CA/CMA",
      "Business & Management (BBA)",
      "Design & Architecture",
      "Still comparing options",
    ],
  },
  {
    id: "graduation",
    shortLabel: "College",
    question:
      questionBank.stageTemplates?.[0]?.questions?.[2]?.text ??
      "What do you want after graduation?",
    progressText: "Question 3 of 6",
    progressPercent: 50,
    options: [
      "Software or Core Industry Role",
      "Data & Analytics Career",
      "Higher Studies (MBA / M.Tech / MS)",
      "Public Service or Competitive Exams",
    ],
  },
  {
    id: "parent",
    shortLabel: "Parent",
    question: "Which milestone are you currently supporting your child through?",
    progressText: "Section 1 of 4",
    progressPercent: 25,
    options:
      questionBank.parentSections.slice(0, 4).map((section) => section.label) ?? [
        "After 10th (Stream Selection)",
        "In 11th",
        "In 12th (Entrance & Colleges)",
        "In Graduation",
      ],
  },
];

const FEATURED_JOB_PREVIEWS = [
  {
    id: "eng_01",
    suitability: "Strong Match",
    readiness: "Eligible at Final Year",
    evidence: [
      "Interest match: Problem solving & technology",
      "Skill alignment: Programming & logical structure",
      "Goal fit: Software & product roles",
    ],
  },
  {
    id: "eng_02",
    suitability: "Promising Fit",
    readiness: "Eligible at Final Year",
    evidence: [
      "Interest match: Interpreting patterns & numbers",
      "Skill alignment: Excel, SQL & analytical thinking",
      "Goal fit: Analytics & decision roles",
    ],
  },
  {
    id: "com_01",
    suitability: "Alternative Pathway",
    readiness: "Requires CA Finals & Articleship",
    evidence: [
      "Interest match: Accounting, auditing & taxation",
      "Qualification signal: Commerce & finance track",
      "Goal fit: Advisory & financial compliance",
    ],
  },
  {
    id: "des_01",
    suitability: "Alternative Pathway",
    readiness: "Portfolio-Driven Entry",
    evidence: [
      "Interest match: Visual problem solving & UX flows",
      "Skill alignment: User research & interface craft",
      "Goal fit: Product design & digital studios",
    ],
  },
];

const FEATURED_DEGREE_IDS = [
  "engineering",
  "computer_applications",
  "commerce_finance",
  "business_management",
  "medicine_healthcare",
  "design_craft",
];

const ROADMAP_MILESTONES = [
  {
    key: "assessment",
    stage: "Month 1",
    title: "Baseline Clarity & Shortlist",
    detail: "Complete stage assessment, verify subject eligibility, and narrow down 2–3 target roles.",
  },
  {
    key: "foundations",
    stage: "Months 2–3",
    title: "Close Core Skill Gaps",
    detail: "Practise foundational exercises in your highest-priority technical or analytical skill.",
  },
  {
    key: "proof",
    stage: "Months 4–5",
    title: "Build Tangible Proof",
    detail: "Complete one documented mini-project, spreadsheet case study, or portfolio artefact.",
  },
  {
    key: "review",
    stage: "Month 6",
    title: "Review & Next Academic Move",
    detail: "Compare entrance deadlines or internship openings and discuss your shortlist with a human mentor.",
  },
];

export function HowItWorksSection({ onBookMentor, asPage = false }: HowItWorksSectionProps) {
  const { requireAuth } = useApp();
  const shouldReduceMotion = useReducedMotion();
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Step 01 interactive state
  const [previewStageIdx, setPreviewStageIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([
    STAGE_PREVIEWS[0].options[0] ?? "Mathematics",
    STAGE_PREVIEWS[0].options[4] ?? "Computer Applications / IT",
  ]);

  // Step 02 interactive state
  const [selectedJobId, setSelectedJobId] = useState(FEATURED_JOB_PREVIEWS[0].id);

  // Step 03 interactive state
  const [selectedDegreeId, setSelectedDegreeId] = useState(FEATURED_DEGREE_IDS[0]);

  // Step 04 interactive state
  const [completedMilestones, setCompletedMilestones] = useState<string[]>(["assessment"]);

  const stepRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const elements = stepRefs.current.filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible.length) return;
        const idx = Number(visible[0].target.getAttribute("data-step-index"));
        if (!Number.isNaN(idx)) {
          setActiveStepIndex(idx);
        }
      },
      {
        rootMargin: "-22% 0px -48% 0px",
        threshold: [0.15, 0.4, 0.7],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToStep = (index: number) => {
    setActiveStepIndex(index);
    const target = stepRefs.current[index];
    if (!target) return;
    target.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const activeStage = STAGE_PREVIEWS[previewStageIdx];
  const toggleStageOption = (opt: string) => {
    setSelectedOptions((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev.slice(-2), opt],
    );
  };

  const featuredJobs = useMemo(
    () =>
      FEATURED_JOB_PREVIEWS.map((item) => {
        const job = getJob(item.id);
        return job ? { ...item, job, degreeName: getDegree(job.degree_id)?.name ?? "" } : null;
      }).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)),
    [],
  );

  const selectedJobPreview =
    featuredJobs.find((item) => item.id === selectedJobId) ?? featuredJobs[0];

  const featuredDegrees = useMemo(
    () =>
      FEATURED_DEGREE_IDS.map((id) => getDegree(id)).filter(
        (deg): deg is NonNullable<ReturnType<typeof getDegree>> => Boolean(deg),
      ),
    [],
  );

  const activeDegree =
    featuredDegrees.find((deg) => deg.id === selectedDegreeId) ?? featuredDegrees[0];
  const activeDegreeJobs = useMemo(
    () => getJobsForDegree(activeDegree?.id),
    [activeDegree?.id],
  );

  const previewSkills = useMemo(
    () =>
      ["programming", "data-analysis", "sql-databases"]
        .map((id) => SKILL_PROFILES.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [],
  );

  const toggleMilestone = (key: string) => {
    setCompletedMilestones((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  const HeadingTag = asPage ? "h1" : "h2";

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className={
        asPage
          ? "bg-[var(--color-bg-elevated)] py-10 sm:py-14 lg:py-16"
          : "border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-elevated)] py-14 sm:py-20 lg:py-24"
      }
    >
      <div className="container-content">
        {/* Editorial Intro Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: APPLE_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-primary)]">
            How NAVORA Works
          </p>
          <HeadingTag
            id="how-it-works-heading"
            className="mt-3 text-[32px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)]"
          >
            A Clearer Way to Discover Your Future
          </HeadingTag>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] sm:text-[18px] leading-[1.6] text-[var(--color-text-secondary)]">
            Your future doesn&rsquo;t have to be a guessing game. NAVORA helps you understand your
            interests, explore career possibilities and take your next step with confidence.
          </p>
        </motion.div>

        {/* Step Progress Strip */}
        <div className="mt-10 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-2 shadow-[var(--shadow-card)]">
          <div
            className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5"
            role="navigation"
            aria-label="How NAVORA works steps"
          >
            {STEPS.map((step, index) => {
              const isActive = index === activeStepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => scrollToStep(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left transition-[background-color,color,box-shadow] duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-primary)] ${
                    isActive
                      ? "bg-[var(--color-bg-subtle)] text-[var(--color-accent-primary)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[#F8FAFE] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums transition-colors ${
                      isActive
                        ? "bg-[var(--color-accent-primary)] text-white"
                        : "bg-[#F1F5FA] text-[var(--color-text-secondary)]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="truncate text-[13px] font-semibold leading-tight">
                    {step.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sequential 5-Step Editorial Narrative + Live Product UI Previews */}
        <div className="mt-12 space-y-12 lg:mt-16 lg:space-y-16">
          {/* STEP 01 */}
          <article
            ref={(el) => {
              stepRefs.current[0] = el;
            }}
            id={STEPS[0].id}
            data-step-index={0}
            className="scroll-mt-24 grid items-center gap-8 rounded-[24px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-primary)]">
                {STEPS[0].label}
              </p>
              <h3 className="mt-2.5 text-[24px] sm:text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--color-text-primary)]">
                {STEPS[0].title}
              </h3>
              <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-text-secondary)]">
                {STEPS[0].description}
              </p>

              <dl className="mt-6 space-y-2.5 border-t border-[var(--color-border-subtle)] pt-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--color-text-secondary)]">Supported stages</dt>
                  <dd className="text-right font-medium text-[var(--color-text-primary)] tabular-nums">
                    {questionBank.stages.length} stages (Class 10 to Parents)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--color-text-secondary)]">Guest exploration</dt>
                  <dd className="text-right font-medium text-[var(--color-text-primary)]">
                    No account required to begin
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <Link
                  to={`/assessment?stage=${activeStage.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-primary)] hover:text-[var(--color-accent-hover)] hover:underline"
                >
                  <span>Try {activeStage.shortLabel} assessment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Step 01 Genuine Interactive Product Preview */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[#F9FBFE] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-4">
                  <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Preview education stage">
                    {STAGE_PREVIEWS.map((stage, idx) => (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === previewStageIdx}
                        onClick={() => {
                          setPreviewStageIdx(idx);
                          setSelectedOptions([STAGE_PREVIEWS[idx].options[0]]);
                        }}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          idx === previewStageIdx
                            ? "bg-[var(--color-accent-primary)] text-white"
                            : "bg-white text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)] hover:text-[var(--color-text-primary)]"
                        }`}
                      >
                        {stage.shortLabel}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-medium tabular-nums text-[var(--color-text-secondary)]">
                    {activeStage.progressText} · {activeStage.progressPercent}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#E3ECF8]">
                  <div
                    className="h-full rounded-full bg-[var(--color-accent-primary)] transition-all duration-300"
                    style={{ width: `${activeStage.progressPercent}%` }}
                  />
                </div>

                <div className="mt-5">
                  <p className="text-[15px] sm:text-[16px] font-semibold leading-snug text-[var(--color-text-primary)]">
                    {activeStage.question}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    Select options to preview how NAVORA gathers signal inputs:
                  </p>

                  <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                    {activeStage.options.map((option) => {
                      const chosen = selectedOptions.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleStageOption(option)}
                          aria-pressed={chosen}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-[13px] transition-colors ${
                            chosen
                              ? "border-[var(--color-accent-primary)] bg-[var(--color-bg-subtle)] font-semibold text-[var(--color-text-primary)]"
                              : "border-[var(--color-border-subtle)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)]"
                          }`}
                        >
                          <span>{option}</span>
                          {chosen ? (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[var(--color-accent-primary)]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="h-4 w-4 shrink-0 text-[var(--color-border-strong)]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* STEP 02 */}
          <article
            ref={(el) => {
              stepRefs.current[1] = el;
            }}
            id={STEPS[1].id}
            data-step-index={1}
            className="scroll-mt-24 grid items-center gap-8 rounded-[24px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
          >
            {/* Step 02 Genuine Career Match UI Preview */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[#F9FBFE] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--color-text-primary)]">
                    Sample Matched &amp; Alternative Career Roles
                  </span>
                  <span className="text-xs text-[var(--color-text-secondary)] tabular-nums">
                    From {questionBank.jobLibrary.length} mapped roles
                  </span>
                </div>

                {/* Role Switcher */}
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {featuredJobs.map((item) => {
                    const active = item.id === selectedJobPreview?.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedJobId(item.id)}
                        className={`rounded-xl border p-3 text-left transition-colors ${
                          active
                            ? "border-[var(--color-accent-primary)] bg-white shadow-xs"
                            : "border-[var(--color-border-subtle)] bg-white/70 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-[13px] font-semibold text-[var(--color-text-primary)]">
                            {item.job.role}
                          </span>
                          <span className="shrink-0 text-[11px] font-medium text-[var(--color-accent-primary)]">
                            {item.suitability}
                          </span>
                        </div>
                        <p className="mt-1 text-[11.5px] text-[var(--color-text-secondary)]">
                          {item.degreeName} · {formatSalary(item.job.salary_lpa)}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Match Explanation Detail */}
                {selectedJobPreview ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedJobPreview.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: APPLE_EASE }}
                      className="mt-4 rounded-xl border border-[var(--color-border-subtle)] bg-white p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-[15px] font-semibold text-[var(--color-text-primary)]">
                            {selectedJobPreview.job.role}
                          </h4>
                          <p className="text-xs text-[var(--color-text-secondary)]">
                            {selectedJobPreview.job.sector} · {selectedJobPreview.readiness} · Typical entry from{" "}
                            {titleCase(selectedJobPreview.job.min_year)}
                          </p>
                        </div>
                        <Link
                          to={`/careers/${selectedJobPreview.job.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
                        >
                          <span>View role</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>

                      <div className="mt-3.5 space-y-1.5 border-t border-[var(--color-border-subtle)] pt-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
                          Assessment evidence signals
                        </p>
                        {selectedJobPreview.evidence.map((reason) => (
                          <p
                            key={reason}
                            className="flex items-start gap-2 text-xs leading-5 text-[var(--color-text-primary)]"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-primary)]"
                              aria-hidden="true"
                            />
                            <span>{reason}</span>
                          </p>
                        ))}
                      </div>

                      <p className="mt-3 text-[11px] leading-relaxed text-[var(--color-text-secondary)]">
                        Recommendations are based on assessment evidence and rule-based scoring — they
                        guide exploration and never guarantee admission or job placement.
                      </p>
                    </motion.div>
                  </AnimatePresence>
                ) : null}
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-primary)]">
                {STEPS[1].label}
              </p>
              <h3 className="mt-2.5 text-[24px] sm:text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--color-text-primary)]">
                {STEPS[1].title}
              </h3>
              <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-text-secondary)]">
                {STEPS[1].description}
              </p>

              <div className="mt-5 space-y-2 border-t border-[var(--color-border-subtle)] pt-4 text-xs leading-5 text-[var(--color-text-secondary)]">
                <p className="font-semibold text-[var(--color-text-primary)]">
                  Explainable 100-point scoring weights:
                </p>
                <p className="tabular-nums">
                  Interest (30) · Skills (25) · Goal &amp; Specialization (25) · Education Stage Fit
                  (10) · Experience (5) · Entrance Exams (5)
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-primary)] hover:text-[var(--color-accent-hover)] hover:underline"
                >
                  <span>Browse Career Library</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/methodology"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  <span>Read Scoring Methodology</span>
                </Link>
              </div>
            </div>
          </article>

          {/* STEP 03 */}
          <article
            ref={(el) => {
              stepRefs.current[2] = el;
            }}
            id={STEPS[2].id}
            data-step-index={2}
            className="scroll-mt-24 grid items-center gap-8 rounded-[24px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-primary)]">
                {STEPS[2].label}
              </p>
              <h3 className="mt-2.5 text-[24px] sm:text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--color-text-primary)]">
                {STEPS[2].title}
              </h3>
              <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-text-secondary)]">
                {STEPS[2].description}
              </p>

              <dl className="mt-6 space-y-2.5 border-t border-[var(--color-border-subtle)] pt-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--color-text-secondary)]">Degree families</dt>
                  <dd className="font-medium text-[var(--color-text-primary)] tabular-nums">
                    {questionBank.degrees.length} curated tracks
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[var(--color-text-secondary)]">Global destinations</dt>
                  <dd className="font-medium text-[var(--color-text-primary)]">
                    18 countries compared cleanly
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-primary)] hover:text-[var(--color-accent-hover)] hover:underline"
                >
                  <span>Explore All Courses &amp; Degrees</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/study-abroad"
                  className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  Study Abroad Guide
                </Link>
              </div>
            </div>

            {/* Step 03 Real Courses & Degrees Explorer */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[#F9FBFE] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]">
                    <GraduationCap className="h-4 w-4 text-[var(--color-accent-primary)]" aria-hidden="true" />
                    Select a Degree Category
                  </span>
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    Actual NAVORA degree library
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {featuredDegrees.map((deg) => {
                    const active = deg.id === activeDegree?.id;
                    return (
                      <button
                        key={deg.id}
                        type="button"
                        onClick={() => setSelectedDegreeId(deg.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-[var(--color-accent-primary)] text-white"
                            : "border border-[var(--color-border-subtle)] bg-white text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                        }`}
                      >
                        {deg.name}
                      </button>
                    );
                  })}
                </div>

                {activeDegree ? (
                  <div className="mt-4 rounded-xl border border-[var(--color-border-subtle)] bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-3">
                      <div>
                        <h4 className="text-[15px] font-semibold text-[var(--color-text-primary)]">
                          {activeDegree.name}
                        </h4>
                        <p className="text-xs text-[var(--color-text-secondary)] tabular-nums">
                          {activeDegree.courses.length} course options · {activeDegreeJobs.length} connected career roles
                        </p>
                      </div>
                      <Link
                        to={`/careers?degree=${encodeURIComponent(activeDegree.id)}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
                      >
                        <span>See {activeDegreeJobs.length} roles</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="mt-3.5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
                          Degree &amp; Course Options
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs text-[var(--color-text-primary)]">
                          {activeDegree.courses.slice(0, 4).map((course) => (
                            <li key={course.name} className="flex items-center justify-between gap-2">
                              <span className="truncate font-medium">{course.name}</span>
                              <span className="shrink-0 tabular-nums text-[var(--color-text-secondary)]">
                                {course.duration_years} yrs
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
                          Sample Career Pathways
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs text-[var(--color-text-secondary)]">
                          {activeDegreeJobs.slice(0, 4).map((job) => (
                            <li key={job.id}>
                              <Link
                                to={`/careers/${job.id}`}
                                className="flex items-center justify-between gap-2 hover:text-[var(--color-accent-primary)]"
                              >
                                <span className="truncate font-medium text-[var(--color-text-primary)]">
                                  {job.role}
                                </span>
                                <span className="shrink-0 tabular-nums">
                                  {formatSalary(job.salary_lpa)}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </article>

          {/* STEP 04 */}
          <article
            ref={(el) => {
              stepRefs.current[3] = el;
            }}
            id={STEPS[3].id}
            data-step-index={3}
            className="scroll-mt-24 grid items-center gap-8 rounded-[24px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
          >
            {/* Step 04 Skill Gaps & Roadmap Preview */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[#F9FBFE] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]">
                    <Compass className="h-4 w-4 text-[var(--color-accent-primary)]" aria-hidden="true" />
                    6-Month Preparation Milestones
                  </span>
                  <span className="text-xs font-medium tabular-nums text-[var(--color-text-secondary)]">
                    {completedMilestones.length} of {ROADMAP_MILESTONES.length} checked
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  {ROADMAP_MILESTONES.map((item) => {
                    const checked = completedMilestones.includes(item.key);
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => toggleMilestone(item.key)}
                        aria-pressed={checked}
                        className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                          checked
                            ? "border-[var(--color-accent-primary)]/40 bg-[var(--color-bg-subtle)]"
                            : "border-[var(--color-border-subtle)] bg-white hover:border-[var(--color-border-strong)]"
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-primary)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-border-strong)]"
                            aria-hidden="true"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[13px] font-semibold text-[var(--color-text-primary)]">
                              {item.title}
                            </span>
                            <span className="text-[11px] font-medium tabular-nums text-[var(--color-text-secondary)]">
                              {item.stage}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs leading-5 text-[var(--color-text-secondary)]">
                            {item.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Priority Skill Gap Preview */}
                <div className="mt-4 border-t border-[var(--color-border-subtle)] pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
                    Example Skill Learning Areas from NAVORA Skills Library
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    {previewSkills.map((skill) => (
                      <Link
                        key={skill.id}
                        to={`/skills/${skill.id}`}
                        className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-3 transition-colors hover:border-[var(--color-accent-primary)]/45"
                      >
                        <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--color-text-secondary)]">
                          {skill.category} · {skill.learningStage}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-primary)]">
                {STEPS[3].label}
              </p>
              <h3 className="mt-2.5 text-[24px] sm:text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--color-text-primary)]">
                {STEPS[3].title}
              </h3>
              <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-text-secondary)]">
                {STEPS[3].description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[var(--color-border-subtle)] pt-4 text-xs sm:text-sm text-[var(--color-text-secondary)]">
                <li className="flex items-center gap-2">
                  <Layers className="h-4 w-4 shrink-0 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  <span>Priority skill gaps synced from your target role requirements</span>
                </li>
                <li className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 shrink-0 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  <span>Practical exercises and outcome proofs across {SKILL_PROFILES.length} skills</span>
                </li>
                <li className="flex items-center gap-2">
                  <Scale className="h-4 w-4 shrink-0 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  <span>Side-by-side career comparison before committing</span>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  to="/skills"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-primary)] hover:text-[var(--color-accent-hover)] hover:underline"
                >
                  <span>Explore Skills Library</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/roadmap"
                  onClick={(event) => {
                    if (
                      !requireAuth({
                        initialMode: "signin",
                        message: "Log in to open your personalized 6-month roadmap.",
                        action: { type: "navigate", to: "/roadmap" },
                      })
                    ) {
                      event.preventDefault();
                    }
                  }}
                  className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                >
                  Open My Roadmap
                </Link>
              </div>
            </div>
          </article>

          {/* STEP 05 */}
          <article
            ref={(el) => {
              stepRefs.current[4] = el;
            }}
            id={STEPS[4].id}
            data-step-index={4}
            className="scroll-mt-24 grid items-center gap-8 rounded-[24px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-primary)]">
                {STEPS[4].label}
              </p>
              <h3 className="mt-2.5 text-[24px] sm:text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--color-text-primary)]">
                {STEPS[4].title}
              </h3>
              <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--color-text-secondary)]">
                {STEPS[4].description}
              </p>

              <p className="mt-4 rounded-xl border border-[var(--color-border-subtle)] bg-[#F8FAFE] px-4 py-3 text-xs leading-5 text-[var(--color-text-secondary)]">
                <strong className="font-semibold text-[var(--color-text-primary)]">
                  Real Human Guidance:
                </strong>{" "}
                Requests on this step connect directly with NAVORA&rsquo;s human counsellors for a
                15-minute video call or written review — never an AI substitute.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onBookMentor}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] active:scale-[0.98]"
                >
                  <Video className="h-4 w-4" aria-hidden="true" />
                  <span>Book Free 15-Min Call</span>
                </button>
                <Link
                  to="/mentor"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[#F5F8FE]"
                >
                  <MessageSquare className="h-4 w-4 text-[var(--color-accent-primary)]" aria-hidden="true" />
                  <span>Ask a Written Question</span>
                </Link>
              </div>
            </div>

            {/* Step 05 Real Human Mentors */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[#F9FBFE] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]">
                    <UserCheck className="h-4 w-4 text-[var(--color-accent-primary)]" aria-hidden="true" />
                    Available Human Career Mentors
                  </span>
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    Verified human team
                  </span>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {HUMAN_MENTORS.map((mentor) => (
                    <div
                      key={mentor.name}
                      className="flex flex-col justify-between rounded-xl border border-[var(--color-border-subtle)] bg-white p-4"
                    >
                      <div>
                        <p className="text-[16px] font-semibold text-[var(--color-text-primary)]">
                          {mentor.name}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[var(--color-accent-primary)]">
                          {mentor.role}
                        </p>
                        <p className="mt-2 text-xs leading-5 text-[var(--color-text-secondary)]">
                          {mentor.credentials}
                        </p>
                        <p className="mt-2.5 text-xs leading-5 text-[var(--color-text-primary)]">
                          <span className="font-semibold">Focus:</span> {mentor.focus}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-[var(--color-border-subtle)] pt-3 text-[11.5px] text-[var(--color-text-secondary)]">
                        <p className="flex items-center gap-1.5 font-medium text-[var(--color-text-primary)]">
                          <Calendar className="h-3.5 w-3.5 text-[var(--color-accent-primary)]" aria-hidden="true" />
                          {mentor.format}
                        </p>
                        <p className="mt-0.5">Languages: {mentor.languages}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Section 4: Concluding Editorial Call-to-Action */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: APPLE_EASE }}
          className="mt-14 rounded-[24px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-6 py-10 text-center shadow-[var(--shadow-card)] sm:px-10 sm:py-12"
        >
          <p className="mx-auto max-w-2xl text-xs font-medium text-[var(--color-text-secondary)]">
            NAVORA does not choose a student&rsquo;s future — it helps students and parents explore
            real options and decide with clarity.
          </p>
          <h3 className="mt-3 text-[28px] sm:text-[36px] font-semibold leading-[1.16] tracking-[-0.025em] text-[var(--color-text-primary)]">
            Your Future Starts With One Step.
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-[15px] sm:text-[17px] leading-[1.6] text-[var(--color-text-secondary)]">
            Discover your possibilities, understand your options and make informed decisions about
            your future.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link
              to="/assessment"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-accent-primary)] px-7 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[0_10px_24px_-6px_rgba(20,102,232,0.45)] transition-[transform,background-color] duration-150 hover:bg-[var(--color-accent-hover)] active:scale-[0.98] sm:w-auto"
            >
              <span>Start Your Journey</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/careers"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--color-text-primary)] underline-offset-4 transition-colors hover:text-[var(--color-accent-primary)] hover:underline"
            >
              <span>Explore Careers</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
