export interface BlogArticle {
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

export const BLOG_ARTICLES: BlogArticle[] = [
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
    ctaTo: "/assessment?stage=tenth",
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
