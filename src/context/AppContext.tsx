import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import type {
  AppUser,
  AssessmentOutcome,
  DashboardNotification,
  MentorSessionRequest,
  RoadmapStageKey,
  SavedCareer,
  SavedReport,
  SkillProgressEntry,
  SkillProgressMap,
  SkillProgressStatus,
  StageId,
} from "../types";
import {
  mergeAssessmentsById,
  mergeRoadmapStages,
  mergeSavedCareers,
  mergeSavedReports,
  mergeSkillProgress,
  normalizeMobileNumber,
  validateSignUpFields,
} from "../lib/assessmentSync";
import { isSupabaseConfigured, supabase, SUPABASE_SETUP_MESSAGE } from "../lib/supabase";
import { uid } from "../lib/text";

export interface NavAppUser extends AppUser {
  mobile?: string;
  countryCode?: string;
}

const GUEST_USER: NavAppUser = {
  id: "guest",
  email: "",
  name: "Guest",
  role: "student",
  isGuest: true,
};

function userStorageKey(userId: string, slice: string): string {
  return `navora.u.${userId}.${slice}.v2`;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable in private browsing; memory state continues working.
  }
}

function removeKey(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

function clearGuestSlices(): void {
  removeKey(userStorageKey("guest", "results"));
  removeKey(userStorageKey("guest", "saved"));
  removeKey(userStorageKey("guest", "reports"));
  removeKey(userStorageKey("guest", "roadmap_done"));
  removeKey(userStorageKey("guest", "mentor_reqs"));
  removeKey(userStorageKey("guest", "notifications"));
  removeKey(userStorageKey("guest", "skill_progress"));
  removeKey("navora.assessmentDraft.guest.v2");
  removeKey("navora.results.v1");
  removeKey("navora.saved.v1");
}

function readLegacyIfGuest<T>(userId: string, legacyKey: string, newSlice: string, fallback: T): T {
  const fresh = readJson<T | null>(userStorageKey(userId, newSlice), null);
  if (fresh !== null) return fresh;
  if (userId === "guest") {
    return readJson<T>(legacyKey, fallback);
  }
  return fallback;
}

function describeOutcome(outcome: AssessmentOutcome): { title: string; subtitle: string; stageLabel: string } {
  if (outcome.kind === "degree") {
    const top = outcome.result.recommendations.ranked[0] ?? outcome.result.recommendations.futureRoles[0];
    return {
      title: top ? `${top.job.role} · ${outcome.result.profile.degreeName}` : `${outcome.result.profile.degreeName} Career Report`,
      subtitle: [outcome.result.profile.course, outcome.result.profile.yearStage?.replace(/_/g, " ")].filter(Boolean).join(" · "),
      stageLabel: outcome.result.profile.stageLabel,
    };
  }
  if (outcome.kind === "stream") {
    if (outcome.result.guidance.isClass10StreamDiscovery) {
      return {
        title: "Class 10 Stream Discovery Report",
        subtitle: outcome.result.guidance.streamDirections?.[0]?.streamName ?? "Stream & Subject Discovery",
        stageLabel: outcome.result.profile.stageLabel,
      };
    }
    const c12Course = outcome.result.guidance.class12Report?.courseRecommendations?.[0];
    return {
      title: `${outcome.result.profile.streamLabel ?? "Stream"} Report`,
      subtitle: c12Course
        ? `${c12Course.courseName} (${c12Course.fitScore}% fit)`
        : outcome.result.guidance.degreeDirections[0]?.degreeName ?? "Degree Exploration",
      stageLabel: outcome.result.profile.stageLabel,
    };
  }
  return {
    title: `Parent Guidance · ${outcome.result.profile.parentSectionLabel ?? "Family Plan"}`,
    subtitle: outcome.result.guidance.headline,
    stageLabel: outcome.result.profile.stageLabel,
  };
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  message?: string;
  requiresEmailConfirmation?: boolean;
}

interface SignUpParams {
  name: string;
  mobile: string;
  countryCode?: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "student" | "parent";
  consentAt?: string;
  consentVersion?: string;
}

export interface MentorRequestOutcome {
  ok: boolean;
  persistedToDb: boolean;
  request: MentorSessionRequest;
  error?: string;
}

export type PendingAuthAction =
  | { type: "navigate"; to: string }
  | { type: "save-career"; jobId: string; role: string }
  | { type: "save-report"; outcome: AssessmentOutcome }
  | { type: "custom"; run: () => void; toast?: string };

export interface RequireAuthOptions {
  message?: string;
  initialMode?: "signin" | "signup";
  action?: PendingAuthAction;
}

const PENDING_ACTION_KEY = "navora.pendingAuthAction.v1";
const PENDING_ACTION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

type PersistedPendingAuthAction =
  | { type: "save-career"; jobId: string; role: string }
  | { type: "save-report"; outcome: AssessmentOutcome };

function isPersistableAction(action: PendingAuthAction): action is PersistedPendingAuthAction {
  return action.type === "save-career" || action.type === "save-report";
}

function persistPendingAuthAction(action: PendingAuthAction | null): void {
  if (!action || !isPersistableAction(action)) {
    removeKey(PENDING_ACTION_KEY);
    return;
  }
  writeJson(PENDING_ACTION_KEY, { action, savedAt: Date.now() });
}

function readPersistedPendingAuthAction(): PendingAuthAction | null {
  const stored = readJson<{ action?: PendingAuthAction; savedAt?: number } | null>(
    PENDING_ACTION_KEY,
    null,
  );
  if (!stored?.action || typeof stored.savedAt !== "number") return null;
  if (Date.now() - stored.savedAt > PENDING_ACTION_TTL_MS) {
    removeKey(PENDING_ACTION_KEY);
    return null;
  }
  return isPersistableAction(stored.action) ? stored.action : null;
}

interface AppContextValue {
  user: NavAppUser;
  authLoading: boolean;
  persistenceMode: "supabase" | "local";
  results: AssessmentOutcome[];
  latest: AssessmentOutcome | null;
  saved: SavedCareer[];
  savedReports: SavedReport[];
  roadmapCompleted: RoadmapStageKey[];
  mentorRequests: MentorSessionRequest[];
  notifications: DashboardNotification[];
  skillProgress: SkillProgressMap;
  unreadCount: number;
  authMessage: string | null;
  addResult: (outcome: AssessmentOutcome) => void;
  saveCareer: (jobId: string, role: string) => void;
  removeCareer: (jobId: string) => void;
  restoreCareer: (entry: SavedCareer) => void;
  isSaved: (jobId: string) => boolean;
  saveReport: (outcome: AssessmentOutcome) => { alreadySaved: boolean; report: SavedReport };
  removeReport: (reportId: string) => void;
  isReportSaved: (outcomeId: string) => boolean;
  toggleRoadmapStage: (stageKey: RoadmapStageKey) => void;
  toggleSkillSaved: (skillId: string) => void;
  setSkillProgressStatus: (skillId: string, status: SkillProgressStatus) => void;
  isSkillSaved: (skillId: string) => boolean;
  addMentorRequest: (req: Omit<MentorSessionRequest, "id" | "createdAt">) => Promise<MentorRequestOutcome>;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateProfile: (updates: {
    name?: string;
    mobile?: string;
    countryCode?: string;
    role?: "student" | "parent";
    stagePreference?: StageId;
  }) => Promise<AuthResult>;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (params: SignUpParams) => Promise<AuthResult>;
  requestPasswordReset: (email: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
  clearResults: () => void;
  aiMessagesRemaining: number;
  decrementAiMessage: () => void;
  authModalOpen: boolean;
  authModalMessage: string | null;
  authModalDefaultMode: "signin" | "signup";
  requireAuth: (options?: RequireAuthOptions) => boolean;
  closeAuthModal: () => void;
  completeAuthModal: () => void;
  authResumeToast: string | null;
  clearAuthResumeToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [user, setUser] = useState<NavAppUser>(GUEST_USER);
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMessage, setAuthModalMessage] = useState<string | null>(null);
  const [authModalDefaultMode, setAuthModalDefaultMode] = useState<"signin" | "signup">("signup");
  const [pendingAuthAction, setPendingAuthAction] = useState<PendingAuthAction | null>(() =>
    readPersistedPendingAuthAction(),
  );
  const [authResumeToast, setAuthResumeToast] = useState<string | null>(null);

  const [results, setResults] = useState<AssessmentOutcome[]>(() =>
    readLegacyIfGuest("guest", "navora.results.v1", "results", []),
  );
  const [saved, setSaved] = useState<SavedCareer[]>(() =>
    readLegacyIfGuest("guest", "navora.saved.v1", "saved", []),
  );
  const [savedReports, setSavedReports] = useState<SavedReport[]>(() =>
    readJson<SavedReport[]>(userStorageKey("guest", "reports"), []),
  );
  const [roadmapCompleted, setRoadmapCompleted] = useState<RoadmapStageKey[]>(() =>
    readJson<RoadmapStageKey[]>(userStorageKey("guest", "roadmap_done"), []),
  );
  const [mentorRequests, setMentorRequests] = useState<MentorSessionRequest[]>(() =>
    readJson<MentorSessionRequest[]>(userStorageKey("guest", "mentor_reqs"), []),
  );
  const [notifications, setNotifications] = useState<DashboardNotification[]>(() =>
    readJson<DashboardNotification[]>(userStorageKey("guest", "notifications"), []),
  );
  const [skillProgress, setSkillProgress] = useState<SkillProgressMap>(() =>
    readJson<SkillProgressMap>(userStorageKey("guest", "skill_progress"), {}),
  );
  const [aiMessagesRemaining, setAiMessagesRemaining] = useState<number>(() =>
    readJson<number>(userStorageKey("guest", "ai_messages"), 10),
  );

  const hydrationSeqRef = useRef(0);
  const syncingGuestRef = useRef<Promise<void> | null>(null);
  const emailConfirmationPendingRef = useRef(false);

  const loadUserSliceFromLocal = useCallback((targetUserId: string) => {
    setResults(readLegacyIfGuest(targetUserId, "navora.results.v1", "results", []));
    setSaved(readLegacyIfGuest(targetUserId, "navora.saved.v1", "saved", []));
    setSavedReports(readJson<SavedReport[]>(userStorageKey(targetUserId, "reports"), []));
    setRoadmapCompleted(readJson<RoadmapStageKey[]>(userStorageKey(targetUserId, "roadmap_done"), []));
    setMentorRequests(readJson<MentorSessionRequest[]>(userStorageKey(targetUserId, "mentor_reqs"), []));
    setNotifications(readJson<DashboardNotification[]>(userStorageKey(targetUserId, "notifications"), []));
    setSkillProgress(readJson<SkillProgressMap>(userStorageKey(targetUserId, "skill_progress"), {}));
    setAiMessagesRemaining(readJson<number>(userStorageKey(targetUserId, "ai_messages"), 10));
  }, []);

  const hydrateSupabaseUser = useCallback(
    async (
      authUser: { id: string; email?: string; user_metadata?: Record<string, unknown> } | null,
    ) => {
      const seq = ++hydrationSeqRef.current;
      const sb = supabase;
      if (!authUser || !sb || !isSupabaseConfigured) {
        setUser(GUEST_USER);
        loadUserSliceFromLocal("guest");
        setAuthLoading(false);
        return;
      }

      try {
        // Wait if another guest-claim operation is currently running
        if (syncingGuestRef.current) {
          await syncingGuestRef.current.catch(() => undefined);
        }

        // 1. Collect any guest assessment/progress created before login/signup
        const guestResults = readLegacyIfGuest<AssessmentOutcome[]>(
          "guest",
          "navora.results.v1",
          "results",
          [],
        );
        const guestSaved = readLegacyIfGuest<SavedCareer[]>(
          "guest",
          "navora.saved.v1",
          "saved",
          [],
        );
        const guestReports = readJson<SavedReport[]>(userStorageKey("guest", "reports"), []);
        const guestRoadmap = readJson<RoadmapStageKey[]>(
          userStorageKey("guest", "roadmap_done"),
          [],
        );
        const guestSkillProgress = readJson<SkillProgressMap>(
          userStorageKey("guest", "skill_progress"),
          {},
        );

        const hasPendingGuest =
          guestResults.length > 0 ||
          guestSaved.length > 0 ||
          guestReports.length > 0 ||
          guestRoadmap.length > 0 ||
          Object.keys(guestSkillProgress).length > 0;

        if (hasPendingGuest) {
          const claimWork = (async () => {
            let syncOk = true;

            for (const outcome of guestResults) {
              const { error } = await sb.from("assessments").upsert(
                {
                  user_id: authUser.id,
                  client_id: outcome.result.id,
                  kind: outcome.kind,
                  stage: outcome.result.profile.stage,
                  version: outcome.result.version,
                  profile: outcome.result.profile,
                  result: outcome.result,
                },
                { onConflict: "user_id,client_id", ignoreDuplicates: true },
              );
              if (error) syncOk = false;
            }

            if (guestSaved.length > 0) {
              const { error } = await sb.from("saved_careers").upsert(
                guestSaved.map((entry) => ({
                  user_id: authUser.id,
                  job_id: entry.jobId,
                  role: entry.role,
                })),
                { onConflict: "user_id,job_id", ignoreDuplicates: true },
              );
              if (error) syncOk = false;
            }

            if (guestReports.length > 0) {
              const { error } = await sb.from("saved_reports").upsert(
                guestReports.map((report) => ({
                  user_id: authUser.id,
                  id: report.id,
                  title: report.title,
                  subtitle: report.subtitle,
                  stage_label: report.stageLabel,
                  outcome: report.outcome,
                })),
                { onConflict: "user_id,id", ignoreDuplicates: true },
              );
              if (error) syncOk = false;
            }

            if (guestRoadmap.length > 0) {
              const { data: existingRoadmap } = await sb
                .from("roadmap_progress")
                .select("completed_stages")
                .eq("user_id", authUser.id)
                .maybeSingle();
              const mergedStages = mergeRoadmapStages(
                (existingRoadmap?.completed_stages as RoadmapStageKey[] | undefined) ?? [],
                guestRoadmap,
              );
              const { error } = await sb.from("roadmap_progress").upsert({
                user_id: authUser.id,
                completed_stages: mergedStages,
              });
              if (error) syncOk = false;
            }

            const guestSkillIds = Object.keys(guestSkillProgress);
            if (guestSkillIds.length > 0) {
              const { data: existingSkillRows } = await sb
                .from("skill_progress")
                .select("skill_id, status, saved, note, updated_at")
                .eq("user_id", authUser.id)
                .in("skill_id", guestSkillIds);
              const existingSkillMap: SkillProgressMap = {};
              for (const row of existingSkillRows ?? []) {
                existingSkillMap[row.skill_id] = {
                  status: row.status as SkillProgressStatus,
                  saved: Boolean(row.saved),
                  note: row.note ?? undefined,
                  updatedAt: row.updated_at,
                };
              }
              const mergedSkillMap = mergeSkillProgress(existingSkillMap, guestSkillProgress);
              const guestSkillRows = Object.entries(mergedSkillMap).map(([skillId, entry]) => ({
                user_id: authUser.id,
                skill_id: skillId,
                status: entry.status,
                saved: entry.saved,
                note: entry.note ?? null,
                updated_at: entry.updatedAt,
              }));
              const { error } = await sb.from("skill_progress").upsert(guestSkillRows, {
                onConflict: "user_id,skill_id",
              });
              if (error) syncOk = false;
            }

            if (syncOk) {
              clearGuestSlices();
            }
          })();

          syncingGuestRef.current = claimWork;
          await claimWork;
          syncingGuestRef.current = null;
        }

        // 2. Ensure profile row carries registration metadata if present
        const metaName =
          typeof authUser.user_metadata?.full_name === "string"
            ? authUser.user_metadata.full_name.trim()
            : "";
        const metaMobile =
          typeof authUser.user_metadata?.mobile === "string"
            ? authUser.user_metadata.mobile.trim()
            : "";
        const metaCc =
          typeof authUser.user_metadata?.country_code === "string"
            ? authUser.user_metadata.country_code.trim()
            : "+91";

        const [
          { data: profile },
          { data: savedRows },
          { data: assessmentRows },
          { data: reportRows },
          { data: roadmapRow },
          { data: mentorRows },
          { data: skillRows },
        ] = await Promise.all([
          sb
            .from("profiles")
            .select("full_name, role, stage, mobile, country_code")
            .eq("id", authUser.id)
            .maybeSingle(),
          sb
            .from("saved_careers")
            .select("job_id, role, created_at")
            .eq("user_id", authUser.id)
            .order("created_at", { ascending: false }),
          sb
            .from("assessments")
            .select("id, client_id, kind, result, created_at")
            .eq("user_id", authUser.id)
            .order("created_at", { ascending: false })
            .limit(10),
          sb
            .from("saved_reports")
            .select("id, title, subtitle, stage_label, outcome, created_at")
            .eq("user_id", authUser.id)
            .order("created_at", { ascending: false }),
          sb
            .from("roadmap_progress")
            .select("completed_stages")
            .eq("user_id", authUser.id)
            .maybeSingle(),
          sb
            .from("mentor_requests")
            .select("*")
            .eq("user_id", authUser.id)
            .order("created_at", { ascending: false }),
          sb
            .from("skill_progress")
            .select("skill_id, status, saved, note, updated_at")
            .eq("user_id", authUser.id),
        ]);

        if (seq !== hydrationSeqRef.current) return;

        // Backfill profile if trigger row is missing mobile or full_name
        if ((!profile || (!profile.mobile && metaMobile)) && (metaName || metaMobile)) {
          await sb.from("profiles").upsert({
            id: authUser.id,
            email: authUser.email ?? "",
            full_name: profile?.full_name || metaName || (authUser.email?.split("@")[0] ?? "Student"),
            mobile: profile?.mobile || metaMobile || null,
            country_code: profile?.country_code || metaCc || "+91",
          });
        }

        const nextUser: NavAppUser = {
          id: authUser.id,
          email: authUser.email ?? "",
          name:
            (typeof profile?.full_name === "string" && profile.full_name.trim()) ||
            metaName ||
            (authUser.email ? authUser.email.split("@")[0] : "Student"),
          mobile:
            (typeof profile?.mobile === "string" && profile.mobile.trim()) ||
            metaMobile ||
            undefined,
          countryCode:
            (typeof profile?.country_code === "string" && profile.country_code.trim()) ||
            metaCc ||
            "+91",
          role: (profile?.role as AppUser["role"]) ?? "student",
          isGuest: false,
          stagePreference: (profile?.stage as StageId | undefined) ?? undefined,
        };
        setUser(nextUser);

        const localUserResults = readJson<AssessmentOutcome[]>(
          userStorageKey(authUser.id, "results"),
          [],
        );
        const dbResults = Array.isArray(assessmentRows)
          ? (assessmentRows.map((row) => ({
              kind: row.kind,
              result: row.result,
            })) as AssessmentOutcome[])
          : [];
        setResults(mergeAssessmentsById(mergeAssessmentsById(dbResults, guestResults), localUserResults));

        const localUserSaved = readJson<SavedCareer[]>(userStorageKey(authUser.id, "saved"), []);
        const dbSaved: SavedCareer[] = Array.isArray(savedRows)
          ? savedRows.map((row) => ({
              jobId: row.job_id,
              role: row.role,
              savedAt: row.created_at,
            }))
          : [];
        setSaved(mergeSavedCareers(mergeSavedCareers(dbSaved, guestSaved), localUserSaved));

        const localUserReports = readJson<SavedReport[]>(userStorageKey(authUser.id, "reports"), []);
        const dbReports: SavedReport[] = Array.isArray(reportRows)
          ? reportRows.map((row) => ({
              id: row.id,
              title: row.title,
              subtitle: row.subtitle,
              stageLabel: row.stage_label,
              savedAt: row.created_at,
              outcome: row.outcome as AssessmentOutcome,
            }))
          : [];
        setSavedReports(mergeSavedReports(mergeSavedReports(dbReports, guestReports), localUserReports));

        const localRoadmap = readJson<RoadmapStageKey[]>(
          userStorageKey(authUser.id, "roadmap_done"),
          [],
        );
        const dbRoadmap = Array.isArray(roadmapRow?.completed_stages)
          ? (roadmapRow.completed_stages as RoadmapStageKey[])
          : [];
        setRoadmapCompleted(
          mergeRoadmapStages(mergeRoadmapStages(dbRoadmap, guestRoadmap), localRoadmap),
        );

        const localSkillProgress = readJson<SkillProgressMap>(
          userStorageKey(authUser.id, "skill_progress"),
          {},
        );
        const dbSkillProgress: SkillProgressMap = {};
        if (Array.isArray(skillRows)) {
          for (const row of skillRows) {
            dbSkillProgress[row.skill_id] = {
              status: row.status as SkillProgressStatus,
              saved: Boolean(row.saved),
              note: row.note ?? undefined,
              updatedAt: row.updated_at,
            };
          }
        }
        setSkillProgress(
          mergeSkillProgress(dbSkillProgress, guestSkillProgress, localSkillProgress),
        );

        if (Array.isArray(mentorRows)) {
          setMentorRequests(
            mentorRows.map((row) => ({
              id: row.id,
              type: row.request_type,
              name: row.name,
              contact: row.contact,
              stage: row.stage,
              topic: row.topic,
              slot: row.slot ?? undefined,
              question: row.question ?? undefined,
              mentorName: row.mentor_name ?? undefined,
              status: row.status,
              createdAt: row.created_at,
            })),
          );
        } else {
          setMentorRequests(
            readJson<MentorSessionRequest[]>(userStorageKey(authUser.id, "mentor_reqs"), []),
          );
        }

        setNotifications(
          readJson<DashboardNotification[]>(userStorageKey(authUser.id, "notifications"), []),
        );

        const localRemaining = readJson<number>(userStorageKey(authUser.id, "ai_messages"), 10);
        const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
        const { count: serverAiUsed, error: aiErr } = await sb
          .from("ai_usage")
          .select("id", { count: "exact", head: true })
          .eq("user_id", authUser.id)
          .gte("created_at", since24h);
        if (!aiErr && typeof serverAiUsed === "number") {
          const syncedRemaining = Math.max(0, Math.min(localRemaining, 10 - serverAiUsed));
          setAiMessagesRemaining(syncedRemaining);
        } else {
          setAiMessagesRemaining(localRemaining);
        }
      } catch {
        if (seq === hydrationSeqRef.current) {
          loadUserSliceFromLocal(authUser.id);
        }
      } finally {
        if (seq === hydrationSeqRef.current) {
          setAuthLoading(false);
        }
      }
    },
    [loadUserSliceFromLocal],
  );

  // Sync Supabase auth session and listen to auth state changes
  useEffect(() => {
    const sb = supabase;
    if (!isSupabaseConfigured || !sb) {
      setAuthLoading(false);
      return;
    }

    let active = true;

    void sb.auth.getSession().then(({ data }) => {
      if (active) {
        void hydrateSupabaseUser(data.session?.user ?? null);
      }
    });

    const { data: subscription } = sb.auth.onAuthStateChange((_event, session) => {
      if (active) {
        void hydrateSupabaseUser(session?.user ?? null);
      }
    });

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, [hydrateSupabaseUser]);

  // Persist user-scoped slices to localStorage
  useEffect(() => writeJson(userStorageKey(user.id, "results"), results), [user.id, results]);
  useEffect(() => writeJson(userStorageKey(user.id, "saved"), saved), [user.id, saved]);
  useEffect(() => writeJson(userStorageKey(user.id, "reports"), savedReports), [user.id, savedReports]);
  useEffect(() => writeJson(userStorageKey(user.id, "roadmap_done"), roadmapCompleted), [user.id, roadmapCompleted]);
  useEffect(() => writeJson(userStorageKey(user.id, "mentor_reqs"), mentorRequests), [user.id, mentorRequests]);
  useEffect(() => writeJson(userStorageKey(user.id, "notifications"), notifications), [user.id, notifications]);
  useEffect(() => writeJson(userStorageKey(user.id, "skill_progress"), skillProgress), [user.id, skillProgress]);

  const pushNotification = useCallback((notif: Omit<DashboardNotification, "id" | "createdAt" | "read">) => {
    const item: DashboardNotification = {
      ...notif,
      id: uid("notif"),
      createdAt: new Date().toISOString(),
      read: false,
    };
    setNotifications((curr) => [item, ...curr].slice(0, 15));
  }, []);

  const addResult = useCallback(
    (outcome: AssessmentOutcome) => {
      setResults((current) => mergeAssessmentsById([outcome], current, 10));
      setRoadmapCompleted((curr) =>
        curr.includes("complete_assessment") ? curr : ["complete_assessment", ...curr],
      );
      const summary = describeOutcome(outcome);
      pushNotification({
        title: "Assessment results ready",
        body: `${summary.title} (${summary.stageLabel}) is now updated on your dashboard.`,
        href: "/dashboard",
      });

      if (isSupabaseConfigured && supabase && !user.isGuest) {
        void supabase.from("assessments").upsert(
          {
            user_id: user.id,
            client_id: outcome.result.id,
            kind: outcome.kind,
            stage: outcome.result.profile.stage,
            version: outcome.result.version,
            profile: outcome.result.profile,
            result: outcome.result,
          },
          { onConflict: "user_id,client_id", ignoreDuplicates: true },
        );
      }
    },
    [user.id, user.isGuest, pushNotification],
  );

  const saveCareer = useCallback(
    (jobId: string, role: string) => {
      setSaved((current) =>
        current.some((entry) => entry.jobId === jobId)
          ? current
          : [{ jobId, role, savedAt: new Date().toISOString() }, ...current],
      );
      if (isSupabaseConfigured && supabase && !user.isGuest) {
        void supabase.from("saved_careers").upsert({ user_id: user.id, job_id: jobId, role });
      }
    },
    [user.id, user.isGuest],
  );

  const removeCareer = useCallback(
    (jobId: string) => {
      setSaved((current) => current.filter((entry) => entry.jobId !== jobId));
      if (isSupabaseConfigured && supabase && !user.isGuest) {
        void supabase.from("saved_careers").delete().eq("user_id", user.id).eq("job_id", jobId);
      }
    },
    [user.id, user.isGuest],
  );

  const restoreCareer = useCallback(
    (entry: SavedCareer) => {
      setSaved((current) =>
        current.some((item) => item.jobId === entry.jobId)
          ? current
          : [...current, entry].sort((a, b) => b.savedAt.localeCompare(a.savedAt)),
      );
      if (isSupabaseConfigured && supabase && !user.isGuest) {
        void supabase.from("saved_careers").upsert({ user_id: user.id, job_id: entry.jobId, role: entry.role });
      }
    },
    [user.id, user.isGuest],
  );

  const isSaved = useCallback(
    (jobId: string) => saved.some((entry) => entry.jobId === jobId),
    [saved],
  );

  const saveReport = useCallback(
    (outcome: AssessmentOutcome) => {
      const existing = savedReports.find((r) => r.outcome.result.id === outcome.result.id);
      if (existing) {
        return { alreadySaved: true, report: existing };
      }
      const meta = describeOutcome(outcome);
      const report: SavedReport = {
        id: outcome.result.id,
        title: meta.title,
        subtitle: meta.subtitle,
        stageLabel: meta.stageLabel,
        savedAt: new Date().toISOString(),
        outcome,
      };
      setSavedReports((curr) => [report, ...curr]);
      pushNotification({
        title: "Career report saved",
        body: `"${report.title}" added to Saved Items.`,
        href: "/dashboard?tab=saved",
      });
      if (isSupabaseConfigured && supabase && !user.isGuest) {
        void supabase.from("saved_reports").upsert({
          user_id: user.id,
          id: report.id,
          title: report.title,
          subtitle: report.subtitle,
          stage_label: report.stageLabel,
          outcome: report.outcome,
        });
      }
      return { alreadySaved: false, report };
    },
    [savedReports, user.id, user.isGuest, pushNotification],
  );

  const removeReport = useCallback(
    (reportId: string) => {
      setSavedReports((curr) => curr.filter((r) => r.id !== reportId));
      if (isSupabaseConfigured && supabase && !user.isGuest) {
        void supabase.from("saved_reports").delete().eq("user_id", user.id).eq("id", reportId);
      }
    },
    [user.id, user.isGuest],
  );

  const isReportSaved = useCallback(
    (outcomeId: string) => savedReports.some((r) => r.outcome.result.id === outcomeId),
    [savedReports],
  );

  const toggleRoadmapStage = useCallback(
    (stageKey: RoadmapStageKey) => {
      setRoadmapCompleted((curr) => {
        const next = curr.includes(stageKey)
          ? curr.filter((k) => k !== stageKey)
          : [...curr, stageKey];
        if (isSupabaseConfigured && supabase && !user.isGuest) {
          void supabase.from("roadmap_progress").upsert({ user_id: user.id, completed_stages: next });
        }
        return next;
      });
    },
    [user.id, user.isGuest],
  );

  const persistSkillProgress = useCallback(
    (skillId: string, entry: SkillProgressEntry) => {
      if (!isSupabaseConfigured || !supabase || user.isGuest) return;
      void supabase.from("skill_progress").upsert({
        user_id: user.id,
        skill_id: skillId,
        status: entry.status,
        saved: entry.saved,
        note: entry.note ?? null,
        updated_at: entry.updatedAt,
      });
    },
    [user.id, user.isGuest],
  );

  const toggleSkillSaved = useCallback(
    (skillId: string) => {
      setSkillProgress((current) => {
        const existing = current[skillId];
        const entry: SkillProgressEntry = {
          status: existing?.status ?? "not-started",
          saved: !existing?.saved,
          note: existing?.note,
          updatedAt: new Date().toISOString(),
        };
        persistSkillProgress(skillId, entry);
        return { ...current, [skillId]: entry };
      });
    },
    [persistSkillProgress],
  );

  const setSkillProgressStatus = useCallback(
    (skillId: string, status: SkillProgressStatus) => {
      setSkillProgress((current) => {
        const existing = current[skillId];
        const entry: SkillProgressEntry = {
          status,
          saved: existing?.saved ?? false,
          note: existing?.note,
          updatedAt: new Date().toISOString(),
        };
        persistSkillProgress(skillId, entry);
        return { ...current, [skillId]: entry };
      });
    },
    [persistSkillProgress],
  );

  const isSkillSaved = useCallback(
    (skillId: string) => Boolean(skillProgress[skillId]?.saved),
    [skillProgress],
  );

  const addMentorRequest = useCallback(
    async (req: Omit<MentorSessionRequest, "id" | "createdAt">): Promise<MentorRequestOutcome> => {
      const created: MentorSessionRequest = {
        ...req,
        id: uid("mentor"),
        createdAt: new Date().toISOString(),
      };

      const failed = (error: string): MentorRequestOutcome => ({
        ok: false,
        persistedToDb: false,
        request: created,
        error,
      });

      if (!isSupabaseConfigured || !supabase) {
        return failed(SUPABASE_SETUP_MESSAGE);
      }

      try {
        const { data, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) return failed(sessionError.message);
        if (!data.session) return failed("Sign in to submit a mentor request.");

        const { error } = await supabase.from("mentor_requests").insert({
          user_id: data.session.user.id,
          request_type: created.type,
          name: created.name,
          contact: created.contact,
          stage: created.stage,
          topic: created.topic,
          slot: created.slot ?? null,
          question: created.question ?? null,
          mentor_name: created.mentorName ?? null,
          status: created.status,
        });
        if (error) {
          const errorDetails = [error.message, error.details, error.hint, error.code]
            .filter(Boolean)
            .join(" — ");
          return failed(errorDetails || "Could not save your mentor request to the database.");
        }
      } catch (error) {
        return failed(error instanceof Error ? error.message : String(error));
      }

      setMentorRequests((curr) => [created, ...curr]);
      pushNotification({
        title: req.type === "call" ? "Mentor call requested" : "Question saved for mentor review",
        body: req.slot ? `Preferred slot: ${req.slot} (${req.topic})` : `Topic: ${req.topic}`,
        href: "/dashboard?tab=mentor",
      });

      return { ok: true, persistedToDb: true, request: created };
    },
    [pushNotification],
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((curr) => curr.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((curr) => curr.map((n) => ({ ...n, read: true })));
  }, []);

  const updateProfile = useCallback(
    async (updates: {
      name?: string;
      mobile?: string;
      countryCode?: string;
      role?: "student" | "parent";
      stagePreference?: StageId;
    }): Promise<AuthResult> => {
      if (!isSupabaseConfigured || !supabase || user.isGuest) {
        return { ok: false, error: SUPABASE_SETUP_MESSAGE };
      }
      const nextName = updates.name?.trim() || user.name;
      const nextMobile = updates.mobile !== undefined ? updates.mobile.trim() : user.mobile;
      const nextCc = updates.countryCode !== undefined ? updates.countryCode.trim() || "+91" : user.countryCode ?? "+91";
      const nextRole = updates.role ?? (user.role === "parent" ? "parent" : "student");
      const nextStage = updates.stagePreference ?? user.stagePreference;

      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: nextName,
          mobile: nextMobile || null,
          country_code: nextCc,
          role: nextRole,
          stage: nextStage ?? null,
        })
        .eq("id", user.id);

      if (error) return { ok: false, error: error.message };

      setUser((prev) => ({
        ...prev,
        name: nextName,
        mobile: nextMobile || undefined,
        countryCode: nextCc,
        role: nextRole,
        stagePreference: nextStage,
      }));
      return { ok: true };
    },
    [user],
  );

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail || !password) {
        return { ok: false, error: "Please enter both email address and password." };
      }

      if (!isSupabaseConfigured || !supabase) {
        return { ok: false, error: SUPABASE_SETUP_MESSAGE };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (error) {
        if (/email not confirmed/i.test(error.message)) {
          emailConfirmationPendingRef.current = true;
          return {
            ok: false,
            requiresEmailConfirmation: true,
            error: "Please confirm your email address using the link sent to your inbox before accessing your Dashboard.",
          };
        }
        return { ok: false, error: error.message };
      }

      if (data.session?.user) {
        await hydrateSupabaseUser(data.session.user);
      }
      emailConfirmationPendingRef.current = false;
      return { ok: true };
    },
    [hydrateSupabaseUser],
  );

  const signUp = useCallback(
    async ({
      name,
      mobile,
      countryCode,
      email,
      password,
      confirmPassword,
      role,
      consentAt,
      consentVersion,
    }: SignUpParams): Promise<AuthResult> => {
      const check = validateSignUpFields({
        name,
        mobile,
        countryCode,
        email,
        password,
        confirmPassword,
      });
      if (!check.ok) return check;

      if (!isSupabaseConfigured || !supabase) {
        return { ok: false, error: SUPABASE_SETUP_MESSAGE };
      }

      const cleanName = name.trim();
      const cleanEmail = email.trim().toLowerCase();
      const normalized = normalizeMobileNumber(countryCode, mobile);

      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: cleanName,
            mobile: normalized.mobile,
            country_code: normalized.countryCode,
            requested_role: role,
            ...(consentAt ? { consent_at: consentAt } : {}),
            ...(consentVersion ? { consent_version: consentVersion } : {}),
          },
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) {
        return { ok: false, error: error.message };
      }

      if (data.user && !data.session) {
        emailConfirmationPendingRef.current = true;
        return {
          ok: true,
          requiresEmailConfirmation: true,
          message:
            "Account created! Please check your email and click the confirmation link before accessing your private Dashboard. Your assessment results remain preserved.",
        };
      }

      if (data.session?.user) {
        await supabase.from("profiles").upsert({
          id: data.session.user.id,
          email: cleanEmail,
          full_name: cleanName,
          mobile: normalized.mobile,
          country_code: normalized.countryCode,
          ...(consentAt ? { consent_at: consentAt } : {}),
          ...(consentVersion ? { consent_version: consentVersion } : {}),
        });
        await hydrateSupabaseUser(data.session.user);
      }
      emailConfirmationPendingRef.current = false;

      return { ok: true, requiresEmailConfirmation: false };
    },
    [hydrateSupabaseUser],
  );

  const requestPasswordReset = useCallback(async (email: string): Promise<AuthResult> => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (!isSupabaseConfigured || !supabase) {
      return { ok: false, error: SUPABASE_SETUP_MESSAGE };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: `${window.location.origin}/dashboard`,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return {
      ok: true,
      message: "Password reset link sent. Check your inbox to choose a new password.",
    };
  }, []);

  const decrementAiMessage = useCallback(() => {
    setAiMessagesRemaining((curr) => {
      const next = Math.max(0, curr - 1);
      writeJson(userStorageKey(user.id, "ai_messages"), next);
      return next;
    });
  }, [user.id]);

  const signOut = useCallback(async () => {
    hydrationSeqRef.current += 1;
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    clearGuestSlices();
    emailConfirmationPendingRef.current = false;
    persistPendingAuthAction(null);
    setPendingAuthAction(null);
    setAuthResumeToast(null);
    setUser(GUEST_USER);
    setResults([]);
    setSaved([]);
    setSavedReports([]);
    setRoadmapCompleted([]);
    setMentorRequests([]);
    setNotifications([]);
    setSkillProgress({});
    setAiMessagesRemaining(readJson<number>(userStorageKey("guest", "ai_messages"), 10));
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setRoadmapCompleted([]);
    removeKey(`navora.assessmentDraft.${user.id}.v2`);
  }, [user.id]);

  const requireAuth = useCallback(
    (options?: RequireAuthOptions) => {
      if (!user.isGuest) return true;
      emailConfirmationPendingRef.current = false;
      setPendingAuthAction(options?.action ?? null);
      persistPendingAuthAction(options?.action ?? null);
      setAuthModalMessage(options?.message ?? null);
      setAuthModalDefaultMode(options?.initialMode ?? "signup");
      setAuthModalOpen(true);
      return false;
    },
    [user.isGuest],
  );

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    setAuthModalMessage(null);
    if (emailConfirmationPendingRef.current) {
      emailConfirmationPendingRef.current = false;
      return;
    }
    setPendingAuthAction(null);
    persistPendingAuthAction(null);
  }, []);

  const completeAuthModal = useCallback(() => {
    emailConfirmationPendingRef.current = false;
    setAuthModalOpen(false);
    setAuthModalMessage(null);
  }, []);

  const clearAuthResumeToast = useCallback(() => {
    setAuthResumeToast(null);
  }, []);

  useEffect(() => {
    if (!pendingAuthAction || user.isGuest) return;
    const action = pendingAuthAction;
    emailConfirmationPendingRef.current = false;
    setPendingAuthAction(null);
    persistPendingAuthAction(null);
    if (action.type === "navigate") {
      navigate(action.to);
    } else if (action.type === "save-career") {
      saveCareer(action.jobId, action.role);
      setAuthResumeToast("Saved to your account and synced across devices.");
    } else if (action.type === "save-report") {
      saveReport(action.outcome);
      setAuthResumeToast("Assessment report saved to your account.");
    } else {
      action.run();
      if (action.toast) setAuthResumeToast(action.toast);
    }
  }, [pendingAuthAction, user.isGuest, navigate, saveCareer, saveReport]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      user,
      authLoading,
      persistenceMode: isSupabaseConfigured ? "supabase" : "local",
      results,
      latest: results[0] ?? null,
      saved,
      savedReports,
      roadmapCompleted,
      mentorRequests,
      notifications,
      skillProgress,
      unreadCount,
      aiMessagesRemaining,
      authMessage: isSupabaseConfigured ? null : SUPABASE_SETUP_MESSAGE,
      addResult,
      saveCareer,
      removeCareer,
      restoreCareer,
      isSaved,
      saveReport,
      removeReport,
      isReportSaved,
      toggleRoadmapStage,
      toggleSkillSaved,
      setSkillProgressStatus,
      isSkillSaved,
      addMentorRequest,
      markNotificationRead,
      markAllNotificationsRead,
      updateProfile,
      signIn,
      signUp,
      requestPasswordReset,
      signOut,
      clearResults,
      decrementAiMessage,
      authModalOpen,
      authModalMessage,
      authModalDefaultMode,
      requireAuth,
      closeAuthModal,
      completeAuthModal,
      authResumeToast,
      clearAuthResumeToast,
    }),
    [
      user,
      authLoading,
      results,
      saved,
      savedReports,
      roadmapCompleted,
      mentorRequests,
      notifications,
      skillProgress,
      unreadCount,
      aiMessagesRemaining,
      addResult,
      saveCareer,
      removeCareer,
      restoreCareer,
      isSaved,
      saveReport,
      removeReport,
      isReportSaved,
      toggleRoadmapStage,
      toggleSkillSaved,
      setSkillProgressStatus,
      isSkillSaved,
      addMentorRequest,
      markNotificationRead,
      markAllNotificationsRead,
      updateProfile,
      signIn,
      signUp,
      requestPasswordReset,
      signOut,
      clearResults,
      decrementAiMessage,
      authModalOpen,
      authModalMessage,
      authModalDefaultMode,
      requireAuth,
      closeAuthModal,
      completeAuthModal,
      authResumeToast,
      clearAuthResumeToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
