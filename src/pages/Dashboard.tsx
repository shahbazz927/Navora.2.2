import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BarChart2,
  BarChart3,
  Bell,
  Bookmark,
  Briefcase,
  Calculator,
  Check,
  ChevronRight,
  Code2,
  Compass,
  GitFork,
  GraduationCap,
  HelpCircle,
  Home,
  LayoutGrid,
  LogIn,
  LogOut,
  Menu,
  Scale,
  Settings,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { AuthModal } from "../components/AuthModal";
import { MobileTabBar } from "../components/MobileTabBar";
import { CareerReportModal } from "../components/dashboard/CareerReportModal";
import {
  CareerMentorSubView,
  CompareSubView,
  MatchesSubView,
  RoadmapSubView,
  SavedSubView,
  SettingsSubView,
  SkillGapsSubView,
} from "../components/dashboard/DashboardSubViews";
import { NavoraProModal } from "../components/dashboard/NavoraProModal";
import { InteractiveButtonCard, InteractiveLinkCard } from "../components/InteractiveCard";
import {
  DASHBOARD_BANNER_IMAGE,
  getCareerThumbnail,
  getFirstName,
  getUserInitials,
  getVerifiedPlatformStats,
} from "../components/dashboard/dashboardHelpers";
import { useApp } from "../context/AppContext";
import {
  APPLE_EASE,
  drawerLeftVariants,
  dropdownVariants,
  modalBackdropVariants,
} from "../lib/motion";
import { matchCategoryPillClass } from "../lib/matchCategory";
import { formatDate, titleCase } from "../lib/utils";
import { applyDocumentSeo, PRIVATE_ROUTE_SEO } from "../lib/seo";
import { getDegree } from "../services/questionBank";
import type { CareerRecommendation, RoadmapStageNode, SkillGapItem } from "../types";

type DashboardTab =
  | "dashboard"
  | "matches"
  | "roadmap"
  | "skill_gaps"
  | "compare"
  | "saved"
  | "mentor"
  | "settings";

const SIDEBAR_ITEMS: { id: DashboardTab; label: string; icon: typeof Home }[] = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "matches", label: "Career Matches", icon: Target },
  { id: "roadmap", label: "Roadmap", icon: GitFork },
  { id: "skill_gaps", label: "Skill Gaps", icon: BarChart2 },
  { id: "compare", label: "Compare", icon: Scale },
  { id: "saved", label: "Saved Items", icon: Bookmark },
  { id: "mentor", label: "Career Mentor", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
];

const VALID_TABS = new Set<DashboardTab>(SIDEBAR_ITEMS.map((item) => item.id));

