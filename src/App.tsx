import { Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { AppLayout } from "./components/AppLayout";
import { AuthModal } from "./components/AuthModal";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LaunchSplash } from "./components/LaunchSplash";
import { useApp } from "./context/AppContext";
import { RouteSkeletonFallback } from "./components/Skeletons";
import { lazyWithRetry } from "./lib/lazyWithRetry";
import Home from "./pages/Home";

const About = lazyWithRetry(() => import("./pages/About"));
const Assessment = lazyWithRetry(() => import("./pages/Assessment"));
const Blog = lazyWithRetry(() => import("./pages/Blog"));
const CareerDetail = lazyWithRetry(() => import("./pages/CareerDetail"));
const Careers = lazyWithRetry(() => import("./pages/Careers"));
const Compare = lazyWithRetry(() => import("./pages/Compare"));
const CourseDetail = lazyWithRetry(() => import("./pages/CourseDetail"));
const Courses = lazyWithRetry(() => import("./pages/Courses"));
const Dashboard = lazyWithRetry(() => import("./pages/Dashboard"));
const Faq = lazyWithRetry(() => import("./pages/Faq"));
const HowItWorks = lazyWithRetry(() => import("./pages/HowItWorks"));
const InfoPage = lazyWithRetry(() => import("./pages/InfoPage"));
const Mentor = lazyWithRetry(() => import("./pages/Mentor"));
const NotFound = lazyWithRetry(() => import("./pages/NotFound"));
const Privacy = lazyWithRetry(() => import("./pages/Privacy"));
const Results = lazyWithRetry(() => import("./pages/Results"));
const Roadmap = lazyWithRetry(() => import("./pages/Roadmap"));
const Saved = lazyWithRetry(() => import("./pages/Saved"));
const Skills = lazyWithRetry(() => import("./pages/Skills"));
const StudyAbroad = lazyWithRetry(() => import("./pages/StudyAbroad"));
const Terms = lazyWithRetry(() => import("./pages/Terms"));
const UniversityDetail = lazyWithRetry(() => import("./pages/UniversityDetail"));

function GlobalAuthModal() {
  const {
    authModalOpen,
    authModalMessage,
    authModalDefaultMode,
    closeAuthModal,
    completeAuthModal,
  } = useApp();
  return (
    <AuthModal
      isOpen={authModalOpen}
      onClose={closeAuthModal}
      onAuthenticated={completeAuthModal}
      initialMode={authModalDefaultMode}
      contextMessage={authModalMessage}
    />
  );
}

function AuthResumeToast() {
  const { authResumeToast, clearAuthResumeToast } = useApp();

  useEffect(() => {
    if (!authResumeToast) return;
    const timeout = window.setTimeout(clearAuthResumeToast, 4200);
    return () => window.clearTimeout(timeout);
  }, [authResumeToast, clearAuthResumeToast]);

  return (
    <AnimatePresence>
      {authResumeToast ? (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          role="status"
          aria-live="polite"
          className="fixed inset-x-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-[60] mx-auto flex max-w-md items-center gap-2 rounded-2xl border border-[#DCE6F5] bg-white px-4 py-3 text-sm font-medium text-[#0B1729] shadow-[0_18px_48px_-16px_rgba(11,23,41,0.22)] lg:bottom-6"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1466E8]" aria-hidden="true" />
          <span>{authResumeToast}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      {showSplash && <LaunchSplash onComplete={() => setShowSplash(false)} />}
      <GlobalAuthModal />
      <AuthResumeToast />
      <Suspense fallback={<RouteSkeletonFallback />}>
        <Routes>
          <Route
            path="dashboard"
            element={
              <ProtectedRoute areaLabel="your Career Dashboard">
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="how-it-works" element={<HowItWorks />} />
            <Route path="assessment" element={<Assessment />} />
            <Route path="results" element={<Results />} />
            <Route path="courses" element={<Courses />} />
            <Route path="courses/:degreeSlug" element={<CourseDetail />} />
            <Route path="career" element={<Navigate to="/careers" replace />} />
            <Route path="careers" element={<Careers />} />
            <Route path="careers/:jobId" element={<CareerDetail />} />
            <Route path="skills" element={<Skills />} />
            <Route path="skills/:skillId" element={<Skills />} />
            <Route path="compare" element={<Compare />} />
            <Route
              path="roadmap"
              element={
                <ProtectedRoute areaLabel="your Personalized Roadmap">
                  <Roadmap />
                </ProtectedRoute>
              }
            />
            <Route
              path="saved"
              element={
                <ProtectedRoute areaLabel="your Saved Reports & Roles">
                  <Saved />
                </ProtectedRoute>
              }
            />
            <Route path="mentor" element={<Mentor />} />
            <Route path="blog" element={<Blog />} />
            <Route path="about" element={<About />} />
            <Route path="faq" element={<Faq />} />
            <Route path="disclaimer" element={<InfoPage />} />
            <Route path="contact" element={<InfoPage />} />
            <Route path="methodology" element={<InfoPage />} />
            <Route path="sources" element={<InfoPage />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="study-abroad" element={<StudyAbroad />} />
            <Route path="study-abroad/universities/:universityId" element={<UniversityDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </MotionConfig>
  );
}
