import { Suspense, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { pageTransitionVariants } from "../lib/motion";
import { MobileTabBar } from "./MobileTabBar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { RouteSkeletonFallback } from "./Skeletons";

const CANONICAL_ORIGIN = "https://app.navoraedu.com";
const DEFAULT_DESCRIPTION =
  "A structured career assessment, explainable recommendations, and a personalised roadmap for students and parents.";

const titles: Record<string, string> = {
  "/": "Home",
  "/assessment": "Assessment",
  "/results": "Results",
  "/careers": "Careers",
  "/courses": "Courses",
  "/blog": "Blog",
  "/compare": "Compare roles",
  "/roadmap": "Roadmap",
  "/saved": "Saved roles",
  "/mentor": "Mentor",
  "/about": "About",
  "/privacy": "Privacy",
  "/terms": "Terms",
  "/study-abroad": "Study Abroad",
};

const descriptions: Record<string, string> = {
  "/": DEFAULT_DESCRIPTION,
  "/assessment":
    "Take NAVORA's stage-aware career assessment for Class 11, Class 12, graduation, recent graduates, or parents.",
  "/study-abroad":
    "Compare study-abroad destinations by cost, visa funds, post-study work routes and scholarships, with official-source links and as-of dates.",
  "/careers":
    "Explore career paths across 12 degree tracks with salary bands, readiness requirements, and priority skill gaps.",
  "/courses":
    "Compare undergraduate streams, courses, entrance exams, and degree structures across India.",
  "/compare":
    "Compare career roles side by side using salary bands, skill requirements, and academic stage fit.",
  "/mentor":
    "Speak with a NAVORA human career mentor or submit a career question for personal guidance.",
  "/blog":
    "Read calm, practical guides on stream choice, entrance exams, college ROI, and study-abroad planning.",
  "/about":
    "Learn why NAVORA was built to give Indian students and parents structured clarity over noisy career advice.",
  "/privacy":
    "Read how NAVORA handles student and parent data, third-party processors, under-18 consent, and deletion requests.",
  "/terms":
    "Read NAVORA's Terms of Use, educational guidance disclaimers, and human mentor call terms.",
};

function titleFor(pathname: string): string {
  if (pathname.startsWith("/careers/")) return "Career details";
  if (pathname.startsWith("/study-abroad/universities/")) return "University details";
  return titles[pathname] ?? "Page not found";
}

function descriptionFor(pathname: string): string {
  if (pathname.startsWith("/careers/")) {
    return "Explore role responsibilities, salary range, required skills, and readiness timeline on NAVORA.";
  }
  if (pathname.startsWith("/study-abroad/universities/")) {
    return "Inspect institution summary, tuition context, and official-source links on NAVORA.";
  }
  return descriptions[pathname] ?? DEFAULT_DESCRIPTION;
}

export function AppLayout() {
  const { pathname } = useLocation();
  const pageTitle = titleFor(pathname);
  const pageDescription = descriptionFor(pathname);
  const [announcement, setAnnouncement] = useState("");
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    document.title =
      pageTitle === "Home" ? "NAVORA — Navigate Your Future" : `${pageTitle} · NAVORA`;
  }, [pageTitle]);

  useEffect(() => {
    const href = `${CANONICAL_ORIGIN}${pathname === "/" ? "" : pathname}`;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = href;
  }, [pathname]);

  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = pageDescription;
  }, [pageDescription]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
    setAnnouncement(pageTitle);
  }, [pathname, pageTitle]);

  return (
    <div className="flex min-h-screen flex-col pb-[calc(3.75rem+env(safe-area-inset-bottom))] lg:pb-0">
      <a
        href="#main"
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded-control bg-ink px-4 py-2 text-sm font-medium text-paper transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
      <SiteHeader />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1">
        <Suspense fallback={<RouteSkeletonFallback insideLayout />}>
          <motion.div
            key={pathname}
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
          >
            <Outlet />
          </motion.div>
        </Suspense>
      </main>
      <SiteFooter />
      <MobileTabBar />
    </div>
  );
}
