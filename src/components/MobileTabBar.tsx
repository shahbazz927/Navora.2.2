import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { GraduationCap, Home, Menu, Route, Target } from "lucide-react";
import { useApp } from "../context/AppContext";
import { APPLE_EASE } from "../lib/motion";
import { cn } from "../lib/utils";

const MoreSheet = lazy(() => import("./MoreSheet"));

const preloadMoreSheet = () => {
  void import("./MoreSheet");
  void import("../lib/motionFeatures");
};

const primary = [
  { to: "/", label: "Home", end: true, icon: Home },
  { to: "/study-abroad", label: "Study Abroad", icon: GraduationCap },
  { to: "/results", label: "Results", icon: Target },
  { to: "/roadmap", label: "Roadmap", icon: Route },
];

const itemClass =
  "relative flex min-h-14 touch-manipulation flex-col items-center justify-center gap-0.5 whitespace-nowrap text-[10.5px] leading-none tracking-[0.01em] transition-[transform,color,background-color] duration-150 ease-out active:scale-[0.94] motion-reduce:active:scale-100";

export function MobileTabBar() {
  const { requireAuth } = useApp();
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    const handleOpenMore = () => {
      preloadMoreSheet();
      setHasOpened(true);
      setOpen(true);
    };
    window.addEventListener("nav-open-more", handleOpenMore);
    return () => window.removeEventListener("nav-open-more", handleOpenMore);
  }, []);

  return (
    <>
      {hasOpened ? (
        <Suspense fallback={null}>
          <MoreSheet open={open} onClose={close} />
        </Suspense>
      ) : null}

      <nav
        className="chrome-surface fixed inset-x-0 bottom-0 z-40 border-t border-line pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] lg:hidden"
        aria-label="Mobile"
      >
        <ul className="grid grid-cols-5 pb-[env(safe-area-inset-bottom)]">
          {primary.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                onClick={(event) => {
                  if (
                    item.to === "/roadmap" &&
                    !requireAuth({
                      initialMode: "signin",
                      message: "Log in to open your personalized 6-month roadmap.",
                      action: { type: "navigate", to: "/roadmap" },
                    })
                  ) {
                    event.preventDefault();
                  }
                }}
                className={({ isActive }) =>
                  cn(
                    itemClass,
                    isActive
                      ? "font-medium text-accent-strong"
                      : "text-ink-mute hover:text-ink",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="mobile-tab-indicator"
                        transition={{ duration: 0.22, ease: APPLE_EASE }}
                        className="absolute inset-x-5 top-0 h-0.5 rounded-full bg-accent"
                      />
                    )}
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                    {item.label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
          <li>
            <button
              ref={triggerRef}
              type="button"
              onPointerDown={preloadMoreSheet}
              onPointerEnter={preloadMoreSheet}
              onClick={() => {
                setHasOpened(true);
                setOpen(true);
              }}
              aria-expanded={open}
              aria-haspopup="dialog"
              aria-controls="more-navigation"
              className={cn(itemClass, "w-full", "text-ink-mute hover:text-ink")}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
              More
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