function iconForSkill(skill: string) {
  const lower = skill.toLowerCase();
  if (/python|programming|sql|git|coding|dsa|software/.test(lower)) return Code2;
  if (/financial|accounting|tally|tax|valuation|maths/.test(lower)) return Calculator;
  return BarChart2;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    user,
    latest,
    savedReports,
    roadmapCompleted,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    saveReport,
    toggleRoadmapStage,
    signOut,
  } = useApp();

  const tabParam = searchParams.get("tab") as DashboardTab | null;
  const activeTab: DashboardTab = tabParam && VALID_TABS.has(tabParam) ? tabParam : "dashboard";

  const setActiveTab = (tab: DashboardTab) => {
    setSearchParams(tab === "dashboard" ? {} : { tab });
    setMobileSidebarOpen(false);
  };

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [proOpen, setProOpen] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState<CareerRecommendation | null>(null);
  const [comparePreselectId, setComparePreselectId] = useState<string | null>(null);
  const [saveReportToast, setSaveReportToast] = useState<string | null>(null);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNotifOpen(false);
        setProfileOpen(false);
        setMobileSidebarOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    applyDocumentSeo(PRIVATE_ROUTE_SEO["/dashboard"]);
  }, []);

  const stats = useMemo(() => getVerifiedPlatformStats(), []);

  // Derive top Career Matches from actual assessment result
  const topCareerMatches: CareerRecommendation[] = useMemo(() => {
    if (!latest || latest.kind !== "degree") return [];
    const { ranked, futureRoles } = latest.result.recommendations;
    const pool = ranked.length ? ranked : futureRoles;
    return pool.slice(0, 3);
  }, [latest]);

  // Derive Priority Skill Gaps strictly from assessment result skillsToDevelop
  const prioritySkillGaps: SkillGapItem[] = useMemo(() => {
    if (!latest) return [];
    if (latest.kind === "degree") return latest.result.recommendations.prioritySkillGaps;
    if (latest.kind === "stream") return latest.result.prioritySkillGaps ?? [];
    return [];
  }, [latest]);

  // Derive Personalized Roadmap 4 milestones
  const roadmapNodes: RoadmapStageNode[] = useMemo(() => {
    if (latest?.result.roadmap?.stageNodes?.length) {
      return latest.result.roadmap.stageNodes;
    }
    return [
      {
        key: "complete_assessment",
        title: "Complete Skill Assessment",
        subtitle: "Start with your current class or degree",
        stageGuidance: "Answer 6–7 stage-specific questions to compute matches.",
        actionLabel: "Take Assessment",
        recommendedActions: [],
      },
      {
        key: "build_core_skills",
        title: "Build Core Skills",
        subtitle: "Identified from your career targets",
        stageGuidance: "Close priority skill gaps for your role shortlist.",
        actionLabel: "Skill Gaps",
        recommendedActions: [],
      },
      {
        key: "explore_top_careers",
        title: "Explore Top Careers",
        subtitle: "Based on your profile",
        stageGuidance: "Compare salaries, sectors, and stage eligibility.",
        actionLabel: "Career Matches",
        recommendedActions: [],
      },
      {
        key: "plan_next_step",
        title: "Plan Your Next Step",
        subtitle: "Start your journey",
        stageGuidance: "Follow your 6-month plan or consult a human mentor.",
        actionLabel: "Mentor",
        recommendedActions: [],
      },
    ];
  }, [latest]);

  const currentStageKey = useMemo(() => {
    if (!latest) return "complete_assessment";
    for (const node of roadmapNodes) {
      const done = node.key === "complete_assessment" || roadmapCompleted.includes(node.key);
      if (!done) return node.key;
    }
    return roadmapNodes[roadmapNodes.length - 1]?.key ?? "plan_next_step";
  }, [latest, roadmapNodes, roadmapCompleted]);

  const handleQuickSaveReport = () => {
    if (!latest) {
      navigate("/assessment");
      return;
    }
    const { alreadySaved } = saveReport(latest);
    setSaveReportToast(
      alreadySaved ? "This report is already saved in Saved Items." : "Assessment report saved to Saved Items.",
    );
    window.setTimeout(() => setSaveReportToast(null), 3500);
  };

  const welcomeTitle = user.isGuest
    ? "Welcome back!"
    : `Welcome back, ${getFirstName(user.name)}!`;
  const initials = getUserInitials(user.name, user.isGuest);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-5">
      <div>
        <Link
          to="/"
          className="flex items-center gap-2.5 px-2.5 py-1.5 transition hover:opacity-85"
          aria-label="NAVORA Home"
        >
          <img
            src="/images/navora-logo.png"
            alt="NAVORA logo"
            className="h-7 w-auto object-contain"
          />
          <span className="text-[19px] font-bold tracking-[0.04em] text-[#0B1729]">NAVORA</span>
        </Link>

        <nav className="mt-7 space-y-1" aria-label="Dashboard navigation">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] transition ${
                  active
                    ? "bg-[#EAF2FE] font-semibold text-[#1466E8]"
                    : "font-medium text-[#475569] hover:bg-[#F5F8FE] hover:text-[#0B1729]"
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    active ? "text-[#1466E8]" : "text-[#64748B]"
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4 pt-6">
        <div className="rounded-2xl border border-[#DCE8FA] bg-gradient-to-b from-[#F4F8FF] to-[#E7F0FD] p-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#0B1729] shadow-2xs">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="mt-2.5 text-[13px] font-bold text-[#0B1729]">Upgrade to NAVORA Pro</p>
          <p className="mt-1 text-[11px] leading-[1.45] text-[#52627C]">
            Get deeper insights, premium features and personalized mentorship.
          </p>
          <button
            type="button"
            onClick={() => setProOpen(true)}
            className="mt-3.5 w-full rounded-full bg-[#1466E8] py-2 text-xs font-semibold text-white transition hover:bg-[#1054C4]"
          >
            Upgrade Now
          </button>
        </div>

        {!user.isGuest ? (
          <button
            type="button"
            onClick={() => void signOut()}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium text-[#52627C] transition hover:bg-[#F5F8FE] hover:text-[#0B1729]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setAuthOpen(true)}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium text-[#1466E8] transition hover:bg-[#EAF2FE]"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>Sign In / Profile</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-[#F5F8FD] text-[#0B1729]">
      <a
        href="#main-dashboard"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#1466E8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to dashboard content
      </a>
      {/* Fixed Desktop Sidebar */}
      <aside className="hidden w-[244px] shrink-0 border-r border-[#E6EEF8] bg-white lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              variants={modalBackdropVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed inset-0 bg-[#0B1729]/45 backdrop-blur-xs"
              onClick={() => setMobileSidebarOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              variants={drawerLeftVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed inset-y-0 left-0 z-10 w-[264px] border-r border-[#E6EEF8] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                aria-label="Close sidebar"
                className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F8FE] text-[#0B1729] transition-[transform,background-color] duration-150 hover:bg-[#EAF2FE] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="min-w-0 flex-1">
        {/* Mobile compact bar */}
        <div className="flex items-center justify-between border-b border-[#E6EEF8] bg-white px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open dashboard menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE6F5] bg-[#F8FAFE] text-[#0B1729]"
          >
            <Menu className="h-4 w-4" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <img src="/images/navora-logo.png" alt="NAVORA" className="h-6 w-auto" />
            <span className="text-base font-bold tracking-[0.04em]">NAVORA</span>
          </Link>
          <button
            type="button"
            onClick={() => (user.isGuest ? setAuthOpen(true) : setProfileOpen((p) => !p))}
            aria-label="Account"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#24569C] text-[11px] font-bold text-white"
          >
            {initials}
          </button>
        </div>

        <main id="main-dashboard" tabIndex={-1} className="mx-auto max-w-[1160px] px-4 pt-5 pb-[calc(4.5rem+env(safe-area-inset-bottom))] focus:outline-none sm:px-7 sm:pt-6 sm:pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-6">
          {/* Top Welcome Banner */}
          <section className="relative overflow-hidden rounded-[24px] border border-[#DCE8FA] bg-gradient-to-r from-[#DCEBFB] via-[#EAF3FE] to-[#F5F9FF] px-4 py-5 shadow-[0_8px_28px_-12px_rgba(11,23,41,0.08)] sm:px-9 sm:py-9">
            {/* Architectural Banner Image blended cleanly on the right */}
            <img
              src={DASHBOARD_BANNER_IMAGE}
              alt="Modern university architecture backdrop"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-right opacity-60 sm:w-[68%] sm:opacity-85"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#DFEEFD] via-[#E8F2FE]/92 to-transparent sm:via-[#E8F2FE]/80"
              aria-hidden="true"
            />

            {/* Top-Right Notification & Profile Menu */}
            <div className="relative z-20 flex items-center justify-end gap-2.5">
              <div className="relative" ref={notifRef}>
                <button
                  type="button"
                  onClick={() => setNotifOpen((p) => !p)}
                  aria-label="Notifications"
                  className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[#0B1729] shadow-xs backdrop-blur-xs transition hover:bg-white"
                >
                  <Bell className="h-4 w-4" aria-hidden="true" />
                  {unreadCount > 0 && (
                    <span
                      className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#EF4444]"
                      aria-label={`${unreadCount} unread notifications`}
                    />
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="fixed left-4 right-4 top-20 z-50 w-auto origin-top-right rounded-2xl border border-[#DCE6F5] bg-white/95 p-3 shadow-xl backdrop-blur-xl sm:absolute sm:left-auto sm:right-0 sm:top-11 sm:z-40 sm:w-80"
                    >
                      <div className="flex items-center justify-between border-b border-[#EEF3FA] pb-2">
                        <span className="text-xs font-bold text-[#0B1729]">Notifications</span>
                        {unreadCount > 0 && (
                          <button
                            type="button"
                            onClick={markAllNotificationsRead}
                            className="text-[11px] font-semibold text-[#1466E8] hover:underline"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>
                      {notifications.length === 0 ? (
                        <p className="py-4 text-center text-xs text-[#52627C]">
                          No notifications yet. Activity updates appear here after your assessment or mentor requests.
                        </p>
                      ) : (
                        <ul className="mt-2 max-h-60 space-y-1.5 overflow-y-auto">
                          {notifications.map((n) => (
                            <li key={n.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  markNotificationRead(n.id);
                                  setNotifOpen(false);
                                }}
                                className={`w-full rounded-xl p-2.5 text-left text-xs transition-colors ${
                                  n.read ? "bg-white text-[#52627C] hover:bg-[#F8FAFE]" : "bg-[#F2F7FF] text-[#0B1729] hover:bg-[#E7F0FE]"
                                }`}
                              >
                                <p className="font-semibold">{n.title}</p>
                                <p className="mt-0.5 text-[11px] text-[#52627C]">{n.body}</p>
                                <p className="mt-1 text-[10px] text-[#94A3B8]">{formatDate(n.createdAt)}</p>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((p) => !p)}
                  aria-label="User profile menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#24569C] text-xs font-bold text-white shadow-xs transition hover:bg-[#1D4680]"
                >
                  {initials}
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="fixed left-4 right-4 top-20 z-50 w-auto origin-top-right rounded-2xl border border-[#DCE6F5] bg-white/95 p-2 shadow-xl backdrop-blur-xl sm:absolute sm:left-auto sm:right-0 sm:top-11 sm:z-40 sm:w-60"
                    >
                      <div className="border-b border-[#EEF3FA] px-3 py-2">
                        <p className="text-xs font-bold text-[#0B1729]">
                          {user.isGuest ? "Guest Session" : user.name}
                        </p>
                        <p className="truncate text-[11px] text-[#52627C]">
                          {user.email || "Sign in to sync your saved career plan"}
                        </p>
                      </div>
                      <div className="mt-1 space-y-0.5 text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setProfileOpen(false);
                            setActiveTab("settings");
                          }}
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left font-medium text-[#334663] transition-colors hover:bg-[#F5F8FE]"
                        >
                          <Settings className="h-3.5 w-3.5" /> Account Settings
                        </button>
                        {user.isGuest ? (
                          <button
                            type="button"
                            onClick={() => {
                              setProfileOpen(false);
                              setAuthOpen(true);
                            }}
                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left font-semibold text-[#1466E8] transition-colors hover:bg-[#EAF2FE]"
                          >
                            <LogIn className="h-3.5 w-3.5" /> Sign In / Create Account
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setProfileOpen(false);
                              void signOut();
                            }}
                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left font-medium text-red-600 transition-colors hover:bg-red-50"
                          >
                            <LogOut className="h-3.5 w-3.5" /> Sign Out
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Welcome Copy & CTA */}
            <div className="relative z-10 max-w-xl pb-4 pt-1">
              <h1 className="text-[26px] sm:text-[38px] lg:text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0B1729]">
                {welcomeTitle}
              </h1>
              <p className="mt-2 text-[15px] sm:text-[17px] leading-[1.55] text-[#334663]">
                Let’s continue building your future with NAVORA.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("roadmap")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-4 py-2 text-[14px] font-semibold tracking-[-0.007em] text-white shadow-xs transition hover:bg-[#1054C4] sm:px-5 sm:py-2.5 sm:text-[15px]"
                >
                  <span>View Your Roadmap</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                {!latest && (
                  <Link
                    to="/assessment"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C6DAF7] bg-white/85 px-4 py-2 text-[14px] font-semibold tracking-[-0.007em] text-[#1466E8] backdrop-blur-xs hover:bg-white"
                  >
                    Start Assessment <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </section>

          {/* 4 Verified Platform Overview Statistics */}
          <section
            aria-label="Platform content statistics"
            className="relative z-20 -mt-5 grid grid-cols-2 gap-2.5 px-0 sm:grid-cols-4 sm:gap-4 sm:px-3"
          >
            <div className="flex min-w-0 items-center gap-2.5 overflow-hidden rounded-[18px] border border-[#E6EEF8] bg-white px-3 py-3 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:gap-3.5 sm:px-4 sm:py-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF2FE] text-[#1466E8] sm:h-10 sm:w-10">
                <Briefcase className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-bold leading-tight tabular-nums text-[#0B1729] sm:text-[17px]">
                  {stats.stagesCount} Stages
                </p>
                <p className="truncate text-[11px] text-[#52627C]">Guided Journey</p>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-2.5 overflow-hidden rounded-[18px] border border-[#E6EEF8] bg-white px-3 py-3 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:gap-3.5 sm:px-4 sm:py-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF2FE] text-[#1466E8] sm:h-10 sm:w-10">
                <GraduationCap className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-bold leading-tight tabular-nums text-[#0B1729] sm:text-[17px]">
                  {stats.degreesCount} Degrees
                </p>
                <p className="truncate text-[11px] text-[#52627C]">Explore Options</p>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-2.5 overflow-hidden rounded-[18px] border border-[#E6EEF8] bg-white px-3 py-3 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:gap-3.5 sm:px-4 sm:py-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF2FE] text-[#1466E8] sm:h-10 sm:w-10">
                <BarChart3 className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-bold leading-tight tabular-nums text-[#0B1729] sm:text-[17px]">
                  {stats.careerRolesCount} Career Roles
                </p>
                <p className="truncate text-[11px] text-[#52627C]">
                  Across {stats.coursesCount} Courses
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-2.5 overflow-hidden rounded-[18px] border border-[#E6EEF8] bg-white px-3 py-3 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:gap-3.5 sm:px-4 sm:py-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF2FE] text-[#1466E8] sm:h-10 sm:w-10">
                <HelpCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-bold leading-tight tabular-nums text-[#0B1729] sm:text-[17px]">
                  {stats.effectiveQuestionsCount} Qs
                </p>
                <p className="truncate text-[11px] text-[#52627C]">Question Bank</p>
              </div>
            </div>
          </section>

          {saveReportToast && (
            <div
              role="status"
              className="mt-4 flex items-center justify-between rounded-xl border border-[#BBF7D0] bg-[#ECFDF5] px-4 py-2.5 text-xs font-semibold text-[#15803D]"
            >
              <span>{saveReportToast}</span>
              <button
                type="button"
                onClick={() => setActiveTab("saved")}
                className="underline"
              >
                View Saved Items ({savedReports.length})
              </button>
            </div>
          )}

          {/* Active Dashboard Body */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: APPLE_EASE }}
              >
                {activeTab === "dashboard" ? (
                  <div className="space-y-5">
                    {latest && (latest.result.version ?? 1) < 3 ? (
                      <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-2.5 text-xs leading-5 text-[#92400E]">
                        <strong className="font-semibold text-[#78350F]">Legacy Report (v{latest.result.version ?? 1}):</strong>{" "}
                        Preserved under earlier scoring weights without recalculating.{" "}
                        <Link to="/assessment" className="font-semibold underline">
                          Run a fresh v3 assessment
                        </Link>{" "}
                        anytime.
                      </div>
                    ) : null}
                {/* Middle Row: Career Matches + Personalized Roadmap */}
                <div className="grid gap-5 lg:grid-cols-[1.22fr_1fr]">
                  {/* Your Career Matches Card */}
                  <section className="rounded-[22px] border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-[17px] font-bold tracking-tight text-[#0B1729]">
                        {latest?.kind === "stream" && latest.result.guidance.isClass10StreamDiscovery
                          ? "Class 10 Stream Directions"
                          : "Your Career Matches"}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab("matches")}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] hover:underline"
                      >
                        <span>View All</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {topCareerMatches.length > 0 ? (
                      <div className="mt-4 divide-y divide-[#EEF3FA]">
                        {topCareerMatches.map((rec) => {
                          const degree = getDegree(rec.job.degree_id);
                          const badgeTone = matchCategoryPillClass(rec.matchCategory);
                          return (
                            <InteractiveButtonCard
                              key={rec.job.id}
                              type="button"
                              size="large"
                              onClick={() => setSelectedCareer(rec)}
                              className="group flex w-full items-center justify-between gap-3 rounded-xl px-2 py-3.5 text-left transition-[background-color,box-shadow] duration-200 first:pt-2 last:pb-2 hover:bg-[#FAFBFD] hover:shadow-xs"
                            >
                              <div className="flex min-w-0 items-center gap-3.5">
                                <img
                                  src={getCareerThumbnail(rec.job)}
                                  alt={`${rec.job.role} visual`}
                                  referrerPolicy="no-referrer"
                                  className="h-11 w-16 shrink-0 rounded-xl border border-[#E6EEF8] object-cover sm:h-[52px] sm:w-20"
                                />
                                <div className="min-w-0">
                                  <p className="truncate text-[14.5px] font-semibold text-[#0B1729] group-hover:text-[#1466E8]">
                                    {rec.job.role}
                                  </p>
                                  <p className="truncate text-xs text-[#52627C]">
                                    {degree?.name ?? rec.job.sector} ·{" "}
                                    <span className={rec.eligible ? "font-medium text-[#15803D]" : "font-medium text-[#334663]"}>
                                      {rec.eligible ? "Eligible Now" : `Future Target (${titleCase(rec.job.min_year)})`}
                                    </span>
                                  </p>
                                </div>
                              </div>

                              <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                                <span
                                  className={`hidden rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:inline-block ${badgeTone}`}
                                >
                                  {rec.matchCategory}
                                </span>
                                <div className="text-right">
                                  <p className="text-[17px] font-bold leading-none tabular-nums text-[#0B1729]">
                                    {rec.score}%
                                  </p>
                                  <p className="mt-0.5 text-[10.5px] font-medium text-[#52627C]">
                                    Career Fit
                                  </p>
                                </div>
                                <ChevronRight className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1466E8]" />
                              </div>
                            </InteractiveButtonCard>
                          );
                        })}
                      </div>
                    ) : latest?.kind === "stream" ? (
                      <div className="mt-4 divide-y divide-[#EEF3FA]">
                        {(latest.result.guidance.isClass10StreamDiscovery &&
                        latest.result.guidance.streamDirections?.length
                          ? latest.result.guidance.streamDirections.slice(0, 3).map((s) => ({
                              id: s.streamId,
                              title: s.streamName,
                              desc: s.reason,
                            }))
                          : latest.result.guidance.class12Report?.courseRecommendations?.length
                            ? latest.result.guidance.class12Report.courseRecommendations.slice(0, 3).map((c) => ({
                                id: c.id,
                                title: `${c.courseName} (${c.fitScore}% · ${c.tier})`,
                                desc: `${c.eligibilityStatus} — ${c.whyFits}`,
                              }))
                            : latest.result.guidance.degreeDirections.slice(0, 3).map((d) => ({
                                id: d.degreeId,
                                title: d.degreeName,
                                desc: d.reason,
                              }))
                        ).map((dir) => (
                          <InteractiveButtonCard
                            key={dir.id}
                            type="button"
                            size="large"
                            onClick={() => setActiveTab("matches")}
                            className="group flex w-full items-center justify-between gap-3 rounded-xl px-2 py-3.5 text-left transition-[background-color,box-shadow] duration-200 hover:bg-[#FAFBFD] hover:shadow-xs"
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#0B1729] group-hover:text-[#1466E8]">
                                {dir.title}
                              </p>
                              <p className="mt-0.5 text-xs text-[#52627C]">{dir.desc}</p>
                            </div>
                            <ChevronRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                          </InteractiveButtonCard>
                        ))}
                      </div>
                    ) : latest?.kind === "parent" ? (
                      <div className="mt-4 space-y-2.5 text-sm text-[#334663]">
                        <p className="font-semibold text-[#0B1729]">
                          {latest.result.guidance.headline}
                        </p>
                        <p className="text-xs leading-5 text-[#52627C]">
                          {latest.result.guidance.summary}
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveTab("matches")}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] hover:underline"
                        >
                          View Parent Guidance <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="mt-4 rounded-2xl border border-dashed border-[#CBDDF5] bg-[#F8FAFE] p-6 text-center">
                        <p className="text-sm font-semibold text-[#0B1729]">
                          No career assessment completed yet
                        </p>
                        <p className="mx-auto mt-1 max-w-xs text-xs text-[#52627C]">
                          Complete your stage-based assessment to calculate matched career roles and fit percentages.
                        </p>
                        <Link
                          to="/assessment"
                          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#1466E8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1054C4]"
                        >
                          Take Assessment <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                  </section>

                  {/* Your Personalized Roadmap Card */}
                  <section className="rounded-[22px] border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-[17px] font-bold tracking-tight text-[#0B1729]">
                        Your Personalized Roadmap
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab("roadmap")}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] hover:underline"
                      >
                        <span>View Roadmap</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="relative mt-5 space-y-2.5">
                      {roadmapNodes.map((node, idx) => {
                        const completed =
                          latest !== null &&
                          (node.key === "complete_assessment" ||
                            roadmapCompleted.includes(node.key));
                        const isCurrent = node.key === currentStageKey;
                        const isLast = idx === roadmapNodes.length - 1;

                        return (
                          <div key={node.key} className="relative">
                            {!isLast && (
                              <span
                                aria-hidden="true"
                                className={`absolute left-[18px] top-8 h-[calc(100%-8px)] w-[1.5px] ${
                                  completed ? "bg-[#1466E8]" : "bg-[#CBD5E1]"
                                }`}
                              />
                            )}
                            <InteractiveButtonCard
                              type="button"
                              size="large"
                              onClick={() => {
                                if (!latest) {
                                  navigate("/assessment");
                                  return;
                                }
                                if (node.key !== "complete_assessment") {
                                  toggleRoadmapStage(node.key);
                                }
                              }}
                              className={`relative flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 text-left transition-[background-color,box-shadow] duration-200 ${
                                isCurrent
                                  ? "bg-[#EAF2FE] ring-1 ring-[#D4E5FD]"
                                  : "hover:bg-[#F8FAFE]"
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span
                                  className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                    completed
                                      ? "bg-[#1466E8] text-white"
                                      : isCurrent
                                        ? "border-2 border-[#1466E8] bg-white"
                                        : "border-2 border-[#CBD5E1] bg-white"
                                  }`}
                                >
                                  {completed ? <Check className="h-3 w-3 stroke-[2.5]" /> : null}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-[13.5px] font-semibold text-[#0B1729]">
                                    {node.title}
                                  </p>
                                  <p className="truncate text-[11.5px] text-[#52627C]">
                                    {node.subtitle}
                                  </p>
                                </div>
                              </div>

                              {isCurrent && (
                                <ChevronRight className="h-4 w-4 shrink-0 text-[#1466E8]" />
                              )}
                            </InteractiveButtonCard>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </div>

                {/* Bottom Row: Priority Skill Gaps + Quick Actions */}
                <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
                  {/* Priority Skill Gaps Card */}
                  <section className="rounded-[22px] border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-[17px] font-bold tracking-tight text-[#0B1729]">
                        Priority Skill Gaps
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab("skill_gaps")}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] hover:underline"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {prioritySkillGaps.length > 0 ? (
                      <div className="mt-4 space-y-2.5">
                        {prioritySkillGaps.slice(0, 3).map((gap) => {
                          const SkillIcon = iconForSkill(gap.skill);
                          const badgeClass =
                            gap.priority === "High Priority"
                              ? "bg-[#FEE2E2] text-[#DC2626]"
                              : gap.priority === "Medium Priority"
                                ? "bg-[#FEF3C7] text-[#D97706]"
                                : "bg-[#E2E8F0] text-[#475569]";
                          return (
                            <InteractiveButtonCard
                              key={gap.skill}
                              type="button"
                              size="default"
                              onClick={() => setActiveTab("skill_gaps")}
                              className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#EEF3FA] bg-[#F8FAFE] px-3.5 py-2.5 text-left transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#BFD5F5] hover:bg-[#F2F7FF] hover:shadow-xs"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-[#1466E8] shadow-2xs">
                                  <SkillIcon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <span className="truncate text-[13.5px] font-semibold text-[#0B1729]">
                                  {gap.skill}
                                </span>
                              </div>
                              <span
                                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}
                              >
                                {gap.priority}
                              </span>
                            </InteractiveButtonCard>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="mt-4 rounded-xl border border-dashed border-[#CBDDF5] bg-[#F8FAFE] p-5 text-xs text-[#52627C]">
                        Complete an assessment to reveal specific skill gaps derived from your matched career roles.
                      </div>
                    )}
                    <Link
                      to="/skills"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1466E8] hover:underline"
                    >
                      Open skills dashboard
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </section>

                  {/* Quick Actions Card */}
                  <section className="rounded-[22px] border border-[#E6EEF8] bg-white p-4 shadow-[0_6px_24px_-8px_rgba(11,23,41,0.06)] sm:p-6">
                    <h2 className="text-[17px] font-bold tracking-tight text-[#0B1729]">
                      Quick Actions
                    </h2>
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <InteractiveLinkCard
                        to="/assessment"
                        size="compact"
                        className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E6EEF8] bg-[#F5F9FF] px-3 py-5 text-center transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#BFD5F5] hover:bg-[#EAF2FE] hover:shadow-card"
                      >
                        <Compass className="h-5 w-5 text-[#0B1729]" aria-hidden="true" />
                        <span className="text-[12px] font-semibold text-[#0B1729]">
                          Take Assessment
                        </span>
                      </InteractiveLinkCard>

                      <InteractiveButtonCard
                        type="button"
                        size="compact"
                        onClick={() => setActiveTab("compare")}
                        className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E6EEF8] bg-[#F5F9FF] px-3 py-5 text-center transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#BFD5F5] hover:bg-[#EAF2FE] hover:shadow-card"
                      >
                        <LayoutGrid className="h-5 w-5 text-[#0B1729]" aria-hidden="true" />
                        <span className="text-[12px] font-semibold text-[#0B1729]">
                          Compare Options
                        </span>
                      </InteractiveButtonCard>

                      <InteractiveButtonCard
                        type="button"
                        size="compact"
                        onClick={handleQuickSaveReport}
                        className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E6EEF8] bg-[#F5F9FF] px-3 py-5 text-center transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#BFD5F5] hover:bg-[#EAF2FE] hover:shadow-card"
                      >
                        <Bookmark className="h-5 w-5 text-[#0B1729]" aria-hidden="true" />
                        <span className="text-[12px] font-semibold text-[#0B1729]">
                          Save Report
                        </span>
                      </InteractiveButtonCard>

                      <InteractiveButtonCard
                        type="button"
                        size="compact"
                        onClick={() => setActiveTab("mentor")}
                        className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#E6EEF8] bg-[#F5F9FF] px-3 py-5 text-center transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#BFD5F5] hover:bg-[#EAF2FE] hover:shadow-card"
                      >
                        <Users className="h-5 w-5 text-[#0B1729]" aria-hidden="true" />
                        <span className="text-[12px] font-semibold text-[#0B1729]">
                          Talk to Mentor
                        </span>
                      </InteractiveButtonCard>
                    </div>
                  </section>
                </div>
              </div>
            ) : null}

            {activeTab === "matches" ? (
              <MatchesSubView onSelectCareer={(rec) => setSelectedCareer(rec)} />
            ) : null}
            {activeTab === "roadmap" ? <RoadmapSubView /> : null}
            {activeTab === "skill_gaps" ? <SkillGapsSubView gaps={prioritySkillGaps} /> : null}
            {activeTab === "compare" ? <CompareSubView initialJobId={comparePreselectId} /> : null}
            {activeTab === "saved" ? <SavedSubView /> : null}
            {activeTab === "mentor" ? <CareerMentorSubView /> : null}
            {activeTab === "settings" ? <SettingsSubView onOpenAuth={() => setAuthOpen(true)} /> : null}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Modals */}
      <CareerReportModal
        rec={selectedCareer}
        onClose={() => setSelectedCareer(null)}
        onOpenCompare={(jobId) => {
          setComparePreselectId(jobId);
          setActiveTab("compare");
        }}
      />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
      <NavoraProModal isOpen={proOpen} onClose={() => setProOpen(false)} />
      <MobileTabBar />
    </div>
  );
}
