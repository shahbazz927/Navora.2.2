import { lazy, Suspense, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { AppLayout } from "./components/AppLayout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LaunchSplash } from "./components/LaunchSplash";
import { RouteSkeletonFallback } from "./components/Skeletons";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Assessment = lazy(() => import("./pages/Assessment"));
const Blog = lazy(() => import("./pages/Blog"));
const CareerDetail = lazy(() => import("./pages/CareerDetail"));
const Careers = lazy(() => import("./pages/Careers"));
const Compare = lazy(() => import("./pages/Compare"));
const Courses = lazy(() => import("./pages/Courses"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const InfoPage = lazy(() => import("./pages/InfoPage"));
const Mentor = lazy(() => import("./pages/Mentor"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Privacy = lazy(() => import("./pages/Privacy"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const Results = lazy(() => import("./pages/Results"));
const Roadmap = lazy(() => import("./pages/Roadmap"));
const Saved = lazy(() => import("./pages/Saved"));
const Skills = lazy(() => import("./pages/Skills"));
const StudyAbroad = lazy(() => import("./pages/StudyAbroad"));
const Terms = lazy(() => import("./pages/Terms"));
const UniversityDetail = lazy(() => import("./pages/UniversityDetail"));

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      {showSplash && <LaunchSplash onComplete={() => setShowSplash(false)} />}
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
            <Route path="assessment" element={<Assessment />} />
            <Route path="results" element={<Results />} />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route path="courses" element={<Courses />} />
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
