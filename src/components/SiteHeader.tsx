import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  ChevronDown,
  Compass,
  GitCompare,
  GraduationCap,
  Layers,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Users,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { drawerRightVariants, dropdownVariants, modalBackdropVariants } from "../lib/motion";
import { cn } from "../lib/utils";
import { ModalSuspenseSkeleton } from "./Skeletons";

const SearchModal = lazy(() =>
  import("./SearchModal").then((mod) => ({ default: mod.SearchModal })),
);

const resourceItems = [
  {
    to: "/dashboard",
    label: "Career Dashboard",
    description: "Matches, roadmap progress & skill gaps",
    icon: Compass,
  },
  {
    to: "/assessment",
    label: "Career Assessment",
    description: "Stage-based psychometric & stream check",
    icon: Compass,
  },
  {
    to: "/roadmap",
    label: "6-Month Roadmap",
    description: "Month-by-month skills & project plan",
    icon: GraduationCap,
  },
  {
    to: "/skills",
    label: "Skills Dashboard",
    description: "Evidence, gaps & practical next steps",
    icon: Layers,
  },
  {
    to: "/mentor",
    label: "Career Mentor",
    description: "1-on-1 guidance from real human counsellors",
    icon: MessageSquare,
  },
  {
    to: "/study-abroad?scholarships=true",
    label: "Scholarships & Aid",
    description: "Verified global fellowships & waivers",
    icon: Award,
  },
  {
    to: "/blog",
    label: "Expert Blogs",
    description: "Guides for Class 10, 12, college & parents",
    icon: BookOpen,
  },
  {
    to: "/compare",
    label: "Compare Roles",
    description: "Side-by-side salary & skill signals",
    icon: GitCompare,
  },
  {
    to: "/saved",
    label: "Saved Roles",
    description: "Your shortlisted career paths",
    icon: Bookmark,
  },
];

const PROTECTED_NAV_MESSAGES: Record<string, string> = {
  "/dashboard": "Log in to open your Career Dashboard and track your matches.",
  "/roadmap": "Log in to open your personalized 6-month roadmap.",
  "/saved": "Log in to see your saved roles and reports.",
  "/compare": "Create an account to compare careers side by side.",
};

const PROTECTED_NAV_MODES: Record<string, "signin" | "signup"> = {
  "/compare": "signup",
};

