export const CANONICAL_ORIGIN = "https://www.navoraedu.com";
export const OG_IMAGE_URL = `${CANONICAL_ORIGIN}/og-image.png`;
export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";
export const OG_IMAGE_ALT = "NAVORA — Your Future. Your Path. Your Next Step. Navigate Your Future.";
export const SITE_NAME = "NAVORA";
export const SITE_LOCALE = "en_IN";

export interface RouteSeoMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogType: "website" | "article";
  ogUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  canonicalUrl?: string;
  robots: "index, follow" | "noindex, nofollow";
}

export const STATIC_PUBLIC_SEO: Record<string, RouteSeoMeta> = {
  "/": {
    title: "NAVORA | Career Guidance, Course Discovery & Career Planning",
    description:
      "Explore career paths, discover suitable courses and understand your next steps with NAVORA's personalized career guidance and assessment platform.",
    ogTitle: "NAVORA | Career Guidance, Course Discovery & Career Planning",
    ogDescription:
      "Explore career paths, discover suitable courses and plan your next steps with NAVORA.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/`,
    twitterTitle: "NAVORA | Career Guidance, Course Discovery & Career Planning",
    twitterDescription:
      "Explore career paths, discover suitable courses and understand your next steps with NAVORA.",
    canonicalUrl: `${CANONICAL_ORIGIN}/`,
    robots: "index, follow",
  },
  "/assessment": {
    title: "Career Assessment for Students & Parents | NAVORA",
    description:
      "Take NAVORA's stage-aware career assessment for Class 11, Class 12, college, recent graduates, or parents and receive explainable career matches.",
    ogTitle: "Career Assessment for Students & Parents | NAVORA",
    ogDescription:
      "Get explainable career matches and a personalised six-month roadmap tailored to your current education stage.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/assessment`,
    twitterTitle: "Career Assessment for Students & Parents | NAVORA",
    twitterDescription:
      "Stage-aware career assessment for Class 11, Class 12, college students, graduates, and parents.",
    canonicalUrl: `${CANONICAL_ORIGIN}/assessment`,
    robots: "index, follow",
  },
  "/careers": {
    title: "Career Library Across 12 Degree Tracks | NAVORA",
    description:
      "Explore 162 structured career roles across 12 degree families with salary bands, entry eligibility stages, and core skill expectations.",
    ogTitle: "Career Library Across 12 Degree Tracks | NAVORA",
    ogDescription:
      "Browse 162 structured career profiles with salary ranges, required skills, and academic eligibility.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/careers`,
    twitterTitle: "Career Library Across 12 Degree Tracks | NAVORA",
    twitterDescription:
      "Browse 162 career profiles across Engineering, Management, Finance, Healthcare, Law, Design, and more.",
    canonicalUrl: `${CANONICAL_ORIGIN}/careers`,
    robots: "index, follow",
  },
  "/skills": {
    title: "Skills Library & Career Skill Guides | NAVORA",
    description:
      "Explore 45 career skills by category, see what your assessment supports, and follow practical exercises to build the skills your target roles need.",
    ogTitle: "Skills Library & Career Skill Guides | NAVORA",
    ogDescription:
      "Browse career skills, connect assessment evidence, and track practical learning on NAVORA.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/skills`,
    twitterTitle: "Skills Library & Career Skill Guides | NAVORA",
    twitterDescription:
      "Explore career skills, assessment evidence, and practical exercises on NAVORA.",
    canonicalUrl: `${CANONICAL_ORIGIN}/skills`,
    robots: "index, follow",
  },
  "/courses": {
    title: "Explore Courses & Undergraduate Degrees | NAVORA",
    description:
      "Compare 12 undergraduate degree families, specialisations, course durations, and core skills to connect academic study with real career paths.",
    ogTitle: "Explore Courses & Undergraduate Degrees | NAVORA",
    ogDescription:
      "Discover undergraduate degrees, course durations, and the careers each pathway unlocks.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/courses`,
    twitterTitle: "Explore Courses & Undergraduate Degrees | NAVORA",
    twitterDescription:
      "Compare undergraduate degree pathways, specialisations, and career outcomes on NAVORA.",
    canonicalUrl: `${CANONICAL_ORIGIN}/courses`,
    robots: "index, follow",
  },
  "/compare": {
    title: "Compare Career Roles Side by Side | NAVORA",
    description:
      "Compare career options side by side across sector, salary range, entry stage, specialisations, and required skills to make confident choices.",
    ogTitle: "Compare Career Roles Side by Side | NAVORA",
    ogDescription:
      "Put career roles side by side to compare salary ranges, academic entry stages, and required skills.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/compare`,
    twitterTitle: "Compare Career Roles Side by Side | NAVORA",
    twitterDescription:
      "Compare career pathways side by side using structured salary and skill benchmarks.",
    canonicalUrl: `${CANONICAL_ORIGIN}/compare`,
    robots: "index, follow",
  },
  "/study-abroad": {
    title: "Study Abroad Guide: Costs, Visas & Scholarships | NAVORA",
    description:
      "Compare 18 study-abroad destinations by tuition and living costs, visa proof-of-funds rules, post-study work routes, and scholarships with official links.",
    ogTitle: "Study Abroad Guide: Costs, Visas & Scholarships | NAVORA",
    ogDescription:
      "Compare 18 global study destinations with transparent cost benchmarks, visa rules, and official government links.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/study-abroad`,
    twitterTitle: "Study Abroad Guide: Costs, Visas & Scholarships | NAVORA",
    twitterDescription:
      "Compare 18 countries by living costs, visa funds, post-study work rights, and scholarships.",
    canonicalUrl: `${CANONICAL_ORIGIN}/study-abroad`,
    robots: "index, follow",
  },
  "/mentor": {
    title: "Human Career Mentors & Guidance Calls | NAVORA",
    description:
      "Request a free 15-minute 1-on-1 call or submit a written question to NAVORA's human career mentors for calm, practical guidance.",
    ogTitle: "Human Career Mentors & Guidance Calls | NAVORA",
    ogDescription:
      "Book a free 15-minute 1-on-1 video call or submit a career question to NAVORA's human guidance team.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/mentor`,
    twitterTitle: "Human Career Mentors & Guidance Calls | NAVORA",
    twitterDescription:
      "Speak directly with a human career mentor for structured education and career clarity.",
    canonicalUrl: `${CANONICAL_ORIGIN}/mentor`,
    robots: "index, follow",
  },
  "/blog": {
    title: "Education & Career Planning Guides | NAVORA Blog",
    description:
      "Read practical guides on Class 10 stream selection, Class 12 entrance strategies, study-abroad ROI, and family career planning.",
    ogTitle: "Education & Career Planning Guides | NAVORA Blog",
    ogDescription:
      "Clear, practical guides on stream choices, entrance planning, college ROI, and studying abroad.",
    ogType: "article",
    ogUrl: `${CANONICAL_ORIGIN}/blog`,
    twitterTitle: "Education & Career Planning Guides | NAVORA Blog",
    twitterDescription:
      "Read calm, structured guides on streams, entrance exams, and international study planning.",
    canonicalUrl: `${CANONICAL_ORIGIN}/blog`,
    robots: "index, follow",
  },
  "/about": {
    title: "About NAVORA | From Confusion to Confidence",
    description:
      "Learn how founders Shahbaz and Azhar built NAVORA to give Indian students and parents calm, transparent, structured career clarity.",
    ogTitle: "About NAVORA | From Confusion to Confidence",
    ogDescription:
      "Built by students to replace noisy career advice with structured questions, transparent trade-offs, and practical next steps.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/about`,
    twitterTitle: "About NAVORA | From Confusion to Confidence",
    twitterDescription:
      "NAVORA doesn't choose your future; it empowers you to build it.",
    canonicalUrl: `${CANONICAL_ORIGIN}/about`,
    robots: "index, follow",
  },
  "/privacy": {
    title: "Privacy Policy | NAVORA",
    description:
      "Read how NAVORA collects, protects, and limits student and parent data, including third-party processors, under-18 consent, and deletion rights.",
    ogTitle: "Privacy Policy | NAVORA",
    ogDescription:
      "How NAVORA protects student and parent privacy, third-party data handling, and deletion requests.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/privacy`,
    twitterTitle: "Privacy Policy | NAVORA",
    twitterDescription:
      "Transparent privacy practices, under-18 consent safeguards, and account deletion rights at NAVORA.",
    canonicalUrl: `${CANONICAL_ORIGIN}/privacy`,
    robots: "index, follow",
  },
  "/terms": {
    title: "Terms of Use | NAVORA",
    description:
      "Review NAVORA's Terms of Use, educational planning disclaimers, account responsibilities, and human mentor consultation terms.",
    ogTitle: "Terms of Use | NAVORA",
    ogDescription:
      "Terms of Use, educational guidance scope, and mentor consultation guidelines for NAVORA.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/terms`,
    twitterTitle: "Terms of Use | NAVORA",
    twitterDescription:
      "Terms of Use and educational planning guidelines for NAVORA.",
    canonicalUrl: `${CANONICAL_ORIGIN}/terms`,
    robots: "index, follow",
  },
  "/contact": {
    title: "Contact NAVORA | Guidance & Support",
    description:
      "Contact the NAVORA guidance team for help with career assessments, saved reports, mentorship requests, privacy questions, or corrections.",
    ogTitle: "Contact NAVORA | Guidance & Support",
    ogDescription:
      "Reach the NAVORA guidance team for product support, mentorship, privacy requests, or data corrections.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/contact`,
    twitterTitle: "Contact NAVORA | Guidance & Support",
    twitterDescription:
      "Contact the NAVORA guidance team for support, mentorship, privacy requests, or corrections.",
    canonicalUrl: `${CANONICAL_ORIGIN}/contact`,
    robots: "index, follow",
  },
  "/methodology": {
    title: "Career Recommendation Methodology | NAVORA",
    description:
      "Understand how NAVORA's stage-aware career assessment works, how the six scoring signals are weighted, and the limits of rule-based career guidance.",
    ogTitle: "Career Recommendation Methodology | NAVORA",
    ogDescription:
      "A transparent explanation of NAVORA's assessment signals, scoring, confidence levels, and guidance limits.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/methodology`,
    twitterTitle: "Career Recommendation Methodology | NAVORA",
    twitterDescription:
      "See how NAVORA scores career matches and why students should treat results as guidance, not guarantees.",
    canonicalUrl: `${CANONICAL_ORIGIN}/methodology`,
    robots: "index, follow",
  },
  "/sources": {
    title: "Information Sources & Accuracy Policy | NAVORA",
    description:
      "Learn which sources NAVORA uses for career, course, salary, and study-abroad information, how data is verified, and how to report an inaccuracy.",
    ogTitle: "Information Sources & Accuracy Policy | NAVORA",
    ogDescription:
      "How NAVORA sources, verifies, dates, and corrects career and study-abroad information.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/sources`,
    twitterTitle: "Information Sources & Accuracy Policy | NAVORA",
    twitterDescription:
      "Review NAVORA's source standards, verification dates, and correction process.",
    canonicalUrl: `${CANONICAL_ORIGIN}/sources`,
    robots: "index, follow",
  },
};

