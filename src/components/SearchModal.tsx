import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Briefcase, Building2, Globe, GraduationCap, Search, X } from "lucide-react";
import { modalBackdropVariants, modalPanelVariants } from "../lib/motion";
import { formatSalary, normalise } from "../lib/utils";
import type { StudyCountry, University } from "../data/studyAbroad.js";
import type { QuestionBank } from "../types";
import { InteractiveButtonCard } from "./InteractiveCard";
import { SearchResultsSkeleton } from "./Skeletons";

interface SearchResultItem {
  id: string;
  type: "career" | "course" | "country" | "university";
  title: string;
  subtitle: string;
  to: string;
}

interface LoadedSearchData {
  countries: StudyCountry[];
  universities: University[];
  questionBank: QuestionBank;
}

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [data, setData] = useState<LoadedSearchData | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    let active = true;
    setQuery("");
    if (!data) {
      void Promise.all([
        import("../data/studyAbroad.js"),
        import("../services/questionBank"),
      ]).then(([sa, qb]) => {
        if (!active) return;
        setData({
          countries: sa.COUNTRIES,
          universities: sa.UNIVERSITIES,
          questionBank: qb.questionBank,
        });
      });
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      active = false;
      clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, data]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = normalise(query);
    const degreesCount = data?.questionBank.degrees.length ?? 12;
    const jobsCount = data?.questionBank.jobLibrary.length ?? 163;

    if (!q || !data) {
      return [
        {
          id: "quick-assessment",
          type: "course",
          title: "Career & Stream Assessment",
          subtitle: "Class 10, Class 12, Graduation & Parents",
          to: "/assessment",
        },
        {
          id: "quick-courses",
          type: "course",
          title: "Browse All Degrees & Courses",
          subtitle: `${degreesCount} degree pathways`,
          to: "/courses",
        },
        {
          id: "quick-careers",
          type: "career",
          title: "Explore Career Library",
          subtitle: `${jobsCount} mapped roles & salary ranges`,
          to: "/careers",
        },
        {
          id: "quick-abroad",
          type: "country",
          title: "Explore Global Studies",
          subtitle: "USA, UK, Germany, Canada, Australia & more",
          to: "/study-abroad",
        },
      ];
    }

    const items: SearchResultItem[] = [];

    for (const country of data.countries) {
      if (normalise(`${country.name} ${country.region}`).includes(q)) {
        items.push({
          id: `country-${country.id}`,
          type: "country",
          title: country.name,
          subtitle: `Study Abroad · ${country.postStudyDuration}`,
          to: `/study-abroad?country=${country.id}`,
        });
      }
      if (items.length >= 12) break;
    }

    for (const degree of data.questionBank.degrees) {
      for (const course of degree.courses) {
        if (normalise(`${degree.name} ${course.name}`).includes(q)) {
          items.push({
            id: `course-${degree.id}-${course.name}`,
            type: "course",
            title: course.name,
            subtitle: `${degree.name} · ${course.duration_years} years`,
            to: `/courses`,
          });
        }
        if (items.length >= 12) break;
      }
      if (items.length >= 12) break;
    }

    for (const job of data.questionBank.jobLibrary) {
      if (normalise(`${job.role} ${job.sector} ${job.spec_tags.join(" ")}`).includes(q)) {
        items.push({
          id: `job-${job.id}`,
          type: "career",
          title: job.role,
          subtitle: `${job.sector} · ${formatSalary(job.salary_lpa)}`,
          to: `/careers/${job.id}`,
        });
      }
      if (items.length >= 12) break;
    }

    for (const uni of data.universities) {
      if (normalise(`${uni.name} ${uni.city}`).includes(q)) {
        items.push({
          id: `uni-${uni.id}`,
          type: "university",
          title: uni.name,
          subtitle: `${uni.city}`,
          to: `/study-abroad/universities/${uni.id}`,
        });
      }
      if (items.length >= 14) break;
    }

    return items;
  }, [query, data]);

  const iconFor = (type: SearchResultItem["type"]) => {
    switch (type) {
      case "career":
        return Briefcase;
      case "course":
        return GraduationCap;
      case "country":
        return Globe;
      case "university":
        return Building2;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search NAVORA"
          variants={modalBackdropVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1729]/45 p-4 pt-16 sm:pt-24 backdrop-blur-xs"
        >
          <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
          <motion.div
            variants={modalPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#E2EAF5] bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#E3E9F2] px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-[#1466E8]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search careers, courses, countries, universities..."
                className="w-full bg-transparent text-[15px] sm:text-[16px] text-[#0B1729] placeholder:text-[#64748B] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#52627C] transition-[transform,background-color,color] duration-150 hover:bg-[#F5F7FA] hover:text-[#0B1729] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {query.trim().length > 0 && !data ? (
            <SearchResultsSkeleton />
          ) : results.length ? (
            <ul className="divide-y divide-[#F1F5F9]">
              {results.map((item) => {
                const Icon = iconFor(item.type);
                return (
                  <li key={item.id}>
                    <InteractiveButtonCard
                      type="button"
                      size="large"
                      onClick={() => {
                        onClose();
                        navigate(item.to);
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-[background-color,box-shadow] duration-200 hover:bg-[#F2F7FE]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FE] text-[#1466E8]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#0B1729]">
                            {item.title}
                          </p>
                          <p className="truncate text-xs text-[#52627C]">{item.subtitle}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                    </InteractiveButtonCard>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-[#0B1729]">No results for &ldquo;{query}&rdquo;</p>
              <p className="mt-1 text-xs text-[#52627C]">
                Try searching &ldquo;Data&rdquo;, &ldquo;B.Tech&rdquo;, &ldquo;Germany&rdquo;, or &ldquo;Design&rdquo;.
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
