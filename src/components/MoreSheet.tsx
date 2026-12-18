import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, LazyMotion, m, useDragControls, useReducedMotion } from "motion/react";
import {
  Bookmark,
  BookOpen,
  FileText,
  GitCompare,
  Info,
  Layers,
  Library,
  MessageSquare,
  PlayCircle,
  Users,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { cn } from "../lib/utils";

const PROTECTED_SHEET_MESSAGES: Record<string, string> = {
  "/dashboard": "Log in to open your Career Dashboard and track your matches.",
  "/saved": "Log in to see your saved roles and reports.",
  "/compare": "Create an account to compare careers side by side.",
};

const PROTECTED_SHEET_MODES: Record<string, "signin" | "signup"> = {
  "/compare": "signup",
};

const sections = [
  {
    title: "Explore",
    items: [
      { to: "/dashboard", label: "Career dashboard", icon: BookOpen },
      { to: "/courses", label: "Courses & degrees", icon: BookOpen },
      { to: "/careers", label: "Career library", icon: Library },
      { to: "/skills", label: "Skills dashboard", icon: Layers },
      { to: "/compare", label: "Compare roles", icon: GitCompare },
      { to: "/saved", label: "Saved items", icon: Bookmark },
    ],
  },
  {
    title: "Guidance",
    items: [
      { to: "/how-it-works", label: "How It Works", icon: PlayCircle },
      { to: "/mentor", label: "Career mentor", icon: MessageSquare },
      { to: "/blog", label: "Expert blogs", icon: FileText },
      { to: "/about", label: "About NAVORA", icon: Info },
      { to: "/assessment?stage=parent", label: "For Parents", icon: Users },
    ],
  },
];

const loadDomMax = () => import("../lib/motionFeatures").then((mod) => mod.domMax);

export default function MoreSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { requireAuth } = useApp();
  const reduceMotion = useReducedMotion();
  const dragControls = useDragControls();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const nodes = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <LazyMotion features={loadDomMax} strict>
      <AnimatePresence>
        {open ? (
          <m.button
            key="scrim"
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
            className="fixed inset-0 z-50 bg-ink/40 lg:hidden"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <m.div
            key="sheet"
            ref={panelRef}
            id="more-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="More navigation"
            aria-hidden={!open}
            style={{ touchAction: "pan-y" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", bounce: 0.1, duration: 0.36 }
            }
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.55 }}
            dragMomentum={false}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 600) onCloseRef.current();
            }}
            className={cn(
              "fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] touch-pan-y overflow-y-auto overscroll-contain rounded-t-feature border-t border-line bg-paper p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-overlay lg:hidden",
              !open && "pointer-events-none",
            )}
          >
            <div
              onPointerDown={(event) => dragControls.start(event)}
              className="mx-auto -mt-1 mb-1 flex h-8 w-16 cursor-grab touch-none items-center justify-center active:cursor-grabbing"
              aria-hidden="true"
            >
              <div className="h-1 w-9 rounded-full bg-line-strong" />
            </div>
            <div className="flex items-center justify-between">
              <p className="eyebrow">More</p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="-m-2 flex h-11 w-11 touch-manipulation items-center justify-center rounded-control text-ink-mute transition-[transform,background-color,color] duration-150 ease-out hover:bg-mist hover:text-ink active:scale-[0.94] motion-reduce:active:scale-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            {sections.map((section) => (
              <div key={section.title} className="mt-4">
                <p className="eyebrow mb-1 text-ink-mute">{section.title}</p>
                <ul className="divide-y divide-line">
                  {section.items.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        onClick={(event) => {
                          const message = PROTECTED_SHEET_MESSAGES[item.to];
                          if (
                            message &&
                            !requireAuth({
                              initialMode: PROTECTED_SHEET_MODES[item.to] ?? "signin",
                              message,
                              action: { type: "navigate", to: item.to },
                            })
                          ) {
                            event.preventDefault();
                          }
                          onClose();
                        }}
                        className={({ isActive }) =>
                          cn(
                            "flex min-h-12 touch-manipulation items-center gap-3 text-[15px] transition-colors active:bg-mist",
                            isActive
                              ? "font-medium text-accent-strong"
                              : "text-ink-soft hover:text-ink",
                          )
                        }
                      >
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