export const PRIVATE_ROUTE_SEO: Record<string, RouteSeoMeta> = {
  "/dashboard": {
    title: "Career Dashboard | NAVORA",
    description: "Private NAVORA student and parent career planning workspace.",
    ogTitle: "Career Dashboard | NAVORA",
    ogDescription: "Private NAVORA student and parent career planning workspace.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/dashboard`,
    twitterTitle: "Career Dashboard | NAVORA",
    twitterDescription: "Private NAVORA career planning workspace.",
    robots: "noindex, nofollow",
  },
  "/results": {
    title: "Assessment Results | NAVORA",
    description: "Session-specific NAVORA career assessment report.",
    ogTitle: "Assessment Results | NAVORA",
    ogDescription: "Session-specific NAVORA career assessment report.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/results`,
    twitterTitle: "Assessment Results | NAVORA",
    twitterDescription: "Session-specific NAVORA career assessment report.",
    robots: "noindex, nofollow",
  },
  "/roadmap": {
    title: "Personalized Roadmap | NAVORA",
    description: "Private NAVORA six-month career action roadmap.",
    ogTitle: "Personalized Roadmap | NAVORA",
    ogDescription: "Private NAVORA six-month career action roadmap.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/roadmap`,
    twitterTitle: "Personalized Roadmap | NAVORA",
    twitterDescription: "Private NAVORA six-month career roadmap.",
    robots: "noindex, nofollow",
  },
  "/saved": {
    title: "Saved Roles & Reports | NAVORA",
    description: "Private NAVORA saved careers and assessment reports.",
    ogTitle: "Saved Roles & Reports | NAVORA",
    ogDescription: "Private NAVORA saved careers and assessment reports.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/saved`,
    twitterTitle: "Saved Roles & Reports | NAVORA",
    twitterDescription: "Private NAVORA saved careers and reports.",
    robots: "noindex, nofollow",
  },
  "/reset-password": {
    title: "Reset Password | NAVORA",
    description: "Set a new password for your NAVORA account.",
    ogTitle: "Reset Password | NAVORA",
    ogDescription: "Set a new password for your NAVORA account.",
    ogType: "website",
    ogUrl: `${CANONICAL_ORIGIN}/reset-password`,
    twitterTitle: "Reset Password | NAVORA",
    twitterDescription: "Set a new password for your NAVORA account.",
    robots: "noindex, nofollow",
  },
};

