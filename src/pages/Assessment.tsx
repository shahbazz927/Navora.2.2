import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2, ListChecks, Sparkles } from "lucide-react";
import { Button } from "../components/ui";
import { InteractiveButtonCard, InteractiveLabelCard } from "../components/InteractiveCard";
import { useApp } from "../context/AppContext";
import { trackEvent } from "../lib/analytics";
import { APPLE_EASE } from "../lib/motion";
import { isStageId, stageNotes } from "../lib/stages";
import { cn, titleCase } from "../lib/utils";
import { runAssessment } from "../services/assessment";
import {
  CLASS12_QUESTION_BANK_VERSION,
  pruneInactiveClass12Answers,
} from "../services/class12Assessment";
import {
  clearRemoteSessionDraft,
  hasDraftContent,
  loadRemoteSessionDraft,
  resolveClass12DraftConflict,
  saveRemoteSessionDraft,
  type RemoteSessionDraft,
} from "../lib/assessmentSessionSync";
import { PENDING_PARENT_INVITE_STORAGE_KEY, normalizeInviteCode } from "../lib/parentLinking";
import {
  getDegree,
  getQuestionsForStage,
  getYearStages,
  optionsForBank,
  questionBank,
} from "../services/questionBank";
import type {
  AnswerValue,
  Degree,
  Question,
  QuestionPart,
  StageId,
  YearStageId,
} from "../types";

type Step = "stage" | "context" | "questions";
type Answers = Record<string, AnswerValue>;

interface DraftState {
  step: Step;
  stage: StageId | null;
  streamId: string;
  degreeId: string;
  course: string;
  durationYears?: number;
  yearStage: string;
  parentSectionId: string;
  answers: Answers;
  activeIndex: number;
  updatedAt?: string;
}

const FLOW_ALIASES: Record<string, { stage: StageId; parentSectionId?: string }> = {
  student_class10: { stage: "tenth" },
  student_class11: { stage: "eleventh" },
  student_class12: { stage: "twelfth" },
  student_graduation: { stage: "graduation" },
  recent_graduate: { stage: "recent_graduate" },
  parent_class10: { stage: "parent", parentSectionId: "after_10th" },
  parent_class11: { stage: "parent", parentSectionId: "in_11th" },
  parent_class12: { stage: "parent", parentSectionId: "in_12th" },
  parent_graduation: { stage: "parent", parentSectionId: "in_graduation" },
};

const MULTI_SKILL_MIGRATION_IDS = new Set(["sy_q4", "ty_q4", "fry_q4", "finy_q4", "rg_q5"]);

function isExclusiveMultiOption(option: string): boolean {
  return /^(none yet|not sure|not sure yet)/i.test(option.trim());
}

function normalizeDraftAnswers(raw: Answers | undefined): Answers {
  if (!raw) return {};
  const next: Answers = { ...raw };
  for (const id of MULTI_SKILL_MIGRATION_IDS) {
    const val = next[id];
    if (typeof val === "string" && val.trim()) {
      next[id] = [val.trim()];
    }
  }
  return next;
}

