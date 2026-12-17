import { CheckCircle2, Circle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import {
  AppleSectionReveal,
  AppleStaggerGroup,
  AppleStaggerItem,
} from "../components/AppleTextReveal";
import { Badge, EmptyState, LinkButton, SectionHeading } from "../components/ui";
import { InteractiveButtonCard } from "../components/InteractiveCard";
import { useApp } from "../context/AppContext";
import { latestSkillAssessment } from "../lib/assessmentSync";
import {
  buildCareerSkillRoadmap,
  displaySkillName,
  getRoleName,
} from "../services/skillIntelligence";
import type { CareerRoadmap } from "../types";

export default function Roadmap() {
  const { results, roadmapCompleted, toggleRoadmapStage, skillProgress } = useApp();
  const latest = latestSkillAssessment(results);

  const roadmap: CareerRoadmap | undefined = latest?.result.roadmap;

  if (!latest || !roadmap) {
    return (
      <div className="container-content py-12">
        <EmptyState
          title="No roadmap yet"
          description="Complete your assessment first to unlock a personalized roadmap tailored to your exact class, degree, or graduation stage."
          action={<LinkButton to="/assessment">Start the assessment</LinkButton>}
        />
      </div>
    );
  }

  const profile = latest.result.profile;
  const topRoleId =
    latest.kind === "degree"
      ? latest.result.recommendations.ranked[0]?.job.id ??
        latest.result.recommendations.futureRoles[0]?.job.id
      : undefined;
  const skillRoadmap = topRoleId
    ? buildCareerSkillRoadmap(topRoleId, profile, skillProgress)
    : [];
  const stageOrder = ["Foundation", "Intermediate", "Advanced"] as const;

  return (
    <div className="container-content py-10 sm:py-14">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-ink-mute hover:text-ink mb-4"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Dashboard
      </Link>
      <header className="max-w-3xl border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <p className="eyebrow">
            Personalized roadmap · {profile.stageLabel}
            {profile.degreeName ? ` · ${profile.degreeName}` : ""}
            {profile.streamLabel ? ` · ${profile.streamLabel}` : ""}
          </p>
          {roadmap.stageBadge ? <Badge tone="accent">{roadmap.stageBadge}</Badge> : null}
        </div>
        <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">{roadmap.headline}</h1>
        <p className="mt-3 text-[16px] sm:text-[17px] font-normal leading-[1.6] text-ink-soft">{roadmap.summary}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <LinkButton to="/dashboard">Open Career Dashboard</LinkButton>
          <LinkButton to="/mentor" variant="secondary">
            Discuss with Human Mentor
          </LinkButton>
        </div>
      </header>

      {roadmap.stageNodes?.length ? (
        <section className="mt-8">
          <SectionHeading
            eyebrow="Journey Progress"
            title="Your 4 Career Milestones"
            description="Check off stages as you complete them. Progress stays saved to your profile."
          />
          <AppleStaggerGroup className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.stageNodes.map((node, index) => {
              const done =
                node.key === "complete_assessment" || roadmapCompleted.includes(node.key);
              return (
                <AppleStaggerItem key={node.key} className="flex">
                  <InteractiveButtonCard
                    type="button"
                    size="default"
                    onClick={() => {
                      if (node.key !== "complete_assessment") toggleRoadmapStage(node.key);
                    }}
                    className={`card-surface flex w-full flex-col justify-between p-4 text-left transition-[border-color,background-color,box-shadow] duration-200 ${
                      done
                        ? "border-[#1466E8]/40 bg-[#F4F8FE]"
                        : "hover:border-ink/25 hover:shadow-card"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1466E8]">
                          Step {index + 1}
                        </span>
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-[#0B1729]" />
                        ) : (
                          <Circle className="h-4 w-4 text-[#94A3B8]" />
                        )}
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[#0B1729]">{node.title}</p>
                      <p className="mt-1 text-xs text-ink-mute">{node.subtitle}</p>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-ink-soft">{node.stageGuidance}</p>
                  </InteractiveButtonCard>
                </AppleStaggerItem>
              );
            })}
          </AppleStaggerGroup>
        </section>
      ) : null}

      {skillRoadmap.length ? (
        <section className="mt-10 rounded-2xl border border-line bg-paper p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionHeading
              eyebrow="Skill sequence"
              title={`Skills to build for ${getRoleName(topRoleId ?? "")}`}
              description="Ordered from foundation to advanced. Open a skill to see practical exercises, tools, and how to check your progress."
            />
            <LinkButton to="/skills" variant="secondary" size="sm">
              Open skills dashboard
            </LinkButton>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {stageOrder.map((stage) => {
              const steps = skillRoadmap.filter((step) => step.stage === stage);
              if (!steps.length) return null;
              return (
                <div key={stage}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#0B1729]">{stage}</h3>
                    <Badge>{steps.length}</Badge>
                  </div>
                  <ul className="mt-2 space-y-2">
                    {steps.map((step) => (
                      <li key={step.skillId} className="rounded-xl border border-line bg-mist/50 p-3">
                        <Link
                          to={`/skills/${step.skillId}`}
                          className="text-sm font-medium text-[#0B1729] hover:text-accent-strong"
                        >
                          {step.skillName}
                        </Link>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          <Badge tone={step.requirement === "core" ? "accent" : "neutral"}>
                            {step.requirement === "core" ? "Core" : "Supporting"}
                          </Badge>
                          <Badge
                            tone={
                              step.status === "Evidenced by self-report"
                                ? "positive"
                                : step.status === "Active learning"
                                  ? "accent"
                                  : step.status === "Interest only"
                                    ? "caution"
                                    : "neutral"
                            }
                          >
                            {step.status}
                          </Badge>
                        </div>
                        <p className="mt-1.5 text-xs leading-5 text-ink-mute">{step.explanation}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_0.5fr]">
        <ol className="relative space-y-5 border-l border-line pl-6">
          {roadmap.months.map((milestone) => (
            <li key={milestone.month} className="relative">
              <span className="absolute -left-[33px] flex h-6 w-6 items-center justify-center rounded-full border border-line bg-paper text-[11px] font-medium tabular-nums">
                {milestone.month}
              </span>
              <AppleSectionReveal className="card-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold tracking-tight">{milestone.title}</h2>
                  <Badge tone="accent">Month {milestone.month}</Badge>
                </div>
                <p className="mt-1 text-sm text-ink-mute">Focus: {milestone.focus}</p>
                <ul className="mt-3 space-y-1.5 text-sm leading-6 text-ink-soft">
                  {milestone.actions.map((action) => (
                    <li key={action} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {action}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-ink-mute">
                  <span className="font-medium text-ink-soft">Evidence:</span> {milestone.evidence}
                </p>
              </AppleSectionReveal>
            </li>
          ))}
        </ol>

        <aside className="space-y-5">
          <div className="card-surface p-5">
            <p className="eyebrow">Skills to build</p>
            <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
              {roadmap.skills.length ? (
                roadmap.skills.map((skill) => (
                  <li key={skill}>{displaySkillName(skill)}</li>
                ))
              ) : (
                <li className="text-ink-mute">No skill list recorded.</li>
              )}
            </ul>
          </div>
          <div className="card-surface p-5">
            <p className="eyebrow">Action projects</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-soft">
              {roadmap.projects.map((project) => (
                <li key={project}>{project}</li>
              ))}
            </ul>
          </div>
          <div className="card-surface p-5">
            <p className="eyebrow">Target exams</p>
            {roadmap.exams.length ? (
              <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                {roadmap.exams.map((exam) => (
                  <li key={exam}>{exam}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-ink-mute">
                None selected for this stage.
              </p>
            )}
          </div>
          <div className="card-surface p-5">
            <p className="eyebrow">Roles on this path</p>
            <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
              {roadmap.progression.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mt-12 border-t border-line pt-8">
        <SectionHeading
          eyebrow="Next step"
          title="Keep your plan grounded in action"
          description="Use Month 1 to test your direction early. If you adjust goals or enter a new academic year, run a fresh assessment."
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton to="/results" variant="secondary">
            Back to results
          </LinkButton>
          <LinkButton to="/saved" variant="ghost">
            Saved roles
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