export const NOT_FOUND_SEO: RouteSeoMeta = {
  title: "Page Not Found | NAVORA",
  description: "The requested NAVORA page could not be found.",
  ogTitle: "Page Not Found | NAVORA",
  ogDescription: "The requested NAVORA page could not be found.",
  ogType: "website",
  ogUrl: `${CANONICAL_ORIGIN}/`,
  twitterTitle: "Page Not Found | NAVORA",
  twitterDescription: "The requested NAVORA page could not be found.",
  robots: "noindex, nofollow",
};

export interface CareerSeoInput {
  id: string;
  role: string;
  sector: string;
  min_year: string;
  salary_lpa: string | [number, number];
}

export interface SkillSeoInput {
  id: string;
  name: string;
  category: string;
  definition: string;
}

export interface UniversitySeoInput {
  id: string;
  name: string;
  city: string;
  countryName: string;
}

function formatCareerSalary(value: string | [number, number]): string {
  if (Array.isArray(value)) {
    return `₹${value[0]}–${value[1]} LPA`;
  }
  return /^[\d.–-]+$/.test(value) ? `₹${value} LPA` : value;
}

export function buildCareerDetailSeo(
  job: CareerSeoInput,
  degreeName?: string,
): RouteSeoMeta {
  const url = `${CANONICAL_ORIGIN}/careers/${job.id}`;
  const degreePart = degreeName ? ` (${degreeName})` : "";
  const salaryLabel = formatCareerSalary(job.salary_lpa);
  const title = `${job.role} — Career Path & Salary | NAVORA`;
  const description = `Explore ${job.role}${degreePart} in ${job.sector}: ${salaryLabel} salary range, entry stage (${job.min_year}), core skills, and pathway details on NAVORA.`;
  const socialDesc = `${job.role} in ${job.sector} · ${salaryLabel} · Entry from ${job.min_year}.`;

  return {
    title,
    description,
    ogTitle: title,
    ogDescription: socialDesc,
    ogType: "article",
    ogUrl: url,
    twitterTitle: title,
    twitterDescription: socialDesc,
    canonicalUrl: url,
    robots: "index, follow",
  };
}