function hasAnswer(value: AnswerValue | undefined): boolean {
  if (value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return Object.values(value).some((entry) =>
    Array.isArray(entry) ? entry.length > 0 : Boolean(entry),
  );
}

function isQuestionAnswered(question: Question, answers: Answers): boolean {
  if (question.type === "compound" && question.parts?.length) {
    return question.parts.every((part) => hasAnswer(answers[part.id]));
  }
  return hasAnswer(answers[question.id]);
}

function optionsFor(
  entry: Question | QuestionPart,
  degree?: Degree,
  course?: string,
  yearStage?: YearStageId,
): string[] {
  const base = entry.options?.length
    ? entry.options
    : entry.bank
      ? optionsForBank(degree, entry.bank, course, yearStage)
      : [];
  const extras = entry.extra_options ?? [];
  if (!extras.length) return base;
  const seen = new Set(base);
  return [...base, ...extras.filter((item) => !seen.has(item))];
}

function toggleOption(
  id: string,
  type: "single" | "multi" | "multi_max3",
  option: string,
  current: AnswerValue | undefined,
  onChange: (id: string, value: AnswerValue) => void,
): void {
  if (type === "multi" || type === "multi_max3") {
    const list = Array.isArray(current)
      ? current
      : typeof current === "string" && current.trim()
        ? [current.trim()]
        : [];
    if (list.includes(option)) {
      onChange(id, list.filter((entry) => entry !== option));
      return;
    }
    if (isExclusiveMultiOption(option)) {
      onChange(id, [option]);
      return;
    }
    const cleaned = list.filter((entry) => !isExclusiveMultiOption(entry));
    if (type === "multi_max3" && cleaned.length >= 3) return;
    onChange(id, [...cleaned, option]);
    return;
  }
  onChange(id, option);
}

function OptionGrid({
  id,
  type,
  options,
  value,
  onChange,
}: {
  id: string;
  type: "single" | "multi" | "multi_max3";
  options: string[];
  value: AnswerValue | undefined;
  onChange: (id: string, value: AnswerValue) => void;
}) {
  const multi = type === "multi" || type === "multi_max3";
  const currentList = Array.isArray(value)
    ? value
    : typeof value === "string" && value.trim() && multi
      ? [value.trim()]
      : [];
  const nonExclusiveSelectedCount = currentList.filter((item) => !isExclusiveMultiOption(item)).length;
  const atMax3Limit = type === "multi_max3" && nonExclusiveSelectedCount >= 3;

  if (!options.length) {
    return (
      <input
        className="field mt-4"
        value={typeof value === "string" ? value : ""}
        onChange={(event) => onChange(id, event.target.value)}
        placeholder="Type your answer"
      />
    );
  }

  return (
    <div className="mt-4 space-y-2.5">
      {type === "multi_max3" ? (
        <p className="text-xs font-medium text-ink-mute" aria-live="polite">
          {currentList.some(isExclusiveMultiOption)
            ? `Selected: ${currentList[0]} (selecting a regular option replaces this)`
            : `${nonExclusiveSelectedCount} of 3 selected${atMax3Limit ? " — maximum reached" : ""}`}
        </p>
      ) : null}
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const selected = multi ? currentList.includes(option) : value === option;
          const disabled = atMax3Limit && !selected && !isExclusiveMultiOption(option);
          return (
            <InteractiveLabelCard
              key={option}
              size="default"
              className={cn(
                "flex touch-manipulation items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition-[border-color,background-color,box-shadow] duration-200",
                disabled
                  ? "cursor-not-allowed border-line/60 bg-mist/40 text-ink-mute opacity-60"
                  : selected
                    ? "cursor-pointer border-[#1466E8] bg-[#EEF5FD] font-medium text-[#0B1729] shadow-[0_1px_4px_-1px_rgba(20,102,232,0.16)]"
                    : "cursor-pointer border-line hover:border-ink/25 hover:bg-[#F8FAFE] hover:shadow-xs",
              )}
            >
              <input
                type={multi ? "checkbox" : "radio"}
                name={id}
                disabled={disabled}
                className="mt-0.5 accent-[#1466E8] disabled:cursor-not-allowed"
                checked={selected}
                onChange={() => toggleOption(id, type, option, value, onChange)}
              />
              <span>{option}</span>
            </InteractiveLabelCard>
          );
        })}
      </div>
    </div>
  );
}

