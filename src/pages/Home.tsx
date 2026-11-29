import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Check,
  Compass,
  FileText,
  Gift,
  Globe,
  GraduationCap,
  Landmark,
  MessageSquare,
  Plane,
  Play,
  Trophy,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { GlobalStudiesShowcase } from "../components/GlobalStudiesShowcase";
import { useApp } from "../context/AppContext";
import {
  AppleCardReveal,
  AppleHeading,
  AppleLetterReveal,
  AppleParagraph,
  AppleSectionReveal,
  AppleStaggerGroup,
  AppleStaggerItem,
} from "../components/AppleTextReveal";
import { APPLE_EASE } from "../lib/motion";
import { InteractiveCard, InteractiveLinkCard } from "../components/InteractiveCard";
import { ModalSuspenseSkeleton } from "../components/Skeletons";

const AIChatModal = lazy(() =>
  import("../components/AIChatModal").then((mod) => ({ default: mod.AIChatModal })),
);
const MentorBookingModal = lazy(() =>
  import("../components/MentorBookingModal").then((mod) => ({ default: mod.MentorBookingModal })),
);
const WatchVideoModal = lazy(() =>
  import("../components/WatchVideoModal").then((mod) => ({ default: mod.WatchVideoModal })),
);

const HERO_STUDENTS_IMAGE = "/src/assets/images/hero_students_duo_1795461271992.jpg";
const GRADUATION_CAP_3D_IMAGE = "/src/assets/images/graduation_cap_3d_1795459951175.jpg";
const BLUE_GLOBE_CTA_IMAGE = "/src/assets/images/blue_globe_cta_1795459951127.jpg";

interface JourneyCard {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: typeof GraduationCap;
}

const studentJourneys: JourneyCard[] = [
  {
    id: "class-10",
    title: "Class 10",
    description: "Explore streams & career options",
    href: "/assessment?stage=eleventh",
    icon: GraduationCap,
  },
  {
    id: "class-12",
    title: "Class 12",
    description: "Find courses & entrance exams",
    href: "/assessment?stage=twelfth",
    icon: Trophy,
  },
  {
    id: "graduation",
    title: "Graduation",
    description: "Explore higher study routes",
    href: "/assessment?stage=graduation",
    icon: Briefcase,
  },
  {
    id: "study-abroad",
    title: "Study Abroad",
    description: "Dream. Apply. Go Global.",
    href: "/study-abroad",
    icon: Globe,
  },
  {
    id: "for-parents",
    title: "For Parents",
    description: "Get expert guidance",
    href: "/assessment?stage=parent",
    icon: Users,
  },
];

const parentJourneys: JourneyCard[] = [
  {
    id: "parent-class-10",
    title: "Class 10 Support",
    description: "Choose the right stream together",
    href: "/assessment?stage=parent",
    icon: GraduationCap,
  },
  {
    id: "parent-class-12",
    title: "Class 12 Support",
    description: "Compare degrees & entrance tests",
    href: "/assessment?stage=parent",
    icon: Trophy,
  },
  {
    id: "parent-college",
    title: "College & Career",
    description: "Support realistic career choices",
    href: "/assessment?stage=parent",
    icon: Briefcase,
  },
  {
    id: "parent-abroad",
    title: "Global Planning",
    description: "Check costs, safety & scholarships",
    href: "/study-abroad",
    icon: Globe,
  },
  {
    id: "parent-mentor",
    title: "Talk to Career Mentor",
    description: "Get calm answers to parent doubts",
    href: "/mentor",
    icon: Users,
  },
];

const whyFeatures = [
  {
    title: "Personalized Career Roadmap",
    href: "/roadmap",
    icon: Compass,
  },
  {
    title: "Human Career Mentor",
    href: "/mentor",
    icon: MessageSquare,
  },
  {
    title: "Top Courses & Universities",
    href: "/study-abroad?view=universities",
    icon: Landmark,
  },
  {
    title: "Scholarships & Financial Aid",
    href: "/study-abroad?scholarships=true",
    icon: Gift,
  },
  {
    title: "Job Opportunities",
    href: "/careers",
    icon: Briefcase,
  },
  {
    title: "Skills & Learning",
    href: "/courses",
    icon: Zap,
  },
  {
    title: "Study Abroad Guide",
    href: "/study-abroad",
    icon: Plane,
  },
  {
    title: "Expert Blogs",
    href: "/blog",
    icon: FileText,
  },
];

