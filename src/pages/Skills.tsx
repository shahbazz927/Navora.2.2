import { useEffect, useMemo, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { Badge, Button, EmptyState, LinkButton, PageHeader } from "../components/ui";
import { useApp } from "../context/AppContext";
import { SKILL_CATEGORIES } from "../data/skillTaxonomy";
import { trackEvent } from "../lib/analytics";
import { latestSkillAssessment } from "../lib/assessmentSync";
import { DEGREE_CATALOG } from "../lib/degreeCatalog";
import { CONTENT_REVIEWED, buildSkillFaqs } from "../lib/faqContent";
import { applyDocumentSeo, buildSkillDetailSeo, NOT_FOUND_SEO, resolveStaticRouteSeo } from "../lib/seo";
import {
  buildSkillEvidence,
  getAllSkills,
  getSkillDetail,
  skillEvidenceStatus,
} from "../services/skillIntelligence";
import type { SkillEvidenceStatus, SkillProgressStatus } from "../types";

const PROGRESS_OPTIONS: { value: SkillProgressStatus; label: string }[] = [
  { value: "not-started", label: "Not started" },
  { value: "exploring", label: "Exploring" },
  { value: "learning", label: "Learning" },
  { value: "practising", label: "Practising" },
  { value: "applied", label: "Applied" },
];

function statusTone(status: SkillEvidenceStatus): "neutral" | "accent" | "positive" | "caution" {
  if (status === "Evidenced by self-report") return "positive";
  if (status === "Active learning") return "accent";
  if (status === "Interest only") return "caution";
  return "neutral";
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-line pt-5">
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      <div className="mt-2 text-sm leading-6 text-ink-soft">{children}</div>
    </section>
  );
}

function TagList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <Badge key={item}>{item}</Badge>
      ))}
    </div>
  );
}

export default function Skills() {
  const { skillId } = useParams();
  const detail = useMemo(() => (skillId ? getSkillDetail(skillId) : null), [skillId]);

  useEffect(() => {
    if (skillId && !detail) {
      applyDocumentSeo(NOT_FOUND_SEO);
      return;
    }
    applyDocumentSeo(detail ? buildSkillDetailSeo(detail) : resolveStaticRouteSeo("/skills"));
  }, [skillId, detail]);

  if (skillId) return <SkillDetailPage skillId={skillId} />;
  return <SkillsLibrary />;
}

