import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Clock, Compass, Globe, Users } from "lucide-react";
import { Badge, LinkButton } from "../components/ui";
import { InteractiveCard, InteractiveLinkCard } from "../components/InteractiveCard";
import { APPLE_EASE, APPLE_SPRING, DURATIONS } from "../lib/motion";

interface GuideArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  takeaways: string[];
  body: string[];
  ctaLabel: string;
  ctaTo: string;
}

const ARTICLES: GuideArticle[] = [
  {
    id: "class-10-stream-choice",
    category: "Class 10",
    readTime: "4 min read",
    title: "How to Choose Between Science, Commerce, and Humanities After Class 10",
    summary:
      "Choosing a stream is not about picking the hardest option — it is about keeping high-fit degree doors open without burning out.",
    takeaways: [
      "Audit what subjects you enjoy solving when nobody is watching, not just last term's marks.",
      "Check mathematics requirements early: Economics, Finance, Computer Science, and Architecture depend on them.",
      "Keep at least two realistic backup degree tracks in mind before locking subject electives.",
    ],
    body: [
      "Every year, thousands of Class 10 students default to PCM or PCB simply because they scored well in board exams. Six months into Class 11, many discover that daily interest and aptitude matter far more than a single exam score.",
      "A practical way to evaluate streams is to look three years ahead: inspect the degree eligibility rules of courses you find genuinely interesting, then check which Class 11–12 subjects keep those options open.",
      "Parents and students can run NAVORA's Class 10 stream assessment together to compare aptitude signals with real degree pathways before school subject forms close.",
    ],
    ctaLabel: "Run Class 10 Assessment",
    ctaTo: "/assessment?stage=eleventh",
  },
  {
    id: "class-12-entrance-strategy",
    category: "Class 12",
    readTime: "5 min read",
    title: "Balancing Board Exams, Entrance Tests, and Backup Degrees in Class 12",
    summary:
      "A calm framework for building a 3-tier college shortlist so a single entrance exam day never defines your entire future.",
    takeaways: [
      "Split applications across Reach, Match, and Safe colleges with distinct admission routes.",
      "Track official exam registration windows on government and university portals directly.",
      "Evaluate degree curriculum and skill overlap, not just campus brand names.",
    ],
    body: [
      "High-stakes entrance seasons create tunnel vision. Focusing exclusively on one national exam often leaves students scrambling if cutoffs shift by a few percentiles.",
      "Build a balanced shortlist early: combine central entrance tests (such as JEE, CUET, CLAT, or NEET depending on your stream) with strong state universities and private institutions that match your budget.",
      "Use NAVORA's career and course tools to verify what jobs actually open up from each degree before paying multiple application fees.",
    ],
    ctaLabel: "Explore Courses & Degrees",
    ctaTo: "/courses",
  },
  {
    id: "study-abroad-roi",
    category: "Study Abroad",
    readTime: "6 min read",
    title: "Evaluating Total Cost, Scholarships, and Post-Study Work Rights Abroad",
    summary:
      "Look beyond tuition stickers: compare living expenses, part-time work rules, and post-study visas across USA, UK, Germany, Canada, and Australia.",
    takeaways: [
      "Public universities in Germany offer minimal tuition, though blocked account living funds (€11,904/yr) are mandatory.",
      "1-year Master's degrees in the UK reduce living costs compared to 2-year US programs.",
      "Always verify current post-study work visa duration on official government immigration portals.",
    ],
    body: [
      "Choosing a study destination solely on university ranking can lead to unexpected financial strain. Total annual cost depends heavily on city living expenses, program length, and whether part-time campus work covers day-to-day costs.",
      "Before shortlisting universities, check national scholarships such as Fulbright-Nehru (USA), Chevening and Commonwealth (UK), DAAD (Germany), and Australia Awards alongside university merit waivers.",
      "NAVORA's Study Abroad explorer compares verified annual INR estimates, tuition bands, and post-study routes side by side.",
    ],
    ctaLabel: "Open Global Studies",
    ctaTo: "/study-abroad",
  },
  {
    id: "parents-career-conversations",
    category: "For Parents",
    readTime: "4 min read",
    title: "How Parents Can Guide Career Decisions Without Creating Pressure",
    summary:
      "Practical questions parents and students can review together to turn anxious debates into structured, evidence-backed planning.",
    takeaways: [
      "Separate safety concerns (salary floor, job stability) from specific job titles.",
      "Review real skill requirements and 6-month learning roadmaps together.",
      "Encourage low-cost weekend projects to test interest before committing to expensive degrees.",
    ],
    body: [
      "Parents want stability and security for their children; students want work they find meaningful and motivating. Conflict usually arises when both sides talk about job titles instead of underlying criteria.",
      "When families look at transparent data together — salary ranges, required skills, entrance difficulty, and alternative backup routes — discussions naturally become calmer and more constructive.",
      "NAVORA includes a dedicated Parents assessment section tailored to Class 10, Class 12, college, and postgraduate transitions.",
    ],
    ctaLabel: "Open Parent Guidance",
    ctaTo: "/assessment?stage=parent",
  },
];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState<GuideArticle | null>(null);

  const categories = ["All", "Class 10", "Class 12", "Study Abroad", "For Parents"];

  const visibleArticles =
    selectedCategory === "All"
      ? ARTICLES
      : ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <AnimatePresence mode="wait">
      {activeArticle ? (
        <motion.div
          key={`article-${activeArticle.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: DURATIONS.page, ease: APPLE_EASE }}
          className="container-content py-10 sm:py-14"
        >
          <div className="mx-auto max-w-3xl">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52627C] transition-colors duration-150 hover:text-[#0B1729]"
            >
              <ArrowLeft className="h-4 w-4" /> All expert guides
            </button>

          <header className="mt-6 border-b border-[#E3E9F2] pb-6">
            <div className="flex items-center gap-3">
              <Badge tone="accent">{activeArticle.category}</Badge>
              <span className="inline-flex items-center gap-1 text-xs text-[#52627C]">
                <Clock className="h-3.5 w-3.5" />
                {activeArticle.readTime}
              </span>
            </div>
            <h1 className="mt-3 text-[28px] sm:text-[36px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#0B1729]">
              {activeArticle.title}
            </h1>
            <p className="mt-3 text-[16px] sm:text-[17px] font-normal leading-[1.6] text-[#52627C]">{activeArticle.summary}</p>
          </header>

          <div className="mt-6 rounded-2xl border border-[#D4E4FA] bg-[#F2F7FE] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1466E8]">
              Key takeaways
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#0B1729]">
              {activeArticle.takeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1466E8]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-4 text-base leading-7 text-[#2A3A55]">
            {activeArticle.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

            <div className="mt-10 flex flex-wrap gap-3 border-t border-[#E3E9F2] pt-6">
              <LinkButton to={activeArticle.ctaTo}>
                {activeArticle.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton to="/mentor" variant="secondary">
                Talk to Career Mentor
              </LinkButton>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="blog-list"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: DURATIONS.page, ease: APPLE_EASE }}
          className="container-content py-10 sm:py-14"
        >
          <header className="border-b border-[#E3E9F2] pb-8">
            <p className="eyebrow text-[#1466E8]">Expert Blogs &amp; Guides</p>
            <h1 className="mt-2 text-[34px] sm:text-[42px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
              Clear Guidance for Every Stage
            </h1>
            <p className="mt-3 max-w-2xl text-[16px] sm:text-[17px] font-normal leading-[1.6] text-[#52627C]">
              Structured, practical essays for Indian students and parents on streams, entrance tests,
              global admissions, and building real skills.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 active:scale-[0.97] ${
                      active
                        ? "text-white"
                        : "border border-[#E2EAF5] bg-white text-[#52627C] hover:text-[#0B1729]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="blog-category-pill"
                        transition={APPLE_SPRING}
                        className="absolute inset-0 rounded-full bg-[#1466E8]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </header>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visibleArticles.map((article) => (
              <InteractiveCard
                key={article.id}
                as="article"
                size="default"
                className="card-interactive flex flex-col justify-between rounded-[20px] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="accent">{article.category}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-[#52627C]">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 text-[20px] sm:text-[22px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#0B1729]">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#52627C]">{article.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E3E9F2] pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1466E8] transition-transform duration-150 hover:underline active:scale-[0.98]"
                  >
                    <BookOpen className="h-4 w-4" />
                    Read guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <Link
                    to={article.ctaTo}
                    className="text-xs font-medium text-[#52627C] transition-colors duration-150 hover:text-[#0B1729]"
                  >
                    {article.ctaLabel} →
                  </Link>
                </div>
              </InteractiveCard>
            ))}
          </div>

          <section className="mt-12 grid gap-4 rounded-[24px] border border-[#D4E4FA] bg-[#F2F7FE] p-6 sm:grid-cols-3 sm:p-8">
            <InteractiveLinkCard
              to="/assessment"
              size="compact"
              className="card-interactive group rounded-xl border-transparent bg-white p-4"
            >
              <Compass className="h-5 w-5 text-[#1466E8]" />
              <p className="mt-2.5 text-sm font-bold text-[#0B1729] group-hover:text-[#1466E8]">
                Career Assessment →
              </p>
              <p className="mt-1 text-xs text-[#52627C]">Explainable stage-based matching</p>
            </InteractiveLinkCard>
            <InteractiveLinkCard
              to="/study-abroad"
              size="compact"
              className="card-interactive group rounded-xl border-transparent bg-white p-4"
            >
              <Globe className="h-5 w-5 text-[#1466E8]" />
              <p className="mt-2.5 text-sm font-bold text-[#0B1729] group-hover:text-[#1466E8]">
                Study Abroad Guide →
              </p>
              <p className="mt-1 text-xs text-[#52627C]">Countries, budgets &amp; scholarships</p>
            </InteractiveLinkCard>
            <InteractiveLinkCard
              to="/mentor"
              size="compact"
              className="card-interactive group rounded-xl border-transparent bg-white p-4"
            >
              <Users className="h-5 w-5 text-[#1466E8]" />
              <p className="mt-2.5 text-sm font-bold text-[#0B1729] group-hover:text-[#1466E8]">
                Talk to Career Mentor →
              </p>
              <p className="mt-1 text-xs text-[#52627C]">Book a real human counsellor</p>
            </InteractiveLinkCard>
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