const globalCountries = [
  {
    id: "usa",
    name: "USA",
    summary: "Top STEM & research hubs • Up to 36-mo OPT",
    image: "/images/study-abroad/dest-usa.jpg",
    alt: "Statue of Liberty and New York skyline in the United States",
  },
  {
    id: "uk",
    name: "UK",
    summary: "1-yr Master’s degrees • 2-yr Graduate Route",
    image: "/src/assets/images/uk_big_ben_1795459952571.jpg",
    alt: "Big Ben Elizabeth Tower and Parliament in the United Kingdom",
  },
  {
    id: "germany",
    name: "Germany",
    summary: "Low/no public tuition • 18-mo job-seeker visa",
    image: "/src/assets/images/germany_brandenburg_1795459952270.jpg",
    alt: "Brandenburg Gate in Berlin, Germany",
  },
  {
    id: "canada",
    name: "Canada",
    summary: "Co-op programmes • Up to 3-yr PGWP route",
    image: "/src/assets/images/canada_cn_tower_1795459952879.jpg",
    alt: "CN Tower and Toronto skyline in Canada",
  },
  {
    id: "australia",
    name: "Australia",
    summary: "World-ranked campuses • Post-study work visa",
    image: "/images/study-abroad/dest-australia.jpg",
    alt: "Sydney Opera House in Australia",
  },
];

const campusCommunity = [
  { name: "IIT", sub: "" },
  { name: "NIT", sub: "" },
  { name: "SRM", sub: "UNIVERSITY" },
  { name: "BITS Pilani", sub: "" },
  { name: "Manipal", sub: "ACADEMY" },
  { name: "VIT", sub: "Vellore Institute of Technology" },
];

function BlueCheckBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#1E314F]">
      <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#1466E8] text-white">
        <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
      </span>
      <span>{label}</span>
    </span>
  );
}