export function buildSkillDetailSeo(skill: SkillSeoInput): RouteSeoMeta {
  const url = `${CANONICAL_ORIGIN}/skills/${skill.id}`;
  const title = `${skill.name} - ${skill.category} Guide | NAVORA`;
  const description = `${skill.definition} Explore how ${skill.name} is used in careers, practical exercises, assessment evidence, and ways to build it on NAVORA.`;
  return {
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: "article",
    ogUrl: url,
    twitterTitle: title,
    twitterDescription: description,
    canonicalUrl: url,
    robots: "index, follow",
  };
}

export function buildUniversityDetailSeo(uni: UniversitySeoInput): RouteSeoMeta {
  const url = `${CANONICAL_ORIGIN}/study-abroad/universities/${uni.id}`;
  const title = `${uni.name} — Study Abroad Profile | NAVORA`;
  const description = `Explore ${uni.name} in ${uni.city}, ${uni.countryName}: official portal links, study context, and admission requirements on NAVORA.`;
  const socialDesc = `${uni.name} (${uni.city}, ${uni.countryName}) — official university profile and study-abroad context on NAVORA.`;

  return {
    title,
    description,
    ogTitle: title,
    ogDescription: socialDesc,
    ogType: "website",
    ogUrl: url,
    twitterTitle: title,
    twitterDescription: socialDesc,
    canonicalUrl: url,
    robots: "index, follow",
  };
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export function isPrivatePathname(pathname: string): boolean {
  const clean = normalizePathname(pathname);
  return clean in PRIVATE_ROUTE_SEO;
}

export function resolveStaticRouteSeo(pathname: string): RouteSeoMeta {
  const clean = normalizePathname(pathname);
  if (clean in STATIC_PUBLIC_SEO) return STATIC_PUBLIC_SEO[clean];
  if (clean in PRIVATE_ROUTE_SEO) return PRIVATE_ROUTE_SEO[clean];
  if (clean.startsWith("/careers/")) {
    return {
      title: "Career Role Details | NAVORA",
      description:
        "Explore role responsibilities, salary range, required skills, and eligibility timeline on NAVORA.",
      ogTitle: "Career Role Details | NAVORA",
      ogDescription:
        "Inspect role salary benchmarks, required skills, and entry eligibility on NAVORA.",
      ogType: "article",
      ogUrl: `${CANONICAL_ORIGIN}${clean}`,
      twitterTitle: "Career Role Details | NAVORA",
      twitterDescription:
        "Inspect role salary benchmarks, required skills, and entry eligibility on NAVORA.",
      canonicalUrl: `${CANONICAL_ORIGIN}${clean}`,
      robots: "index, follow",
    };
  }
  if (clean.startsWith("/skills/")) {
    return {
      title: "Career Skill Guide | NAVORA",
      description:
        "Explore a career skill's practical use, exercises, tools, assessment evidence, and related roles on NAVORA.",
      ogTitle: "Career Skill Guide | NAVORA",
      ogDescription:
        "Explore practical skill development, career links, and assessment evidence on NAVORA.",
      ogType: "article",
      ogUrl: `${CANONICAL_ORIGIN}${clean}`,
      twitterTitle: "Career Skill Guide | NAVORA",
      twitterDescription:
        "Explore practical skill development, career links, and assessment evidence on NAVORA.",
      canonicalUrl: `${CANONICAL_ORIGIN}${clean}`,
      robots: "index, follow",
    };
  }
  if (clean.startsWith("/study-abroad/universities/")) {
    return {
      title: "University Profile | NAVORA",
      description:
        "Inspect institution location, tuition context, and official-source portal links on NAVORA.",
      ogTitle: "University Profile | NAVORA",
      ogDescription:
        "Explore university context and official institutional links on NAVORA.",
      ogType: "website",
      ogUrl: `${CANONICAL_ORIGIN}${clean}`,
      twitterTitle: "University Profile | NAVORA",
      twitterDescription:
        "Explore university context and official institutional links on NAVORA.",
      canonicalUrl: `${CANONICAL_ORIGIN}${clean}`,
      robots: "index, follow",
    };
  }
  return NOT_FOUND_SEO;
}

const PAGE_LABELS: Record<string, string> = {
  "/assessment": "Career Assessment",
  "/careers": "Career Library",
  "/skills": "Skills Library",
  "/courses": "Courses & Degrees",
  "/compare": "Compare Careers",
  "/study-abroad": "Study Abroad",
  "/mentor": "Career Mentors",
  "/blog": "Blog",
  "/about": "About NAVORA",
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Use",
  "/contact": "Contact",
  "/methodology": "Methodology",
  "/sources": "Sources & Accuracy",
};

function titleName(title: string): string {
  return title.split(/\s+[—–-]\s+/)[0]?.trim() || title.split(" | ")[0].trim() || title;
}

function breadcrumbFor(clean: string, meta: RouteSeoMeta): Record<string, unknown> | null {
  if (clean === "/") return null;

  const items: Array<{ name: string; url: string }> = [
    { name: "Home", url: `${CANONICAL_ORIGIN}/` },
  ];

  if (clean.startsWith("/careers/")) {
    items.push({ name: "Career Library", url: `${CANONICAL_ORIGIN}/careers` });
    items.push({ name: titleName(meta.title), url: `${CANONICAL_ORIGIN}${clean}` });
  } else if (clean.startsWith("/skills/")) {
    items.push({ name: "Skills Library", url: `${CANONICAL_ORIGIN}/skills` });
    items.push({ name: titleName(meta.title), url: `${CANONICAL_ORIGIN}${clean}` });
  } else if (clean.startsWith("/study-abroad/universities/")) {
    items.push({ name: "Study Abroad", url: `${CANONICAL_ORIGIN}/study-abroad` });
    items.push({ name: titleName(meta.title), url: `${CANONICAL_ORIGIN}${clean}` });
  } else {
    const label = PAGE_LABELS[clean] ?? titleName(meta.title);
    items.push({ name: label, url: `${CANONICAL_ORIGIN}${clean}` });
  }

  return {
    "@type": "BreadcrumbList",
    "@id": `${CANONICAL_ORIGIN}${clean}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function aboutPeople(): Array<Record<string, unknown>> {
  const organization = { "@id": `${CANONICAL_ORIGIN}/#organization` };
  return [
    {
      "@type": "Person",
      "@id": `${CANONICAL_ORIGIN}/about#shahbaz`,
      name: "Shahbaz",
      jobTitle: "Co-Founder",
      worksFor: organization,
      alumniOf: { "@type": "CollegeOrUniversity", name: "Osmania University" },
    },
    {
      "@type": "Person",
      "@id": `${CANONICAL_ORIGIN}/about#azhar`,
      name: "Azhar",
      jobTitle: "Co-Founder",
      worksFor: organization,
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Osmania University" },
        { "@type": "CollegeOrUniversity", name: "Riga Technical University" },
      ],
    },
  ];
}

export function buildRouteJsonLd(meta: RouteSeoMeta): Record<string, unknown> | null {
  if (meta.robots.startsWith("noindex")) return null;

  const url = meta.canonicalUrl ?? meta.ogUrl;
  const clean = normalizePathname(new URL(url).pathname);
  const pageType =
    clean === "/careers" ||
    clean === "/skills" ||
    clean === "/courses" ||
    clean === "/study-abroad" ||
    clean === "/blog"
      ? "CollectionPage"
      : "WebPage";

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": pageType,
      "@id": `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      isPartOf: { "@id": `${CANONICAL_ORIGIN}/#website` },
      about: { "@id": `${CANONICAL_ORIGIN}/#organization` },
      inLanguage: "en-IN",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: OG_IMAGE_URL,
        width: Number(OG_IMAGE_WIDTH),
        height: Number(OG_IMAGE_HEIGHT),
      },
    },
  ];

  const breadcrumb = breadcrumbFor(clean, meta);
  if (breadcrumb) graph.push(breadcrumb);

  if (clean === "/about") {
    graph.push(...aboutPeople());
  }

  if (clean === "/") {
    graph.push({
      "@type": "WebApplication",
      "@id": `${CANONICAL_ORIGIN}/#webapp`,
      name: SITE_NAME,
      url: `${CANONICAL_ORIGIN}/`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      description:
        "A stage-aware career guidance platform for students and parents with explainable matches, skill roadmaps, and study-abroad planning.",
      isPartOf: { "@id": `${CANONICAL_ORIGIN}/#website` },
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

const JSON_LD_SCRIPT_ID = "navora-route-jsonld";

function syncRouteJsonLd(meta: RouteSeoMeta): void {
  const existing = document.getElementById(JSON_LD_SCRIPT_ID) as HTMLScriptElement | null;
  const jsonLd = buildRouteJsonLd(meta);
  if (!jsonLd) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement("script");
  script.id = JSON_LD_SCRIPT_ID;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(jsonLd);
  if (!existing) {
    document.head.appendChild(script);
  }
}

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function syncCanonicalLink(canonicalUrl: string | undefined): void {
  const existing = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalUrl) {
    existing?.remove();
    return;
  }
  const link = existing ?? document.createElement("link");
  link.rel = "canonical";
  link.href = canonicalUrl;
  if (!existing) {
    document.head.appendChild(link);
  }
}

export function applyDocumentSeo(meta: RouteSeoMeta): void {
  document.title = meta.title;
  upsertMeta("name", "description", meta.description);
  upsertMeta("name", "robots", meta.robots);

  upsertMeta("property", "og:title", meta.ogTitle);
  upsertMeta("property", "og:description", meta.ogDescription);
  upsertMeta("property", "og:type", meta.ogType);
  upsertMeta("property", "og:url", meta.ogUrl);
  upsertMeta("property", "og:image", OG_IMAGE_URL);
  upsertMeta("property", "og:image:width", OG_IMAGE_WIDTH);
  upsertMeta("property", "og:image:height", OG_IMAGE_HEIGHT);
  upsertMeta("property", "og:image:alt", OG_IMAGE_ALT);
  upsertMeta("property", "og:site_name", SITE_NAME);
  upsertMeta("property", "og:locale", SITE_LOCALE);

  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", meta.twitterTitle);
  upsertMeta("name", "twitter:description", meta.twitterDescription);
  upsertMeta("name", "twitter:image", OG_IMAGE_URL);
  upsertMeta("name", "twitter:image:alt", OG_IMAGE_ALT);

  syncCanonicalLink(meta.robots.startsWith("noindex") ? undefined : meta.canonicalUrl);
  syncRouteJsonLd(meta);
}