function SkillsLibrary() {
  const { results, skillProgress, isSkillSaved, toggleSkillSaved } = useApp();
  const profile = latestSkillAssessment(results)?.result.profile;
  const evidence = profile ? buildSkillEvidence(profile) : [];
  const skills = getAllSkills();
  const evidencedCount = skills.filter(
    (skill) => skillEvidenceStatus(skill.id, evidence, skillProgress[skill.id]) === "Evidenced by self-report",
  ).length;

  return (
    <div className="container-content py-10 sm:py-14">
      <PageHeader
        eyebrow="Skills intelligence"
        title="Skills Library & Career Skill Guides"
        description="Explore the skill library, see what your assessment supports, and mark what you are working on. Interest and self-report are shown as separate evidence, not as a proficiency score."
        actions={
          profile ? (
            <Badge tone="positive">
              {evidencedCount} self-reported skill{evidencedCount === 1 ? "" : "s"}
            </Badge>
          ) : (
            <LinkButton to="/assessment" size="sm">
              Take the assessment
            </LinkButton>
          )
        }
      />

      {!profile && (
        <p className="mt-6 rounded-xl border border-line bg-mist px-4 py-3 text-sm leading-6 text-ink-soft">
          Your skill evidence appears after an assessment. You can still browse every skill and save
          the ones you want to develop.
        </p>
      )}

      <div className="mt-8 space-y-8">
        {SKILL_CATEGORIES.map((category) => {
          const categorySkills = skills.filter((skill) => skill.category === category);
          if (!categorySkills.length) return null;
          return (
            <section key={category}>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-semibold tracking-tight text-[#0B1729]">{category}</h2>
                <span className="text-xs text-ink-mute">{categorySkills.length} skills</span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {categorySkills.map((skill) => {
                  const status = skillEvidenceStatus(skill.id, evidence, skillProgress[skill.id]);
                  const saved = isSkillSaved(skill.id);
                  return (
                    <div key={skill.id} className="card-surface flex h-full flex-col p-4">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/skills/${skill.id}`}
                          className="text-[15px] font-semibold leading-5 text-ink hover:text-accent-strong"
                        >
                          {skill.name}
                        </Link>
                        <Badge tone={statusTone(status)}>{status}</Badge>
                      </div>
                      <p className="mt-2 line-clamp-3 text-xs leading-5 text-ink-mute">
                        {skill.definition}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                        <Badge>{skill.learningStage}</Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-pressed={saved}
                          onClick={() => toggleSkillSaved(skill.id)}
                        >
                          {saved ? "Saved" : "Save"}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function SkillDetailPage({ skillId }: { skillId: string }) {
  const detail = getSkillDetail(skillId);
  const {
    results,
    skillProgress,
    isSkillSaved,
    toggleSkillSaved,
    setSkillProgressStatus,
  } = useApp();

  if (!detail) {
    return (
      <div className="container-content py-12">
        <EmptyState
          title="Skill not found"
          description="That skill is not in our skill library. Browse the skills dashboard to pick an existing skill."
          action={<LinkButton to="/skills">Back to skills</LinkButton>}
        />
      </div>
    );
  }

  const profile = latestSkillAssessment(results)?.result.profile;
  const evidence = profile ? buildSkillEvidence(profile) : [];
  const skillEvidence = evidence.filter((item) => item.skillId === skillId);
  const status = skillEvidenceStatus(skillId, evidence, skillProgress[skillId]);
  const saved = isSkillSaved(skillId);
  const progress = skillProgress[skillId]?.status ?? "not-started";
  const faqs = buildSkillFaqs(
    detail,
    detail.relatedRoles.map((role) => role.role),
  );

  return (
    <div className="container-content py-10 sm:py-14">
      <Link to="/skills" className="text-sm text-ink-mute hover:text-ink">
        ← Skills dashboard
      </Link>

      <header className="mt-4 border-b border-line pb-8">
        <p className="eyebrow">{detail.category}</p>
        <h1 className="mt-2 text-[34px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729] sm:text-[42px] lg:text-[48px]">
          {detail.name}
        </h1>
        <p className="mt-3 max-w-3xl text-[16px] leading-[1.6] text-ink-soft">
          {detail.definition}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Badge>{detail.learningStage}</Badge>
          <Badge tone={statusTone(status)}>{status}</Badge>
          <Button variant={saved ? "secondary" : "primary"} onClick={() => toggleSkillSaved(skillId)}>
            {saved ? "Saved" : "Save skill"}
          </Button>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5">
          <Section title="What it means in practice">{detail.detailedExplanation}</Section>
          <Section title="Why it matters">{detail.whyItMatters}</Section>
          <Section title="Where it is used">
            <TagList items={detail.whereUsed} />
          </Section>
          <Section title="Real-world applications">
            <ul className="space-y-1.5">
              {detail.realWorldApplications.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </Section>
          <Section title="How to build it">
            <ol className="space-y-1.5">
              {detail.howToDevelop.map((item, index) => (
                <li key={item}>
                  {index + 1}. {item}
                </li>
              ))}
            </ol>
          </Section>
          <Section title="Practical exercises">
            <ul className="space-y-1.5">
              {detail.practicalExercises.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </Section>
          <Section title="Tools and resources">
            <TagList items={detail.tools} />
          </Section>
        </div>

        <aside className="space-y-5">
          <div className="card-surface p-5">
            <h2 className="text-sm font-semibold text-ink">Your evidence</h2>
            {profile ? (
              <>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  {status === "Evidenced by self-report"
                    ? "Your assessment answer supports this as a self-reported skill or experience. This is not a verified proficiency rating."
                    : status === "Interest only"
                      ? "You showed interest in this area. Interest is kept separate from demonstrated ability."
                      : status === "Active learning"
                        ? "You marked this skill as active learning. No assessment answer currently demonstrates it."
                        : "No assessment answer or saved learning activity currently supports this skill."}
                </p>
                {skillEvidence.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-xs text-ink-mute">
                    {skillEvidence.map((item, index) => (
                      <li key={`${item.sourceQuestionId}-${index}`}>
                        {item.kind === "interest"
                          ? "Interest"
                          : item.kind === "self-reported-skill"
                            ? "Self-reported skill"
                            : "Self-reported experience"}
                        : {item.answer}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  Take the assessment to connect your answers to this skill.
                </p>
                <LinkButton to="/assessment" size="sm" className="mt-3">
                  Start assessment
                </LinkButton>
              </>
            )}
          </div>

          <div className="card-surface p-5">
            <h2 className="text-sm font-semibold text-ink">Track your progress</h2>
            <label htmlFor="skill-progress" className="mt-2 block text-xs text-ink-mute">
              Current stage
            </label>
            <select
              id="skill-progress"
              value={progress}
              onChange={(event) =>
                setSkillProgressStatus(skillId, event.target.value as SkillProgressStatus)
              }
              className="mt-1 w-full rounded-control border border-line-strong bg-paper px-3 py-2 text-sm text-ink focus-ring"
            >
              {PROGRESS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs leading-5 text-ink-mute">
              Learning, practising, and applied stages count as active learning evidence.
            </p>
          </div>

          <div className="card-surface p-5">
            <h2 className="text-sm font-semibold text-ink">Expected progression</h2>
            <dl className="mt-2 space-y-2 text-sm leading-6">
              <div>
                <dt className="font-medium text-ink">Beginner</dt>
                <dd className="text-ink-soft">{detail.expectedProficiency.beginner}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Intermediate</dt>
                <dd className="text-ink-soft">{detail.expectedProficiency.intermediate}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Advanced</dt>
                <dd className="text-ink-soft">{detail.expectedProficiency.advanced}</dd>
              </div>
            </dl>
          </div>

          <div className="card-surface p-5">
            <h2 className="text-sm font-semibold text-ink">Learning outcome</h2>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{detail.learningOutcome}</p>
            <p className="mt-3 text-xs leading-5 text-ink-mute">
              <strong className="text-ink-soft">Evaluation:</strong> {detail.evaluation}
            </p>
            <p className="mt-1.5 text-xs leading-5 text-ink-mute">
              <strong className="text-ink-soft">Career growth:</strong> {detail.careerGrowth}
            </p>
          </div>
        </aside>
      </div>

      <div className="mt-10 grid gap-6 border-t border-line pt-8 lg:grid-cols-2">
        <section>
          <h2 className="text-lg font-semibold tracking-tight text-[#0B1729]">Careers using this skill</h2>
          <div className="mt-3 divide-y divide-line border-y border-line">
            {detail.relatedRoles.slice(0, 12).map((role) => (
              <Link
                key={role.id}
                to={`/careers/${role.id}`}
                className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-accent-strong"
              >
                <span>{role.role}</span>
                <Badge tone={role.requirement === "core" ? "accent" : "neutral"}>
                  {role.requirement === "core" ? "Core" : "Supporting"}
                </Badge>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold tracking-tight text-[#0B1729]">Connected study paths</h2>
          <p className="mt-2 text-xs font-medium uppercase tracking-wide text-ink-mute">Degrees</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {detail.relatedDegrees.slice(0, 12).map((degreeName) => {
              const matched = DEGREE_CATALOG.find((entry) => entry.name === degreeName);
              return matched ? (
                <Link
                  key={degreeName}
                  to={matched.path}
                  className="inline-flex items-center rounded-full border border-[#DCE6F5] bg-[#F8FAFE] px-3 py-1 text-xs font-medium text-[#1466E8] transition-colors hover:border-[#1466E8]/50 hover:bg-[#EAF2FE]"
                >
                  {degreeName}
                </Link>
              ) : (
                <Badge key={degreeName}>{degreeName}</Badge>
              );
            })}
          </div>
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ink-mute">Courses</p>
          <ul className="mt-2 space-y-1 text-sm text-ink-soft">
            {detail.relatedCourses.slice(0, 8).map((course) => (
              <li key={course}>· {course}</li>
            ))}
          </ul>
        </section>
      </div>

      <section id="faqs" className="mt-10 border-t border-line pt-8">
        <h2 className="text-lg font-semibold tracking-tight text-[#0B1729]">
          Frequently Asked Questions
        </h2>
        <dl className="mt-4 space-y-4">
          {faqs.map((item) => (
            <div key={item.id}>
              <dt className="text-[15px] font-semibold text-[#0B1729]">{item.question}</dt>
              <dd className="mt-1 text-sm leading-6 text-ink-soft">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10 rounded-2xl border border-[#D4E4FA] bg-[#F2F7FE] p-6 sm:p-8">
        <h2 className="text-lg font-semibold tracking-tight text-[#0B1729]">
          Ready to build {detail.name}?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-soft">
          Check how your current skills and interests align with roles that use {detail.name}, then
          follow a stage-wise roadmap or discuss your next step with a human mentor.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <LinkButton
            to="/assessment"
            onClick={() => trackEvent("skill_assessment_cta_clicked", { skill: skillId })}
          >
            Start Career Assessment
          </LinkButton>
          <LinkButton to="/careers" variant="secondary">
            Explore careers that use {detail.name}
          </LinkButton>
          <LinkButton to="/mentor" variant="ghost">
            Talk to a Human Mentor
          </LinkButton>
        </div>
        <p className="mt-4 text-xs text-ink-mute">
          Last reviewed {CONTENT_REVIEWED} ·{" "}
          <Link to="/methodology" className="underline hover:text-ink">
            Methodology
          </Link>{" "}
          ·{" "}
          <Link to="/sources" className="underline hover:text-ink">
            Sources &amp; accuracy
          </Link>
        </p>
      </section>
    </div>
  );
}