export default function Home() {
  const { aiMessagesRemaining } = useApp();
  const [audienceTab, setAudienceTab] = useState<"students" | "parents">("students");
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoMounted, setVideoMounted] = useState(false);
  const [mobileFeaturesOpen, setMobileFeaturesOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiChatMounted, setAiChatMounted] = useState(false);
  const [mentorBookingOpen, setMentorBookingOpen] = useState(false);
  const [mentorBookingMounted, setMentorBookingMounted] = useState(false);

  const openVideo = () => {
    setVideoMounted(true);
    setVideoOpen(true);
  };
  const openAiChat = () => {
    setAiChatMounted(true);
    setAiChatOpen(true);
  };
  const openMentorBooking = () => {
    setMentorBookingMounted(true);
    setMentorBookingOpen(true);
  };

  const activeJourneys = audienceTab === "students" ? studentJourneys : parentJourneys;

  return (
    <div className="bg-white text-[#0B1729] selection:bg-[#DCEBFE] selection:text-[#0B1729] overflow-x-hidden antialiased">
      {/* =====================================================================
          SECTION 1: HERO (Desktop & Mobile Exact Composition)
          ===================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#CCE2FD] via-[#E2EFFD] to-[#FFFFFF] pt-[74px]">
        {/* Subtle decorative curved arc on the right sky */}
        <svg
          className="pointer-events-none absolute right-[-120px] top-[18px] h-[540px] w-[720px] text-[#7EB3F7]/40 lg:right-[-40px] lg:top-[10px]"
          viewBox="0 0 720 540"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 110 520 C 100 220, 320 40, 680 35"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="485" cy="60" r="3" fill="currentColor" opacity="0.5" />
        </svg>

        {/* Subtle airplane ascending top-right (Desktop) */}
        <img
          src="/images/study-abroad/airplane-banner.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-[4%] top-[78px] z-10 hidden w-24 select-none opacity-85 mix-blend-multiply lg:block"
        />

        {/* Desktop & Tablet Hero Container */}
        <div className="container-content relative">
          {/* DESKTOP HERO (lg+) */}
          <div className="hidden lg:grid lg:min-h-[480px] lg:grid-cols-12 lg:items-center lg:pb-12 lg:pt-6">
            {/* Hero Student Photography positioned right & blended seamlessly */}
            <div
              className="pointer-events-none absolute bottom-0 right-[-2%] top-0 w-[68%] select-none overflow-hidden xl:w-[64%]"
              style={{
                maskImage: "linear-gradient(to right, transparent 0%, black 24%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 24%)",
              }}
              aria-hidden="true"
            >
              <img
                src={HERO_STUDENTS_IMAGE}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[85%_22%]"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
              />
              {/* Soft top & bottom sky/white fades */}
              <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#CEE3FD]/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/75 to-transparent" />
            </div>

            {/* Left Column Content */}
            <div className="relative z-10 col-span-7 py-6">
              <div className="inline-flex items-center rounded-full border border-[#C5DDFC] bg-[#DAEAFE]/90 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-[#1D365D]">
                Education &nbsp;•&nbsp; Career &nbsp;•&nbsp; A Brighter Tomorrow
              </div>

              <h1 className="mt-4 text-[48px] xl:text-[64px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0B1729]">
                <span className="block overflow-hidden py-0.5"><AppleLetterReveal text="Your Future." immediate delay={0.05} /></span>
                <span className="block overflow-hidden py-0.5"><AppleLetterReveal text="Your Path." immediate delay={0.18} className="italic text-[#1466E8]" /></span>
                <span className="block overflow-hidden py-0.5"><AppleLetterReveal text="Your Next Step." immediate delay={0.31} /></span>
              </h1>

              <AppleParagraph immediate delay={0.32} className="mt-4 max-w-[460px] text-[16px] lg:text-[17px] font-normal leading-[1.6] text-[#243958]">
                Navigate your future with confidence. Explore the right courses, career paths and
                global opportunities — all in one place.
              </AppleParagraph>

              {/* CTA Buttons */}
              <div className="mt-6 flex items-center gap-5">
                <Link
                  to="/assessment"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-6 py-3 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[0_10px_24px_-6px_rgba(20,102,232,0.55)] transition-[transform,background-color,box-shadow] duration-[160ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#1054C4] hover:shadow-[0_14px_28px_-6px_rgba(16,84,196,0.55)] active:scale-[0.97]"
                >
                  <span>Start Your Journey</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={openVideo}
                  className="group inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-[#0B1729] transition-colors duration-150 hover:text-[#1466E8] active:scale-[0.98]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1466E8] text-white shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                    <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <span>Watch Video</span>
                </button>
              </div>

              {/* Benefit Bullets */}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                <BlueCheckBadge label="Free to start" />
                <BlueCheckBadge label="Personalized guidance" />
                <BlueCheckBadge label="No account needed to explore" />
              </div>
            </div>
          </div>

          {/* MOBILE & TABLET HERO (< lg) */}
          <div className="relative min-h-[395px] pb-7 pt-2 sm:min-h-[440px] lg:hidden">
            {/* Student Photography positioned right & bottom-right showing both boy and girl */}
            <div
              className="pointer-events-none absolute bottom-0 right-[-5%] top-[74px] w-[88%] select-none overflow-hidden sm:right-[-2%] sm:top-[36px] sm:w-[74%]"
              style={{
                maskImage: "linear-gradient(to right, transparent 0%, black 32%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 32%)",
              }}
              aria-hidden="true"
            >
              <img
                src={HERO_STUDENTS_IMAGE}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[94%_20%]"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
              />
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#D4E7FE]/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white via-white/70 to-transparent" />
            </div>

            {/* Foreground Text & Buttons */}
            <div className="relative z-10 max-w-[58%] sm:max-w-[56%]">
              <div className="inline-flex items-center whitespace-nowrap rounded-full border border-[#C5DDFC] bg-[#DAEAFE]/95 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[#1D365D]">
                Education • Career • A Brighter Tomorrow
              </div>

              <h1 className="mt-2.5 text-[34px] sm:text-[42px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0B1729]">
                Your Future.
                <br />
                <span className="italic text-[#1466E8]">Your Path</span>.
                <br />
                Your Next Step.
              </h1>

              <p className="mt-2 max-w-[200px] text-[13px] sm:text-[14px] font-medium leading-snug text-[#0B1729]">
                Navigate your future with confidence.
              </p>
              <p className="mt-1 max-w-[195px] text-[12px] sm:text-[13px] font-normal leading-[1.45] text-[#243958]">
                Explore the right courses, career paths and global opportunities.
              </p>

              <div className="mt-4 flex flex-col items-start gap-2.5">
                <Link
                  to="/assessment"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1466E8] px-4 py-2 text-[13.5px] font-semibold tracking-[-0.01em] text-white shadow-[0_8px_18px_-4px_rgba(20,102,232,0.5)] transition-[transform,background-color] duration-150 hover:bg-[#1054C4] active:scale-[0.97] sm:px-5 sm:text-[14px]"
                >
                  <span>Start Your Journey</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={openVideo}
                  className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[-0.01em] text-[#0B1729] transition-colors duration-150 hover:text-[#1466E8] active:scale-[0.98]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1466E8] text-white shadow-xs">
                    <Play className="h-3 w-3 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <span>Watch Video</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION: PERSONAL GUIDANCE - AI ASSISTANT & HUMAN MENTOR OFFERS
          ===================================================================== */}
      <section className="bg-gradient-to-b from-white via-[#F5F9FF]/70 to-white py-12 sm:py-16">
        <div className="container-content">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center rounded-full border border-[#C5DDFC] bg-[#DAEAFE]/90 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-[#1D365D]">
              Personal Guidance, When You Need It
            </div>
            <AppleHeading as="h2" delay={0.1} className="mt-3.5 text-[32px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
              You Don't Have to Figure Out Your Future Alone.
            </AppleHeading>
            <AppleParagraph delay={0.2} className="mt-3 text-[16px] sm:text-[17px] lg:text-[18px] font-normal leading-[1.6] text-[#334663]">
              Get instant answers to your career questions or speak directly with a real career mentor who can help you make informed decisions about your future.
            </AppleParagraph>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {/* CARD 1: AI Career Assistant */}
            <AppleCardReveal delay={0.04} className="h-full">
              <InteractiveCard
                size="large"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#DCE6F5] bg-white p-6 sm:p-8 shadow-[0_10px_30px_-12px_rgba(11,23,41,0.08)] transition-[box-shadow,border-color] duration-200 ease-out hover:border-[#C5D8F5] hover:shadow-[0_20px_42px_-16px_rgba(11,23,41,0.14)]"
              >
                <div>
                  {/* Generated Editorial Image for AI Assistant */}
                  <div className="relative mb-6 overflow-hidden rounded-xl border border-[#E2EAF4] aspect-[16/9] shadow-xs">
                    <img
                      src="/images/guidance/ai-career-assistant.webp"
                      alt="Young Indian university student using a laptop for AI career guidance"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1729]/25 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#1466E8] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                      10 Free Messages
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1466E8] text-white shadow-sm">
                      <Bot className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#EAF2FE] px-3 py-1 text-[12px] font-medium tracking-[0.02em] text-[#1466E8] border border-[#BFDBFE]">
                      Instant Guidance
                    </span>
                  </div>

                  <h3 className="mt-4 text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#0B1729]">
                    Your Personal AI Career Assistant
                  </h3>
                  <p className="mt-2 text-[14px] sm:text-[15px] font-normal leading-[1.55] text-[#52627C]">
                    Have questions about careers, degrees, skills, courses or your next steps? Start a conversation with NAVORA's career assistant and get guidance whenever you need it.
                  </p>

                  <ul className="mt-6 space-y-2.5 text-[14px] font-normal text-[#1E2F4D]">
                    {[
                      "Ask career-related questions.",
                      "Explore career options.",
                      "Understand degree and course opportunities.",
                      "Get guidance based on your education stage.",
                      "Receive instant responses.",
                    ].map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#15803D]">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#EEF3FA] pt-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[13px] font-medium tabular-nums text-[#52627C]">
                    {aiMessagesRemaining} / 10 free messages remaining
                  </span>
                  <button
                    type="button"
                    onClick={openAiChat}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B1729] px-6 py-3 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-md transition-[transform,background-color,box-shadow] duration-150 hover:bg-[#172C4B] active:scale-[0.97]"
                  >
                    <span>Start Chatting</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </InteractiveCard>
            </AppleCardReveal>

            {/* CARD 2: Human Career Mentor */}
            <AppleCardReveal delay={0.12} className="h-full">
              <InteractiveCard
                size="large"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#DCE6F5] bg-white p-6 sm:p-8 shadow-[0_10px_30px_-12px_rgba(11,23,41,0.08)] transition-[box-shadow,border-color] duration-200 ease-out hover:border-[#C5D8F5] hover:shadow-[0_20px_42px_-16px_rgba(11,23,41,0.14)]"
              >
                <div>
                  {/* Generated Editorial Image for Human Mentor */}
                  <div className="relative mb-6 overflow-hidden rounded-xl border border-[#E2EAF4] aspect-[16/9] shadow-xs">
                    <img
                      src="/images/guidance/human-career-mentor.webp"
                      alt="Young Indian student in a one-to-one consultation with a professional career mentor"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1729]/25 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-[#15803D] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                      1 Free 15-Min Call
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1729] text-white shadow-sm">
                      <Video className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#ECFDF5] px-3 py-1 text-[12px] font-medium tracking-[0.02em] text-[#15803D] border border-[#BBF7D0]">
                      Expert Mentorship
                    </span>
                  </div>

                  <h3 className="mt-4 text-[21px] sm:text-[24px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#0B1729]">
                    Talk to a Real Career Mentor
                  </h3>
                  <p className="mt-2 text-[14px] sm:text-[15px] font-normal leading-[1.55] text-[#52627C]">
                    Sometimes you need guidance from a real person. Connect with an experienced human career mentor to discuss your interests, career direction, education choices and future plans.
                  </p>

                  <ul className="mt-6 space-y-2.5 text-[14px] font-normal text-[#1E2F4D]">
                    {[
                      "One-to-one human consultation.",
                      "Discuss your career questions.",
                      "Get clarity on your next steps.",
                      "Personalized guidance.",
                      "15-minute free introductory session.",
                    ].map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#15803D]">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#EEF3FA] pt-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[13px] font-medium text-[#15803D]">
                    Real Human Expert (Not AI)
                  </span>
                  <button
                    type="button"
                    onClick={openMentorBooking}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-6 py-3 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-md transition-[transform,background-color,box-shadow] duration-150 hover:bg-[#1054C4] active:scale-[0.97]"
                  >
                    <span>Book Your Free Call</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </InteractiveCard>
            </AppleCardReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: START YOUR PATH
          ===================================================================== */}
      <section className="bg-white py-8 sm:py-12">
        <div className="container-content">
          <AppleSectionReveal className="text-center">
            <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
              Start Your Path
            </h2>
            <p className="mt-2 text-[16px] sm:text-[17px] font-normal leading-[1.5] text-[#3A4D6B]">
              Choose your journey and get personalized guidance
            </p>

            {/* Students / Parents Toggle Pill */}
            <div
              className="mt-5 inline-flex items-center rounded-full border border-[#DCE6F5] bg-white p-1 shadow-[0_4px_14px_-6px_rgba(11,23,41,0.12)]"
              role="tablist"
              aria-label="Choose journey audience"
            >
              {(["students", "parents"] as const).map((tabKey) => {
                const isSelected = audienceTab === tabKey;
                const TabIcon = tabKey === "students" ? GraduationCap : Users;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setAudienceTab(tabKey)}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[14px] transition-colors duration-150 ${
                      isSelected
                        ? "font-semibold text-white"
                        : "font-medium text-[#1E2F4D] hover:text-[#1466E8]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="home-audience-tab"
                        transition={{ duration: 0.24, ease: APPLE_EASE }}
                        className="absolute inset-0 rounded-full bg-[#1466E8] shadow-xs"
                      />
                    )}
                    <TabIcon className="relative z-10 h-4 w-4" aria-hidden="true" />
                    <span className="relative z-10 capitalize">{tabKey}</span>
                  </button>
                );
              })}
            </div>
          </AppleSectionReveal>

          {/* Desktop 5-Column Cards (md+) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={audienceTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: APPLE_EASE }}
              className="mt-7 hidden gap-4 md:grid md:grid-cols-3 lg:grid-cols-5"
            >
              {activeJourneys.map((card) => {
                const Icon = card.icon;
                return (
                  <InteractiveLinkCard
                    key={card.id}
                    to={card.href}
                    size="compact"
                    className="group flex flex-col justify-between rounded-[16px] border border-[#DCE6F5] bg-white p-5 shadow-[0_8px_24px_-16px_rgba(11,23,41,0.16)] transition-[box-shadow,border-color] duration-200 ease-out hover:border-[#1466E8]/45 hover:shadow-elevated"
                  >
                    <div>
                      <Icon className="h-6 w-6 text-[#1466E8] transition-transform duration-200 group-hover:scale-105" aria-hidden="true" />
                      <h3 className="mt-3.5 text-[17px] font-semibold tracking-[-0.01em] text-[#0B1729]">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-[13px] sm:text-[14px] font-normal leading-[1.45] text-[#4C5E7B]">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C6DAFA] text-[#1466E8] transition-colors duration-150 group-hover:border-[#1466E8] group-hover:bg-[#1466E8] group-hover:text-white">
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </InteractiveLinkCard>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Mobile Horizontal Swipeable Cards (< md) */}
          <div
            className="mt-6 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 md:hidden"
            style={{ scrollbarWidth: "none" }}
          >
            {activeJourneys.map((card) => {
              const Icon = card.icon;
              return (
                <InteractiveLinkCard
                  key={card.id}
                  to={card.href}
                  size="compact"
                  className="group flex w-[34%] min-w-[122px] shrink-0 snap-start flex-col justify-between rounded-[14px] border border-[#DCE6F5] bg-white p-3.5 shadow-[0_6px_18px_-12px_rgba(11,23,41,0.14)] transition-[border-color,box-shadow] duration-200"
                >
                  <div>
                    <Icon className="h-5 w-5 text-[#1466E8]" aria-hidden="true" />
                    <h3 className="mt-2.5 text-[13.5px] font-bold leading-tight text-[#0B1729]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[10.5px] leading-[1.35] text-[#4C5E7B]">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#C6DAFA] text-[#1466E8]">
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </InteractiveLinkCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: WHY NAVORA? (Desktop 8-Card Grid / Mobile 3D Cap Layout)
          ===================================================================== */}
      <section className="border-y border-[#EDF2FA] bg-[#F8FBFF] py-8 sm:py-12 lg:py-14">
        <div className="container-content">
          {/* Desktop Layout (lg+) */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
            <AppleSectionReveal className="col-span-4">
              <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
                Why NAVORA?
              </h2>
              <p className="mt-3 max-w-xs text-[16px] lg:text-[17px] font-normal leading-[1.6] text-[#3A4D6B]">
                More than just information — a complete career guidance platform.
              </p>
              <Link
                to="/courses"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1466E8] px-6 py-2.5 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[0_8px_18px_-6px_rgba(20,102,232,0.45)] transition-[transform,background-color] duration-150 hover:bg-[#1054C4] active:scale-[0.97]"
              >
                <span>Explore Features</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </AppleSectionReveal>

            <AppleStaggerGroup stagger={0.045} className="col-span-8 grid grid-cols-4 gap-3.5">
              {whyFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <AppleStaggerItem key={feature.title}>
                    <InteractiveLinkCard
                      to={feature.href}
                      size="compact"
                      className="group flex h-full flex-col items-center justify-center rounded-[16px] border border-[#DCE6F5] bg-white px-3 py-5 text-center shadow-[0_6px_20px_-14px_rgba(11,23,41,0.12)] transition-[box-shadow,border-color] duration-200 ease-out hover:border-[#1466E8]/45 hover:shadow-elevated"
                    >
                      <Icon
                        className="h-6 w-6 text-[#1466E8] transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span className="mt-2.5 text-[13px] sm:text-[14px] font-semibold leading-snug text-[#0B1729]">
                        {feature.title}
                      </span>
                    </InteractiveLinkCard>
                  </AppleStaggerItem>
                );
              })}
            </AppleStaggerGroup>
          </div>

          {/* Mobile & Tablet Layout (< lg) matching Mobile Reference */}
          <div className="lg:hidden">
            <div className="grid grid-cols-12 items-center gap-2">
              <div className="col-span-7">
                <h2 className="text-[28px] sm:text-[34px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1729]">
                  Why NAVORA?
                </h2>
                <p className="mt-2 text-[13px] sm:text-[14px] font-normal leading-[1.45] text-[#3A4D6B]">
                  More than just information — a complete career guidance platform.
                </p>
                <button
                  type="button"
                  onClick={() => setMobileFeaturesOpen((prev) => !prev)}
                  aria-expanded={mobileFeaturesOpen}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#1466E8] bg-white px-4 py-2 text-[13px] font-semibold tracking-[-0.01em] text-[#1466E8] transition-[transform,background-color] duration-150 hover:bg-[#F2F7FE] active:scale-[0.97]"
                >
                  <span>Explore Features</span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      mobileFeaturesOpen ? "rotate-90" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="col-span-5 flex justify-end">
                <img
                  src={GRADUATION_CAP_3D_IMAGE}
                  alt="3D translucent blue graduation cap artwork"
                  className="h-32 w-32 object-contain mix-blend-multiply sm:h-40 sm:w-40"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Expandable 8-feature grid on mobile when user clicks Explore Features */}
            <AnimatePresence>
              {mobileFeaturesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: APPLE_EASE }}
                  className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                >
                  {whyFeatures.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <InteractiveLinkCard
                        key={feature.title}
                        to={feature.href}
                        size="compact"
                        className="flex flex-col items-center rounded-[14px] border border-[#DCE6F5] bg-white p-3.5 text-center shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#1466E8]/45"
                      >
                        <Icon className="h-5 w-5 text-[#1466E8]" aria-hidden="true" />
                        <span className="mt-2 text-[12px] font-semibold leading-snug text-[#0B1729]">
                          {feature.title}
                        </span>
                      </InteractiveLinkCard>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: EXPLORE GLOBAL STUDIES (INTERACTIVE FINGER-SCRUB SPOTLIGHT)
          ===================================================================== */}
      <GlobalStudiesShowcase countries={globalCountries} />

      {/* =====================================================================
          SECTION 5: TRUSTED BY STUDENTS & PARENTS ACROSS INDIA (SCROLLING BAR)
          ===================================================================== */}
      <section className="bg-white py-6 sm:py-9">
        <div className="container-content text-center">
          <h2 className="text-[24px] sm:text-[30px] lg:text-[36px] font-semibold leading-[1.22] tracking-[-0.02em] text-[#0B1729]">
            Trusted by Students &amp; Parents Across India
          </h2>

          <div
            className="marquee-wrapper relative mt-5 overflow-hidden border-y border-[#EDF2FA] py-3 sm:mt-7 sm:py-3.5"
            aria-label="Campuses explored by students and parents across India"
          >
            {/* Soft left and right white fade edges */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-16"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-16"
              aria-hidden="true"
            />

            <div className="animate-marquee">
              {[0, 1].map((trackIdx) => (
                <div
                  key={trackIdx}
                  aria-hidden={trackIdx === 1}
                  className="flex shrink-0 items-center"
                >
                  {campusCommunity.map((campus) => (
                    <div
                      key={`${trackIdx}-${campus.name}`}
                      className="flex shrink-0 items-center gap-2.5 border-r border-[#E2EAF4] px-5 text-[#6E7C91] opacity-90 sm:px-8"
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] bg-[#F8FAFC] text-[#64748B] sm:h-8 sm:w-8"
                        aria-hidden="true"
                      >
                        <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </span>
                      <div className="whitespace-nowrap text-left leading-none">
                        <span className="block text-[15px] sm:text-[16px] font-semibold tracking-[-0.01em] text-[#5A6A82]">
                          {campus.name}
                        </span>
                        {campus.sub ? (
                          <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.08em] text-[#7A889C]">
                            {campus.sub}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3 text-[12px] font-normal text-[#64748B]">
            Independent guidance for students and aspirants targeting top campuses — no official
            institutional affiliation implied.
          </p>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: FINAL CTA BANNER
          ===================================================================== */}
      <section className="bg-white pb-10 pt-3 sm:pb-14 sm:pt-6">
        <AppleSectionReveal className="container-content">
          {/* Desktop Final CTA Banner */}
          <div className="relative hidden overflow-hidden rounded-[22px] bg-gradient-to-r from-[#D3E6FC] via-[#E1EEFD] to-[#D9E9FC] px-8 py-7 shadow-[0_10px_28px_-16px_rgba(20,102,232,0.28)] sm:flex sm:items-center sm:justify-between sm:gap-6 lg:px-10">
            <div className="flex items-center gap-6">
              <div className="relative -my-7 -ml-8 h-32 w-52 shrink-0 overflow-hidden lg:w-60">
                <img
                  src={BLUE_GLOBE_CTA_IMAGE}
                  alt="Digital blue globe artwork"
                  className="h-full w-full object-cover object-center mix-blend-multiply"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#DBEBFD] to-transparent" />
              </div>

              <div>
                <h2 className="text-[21px] lg:text-[24px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0B1729]">
                  Ready to build your dream career?
                </h2>
                <p className="mt-1 text-[14px] lg:text-[15px] font-normal leading-[1.5] text-[#2B4061]">
                  Take the first step towards a brighter future with NAVORA.
                </p>
              </div>
            </div>

            <Link
              to="/assessment"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1466E8] px-6 py-3 text-[15px] font-semibold tracking-[-0.01em] text-white shadow-[0_8px_18px_-4px_rgba(20,102,232,0.5)] transition-[transform,background-color] duration-150 hover:bg-[#1054C4] active:scale-[0.97]"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Final CTA Banner */}
          <div className="relative flex items-center gap-2.5 overflow-hidden rounded-[18px] bg-gradient-to-r from-[#D3E6FC] via-[#E1EEFD] to-[#D9E9FC] py-3.5 pr-3.5 shadow-[0_8px_22px_-12px_rgba(20,102,232,0.28)] sm:hidden">
            <div className="relative -my-4 h-24 w-24 shrink-0 overflow-hidden">
              <img
                src={BLUE_GLOBE_CTA_IMAGE}
                alt="Digital blue globe artwork"
                className="h-full w-full object-cover object-right mix-blend-multiply"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#DDECFD] to-transparent" />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-[13px] font-bold leading-tight text-[#0B1729]">
                Ready to build your dream career?
              </h2>
              <p className="mt-1 text-[10px] leading-[1.35] text-[#2B4061]">
                Take the first step towards a brighter future with NAVORA.
              </p>
            </div>

            <Link
              to="/assessment"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1466E8] px-3 py-2 text-[11px] font-semibold text-white shadow-xs transition-[transform,background-color] duration-150 hover:bg-[#1054C4] active:scale-[0.97]"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </AppleSectionReveal>
      </section>

      <Suspense
        fallback={
          videoOpen || aiChatOpen || mentorBookingOpen ? <ModalSuspenseSkeleton /> : null
        }
      >
        {videoMounted ? <WatchVideoModal open={videoOpen} onClose={() => setVideoOpen(false)} /> : null}
        {aiChatMounted ? (
          <AIChatModal
            isOpen={aiChatOpen}
            onClose={() => setAiChatOpen(false)}
            onOpenMentorBooking={() => {
              setAiChatOpen(false);
              openMentorBooking();
            }}
          />
        ) : null}
        {mentorBookingMounted ? (
          <MentorBookingModal
            isOpen={mentorBookingOpen}
            onClose={() => setMentorBookingOpen(false)}
          />
        ) : null}
      </Suspense>
    </div>
  );
}