export function SiteHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { latest, requireAuth, user, signOut } = useApp();
  const isHome = pathname === "/";
  const displayName = user.name?.trim() || user.email?.split("@")[0] || "Account";
  const firstName = displayName.split(/\s+/)[0] || "Account";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "U";
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const handleSignOut = async () => {
    setProfileOpen(false);
    setMobileMenuOpen(false);
    await signOut();
    navigate("/");
  };

  const goToResource = (to: string) => {
    const message = PROTECTED_NAV_MESSAGES[to];
    if (
      message &&
      !requireAuth({
        initialMode: PROTECTED_NAV_MODES[to] ?? "signin",
        message,
        action: { type: "navigate", to },
      })
    ) {
      return;
    }
    navigate(to);
  };

  const [scrolled, setScrolled] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMounted, setSearchMounted] = useState(false);

  const openSearch = () => {
    setSearchMounted(true);
    setSearchOpen(true);
  };

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!resourcesOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setResourcesOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setResourcesOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [resourcesOpen]);

  useEffect(() => {
    if (!profileOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [profileOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", handleKey);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "z-40 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,box-shadow] duration-200 ease-out",
          isHome
            ? scrolled
              ? "fixed inset-x-0 top-0 border-b border-[#D6E6FB]/80 bg-[#E6F1FE]/80 backdrop-blur-xl backdrop-saturate-150 shadow-[0_1px_12px_-4px_rgba(11,23,41,0.06)]"
              : "absolute inset-x-0 top-0 bg-transparent"
            : "sticky top-0 border-b border-[#E3E9F2]/80 bg-white/85 backdrop-blur-xl backdrop-saturate-150",
        )}
      >
        <div className="container-content flex h-[68px] sm:h-[74px] items-center justify-between gap-4">
          {/* Brand Logo */}
          <NavLink
            to="/"
            className="group flex items-center gap-2.5 transition-transform active:scale-[0.98]"
            aria-label="NAVORA Home"
          >
            <img
              src="/images/navora-logo.png"
              alt="NAVORA logo"
              width={32}
              height={36}
              className="h-8 w-auto object-contain sm:h-9"
            />
            <span className="text-[20px] sm:text-[21px] font-bold tracking-[0.04em] text-[#0B1729]">
              NAVORA
            </span>
          </NavLink>

          {/* Center Desktop Navigation */}
          <nav className="hidden items-center gap-6 xl:gap-7 lg:flex" aria-label="Primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  "relative whitespace-nowrap shrink-0 py-1 text-[15px] font-medium tracking-[-0.007em] transition-colors duration-150",
                  isActive
                    ? "font-semibold text-[#1466E8] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#1466E8]"
                    : "text-[#1E2F4D] hover:text-[#1466E8]",
                )
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/how-it-works"
              className={({ isActive }) =>
                cn(
                  "relative whitespace-nowrap shrink-0 py-1 text-[15px] font-medium tracking-[-0.007em] transition-colors duration-150",
                  isActive
                    ? "font-semibold text-[#1466E8] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#1466E8]"
                    : "text-[#1E2F4D] hover:text-[#1466E8]",
                )
              }
            >
              How It Works
            </NavLink>

            <NavLink
              to="/courses"
              className={({ isActive }) =>
                cn(
                  "relative whitespace-nowrap shrink-0 py-1 text-[15px] font-medium tracking-[-0.007em] transition-colors duration-150",
                  isActive
                    ? "font-semibold text-[#1466E8] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#1466E8]"
                    : "text-[#1E2F4D] hover:text-[#1466E8]",
                )
              }
            >
              Courses
            </NavLink>

            <NavLink
              to="/careers"
              className={({ isActive }) =>
                cn(
                  "relative whitespace-nowrap shrink-0 py-1 text-[15px] font-medium tracking-[-0.007em] transition-colors duration-150",
                  isActive
                    ? "font-semibold text-[#1466E8] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#1466E8]"
                    : "text-[#1E2F4D] hover:text-[#1466E8]",
                )
              }
            >
              Career
            </NavLink>

            <NavLink
              to="/study-abroad"
              className={({ isActive }) =>
                cn(
                  "relative whitespace-nowrap shrink-0 py-1 text-[15px] font-medium tracking-[-0.007em] transition-colors duration-150",
                  isActive
                    ? "font-semibold text-[#1466E8] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#1466E8]"
                    : "text-[#1E2F4D] hover:text-[#1466E8]",
                )
              }
            >
              Study Abroad
            </NavLink>

            {/* Resources Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setResourcesOpen((prev) => !prev)}
                aria-expanded={resourcesOpen}
                aria-haspopup="menu"
                className={cn(
                  "inline-flex whitespace-nowrap shrink-0 items-center gap-1 py-1 text-[15px] font-medium tracking-[-0.007em] transition-colors duration-150",
                  resourcesOpen ? "text-[#1466E8]" : "text-[#1E2F4D] hover:text-[#1466E8]",
                )}
              >
                <span>Resources</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-150",
                    resourcesOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {resourcesOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Resources menu"
                    variants={dropdownVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2 origin-top rounded-2xl border border-[#DCE6F5] bg-white/95 p-2 shadow-[0_20px_48px_-12px_rgba(11,23,41,0.18)] backdrop-blur-xl"
                  >
                    {latest && (
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setResourcesOpen(false);
                          navigate("/results");
                        }}
                        className="group mb-1 flex w-full items-center justify-between rounded-xl bg-[#EEF5FD] px-3 py-2.5 text-left text-[13px] font-semibold text-[#1466E8] transition-colors duration-150 hover:bg-[#E1EDFC] active:scale-[0.99]"
                      >
                        <span>View My Latest Assessment Result</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </button>
                    )}
                    {resourceItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.to}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setResourcesOpen(false);
                            goToResource(item.to);
                          }}
                          className="group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 hover:bg-[#F5F8FE] active:scale-[0.99]"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FE] text-[#1466E8] transition-transform duration-150 group-hover:scale-105">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-[14px] font-semibold text-[#0B1729]">
                              {item.label}
                            </span>
                            <span className="block text-[12px] font-normal text-[#52627C]">{item.description}</span>
                          </span>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                cn(
                  "relative whitespace-nowrap shrink-0 py-1 text-[15px] font-medium tracking-[-0.007em] transition-colors duration-150",
                  isActive
                    ? "font-semibold text-[#1466E8] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-[#1466E8]"
                    : "text-[#1E2F4D] hover:text-[#1466E8]",
                )
              }
            >
              About
            </NavLink>
          </nav>

          {/* Right CTA / Search / Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search NAVORA"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-[#1E2F4D] transition-[transform,background-color,color] duration-150 hover:bg-white/70 hover:text-[#1466E8] active:scale-95 lg:inline-flex"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            {user.isGuest ? (
              <NavLink
                to="/assessment"
                className="group hidden items-center gap-1.5 rounded-full bg-[#1466E8] px-5 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[0_6px_18px_-4px_rgba(20,102,232,0.4)] transition-[transform,background-color,box-shadow] duration-[160ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1054C4] hover:shadow-[0_10px_22px_-6px_rgba(16,84,196,0.48)] active:scale-[0.97] lg:inline-flex"
              >
                <span>Get Started</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
              </NavLink>
            ) : (
              <div className="relative hidden lg:block" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  aria-label={`Account menu for ${displayName}`}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3 text-[14px] font-semibold tracking-[-0.01em] transition-[background-color,border-color,box-shadow] duration-150 active:scale-[0.98]",
                    profileOpen
                      ? "border-[#1466E8]/40 bg-white text-[#0B1729] shadow-[0_6px_18px_-8px_rgba(20,102,232,0.45)]"
                      : "border-[#D6E6FB] bg-white/80 text-[#0B1729] hover:border-[#1466E8]/35 hover:bg-white",
                  )}
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1466E8] text-[12px] font-bold text-white">
                    {initials}
                  </span>
                  <span className="max-w-[110px] truncate">{firstName}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-[#52627C] transition-transform duration-150",
                      profileOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      role="menu"
                      aria-label="Account menu"
                      variants={dropdownVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="absolute right-0 top-full z-50 mt-3 w-64 origin-top-right rounded-2xl border border-[#DCE6F5] bg-white/95 p-2 shadow-[0_20px_48px_-12px_rgba(11,23,41,0.18)] backdrop-blur-xl"
                    >
                      <div className="mb-1 border-b border-[#EEF2F8] px-3 pb-3 pt-2">
                        <p className="truncate text-[14px] font-semibold text-[#0B1729]">{displayName}</p>
                        {user.email ? (
                          <p className="truncate text-[12px] text-[#52627C]">{user.email}</p>
                        ) : null}
                      </div>
                      {[
                        { to: "/dashboard", label: "Career Dashboard", icon: Compass },
                        { to: "/roadmap", label: "6-Month Roadmap", icon: GraduationCap },
                        { to: "/saved", label: "Saved Roles & Reports", icon: Bookmark },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.to}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setProfileOpen(false);
                              navigate(item.to);
                            }}
                            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium text-[#1E2F4D] transition-colors duration-150 hover:bg-[#F5F8FE] hover:text-[#1466E8] active:scale-[0.99]"
                          >
                            <Icon className="h-4 w-4 text-[#1466E8]" aria-hidden="true" />
                            {item.label}
                          </button>
                        );
                      })}
                      <div className="my-1 border-t border-[#EEF2F8]" />
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => void handleSignOut()}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium text-[#B42318] transition-colors duration-150 hover:bg-[#FEF3F2] active:scale-[0.99]"
                      >
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Mobile Hamburger Button (matches mobile reference) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="hidden h-10 w-10 items-center justify-center rounded-[12px] border border-white/70 bg-white/75 text-[#0B1729] shadow-xs backdrop-blur-sm transition hover:bg-white active:scale-95"
            >
              <Menu className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Featured Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 lg:hidden"
          >
            <motion.div
              variants={modalBackdropVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed inset-0 bg-[#0B1729]/45 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              variants={drawerRightVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed inset-y-0 right-0 z-10 flex w-[86%] max-w-sm flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E3E9F2] px-5 py-4">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/navora-logo.png"
                    alt="NAVORA"
                    className="h-7 w-auto object-contain"
                  />
                  <span className="text-lg font-bold tracking-[0.04em] text-[#0B1729]">NAVORA</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7FA] text-[#0B1729] transition-[transform,background-color] duration-150 hover:bg-[#E8EEF6] active:scale-95"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4">
                {!user.isGuest ? (
                  <div className="mb-3 rounded-2xl border border-[#DCE6F5] bg-[#F7FAFF] p-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1466E8] text-sm font-bold text-white">
                        {initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#0B1729]">{displayName}</p>
                        {user.email ? (
                          <p className="truncate text-xs text-[#52627C]">{user.email}</p>
                        ) : null}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleSignOut()}
                      className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F1D5D2] bg-white px-3 py-2 text-xs font-semibold text-[#B42318] transition-colors hover:bg-[#FEF3F2] active:scale-[0.99]"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      Sign out
                    </button>
                  </div>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSearch();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl border border-[#DCE6F5] bg-[#F7FAFF] px-3.5 py-2.5 text-sm text-[#52627C] transition-colors hover:border-[#1466E8]/35 active:scale-[0.99]"
                >
                  <Search className="h-4 w-4 text-[#1466E8]" />
                  <span>Search careers, courses, countries...</span>
                </button>

                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                  Explore
                </p>
                <nav className="mt-2 divide-y divide-[#F1F5F9]" aria-label="Mobile navigation links">
                  {[
                    { to: "/", label: "Home" },
                    { to: "/how-it-works", label: "How It Works" },
                    { to: "/courses", label: "Courses & Degrees" },
                    { to: "/careers", label: "Career Library" },
                    { to: "/study-abroad", label: "Study Abroad" },
                    { to: "/assessment?stage=parent", label: "For Parents" },
                    { to: "/about", label: "About NAVORA" },
                  ].map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === "/"}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center justify-between py-3 text-[15px] font-medium transition-colors active:bg-[#F5F8FE]",
                          isActive ? "font-semibold text-[#1466E8]" : "text-[#0B1729]",
                        )
                      }
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-4 w-4 text-[#94A3B8]" />
                    </NavLink>
                  ))}
                </nav>

                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                  Tools &amp; Resources
                </p>
                <div className="mt-2 grid grid-cols-1 gap-1.5">
                  {latest && (
                    <NavLink
                      to="/results"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl bg-[#EEF5FD] px-3 py-2.5 text-sm font-semibold text-[#1466E8] transition-colors hover:bg-[#E1EDFC]"
                    >
                      <Users className="h-4 w-4" />
                      <span>My Latest Result</span>
                    </NavLink>
                  )}
                  {resourceItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={(event) => {
                          setMobileMenuOpen(false);
                          const message = PROTECTED_NAV_MESSAGES[item.to];
                          if (
                            message &&
                            !requireAuth({
                              initialMode: PROTECTED_NAV_MODES[item.to] ?? "signin",
                              message,
                              action: { type: "navigate", to: item.to },
                            })
                          ) {
                            event.preventDefault();
                          }
                        }}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#2A3A55] transition-colors hover:bg-[#F5F8FE] active:bg-[#EEF5FD]"
                      >
                        <Icon className="h-4 w-4 text-[#1466E8]" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#E3E9F2] p-5">
                <NavLink
                  to={user.isGuest ? "/assessment" : "/dashboard"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1466E8] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-[transform,background-color] duration-150 hover:bg-[#1054C4] active:scale-[0.98]"
                >
                  <span>{user.isGuest ? "Get Started Free" : "Open Dashboard"}</span>
                  <ArrowRight className="h-4 w-4" />
                </NavLink>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {searchMounted ? (
        <Suspense fallback={searchOpen ? <ModalSuspenseSkeleton /> : null}>
          <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      ) : null}
    </>
  );
}