function QuestionField({
  question,
  index,
  total,
  degree,
  course,
  yearStage,
  answers,
  onChange,
}: {
  question: Question;
  index: number;
  total: number;
  degree?: Degree;
  course?: string;
  yearStage?: YearStageId;
  answers: Answers;
  onChange: (id: string, value: AnswerValue) => void;
}) {
  if (question.type === "compound" && question.parts?.length) {
    return (
      <fieldset className="card-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-mute">
          <span>
            Question {index + 1} of {total}
          </span>
          {isQuestionAnswered(question, answers) && (
            <span className="inline-flex items-center gap-1 font-medium text-positive">
              <CheckCircle2 className="h-3.5 w-3.5" /> Answered
            </span>
          )}
        </div>
        <legend className="mt-2 px-0 text-[17px] sm:text-[19px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#0B1729]">
          {question.text}
        </legend>
        <div className="mt-5 space-y-6">
          {question.parts.map((part) => (
            <div key={part.id}>
              <p className="text-sm font-medium text-ink-soft">
                {part.label}
                {part.type === "multi_max3" ? (
                  <span className="ml-1.5 text-xs font-normal text-ink-mute">(Choose up to 3)</span>
                ) : part.type === "multi" ? (
                  <span className="ml-1.5 text-xs font-normal text-ink-mute">(Select all that apply)</span>
                ) : null}
              </p>
              <OptionGrid
                id={part.id}
                type={part.type}
                options={optionsFor(part, degree, course, yearStage)}
                value={answers[part.id]}
                onChange={onChange}
              />
            </div>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <fieldset className="card-surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 text-xs text-ink-mute">
        <span className="inline-flex items-center gap-2">
          <span>
            Question {index + 1} of {total}
          </span>
          {question.optional ? (
            <span className="rounded-md border border-[#DCE6F5] bg-[#F5F8FE] px-1.5 py-0.5 text-[11px] font-medium text-[#52627C]">
              Optional
            </span>
          ) : null}
        </span>
        {isQuestionAnswered(question, answers) && (
          <span className="inline-flex items-center gap-1 font-medium text-positive">
            <CheckCircle2 className="h-3.5 w-3.5" /> Answered
          </span>
        )}
      </div>
      <legend className="mt-2 px-0 text-[17px] sm:text-[19px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#0B1729]">
        {question.text}
      </legend>
      {question.type === "multi_max3" ? (
        <p className="mt-1 text-xs text-ink-mute">Choose up to 3.</p>
      ) : question.type === "multi" ? (
        <p className="mt-1 text-xs text-ink-mute">Select all that apply.</p>
      ) : null}
      <OptionGrid
        id={question.id}
        type={question.type === "compound" ? "single" : question.type}
        options={optionsFor(question, degree, course, yearStage)}
        value={answers[question.id]}
        onChange={onChange}
      />
    </fieldset>
  );
}

function StepPill({ active, done, label }: { active: boolean; done: boolean; label: string }) {
  return (
    <span
      className={cn(
        "rounded-full border px-2.5 py-0.5",
        active
          ? "border-[#1466E8]/30 bg-[#EEF5FD] font-semibold text-[#1466E8]"
          : done
            ? "border-positive/20 bg-positive/10 text-positive"
            : "border-line bg-paper text-ink-mute",
      )}
    >
      {label}
    </span>
  );
}

export default function Assessment() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { addResult, user } = useApp();

  const draftKey = `navora.assessmentDraft.${user.id}.v2`;
  const stageParam = params.get("stage");
  const flowParam = params.get("flow");
  const sectionParam = params.get("section");
  const inviteParam = params.get("invite");

  useEffect(() => {
    if (!inviteParam) return;
    const clean = normalizeInviteCode(inviteParam);
    if (clean.length >= 6) {
      try {
        sessionStorage.setItem(PENDING_PARENT_INVITE_STORAGE_KEY, clean);
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [inviteParam]);

  const resolvedFromUrl = useMemo(() => {
    if (flowParam && FLOW_ALIASES[flowParam]) {
      return FLOW_ALIASES[flowParam];
    }
    if (isStageId(stageParam)) {
      return { stage: stageParam, parentSectionId: sectionParam ?? undefined };
    }
    return null;
  }, [flowParam, stageParam, sectionParam]);

  const readDraft = (key: string): DraftState | null => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as DraftState) : null;
    } catch {
      return null;
    }
  };

  const initialDraft = resolvedFromUrl ? null : readDraft(draftKey);
  const hydratedDraftKeyRef = useRef<string>(draftKey);
  const lastUrlKeyRef = useRef<string>(`${flowParam ?? ""}|${stageParam ?? ""}|${sectionParam ?? ""}`);

  const resolvedDefaultStep = (targetStage?: StageId | null): Step => {
    if (!targetStage) return "stage";
    return targetStage === "tenth" ? "questions" : "context";
  };

  const [step, setStep] = useState<Step>(
    resolvedFromUrl
      ? resolvedDefaultStep(resolvedFromUrl.stage)
      : initialDraft?.stage === "tenth" && initialDraft?.step === "context"
        ? "questions"
        : initialDraft?.step ?? "stage",
  );
  const [stage, setStage] = useState<StageId | null>(
    resolvedFromUrl?.stage ?? initialDraft?.stage ?? null,
  );
  const [streamId, setStreamId] = useState(initialDraft?.streamId ?? "");
  const [degreeId, setDegreeId] = useState(initialDraft?.degreeId ?? "");
  const [course, setCourse] = useState(initialDraft?.course ?? "");
  const [durationYears, setDurationYears] = useState<number | undefined>(initialDraft?.durationYears);
  const [yearStage, setYearStage] = useState(initialDraft?.yearStage ?? "");
  const [parentSectionId, setParentSectionId] = useState(
    resolvedFromUrl?.parentSectionId ?? initialDraft?.parentSectionId ?? "",
  );
  const [answers, setAnswers] = useState<Answers>(normalizeDraftAnswers(initialDraft?.answers));
  const [activeIndex, setActiveIndex] = useState<number>(initialDraft?.activeIndex ?? 0);
  const [draftUpdatedAt, setDraftUpdatedAt] = useState<string>(initialDraft?.updatedAt ?? "");
  const [remoteSyncState, setRemoteSyncState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [remoteResumeDraft, setRemoteResumeDraft] = useState<RemoteSessionDraft | null>(null);
  const [hasDirtyClass12Edit, setHasDirtyClass12Edit] = useState<boolean>(false);
  const [showAllView, setShowAllView] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisStep, setAnalysisStep] = useState<number>(0);

  const latestClass12Ref = useRef({
    step,
    stage,
    streamId,
    answers,
    activeIndex,
    draftUpdatedAt,
  });
  latestClass12Ref.current = {
    step,
    stage,
    streamId,
    answers,
    activeIndex,
    draftUpdatedAt,
  };

  function markClass12Edited() {
    setDraftUpdatedAt(new Date().toISOString());
    setHasDirtyClass12Edit(true);
  }

  // Sync URL ?flow= / ?stage= / ?section= if user navigates while Assessment is already mounted
  useEffect(() => {
    const nextUrlKey = `${flowParam ?? ""}|${stageParam ?? ""}|${sectionParam ?? ""}`;
    if (nextUrlKey === lastUrlKeyRef.current) return;
    lastUrlKeyRef.current = nextUrlKey;
    if (!resolvedFromUrl) return;
    setStage(resolvedFromUrl.stage);
    setStreamId("");
    setDegreeId("");
    setCourse("");
    setDurationYears(undefined);
    setYearStage("");
    setParentSectionId(resolvedFromUrl.parentSectionId ?? "");
    setAnswers({});
    setActiveIndex(0);
    setShowAllView(false);
    setError(null);
    setStep(resolvedDefaultStep(resolvedFromUrl.stage));
  }, [flowParam, stageParam, sectionParam, resolvedFromUrl]);

  // Reload isolated draft whenever active user changes before writing back to localStorage
  useEffect(() => {
    if (hydratedDraftKeyRef.current === draftKey) return;
    hydratedDraftKeyRef.current = draftKey;
    if (resolvedFromUrl) {
      setStep(resolvedDefaultStep(resolvedFromUrl.stage));
      setStage(resolvedFromUrl.stage);
      setStreamId("");
      setDegreeId("");
      setCourse("");
      setDurationYears(undefined);
      setYearStage("");
      setParentSectionId(resolvedFromUrl.parentSectionId ?? "");
      setAnswers({});
      setActiveIndex(0);
      setError(null);
      return;
    }
    const nextDraft = readDraft(draftKey);
    const nextStage = nextDraft?.stage ?? null;
    setStep(
      nextStage === "tenth" && nextDraft?.step === "context"
        ? "questions"
        : nextDraft?.step ?? "stage",
    );
    setStage(nextStage);
    setStreamId(nextDraft?.streamId ?? "");
    setDegreeId(nextDraft?.degreeId ?? "");
    setCourse(nextDraft?.course ?? "");
    setDurationYears(nextDraft?.durationYears);
    setYearStage(nextDraft?.yearStage ?? "");
    setParentSectionId(nextDraft?.parentSectionId ?? "");
    setAnswers(normalizeDraftAnswers(nextDraft?.answers));
    setActiveIndex(nextDraft?.activeIndex ?? 0);
    setDraftUpdatedAt(nextDraft?.updatedAt ?? "");
    setHasDirtyClass12Edit(false);
    setError(null);
  }, [draftKey, resolvedFromUrl]);

  useEffect(() => {
    if (hydratedDraftKeyRef.current !== draftKey) return;
    try {
      const payload: DraftState = {
        step,
        stage,
        streamId,
        degreeId,
        course,
        durationYears,
        yearStage,
        parentSectionId,
        answers,
        activeIndex,
        ...(draftUpdatedAt ? { updatedAt: draftUpdatedAt } : {}),
      };
      localStorage.setItem(draftKey, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    draftKey,
    step,
    stage,
    streamId,
    degreeId,
    course,
    durationYears,
    yearStage,
    parentSectionId,
    answers,
    activeIndex,
    draftUpdatedAt,
  ]);

  // 1. Always check remote Class 12 draft for signed-in users and compare timestamps before hydration
  useEffect(() => {
    if (user.isGuest) {
      setRemoteSyncState("idle");
      setRemoteResumeDraft(null);
      setHasDirtyClass12Edit(false);
      return;
    }
    if (resolvedFromUrl && resolvedFromUrl.stage !== "twelfth") {
      setRemoteSyncState("idle");
      setRemoteResumeDraft(null);
      return;
    }

    let active = true;
    setRemoteSyncState("loading");

    const diskDraft = resolvedFromUrl ? null : readDraft(draftKey);
    const liveLocal = latestClass12Ref.current;
    const localSnapshot =
      liveLocal.stage === "twelfth" && hasDraftContent(liveLocal)
        ? {
            step: liveLocal.step,
            stage: liveLocal.stage,
            streamId: liveLocal.streamId,
            answers: liveLocal.answers,
            activeIndex: liveLocal.activeIndex,
            updatedAt: liveLocal.draftUpdatedAt || undefined,
          }
        : diskDraft
          ? {
              step: diskDraft.step,
              stage: diskDraft.stage,
              streamId: diskDraft.streamId,
              answers: normalizeDraftAnswers(diskDraft.answers),
              activeIndex: diskDraft.activeIndex ?? 0,
              updatedAt: diskDraft.updatedAt,
            }
          : null;

    void loadRemoteSessionDraft(user.id, "twelfth").then((remoteLoad) => {
      if (!active) return;

      const resolution = resolveClass12DraftConflict({
        local: localSnapshot,
        remoteLoad,
        expectedVersion: CLASS12_QUESTION_BANK_VERSION,
      });

      if (resolution.action === "use_remote") {
        const currentView = latestClass12Ref.current;
        if (currentView.stage === "twelfth") {
          setStage("twelfth");
          setStreamId(resolution.draft.streamId);
          setAnswers(resolution.draft.answers);
          setActiveIndex(resolution.draft.activeIndex);
          setDraftUpdatedAt(resolution.draft.updatedAt);
          setStep(resolution.draft.streamId ? "questions" : "context");
          setRemoteResumeDraft(null);
          setHasDirtyClass12Edit(false);
        } else {
          setRemoteResumeDraft(resolution.draft);
        }
        setRemoteSyncState("ready");
        return;
      }

      setRemoteResumeDraft(null);
      if (resolution.reason === "remote_network_error") {
        setRemoteSyncState("error");
      } else {
        setRemoteSyncState("ready");
        if (resolution.shouldPushLocalToRemote) {
          setHasDirtyClass12Edit(true);
        }
      }
    });

    return () => {
      active = false;
    };
  }, [user.id, user.isGuest, draftKey, resolvedFromUrl]);

  // 2. Debounced 800ms upsert gated strictly behind completed remote hydration and local edits
  useEffect(() => {
    if (user.isGuest || stage !== "twelfth") return;
    if (remoteSyncState === "idle" || remoteSyncState === "loading") return;
    if (remoteSyncState === "error" && !hasDirtyClass12Edit) return;
    if (!hasDirtyClass12Edit) return;
    if (!hasDraftContent({ streamId, answers })) return;

    let active = true;
    const timer = window.setTimeout(() => {
      void saveRemoteSessionDraft(user.id, {
        stage: "twelfth",
        questionBankVersion: CLASS12_QUESTION_BANK_VERSION,
        streamId,
        answers,
        activeIndex,
      }).then((res) => {
        if (!active) return;
        if (res.ok) {
          setRemoteSyncState("ready");
          setHasDirtyClass12Edit(false);
          if (res.updatedAt) {
            setDraftUpdatedAt(res.updatedAt);
          }
        }
      });
    }, 800);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [user.id, user.isGuest, stage, streamId, answers, activeIndex, remoteSyncState, hasDirtyClass12Edit]);

  const degree = getDegree(degreeId);
  const yearStages = getYearStages(durationYears);
  const resolvedYearStage: YearStageId | undefined =
    stage === "recent_graduate"
      ? "recent_graduate"
      : stage === "graduation" && yearStage
        ? (yearStage as YearStageId)
        : undefined;

  const questions = useMemo<Question[]>(() => {
    if (!stage) return [];
    return getQuestionsForStage({
      stage,
      streamId: streamId || undefined,
      degreeId: degreeId || undefined,
      course: course || undefined,
      yearStage: resolvedYearStage,
      parentSectionId: parentSectionId || undefined,
      answers,
    });
  }, [stage, streamId, degreeId, course, resolvedYearStage, parentSectionId, answers]);

  useEffect(() => {
    if (activeIndex >= questions.length && questions.length > 0) {
      setActiveIndex(Math.max(0, questions.length - 1));
    }
  }, [questions.length, activeIndex]);

  const requiredKeys = useMemo(
    () =>
      questions
        .filter((question) => !question.optional)
        .flatMap((question) =>
          question.type === "compound" && question.parts?.length
            ? question.parts.map((part) => part.id)
            : [question.id],
        ),
    [questions],
  );

  const answeredCount = requiredKeys.filter((key) => hasAnswer(answers[key])).length;
  const progress = requiredKeys.length
    ? Math.round((answeredCount / requiredKeys.length) * 100)
    : 0;

  function updateAnswer(id: string, value: AnswerValue) {
    setAnswers((current) => {
      const updated = { ...current, [id]: value };
      if (stage === "twelfth") {
        const nextFlow = getQuestionsForStage({
          stage: "twelfth",
          streamId: streamId || undefined,
          answers: updated,
        });
        return pruneInactiveClass12Answers(nextFlow, updated);
      }
      return updated;
    });
    if (stage === "twelfth") {
      markClass12Edited();
    }
    setError(null);
  }

  const contextReady =
    stage === "tenth"
      ? true
      : stage === "eleventh" || stage === "twelfth"
        ? Boolean(streamId)
        : stage === "graduation"
          ? Boolean(degreeId && course && durationYears && yearStage)
          : stage === "recent_graduate"
            ? Boolean(degreeId && course && durationYears)
            : stage === "parent"
              ? Boolean(parentSectionId)
              : false;

  function resetForStage(next: StageId) {
    if (next === "twelfth" && remoteResumeDraft && !user.isGuest) {
      setStage("twelfth");
      setStreamId(remoteResumeDraft.streamId);
      setDegreeId("");
      setCourse("");
      setDurationYears(undefined);
      setYearStage("");
      setParentSectionId("");
      setAnswers(remoteResumeDraft.answers);
      setActiveIndex(remoteResumeDraft.activeIndex);
      setDraftUpdatedAt(remoteResumeDraft.updatedAt);
      setRemoteResumeDraft(null);
      setHasDirtyClass12Edit(false);
      setShowAllView(false);
      setError(null);
      setStep(remoteResumeDraft.streamId ? "questions" : "context");
      return;
    }
    setStage(next);
    setStreamId("");
    setDegreeId("");
    setCourse("");
    setDurationYears(undefined);
    setYearStage("");
    setParentSectionId("");
    setAnswers({});
    setActiveIndex(0);
    setDraftUpdatedAt("");
    setHasDirtyClass12Edit(false);
    setShowAllView(false);
    setError(null);
    setStep(next === "tenth" ? "questions" : "context");
  }

  function chooseDegree(id: string) {
    const next = getDegree(id);
    const first = next?.courses[0];
    setDegreeId(id);
    setCourse(first?.name ?? "");
    setDurationYears(first?.duration_years);
    setYearStage("");
    setAnswers({});
    setActiveIndex(0);
    setError(null);
  }

  function chooseCourse(name: string) {
    const match = degree?.courses.find((entry) => entry.name === name);
    setCourse(name);
    setDurationYears(match?.duration_years);
    setYearStage("");
    setAnswers({});
    setActiveIndex(0);
    setError(null);
  }

  function handleNextQuestion() {
    const currentQ = questions[activeIndex];
    if (!currentQ) return;
    if (!currentQ.optional && !isQuestionAnswered(currentQ, answers)) {
      setError("Please select an answer to continue to the next question.");
      return;
    }
    setError(null);
    if (activeIndex < questions.length - 1) {
      setActiveIndex((idx) => idx + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (stage === "twelfth") markClass12Edited();
    }
  }

  function handlePrevQuestion() {
    setError(null);
    if (activeIndex > 0) {
      setActiveIndex((idx) => idx - 1);
      if (stage === "twelfth") markClass12Edited();
    } else {
      setStep(stage === "tenth" ? "stage" : "context");
    }
  }

  function submit() {
    if (!stage) return;
    const missing = requiredKeys.filter((key) => !hasAnswer(answers[key]));
    if (missing.length) {
      const firstMissingQIdx = questions.findIndex(
        (q) => !q.optional && !isQuestionAnswered(q, answers),
      );
      if (!showAllView && firstMissingQIdx >= 0) {
        setActiveIndex(firstMissingQIdx);
      }
      setError(
        `Please answer ${missing.length} remaining required item${missing.length === 1 ? "" : "s"} before viewing your results.`,
      );
      return;
    }

    setError(null);
    setIsAnalyzing(true);
    setAnalysisStep(0);

    setTimeout(() => setAnalysisStep(1), 450);
    setTimeout(() => setAnalysisStep(2), 900);

    setTimeout(() => {
      try {
        const outcome = runAssessment({
          stage,
          streamId: streamId || undefined,
          degreeId: degreeId || undefined,
          course: course || undefined,
          durationYears,
          yearStage: stage === "graduation" && yearStage ? (yearStage as YearStageId) : undefined,
          parentSectionId: parentSectionId || undefined,
          answers,
        });
        localStorage.removeItem(draftKey);
        setDraftUpdatedAt("");
        setRemoteResumeDraft(null);
        setHasDirtyClass12Edit(false);
        if (!user.isGuest && stage === "twelfth") {
          void clearRemoteSessionDraft(user.id, "twelfth");
        }
        addResult(outcome);
        trackEvent("assessment_completed", { stage });
        setIsAnalyzing(false);
        navigate("/results");
      } catch (cause) {
        setIsAnalyzing(false);
        setError(cause instanceof Error ? cause.message : "Something went wrong. Try again.");
      }
    }, 1400);
  }

  const currentQuestion = questions[activeIndex];
  const isLastQuestion = questions.length > 0 && activeIndex === questions.length - 1;

  return (
    <div className="container-content py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Assessment</p>
            <h1 className="mt-2 text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0B1729]">
              {step === "stage"
                ? "Where are you right now?"
                : step === "context"
                  ? "Set your education context"
                  : stage === "parent"
                    ? `Parent questions · ${questionBank.parentSections.find((p) => p.id === parentSectionId)?.label ?? ""}`
                    : `${questionBank.stages.find((s) => s.id === stage)?.label ?? "Stage"} questions`}
            </h1>
          </div>
          {step !== "stage" ? (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  const shouldClearRemoteTwelfth = !user.isGuest && (stage === "twelfth" || remoteResumeDraft !== null);
                  try {
                    localStorage.removeItem(draftKey);
                  } catch {
                    // ignore
                  }
                  if (shouldClearRemoteTwelfth) {
                    void clearRemoteSessionDraft(user.id, "twelfth");
                  }
                  setStage(null);
                  setStreamId("");
                  setDegreeId("");
                  setCourse("");
                  setDurationYears(undefined);
                  setYearStage("");
                  setParentSectionId("");
                  setAnswers({});
                  setActiveIndex(0);
                  setDraftUpdatedAt("");
                  setRemoteResumeDraft(null);
                  setHasDirtyClass12Edit(false);
                  setShowAllView(false);
                  setError(null);
                  setStep("stage");
                }}
              >
                Start over
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setError(null);
                  setStep(step === "questions" && stage !== "tenth" ? "context" : "stage");
                }}
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
            </div>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
          <StepPill active={step === "stage"} done={step !== "stage"} label="1. Stage" />
          {stage !== "tenth" ? (
            <StepPill
              active={step === "context"}
              done={step === "questions"}
              label="2. Details"
            />
          ) : null}
          <StepPill
            active={step === "questions"}
            done={false}
            label={stage === "tenth" ? "2. Stream Questions" : "3. Questions"}
          />
        </div>

        <AnimatePresence mode="wait">
          {step === "stage" ? (
            <motion.div
              key="step-stage"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              className="mt-8 space-y-5"
            >
              {remoteResumeDraft && !user.isGuest ? (
                <div className="rounded-2xl border border-[#BFD5F5] bg-[#F4F8FE] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="eyebrow text-[#1466E8]">Saved Class 12 Session Found</p>
                      <p className="mt-1 text-sm font-semibold text-[#0B1729]">
                        Continue your Class 12 assessment ({Object.keys(remoteResumeDraft.answers).length} saved answer
                        {Object.keys(remoteResumeDraft.answers).length === 1 ? "" : "s"})
                      </p>
                      <p className="mt-0.5 text-xs text-ink-mute">
                        Synced from your account so your latest cross-device progress stays intact.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          setStage("twelfth");
                          setStreamId(remoteResumeDraft.streamId);
                          setAnswers(remoteResumeDraft.answers);
                          setActiveIndex(remoteResumeDraft.activeIndex);
                          setDraftUpdatedAt(remoteResumeDraft.updatedAt);
                          setStep(remoteResumeDraft.streamId ? "questions" : "context");
                          setRemoteResumeDraft(null);
                          setHasDirtyClass12Edit(false);
                          setError(null);
                        }}
                      >
                        Resume Class 12 Draft <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          try {
                            localStorage.removeItem(draftKey);
                          } catch {
                            // ignore
                          }
                          setDraftUpdatedAt("");
                          setRemoteResumeDraft(null);
                          setHasDirtyClass12Edit(false);
                          void clearRemoteSessionDraft(user.id, "twelfth");
                        }}
                      >
                        Start Fresh
                      </Button>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="grid gap-3 sm:grid-cols-2">
                {questionBank.stages.map((entry) => (
                  <InteractiveButtonCard
                    key={entry.id}
                    type="button"
                    size="default"
                    onClick={() => {
                      trackEvent("assessment_stage_selected", { stage: entry.id });
                      resetForStage(entry.id as StageId);
                    }}
                    className="card-interactive group flex flex-col items-start p-5 text-left hover:border-[#1466E8]/45"
                  >
                    <span className="text-[15px] font-semibold text-[#0B1729]">{entry.label}</span>
                    <span className="mt-1.5 text-sm leading-6 text-ink-mute">
                      {stageNotes[entry.id]}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8]">
                      Choose <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </InteractiveButtonCard>
                ))}
              </div>
            </motion.div>
          ) : step === "context" ? (
            <motion.div
              key="step-context"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              className="mt-8 space-y-6"
            >
            {stage === "eleventh" || stage === "twelfth" ? (
              <div>
                <p className="text-sm font-medium">
                  Select your stream ({stage === "eleventh" ? "Class 11 / Post-10th" : "Class 12"})
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {questionBank.streams.map((entry) => (
                    <InteractiveButtonCard
                      key={entry.id}
                      type="button"
                      size="default"
                      onClick={() => {
                        setStreamId(entry.id);
                        setAnswers({});
                        setActiveIndex(0);
                        setError(null);
                        if (stage === "twelfth") {
                          setRemoteResumeDraft(null);
                          markClass12Edited();
                        }
                      }}
                      className={cn(
                        "rounded-xl border px-4 py-3 text-left text-sm transition-[border-color,background-color,box-shadow] duration-200",
                        streamId === entry.id
                          ? "border-[#1466E8] bg-[#EEF5FD] font-semibold text-[#0B1729] shadow-xs"
                          : "border-line hover:border-ink/25 hover:shadow-xs",
                      )}
                    >
                      {entry.label}
                    </InteractiveButtonCard>
                  ))}
                </div>
              </div>
            ) : null}

            {stage === "graduation" || stage === "recent_graduate" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium">Degree</span>
                  <select
                    className="field mt-1.5"
                    value={degreeId}
                    onChange={(event) => chooseDegree(event.target.value)}
                  >
                    <option value="">Choose a degree</option>
                    {questionBank.degrees.map((entry) => (
                      <option key={entry.id} value={entry.id}>
                        {entry.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-medium">Course</span>
                  <select
                    className="field mt-1.5"
                    value={course}
                    onChange={(event) => chooseCourse(event.target.value)}
                    disabled={!degree}
                  >
                    <option value="">{degree ? "Choose a course" : "Choose a degree first"}</option>
                    {degree?.courses.map((entry) => (
                      <option key={entry.name} value={entry.name}>
                        {entry.name}
                        {entry.duration_note ? ` (${entry.duration_note})` : ""}
                      </option>
                    ))}
                  </select>
                </label>
                {stage === "graduation" ? (
                  <label className="block sm:col-span-2">
                    <span className="text-sm font-medium">Current year</span>
                    <select
                      className="field mt-1.5"
                      value={yearStage}
                      onChange={(event) => {
                        setYearStage(event.target.value);
                        setAnswers({});
                        setActiveIndex(0);
                      }}
                      disabled={!durationYears}
                    >
                      <option value="">
                        {durationYears ? "Choose your year" : "Choose a course first"}
                      </option>
                      {yearStages.map((entry) => (
                        <option key={entry} value={entry}>
                          {titleCase(entry)}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
              </div>
            ) : null}

            {stage === "parent" ? (
              <div>
                <p className="text-sm font-medium">Which stage is your child in?</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {questionBank.parentSections.map((section) => (
                    <InteractiveButtonCard
                      key={section.id}
                      type="button"
                      size="default"
                      onClick={() => {
                        setParentSectionId(section.id);
                        setAnswers({});
                        setActiveIndex(0);
                        setError(null);
                      }}
                      className={cn(
                        "rounded-xl border px-4 py-3 text-left transition-[border-color,background-color,box-shadow] duration-200",
                        parentSectionId === section.id
                          ? "border-[#1466E8] bg-[#EEF5FD] shadow-xs"
                          : "border-line hover:border-ink/25 hover:shadow-xs",
                      )}
                    >
                      <span className="text-sm font-semibold text-[#0B1729]">{section.label}</span>
                      <span className="mt-1 block text-xs text-ink-mute">{section.focus}</span>
                    </InteractiveButtonCard>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
              <p className="text-xs text-ink-mute">
                {contextReady ? "Ready for stage-specific questions." : "Select all fields above to continue."}
              </p>
              <Button
                disabled={!contextReady}
                onClick={() => {
                  if (!contextReady) return;
                  setError(null);
                  setActiveIndex(0);
                  setStep("questions");
                }}
              >
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            </motion.div>
          ) : (
            <motion.div
              key="step-questions"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: APPLE_EASE }}
              className="mt-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-mute">
                <span>
                  {answeredCount} of {requiredKeys.length} items answered ({questions.length} questions)
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAllView((prev) => !prev)}
                    className="inline-flex items-center gap-1 font-medium text-[#1466E8] hover:underline"
                  >
                    <ListChecks className="h-3.5 w-3.5" />
                    {showAllView ? "Step-by-step view" : "View all questions"}
                  </button>
                  <span className="font-semibold text-[#0B1729]">{progress}%</span>
                </div>
              </div>

              <div
                className="mt-2 h-2 overflow-hidden rounded-full bg-[#EAF2FE]"
                role="progressbar"
                aria-label="Assessment progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <div
                  className="h-full w-full origin-left rounded-full bg-[#1466E8] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>

            {!showAllView && questions.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Question navigator">
                {questions.map((q, idx) => {
                  const done = isQuestionAnswered(q, answers);
                  const current = idx === activeIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setError(null);
                      }}
                      className={cn(
                        "h-8 min-w-8 rounded-lg border px-2 text-xs font-semibold transition",
                        current
                          ? "border-[#1466E8] bg-[#1466E8] text-white"
                          : done
                            ? "border-[#BBF7D0] bg-[#ECFDF5] text-[#15803D]"
                            : "border-[#DCE6F5] bg-white text-[#52627C] hover:border-[#1466E8]/40",
                      )}
                      aria-label={`Go to question ${idx + 1}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-6 space-y-4">
              {showAllView ? (
                questions.map((question, idx) => (
                  <QuestionField
                    key={question.id}
                    question={question}
                    index={idx}
                    total={questions.length}
                    degree={degree}
                    course={course || undefined}
                    yearStage={resolvedYearStage}
                    answers={answers}
                    onChange={updateAnswer}
                  />
                ))
              ) : currentQuestion ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: APPLE_EASE }}
                  >
                    <QuestionField
                      question={currentQuestion}
                      index={activeIndex}
                      total={questions.length}
                      degree={degree}
                      course={course || undefined}
                      yearStage={resolvedYearStage}
                      answers={answers}
                      onChange={updateAnswer}
                    />
                  </motion.div>
                </AnimatePresence>
              ) : null}
            </div>

            {error ? (
              <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700" role="alert">
                {error}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="secondary"
                onClick={showAllView ? () => setStep(stage === "tenth" ? "stage" : "context") : handlePrevQuestion}
              >
                <ArrowLeft className="h-4 w-4" />{" "}
                {showAllView || activeIndex === 0
                  ? stage === "tenth"
                    ? "Back to stage"
                    : "Back to details"
                  : "Previous"}
              </Button>

              {!showAllView && !isLastQuestion ? (
                <Button onClick={handleNextQuestion}>
                  Next Question <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={submit}>
                  See my results <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
            <p className="mt-4 text-xs text-ink-mute">
              Progress saves automatically in this session. Scores are explainable matches against your answers, not guarantees.
            </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {isAnalyzing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-3xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-8 text-center shadow-xl animate-in fade-in zoom-in duration-200">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent-primary,#2D67A5)] text-white mb-5">
              <Sparkles className="h-7 w-7 animate-spin" style={{ animationDuration: "3s" }} />
            </div>
            <h3 className="text-xl font-bold text-[var(--color-text-primary,#10243A)]">
              Synthesizing Your Career Dossier
            </h3>
            <p className="text-xs text-[var(--color-text-secondary,#526882)] mt-1">
              Building your personalized career and university intelligence report...
            </p>
            <div className="mt-5 space-y-2 text-left text-xs sm:text-sm">
              <div className={`flex items-center gap-2.5 p-2.5 rounded-xl transition-all ${analysisStep >= 0 ? "bg-blue-50 text-[var(--color-accent-primary,#2D67A5)] font-semibold" : "text-gray-400"}`}>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-[11px]">
                  {analysisStep > 0 ? "✓" : "1"}
                </span>
                <span>Analyzing academic and skill competencies...</span>
              </div>
              <div className={`flex items-center gap-2.5 p-2.5 rounded-xl transition-all ${analysisStep >= 1 ? "bg-blue-50 text-[var(--color-accent-primary,#2D67A5)] font-semibold" : "text-gray-400"}`}>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-[11px]">
                  {analysisStep > 1 ? "✓" : "2"}
                </span>
                <span>Mapping career intelligence profiles...</span>
              </div>
              <div className={`flex items-center gap-2.5 p-2.5 rounded-xl transition-all ${analysisStep >= 2 ? "bg-blue-50 text-[var(--color-accent-primary,#2D67A5)] font-semibold" : "text-gray-400"}`}>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-[11px]">
                  {analysisStep >= 2 ? "✓" : "3"}
                </span>
                <span>Generating your personalized action plan...</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
