import { Suspense, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { pageTransitionVariants } from "../lib/motion";
import { MobileTabBar } from "./MobileTabBar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { RouteSkeletonFallback } from "./Skeletons";
import {
  applyDocumentSeo,
  normalizePathname,
  resolveStaticRouteSeo,
} from "../lib/seo";

export function AppLayout() {
  const { pathname } = useLocation();
  const cleanPathname = normalizePathname(pathname);
  const routeSeo = resolveStaticRouteSeo(cleanPathname);
  const pageTitle = routeSeo.title;
  const [announcement, setAnnouncement] = useState("");
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const isDynamicDetail =
      cleanPathname.startsWith("/courses/") ||
      cleanPathname.startsWith("/careers/") ||
      cleanPathname.startsWith("/skills/") ||
      cleanPathname.startsWith("/study-abroad/universities/");
    if (!isDynamicDetail) {
      applyDocumentSeo(routeSeo);
    }
  }, [cleanPathname, routeSeo]);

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
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded-control bg-[#1466E8] px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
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
