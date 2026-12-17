// Generates src/data/questionBank.json from the three supplied source documents.
// Source A: "Question Bank" (graduation stages + 12 degree banks)
// Source B: "Job Library" (163 role records)
// Source C: "Question Bank v2.0" (11th/12th streams + parent sub-sections)
// This script is a transcription tool; it does not invent content. Where the
// source is unreadable it records the gap in questionBank.validation.json.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(__dirname, "..", "src", "data");

// ---------- helpers ----------
const q = (id, text, options, type = "single", extra = {}) => ({ id, text, options, type, ...extra });
const bankQ = (id, text, bank, type = "single", extra_options) => {
  const o = { id, text, bank, type };
  if (extra_options) o.extra_options = extra_options;
  return o;
};
const compound = (id, text, parts, extra = {}) => ({ id, text, type: "compound", parts, ...extra });
const part = (id, label, options, type = "single") => ({ id, label, options, type });
const bankPart = (id, label, bank, type = "single", extra_options) => {
  const o = { id, label, bank, type };
  if (extra_options) o.extra_options = extra_options;
  return o;
};
const course = (name, duration_years, duration_note) =>
  duration_note ? { name, duration_years, duration_note } : { name, duration_years };
const degree = (id, name, courses, banks) => ({ id, name, courses, banks });
const stream = (id, label, eleventh_questions, twelfth_questions) => ({
  id,
  label,
  eleventh_questions,
  twelfth_questions,
});
const stageTemplate = (id, label, questions) => ({ id, label, questions });
const parentSection = (id, label, focus, questions) => ({ id, label, focus, questions });
const job = (id, role, degree_id, spec_tags, goal_tags, min_year, salary_lpa, sector) => ({
  id,
  role,
  degree_id,
  spec_tags,
  goal_tags,
  min_year,
  salary_lpa,
  sector,
});

// ---------- shared option sets ----------
const HOURS_WEEK = ["Less than 3", "3 to 6", "7 to 10", "More than 10"];
const HOURS_DAY = ["Less than 3", "3 to 6", "6 to 8", "More than 8"];
const DEVICE = ["Laptop", "Smartphone only", "Both"];
const TIMELINE = ["Within 6 months", "6 to 12 months", "More than 1 year"];
const SEARCH_WINDOW = ["1 to 3 months", "3 to 6 months", "6 to 12 months", "No limit"];

const hoursWeekDevice = (id, text) =>
  compound(id, text, [
    part(`${id}_hours`, "Hours per week", HOURS_WEEK),
    part(`${id}_device`, "Device", DEVICE),
  ]);

const hoursDayDevice = (id, text) =>
  compound(id, text, [
    part(`${id}_hours`, "Hours per day", HOURS_DAY),
    part(`${id}_device`, "Device", DEVICE),
  ]);

const hoursWeekDeviceTimeline = (id, text) =>
  compound(id, text, [
    part(`${id}_hours`, "Hours per week", HOURS_WEEK),
    part(`${id}_device`, "Device", DEVICE),
    part(`${id}_timeline`, "Timeline", TIMELINE),
  ]);

// =====================================================================
// STAGES
// =====================================================================
const stages = [
  { id: "tenth", label: "In 10th", flow: "stream" },
  { id: "eleventh", label: "In 11th", flow: "stream" },
  { id: "twelfth", label: "In 12th", flow: "stream" },
  { id: "graduation", label: "In College (Graduation)", flow: "degree" },
  { id: "recent_graduate", label: "Recent Graduate", flow: "degree" },
  { id: "parent", label: "Parent", flow: "parent" },
];

// =====================================================================
// CLASS 10 STREAM DISCOVERY QUESTIONS (Approved P6-TECH-03)
// =====================================================================
const tenthQuestions = [
  q(
    "c10_q1",
    "Which school subjects do you enjoy or feel strongest in right now?",
    [
      "Mathematics",
      "Science (Physics, Chemistry, Biology)",
      "Social Studies (History, Civics, Geography)",
      "English or Languages",
      "Computer Applications / IT",
      "Art, Music, or Practical Subjects",
      "Not sure yet",
    ],
    "multi_max3",
  ),
  q("c10_q2", "Which Class 11 stream direction are you most curious about exploring?", [
    "Science (Physics, Chemistry, Maths / Biology)",
    "Commerce (Accounts, Business, Economics)",
    "Arts and Humanities (History, Psychology, Political Science, Languages)",
    "Vocational or Skill-Based Track (IT, Healthcare, Design, Hospitality)",
    "Open to more than one stream",
    "Not sure yet — help me compare all options",
  ]),
  q("c10_q3", "How do you feel about continuing with Mathematics after Class 10?", [
    "I enjoy Maths and want to keep it in Class 11–12",
    "I am comfortable enough with Maths to keep it as an option",
    "I prefer paths without heavy Maths if possible",
    "Not sure yet",
  ]),
  q(
    "c10_q4",
    "What kinds of activities and topics do you enjoy most?",
    [
      "Solving logical puzzles, coding, or working with technology",
      "Science experiments, understanding health, nature, or how things work",
      "Understanding business, money, numbers, or organizing people",
      "Reading, writing, debating, or current affairs",
      "Drawing, visual design, storytelling, or media",
      "Hands-on building, fixing, or practical everyday skills",
      "Helping, mentoring, or supporting people",
      "Not sure yet",
    ],
    "multi_max3",
  ),
  q("c10_q5", "How do you prefer learning and working on school tasks?", [
    "Step-by-step problem solving and numerical reasoning",
    "Observing, experimenting, and lab or real-world investigations",
    "Reading, expressing ideas in writing, and group discussions",
    "Creating visual projects, designs, or practical prototypes",
    "Hands-on workshops, teamwork, and applied tasks",
    "Still figuring out my learning style",
  ]),
  q(
    "c10_q6",
    "Which broad career areas sound interesting to explore after school?",
    [
      "Engineering, Software, or Technology",
      "Medicine, Healthcare, or Life Sciences",
      "Finance, Accounting, Business, or Entrepreneurship",
      "Law, Civil Services, Journalism, or Psychology",
      "Design, Architecture, Animation, or Media",
      "Applied Skills, Hospitality, Aviation, Sports, or Social Work",
      "Not sure yet — show me balanced stream options",
    ],
    "multi_max3",
  ),
];

// =====================================================================
// CLASS 12 HYBRID COMMON CORE (12 Common Core Questions) & CONDITIONALS
// =====================================================================
const twelfthCoreQuestions = [
  q(
    "c12_core_01",
    "Do you have Mathematics (Core or Applied) as one of your Class 12 subjects?",
    [
      "Yes, Core Mathematics",
      "Yes, Applied Mathematics",
      "No, I do not have Mathematics in Class 12",
    ],
    "single",
    { category: "academic_subjects", priority: 1 },
  ),
  q(
    "c12_core_02",
    "What marks do you usually get or expect in your Class 12 exams?",
    [
      "Not declared yet (Expecting 85% or above)",
      "Not declared yet (Expecting 70% to 84%)",
      "Not declared yet (Expecting 55% to 69%)",
      "Not declared yet (Expecting below 55% or unsure)",
      "Results declared (85% or above)",
      "Results declared (70% to 84%)",
      "Results declared (55% to 69%)",
      "Results declared (Below 55%)",
    ],
    "single",
    { category: "academic_marks", priority: 1 },
  ),
  q(
    "c12_core_03",
    "Which subject area are you best at based on your school marks?",
    [
      "Mathematics & Numbers",
      "Physics, Chemistry & Science",
      "Biology & Medical Science",
      "Accounts, Economics & Business",
      "Languages, History & Humanities",
      "Design, Art & Creative Work",
      "Practical & Skill-based Work",
      "Performance is mixed across subjects",
    ],
    "single",
    { category: "academic_ability", priority: 1 },
  ),
  q(
    "c12_core_04",
    "Which subject do you find hardest or struggle with the most?",
    [
      "Maths or number problems",
      "Physics or Chemistry",
      "Biology or heavy science theory",
      "Accounts or Economics",
      "Long essay writing and languages",
      "None, I am fairly balanced",
    ],
    "single",
    { category: "academic_challenge", priority: 1 },
  ),
  q(
    "c12_core_05",
    "What fields or careers do you genuinely like to explore? (Choose up to 3)",
    [
      "Software, Coding, AI & Technology",
      "Engineering, Machines & Core Sciences",
      "Medicine, Healthcare & Life Sciences",
      "Finance, Accounting & Economics",
      "Business, Management & Starting a Company",
      "Law, Public Service & Media",
      "Design, Architecture & Creative Arts",
      "Psychology & Teaching",
      "Hands-on Trades, Hotels & Aviation",
      "Not sure yet, still exploring",
    ],
    "multi_max3",
    { category: "interests", priority: 1 },
  ),
  q(
    "c12_core_06",
    "What practical skills do you already have besides studying textbooks? (Choose up to 3)",
    [
      "Coding, Excel spreadsheets or computer tools",
      "Solving puzzles & working with numbers",
      "Speaking, writing or presenting well",
      "Sketching, making videos or creative design",
      "Lab work, fixing things or hands-on repair",
      "Planning events or leading a team",
      "None yet, mostly focused on school studies",
    ],
    "multi_max3",
    { category: "skills", priority: 1 },
  ),
  q(
    "c12_core_07",
    "What kind of study or work environment do you like best?",
    [
      "Solving deep technical math puzzles",
      "Doing hands-on lab or studio work",
      "Reading, research and writing",
      "Interacting with people and leadership",
      "Creative art, media or design",
      "Not sure yet",
    ],
    "single",
    { category: "learning_style", priority: 1 },
  ),
  q(
    "c12_core_08",
    "How sure are you about what course or career you want after Class 12?",
    [
      "Very clear, I know my goal",
      "Considering 2-3 options and want to compare",
      "No specific career yet, but I know subjects I like",
      "Completely undecided, help me find good options",
    ],
    "single",
    { category: "clarity", priority: 1 },
  ),
  q(
    "c12_core_09",
    "Which entrance exams are you preparing for or planning to take? (Choose up to 3)",
    [
      "Engineering exams (JEE Main / Advanced / CETs)",
      "Medical exam (NEET UG)",
      "University entrance test (CUET UG)",
      "Commerce, Law, Design or Defence exams (CLAT, IPMAT, CA, NDA, NID)",
      "Direct admission based on board marks (no entrance test)",
      "Not started or undecided yet",
    ],
    "multi_max3",
    { category: "exams", priority: 1 },
  ),
  q(
    "c12_core_10",
    "Where do you want to study for your college degree?",
    [
      "In India (Government or top merit colleges)",
      "In India (Government or private universities)",
      "Study abroad directly after Class 12",
      "Open to India or Abroad based on scholarships",
      "Colleges in my home city or flexible/online degrees",
    ],
    "single",
    { category: "destination", priority: 1 },
  ),
  q(
    "c12_core_11",
    "What is a realistic yearly college fee budget for your family?",
    [
      "Up to Rs 2 Lakhs per year (Government or low-fee colleges)",
      "Rs 2 to Rs 5 Lakhs per year",
      "Rs 5 to Rs 12 Lakhs per year",
      "Above Rs 12 Lakhs per year (Private or international colleges)",
      "Not sure, show affordable and scholarship options",
    ],
    "single",
    { category: "budget", priority: 1 },
  ),
  compound(
    "c12_core_12",
    "How many hours do you study daily and what device do you use?",
    [
      part("c12_core_12_hours", "Daily study hours", [
        "Less than 3 hours",
        "3 to 5 hours",
        "5 to 7 hours",
        "More than 7 hours",
      ]),
      part("c12_core_12_device", "Primary device", [
        "Laptop or Desktop",
        "Smartphone only",
        "Both Laptop and Smartphone",
      ]),
    ],
    { category: "study_access", priority: 1 },
  ),
];

const twelfthConditionalQuestions = [
  q(
    "c12_cond_target_clusters",
    "Which college degrees or career paths are you looking at right now? (Choose up to 3)",
    [
      "Engineering (B.Tech / B.E.)",
      "Computer Science & BCA (Coding & Data)",
      "Medical (MBBS / BDS / AYUSH)",
      "Pharmacy, Nursing & Biotech",
      "Chartered Accountancy & Finance (CA / CS / CMA)",
      "Commerce & Business Management (B.Com / BBA / IPMAT)",
      "Economics & Statistics (BA / B.Sc)",
      "Law (BA LL.B / BBA LL.B)",
      "Architecture (B.Arch)",
      "Design, Fashion & Journalism (B.Des / Media)",
      "Defence Services (NDA)",
      "Science Honours & Research (B.Sc)",
      "Vocational & Skill Courses (B.Voc / Polytechnic)",
    ],
    "multi_max3",
    { category: "target_discovery", priority: 1, dependsOn: ["c12_core_08"] },
  ),
  q(
    "c12_cond_discovery_drivers",
    "What is most important to you in the first few years after school? (Choose up to 3)",
    [
      "Building tech, software or apps",
      "A stable professional path (CA, corporate job or government exam)",
      "Helping people directly through healthcare or teaching",
      "Creative design, media or storytelling",
      "Starting practical work and earning early",
      "Keeping multiple degree options open while studying",
    ],
    "multi_max3",
    { category: "undecided_discovery", priority: 1, dependsOn: ["c12_core_08"] },
  ),
  q(
    "c12_cond_undecided_comfort",
    "What type of college course feels best for you while you explore? (Optional — up to 3)",
    [
      "Structured professional degree (Engineering, Medical, Law)",
      "Flexible 3-4 year Honours degree (B.Sc, B.Com, BA)",
      "Practical skill-focused degree (BCA, BBA, Design)",
      "Open to switching to a completely different field",
    ],
    "multi_max3",
    { category: "degree_discovery", optional: true, priority: 2, dependsOn: ["c12_core_08"] },
  ),
  q(
    "c12_cond_specific_exams",
    "Which specific entrance exams are you planning to take? (Choose up to 3)",
    [
      "CA Foundation",
      "CS (CSEET) or CMA Foundation",
      "Management entrances (IPMAT / JIPMAT)",
      "Law entrance (CLAT / AILET)",
      "Design entrance (NID / NIFT / UCEED)",
      "Architecture entrance (NATA / JEE Paper 2)",
      "Defence exam (NDA)",
    ],
    "multi_max3",
    { category: "exams_detail", priority: 2, dependsOn: ["c12_core_09"] },
  ),
  q(
    "c12_cond_exam_readiness",
    "How is your preparation for entrance exams going along with your Class 12 boards?",
    [
      "On track with regular study and mock tests",
      "Good board preparation, but behind on entrance mock tests",
      "Focusing on board exams first, open to CUET or merit admissions",
      "Considering a gap year if I don't get my target rank",
      "Just starting, need a practical plan with backup options",
    ],
    "single",
    { category: "exam_readiness", priority: 2, dependsOn: ["c12_core_09"] },
  ),
  q(
    "c12_cond_creative_law_focus",
    "For Law, Design or Media courses, what do you need help with most?",
    [
      "Legal reasoning and general knowledge for CLAT",
      "Design portfolio, sketching and creative aptitude",
      "Media communication and interview preparation",
      "Still comparing Law, Design and Journalism options",
    ],
    "single",
    { category: "domain_followup", priority: 2, dependsOn: ["c12_cond_target_clusters", "c12_cond_specific_exams"] },
  ),
  q(
    "c12_cond_abroad_readiness",
    "What are your plans for studying abroad after Class 12? (Choose up to 3)",
    [
      "Targeting USA, UK, Canada or Australia",
      "Targeting Europe, Singapore or UAE",
      "Need help with English tests (IELTS / TOEFL / PTE)",
      "Need universities with strong scholarships or low tuition",
      "Just comparing studying abroad with Indian colleges",
    ],
    "multi_max3",
    { category: "study_abroad", priority: 2, dependsOn: ["c12_core_10"] },
  ),
  q(
    "c12_cond_maths_bridge",
    "Some of your chosen fields require Class 12 Mathematics. How would you like to handle this?",
    [
      "Show me non-Maths options (BCA, B.Com, BBA, Law, Design)",
      "Focus only on degrees where Maths is not compulsory",
      "Check university rules for Maths exceptions or bridge courses",
    ],
    "single",
    { category: "eligibility_bridge", priority: 2, dependsOn: ["c12_core_01", "c12_core_05"] },
  ),
  q(
    "c12_cond_backup_strategy",
    "What is your backup plan if competition is too high? (Optional)",
    [
      "A similar degree in the same stream (like B.Sc or BCA)",
      "Switching to Management, Law, Design or Economics",
      "A skill-based diploma or early job training",
      "Only try a 1-year drop if I have a safe college admission backup",
    ],
    "single",
    { category: "backup_strategy", optional: true, priority: 3, dependsOn: ["c12_core_08", "c12_core_09"] },
  ),
];

// =====================================================================
// STREAMS (Question Bank v2.0, Sections 1 and 2 + Class 12 Stream Modules)
// =====================================================================
const PREP_11 = [
  "Just started",
  "Studying regularly but no coaching",
  "Joined coaching",
  "Self study with online resources",
  "Not started yet",
];
const BOARDS = ["Doing well", "Average, need to improve", "Struggling", "Just started focusing"];

const streams = [
  stream(
    "science_pcm",
    "Science PCM",
    [
      q("pcm11_q1", "Why did you choose PCM?", [
        "I enjoy Maths and problem solving",
        "Family or school suggestion",
        "Want to be an engineer",
        "Marks allowed it",
        "Not sure yet",
      ]),
      q("pcm11_q2", "What do you want after 12th?", [
        "Engineering (JEE)",
        "CS and coding",
        "Architecture",
        "Defence (NDA)",
        "Maths or science honours",
        "Not sure yet",
      ]),
      q("pcm11_q3", "What do you enjoy most?", [
        "Solving problems",
        "Coding",
        "Drawing and design",
        "Physics concepts",
        "Maths",
        "Building things",
      ]),
      q("pcm11_q4", "Where are you in your preparation?", PREP_11),
      q("pcm11_q5", "What is your strongest subject right now?", [
        "Physics",
        "Chemistry",
        "Maths",
        "Equal in all",
        "Struggling in all",
      ]),
      hoursWeekDevice(
        "pcm11_q6",
        "How many hours a week can you give to extra preparation, and what device do you have?"
      ),
    ],
    [
      q(
        "c12_pcm_elective",
        "What is your 5th or extra subject along with Physics, Chemistry, and Maths?",
        [
          "Computer Science / Coding",
          "Economics / Engineering Graphics",
          "Physical Education / Fine Arts / Language",
          "Biotechnology / Vocational subject",
        ],
        "single",
        { category: "stream_subjects", priority: 1 },
      ),
    ]
  ),
  stream(
    "science_pcb",
    "Science PCB",
    [
      q("pcb11_q1", "Why did you choose PCB?", [
        "I want to be a doctor",
        "Interest in biology",
        "Family suggestion",
        "Marks allowed it",
        "Not sure yet",
      ]),
      q("pcb11_q2", "What do you want after 12th?", [
        "Medicine (NEET)",
        "Pharmacy",
        "Nursing",
        "Biotechnology",
        "Agriculture",
        "Paramedical",
        "Not sure yet",
      ]),
      q("pcb11_q3", "What do you enjoy most?", [
        "Understanding how the body works",
        "Lab work",
        "Helping people",
        "Research",
        "Not sure yet",
      ]),
      q("pcb11_q4", "Where are you in your preparation?", PREP_11),
      q("pcb11_q5", "What is your strongest subject right now?", [
        "Biology",
        "Chemistry",
        "Physics",
        "Equal in all",
        "Struggling in all",
      ]),
      hoursWeekDevice(
        "pcb11_q6",
        "How many hours a week can you give to extra preparation, and what device do you have?"
      ),
    ],
    [
      q(
        "c12_pcb_subjects",
        "What is your 5th subject combination along with Physics, Chemistry, and Biology?",
        [
          "Standard PCB (with Physical Education or Language)",
          "PCB with Biotechnology, Psychology or Home Science",
          "PCB with Mathematics as an extra subject",
          "Not sure / other subject combination",
        ],
        "single",
        { category: "stream_subjects", priority: 1 },
      ),
    ]
  ),
  stream(
    "science_pcmb",
    "Science PCMB",
    [
      q("pcmb11_q1", "Why did you choose PCMB?", [
        "Keeping both engineering and medical options open",
        "Not decided yet",
        "School suggested it",
        "Interest in both",
        "Not sure yet",
      ]),
      q("pcmb11_q2", "Which direction are you leaning toward?", [
        "Engineering (JEE)",
        "Medicine (NEET)",
        "Both equally",
        "Not decided yet",
      ]),
      q("pcmb11_q3", "What do you enjoy most?", [
        "Maths and problem solving",
        "Biology and life sciences",
        "Physics concepts",
        "Chemistry",
        "Not sure yet",
      ]),
      q("pcmb11_q4", "Where are you in your preparation?", [
        "Just started",
        "Studying regularly but no coaching",
        "Joined coaching",
        "Preparing for both JEE and NEET",
        "Not started yet",
      ]),
      q("pcmb11_q5", "What is your strongest subject right now?", [
        "Physics",
        "Chemistry",
        "Maths",
        "Biology",
        "Equal in all",
        "Struggling in all",
      ]),
      hoursWeekDevice(
        "pcmb11_q6",
        "How many hours a week can you give to extra preparation, and what device do you have?"
      ),
    ],
    [
      q(
        "c12_pcmb_leaning",
        "Since you have both Maths and Biology, which field do you lean toward more?",
        [
          "More toward Maths, Engineering or Coding",
          "More toward Biology, Medicine or Medical Science",
          "Interested in both (Biotech, Biomedical or Data Science)",
          "Keeping both open, still undecided between Maths and Bio",
        ],
        "single",
        { category: "stream_subjects", priority: 1 },
      ),
    ]
  ),
  stream(
    "commerce",
    "Commerce",
    [
      q("com11_q1", "Why did you choose Commerce?", [
        "Interest in business and finance",
        "Want to do CA",
        "Family business",
        "Marks decided it",
        "Not sure yet",
      ]),
      q("com11_q2", "What do you want after 12th?", [
        "CA, CMA or CS",
        "BBA or MBA path",
        "B.Com",
        "Banking and finance jobs",
        "Government exams",
        "Not sure yet",
      ]),
      q("com11_q3", "What do you enjoy most?", [
        "Numbers and accounts",
        "Business and marketing",
        "Economics",
        "Stock markets",
        "Not sure yet",
      ]),
      q("com11_q4", "Do you have Maths in your Commerce stream?", [
        "Yes, I have Maths",
        "No, I do not have Maths",
        "Not sure",
      ]),
      q("com11_q5", "What is your strongest subject right now?", [
        "Accountancy",
        "Business Studies",
        "Economics",
        "Maths",
        "Equal in all",
        "Struggling in all",
      ]),
      hoursWeekDevice(
        "com11_q6",
        "How many hours a week can you give to extra preparation, and what device do you have?"
      ),
    ],
    [
      q(
        "c12_com_subjects",
        "Which Commerce subjects do you enjoy or feel most confident in? (Choose up to 3)",
        [
          "Accountancy & Financial Statements",
          "Economics & Policy",
          "Business Studies & Marketing",
          "Entrepreneurship & Management",
          "Computer Applications & IT",
          "Legal Studies / Commercial Law",
        ],
        "multi_max3",
        { category: "stream_subjects", priority: 1 },
      ),
    ]
  ),
  stream(
    "arts_humanities",
    "Arts and Humanities",
    [
      q("arts11_q1", "Why did you choose Arts?", [
        "Interest in history, politics or society",
        "Want to prepare for UPSC",
        "Want to do law",
        "Creative interest",
        "Marks decided it",
        "Not sure yet",
      ]),
      q("arts11_q2", "What do you want after 12th?", [
        "Government jobs (UPSC, State PSC)",
        "Law (CLAT)",
        "Journalism or media",
        "Psychology",
        "Teaching",
        "Design or fine arts",
        "Not sure yet",
      ]),
      q("arts11_q3", "What do you enjoy most?", [
        "Reading and writing",
        "Current affairs and politics",
        "Speaking and debate",
        "Creative work",
        "Helping people",
        "Not sure yet",
      ]),
      q("arts11_q4", "Which subject do you enjoy most?", [
        "History",
        "Political Science",
        "Psychology",
        "Sociology",
        "English",
        "Economics",
        "Fine Arts or Music",
        "Geography",
      ]),
      q("arts11_q5", "Where are you in your preparation?", [
        "Just attending classes",
        "Reading extra on my own",
        "Preparing for a specific entrance exam",
        "Not started yet",
      ]),
      hoursWeekDevice(
        "arts11_q6",
        "How many hours a week can you give to extra preparation, and what device do you have?"
      ),
    ],
    [
      q(
        "c12_arts_subjects",
        "Which Humanities subjects are you studying in Class 12? (Choose up to 3)",
        [
          "Economics",
          "Political Science / Legal Studies",
          "Psychology",
          "History / Sociology / Geography",
          "English / Literature / Mass Media",
          "Fine Arts / Performing Arts / Design",
        ],
        "multi_max3",
        { category: "stream_subjects", priority: 1 },
      ),
    ]
  ),
  stream(
    "vocational",
    "Vocational",
    [
      q("voc11_q1", "What is your vocational subject?", [
        "IT and Computer Science",
        "Healthcare and Paramedical",
        "Tourism and Hospitality",
        "Agriculture",
        "Retail and Business",
        "Beauty and Wellness",
        "Other",
      ]),
      q("voc11_q2", "Why did you choose this vocational subject?", [
        "Personal interest",
        "School only offered this",
        "Want a skill-based job quickly",
        "Family suggestion",
        "Not sure yet",
      ]),
      q("voc11_q3", "What do you want after 12th?", [
        "Job directly after 12th",
        "Diploma or ITI",
        "Polytechnic",
        "Regular degree (B.Sc, BCA, BBA)",
        "Government exam",
        "Not sure yet",
      ]),
      q("voc11_q4", "What do you enjoy most in your vocational subject?", [
        "Practical and hands-on work",
        "Theory and concepts",
        "Using technology",
        "Working with people",
        "Not sure yet",
      ]),
      q("voc11_q5", "Where are you right now?", [
        "Just learning basics",
        "Doing well in practicals",
        "Struggling with theory",
        "Looking for internship or apprenticeship",
        "Not started preparing for next step",
      ]),
      hoursWeekDevice(
        "voc11_q6",
        "How many hours a week can you give to extra preparation, and what device do you have?"
      ),
    ],
    [
      q(
        "c12_voc_domain",
        "Which vocational trade or skill subject are you studying in Class 12?",
        [
          "IT, Software & Digital Applications",
          "Healthcare, Paramedical & Wellness",
          "Banking, Retail & Business Operations",
          "Tourism, Hospitality & Aviation",
          "Engineering Trades, Auto & Electronics",
          "Media, Design & Creative Trades",
          "Agriculture & Food Processing",
          "Other vocational subject",
        ],
        "single",
        { category: "stream_subjects", priority: 1 },
      ),
    ]
  ),
];

// =====================================================================
// DEGREES (Question Bank, Part B)
// =====================================================================
const degrees = [
  degree(
    "engineering",
    "Engineering",
    [course("B.Tech / B.E.", 4)],
    {
      S: ["CSE or IT", "AI/ML or Data Science", "ECE", "EEE", "Mechanical", "Civil", "Chemical", "Biotechnology", "Other branch"],
      I: ["Coding", "Building machines or hardware", "CAD and design", "Data and AI", "Research", "Managing projects", "Starting a company"],
      K: ["Programming", "CAD", "Electronics and circuits", "Excel and data", "Communication", "None yet"],
      E: ["College project", "Internship", "Hackathon", "GitHub or portfolio", "Certifications", "Research paper", "None yet"],
      G: ["Software or IT job", "Core engineering job", "M.Tech or MS abroad", "MBA", "GATE, PSU or government jobs", "Startup", "Not sure"],
      X: ["GATE", "GRE or IELTS", "CAT", "PSU exams", "Campus placement prep", "Coding practice (DSA)", "Skill certifications"],
    }
  ),
  degree(
    "medicine_healthcare",
    "Medicine and Healthcare",
    [
      course("MBBS", 5, "5.5 years, includes internship"),
      course("BDS", 5),
      course("BAMS / BHMS", 5, "5.5 years"),
      course("B.Pharm", 4),
      course("BPT", 4, "4.5 years"),
      course("B.Sc Nursing", 4),
      course("BMLT and allied health", 3, "3 to 4 years"),
    ],
    {
      S: ["General clinical", "Surgery side", "Diagnostics and lab", "Pharmacy", "Physiotherapy and rehab", "Nursing and patient care", "Public health", "Not sure yet"],
      I: ["Treating patients", "Surgery", "Research", "Public health", "Hospital management", "Pharma industry", "Rehab and physiotherapy", "Lab and diagnostics"],
      K: ["Patient communication", "Clinical skills", "Lab techniques", "Research and writing", "Basic biostatistics", "Medical coding", "None yet"],
      E: ["Clinical postings", "Internship", "Research project", "Health camps or volunteering", "Certifications (such as BLS)", "None yet"],
      G: ["PG specialization", "Own practice or clinic", "Hospital job", "Pharma or clinical research", "MPH or healthcare management", "Study or work abroad", "Not sure"],
      X: ["NEET-PG or NEXT", "USMLE or PLAB", "GPAT", "GRE or IELTS", "State health exams", "Clinical research certificates"],
    }
  ),
  degree(
    "computer_applications",
    "Computer Applications",
    [course("BCA", 3), course("B.Sc Computer Science or IT", 3), course("BCA Honours", 4)],
    {
      S: ["Web development", "App development", "Data and AI", "Cybersecurity", "Cloud and DevOps", "Gaming and animation", "Testing and QA", "Not sure"],
      I: ["Building apps and websites", "Data and AI", "Security", "UI and design", "Games", "IT support", "Starting a tech company"],
      K: ["C, Java or Python", "HTML, CSS and JavaScript", "SQL", "Git", "Problem solving", "Communication", "None yet"],
      E: ["Personal or college projects", "Internship", "GitHub profile", "Hackathon", "Freelancing", "Cloud or Google certifications", "None yet"],
      G: ["Software job", "MCA", "MBA", "Startup or freelancing", "Government IT jobs", "MS abroad", "Not sure"],
      X: ["NIMCET", "CUET-PG", "GATE", "Cloud certifications (AWS, Azure)", "DSA practice", "Interview practice"],
    }
  ),
  degree(
    "commerce_finance",
    "Commerce and Finance",
    [
      course("B.Com", 3),
      course("B.Com Honours", 3, "3 to 4 years"),
      course("BAF / BFM", 3),
      course("B.Com with CA, CMA or CS", 3),
    ],
    {
      S: ["Accounting and taxation", "Banking and finance", "Investments and stock markets", "Insurance", "Auditing", "Financial analytics", "Not sure"],
      I: ["Accounting", "Stock markets", "Banking", "Taxation", "Financial analysis", "Insurance", "Business and entrepreneurship"],
      K: ["Tally", "Excel", "Accounting basics", "GST and taxation", "Financial modeling basics", "Communication", "None yet"],
      E: ["Internship (CA firm, bank, company)", "CA, CMA or CS foundation cleared", "Part-time accounting work", "Online certifications", "Stock market practice", "None yet"],
      G: ["CA, CMA or CFA", "Banking jobs", "Finance or analyst job", "MBA or M.Com", "Government exams", "Own practice or business", "Study abroad", "Not sure"],
      X: ["CA", "CMA", "CFA", "ACCA", "CS", "IBPS or SBI exams", "CAT", "NISM certifications"],
    }
  ),
  degree(
    "business_management",
    "Business and Management",
    [course("BBA", 3), course("BMS / BBM", 3), course("BBA Honours", 4), course("Integrated MBA", 5)],
    {
      S: ["Marketing", "Finance", "HR", "Operations", "Entrepreneurship", "Business analytics", "International business", "Not sure"],
      I: ["Selling and persuading", "Numbers", "Managing people", "Creating content", "Organizing events", "Solving problems", "Starting a business"],
      K: ["English speaking", "Excel", "Social media", "Design basics", "Sales", "Leadership", "None yet"],
      E: ["Club or event work", "Internship", "Live project", "Freelance work", "Helping in a family business", "Certifications", "None yet"],
      G: ["MBA", "Corporate job", "Own startup", "Family business", "Government or banking exams", "Study abroad", "Not sure"],
      X: ["CAT", "XAT", "CMAT", "MAT", "IPMAT", "GMAT", "Digital marketing or analytics certifications"],
    }
  ),
  degree(
    "science",
    "Science",
    [
      course("B.Sc Physics, Chemistry, Maths, Statistics", 3),
      course("B.Sc Botany, Zoology, Life Sciences", 3),
      course("B.Sc Biotechnology, Microbiology", 3),
      course("B.Sc Honours", 3, "3 to 4 years"),
    ],
    {
      S: ["Physics", "Chemistry", "Mathematics", "Statistics", "Botany, Zoology or Life Sciences", "Biotechnology", "Microbiology", "Other"],
      I: ["Lab work", "Research", "Data and statistics", "Teaching", "Applied science in industry", "Medical or health science", "Technology"],
      K: ["Lab techniques", "Data analysis (Excel, Python, R)", "Research writing", "Mathematics", "Communication", "None yet"],
      E: ["Lab internship", "Research project", "Summer fellowship", "Tutoring or teaching", "Science competitions", "Certifications", "None yet"],
      G: ["M.Sc", "PhD or research", "Industry job (pharma, chemical, analytics)", "Teaching or lectureship", "Government exams", "Study abroad", "Not sure"],
      X: ["CUET-PG", "IIT JAM", "CSIR-NET", "GATE", "UGC NET or SET", "GRE", "Python or data certifications"],
    }
  ),
  degree(
    "arts_humanities",
    "Arts and Humanities",
    [
      course("BA", 3),
      course("BA Honours", 3, "3 to 4 years"),
      course("BA Journalism and Mass Communication", 3),
      course("BA Psychology", 3),
    ],
    {
      S: ["History", "Political Science", "English", "Economics", "Sociology", "Psychology", "Journalism and Mass Communication", "Geography or Public Administration", "Languages"],
      I: ["Current affairs and civil services", "Writing", "Speaking and debate", "Teaching", "Media and content", "Social work", "Psychology and counseling", "Research"],
      K: ["Writing", "English speaking", "Research", "Content creation", "Computer basics", "A foreign language", "None yet"],
      E: ["College magazine or blog", "Debate or MUN", "Media or NGO internship", "Volunteering", "Certifications", "None yet"],
      G: ["Government jobs (UPSC, State PSC, SSC)", "MA", "Teaching (B.Ed, TET, NET)", "Media and content", "NGO or social sector", "Corporate roles (HR, communications)", "Study abroad", "Not sure"],
      X: ["UPSC", "State PSC", "SSC", "UGC NET", "CTET or state TET", "CUET-PG", "IELTS"],
    }
  ),
  degree(
    "law",
    "Law",
    [course("BA LLB", 5), course("BBA LLB", 5), course("B.Com LLB", 5), course("LLB", 3, "after graduation")],
    {
      S: ["Corporate law", "Criminal law", "Civil law", "Constitutional and public law", "Intellectual property", "Cyber law", "Family law", "International law", "Not sure"],
      I: ["Courtroom advocacy", "Corporate and contracts", "Research and writing", "Judiciary", "Policy", "Negotiation and mediation", "Human rights"],
      K: ["Legal writing and drafting", "Legal research", "Public speaking and moots", "Reading case law", "English", "None yet"],
      E: ["Moot court", "Internship with advocate or firm", "Legal aid clinic", "Research paper", "Debate or MUN", "None yet"],
      G: ["Litigation", "Corporate law firm", "Judiciary", "LLM", "Government legal services", "In-house or compliance", "Civil services", "Study abroad", "Not sure"],
      X: ["CLAT-PG", "AIBE", "Judicial services exams", "UGC NET Law", "State PSC", "IELTS or LSAT"],
    }
  ),
  degree(
    "design_craft",
    "Design and Craft",
    [
      course("B.Des", 4),
      course("BFA", 3, "3 to 4 years"),
      course("B.Arch", 5),
      course("Fashion Design", 4),
      course("Animation and Multimedia", 3),
      course("Interior Design", 4),
    ],
    {
      S: ["UX and UI", "Graphic and visual", "Product and industrial", "Fashion and textile", "Interior", "Animation and VFX", "Architecture", "Photography and film"],
      I: ["Digital design", "Making things by hand", "Fashion", "Storytelling and animation", "Spaces and architecture", "Branding", "User research"],
      K: ["Figma", "Adobe tools", "Sketching", "3D or CAD", "Photography or video", "Communication", "None yet"],
      E: ["Portfolio projects", "Studio internship", "Freelance work", "Design competitions", "Exhibitions", "Certifications", "None yet"],
      G: ["Design job at a company or studio", "Freelancing", "M.Des or higher studies", "Own brand or studio", "Study abroad", "Not sure"],
      X: ["NID DAT", "UCEED", "CEED", "NIFT", "NATA or JEE B.Arch", "Portfolio review preparation", "Tool certifications"],
    }
  ),
  degree(
    "agriculture_environment",
    "Agriculture and Environment",
    [
      course("B.Sc Agriculture", 4),
      course("B.Tech Agricultural Engineering", 4),
      course("B.Sc Horticulture or Forestry", 4),
      course("B.Sc Environmental Science", 3),
      course("B.Tech Food Technology", 4),
      course("BVSc and Animal Husbandry", 5, "5.5 years"),
    ],
    {
      S: ["Agronomy", "Horticulture", "Soil science", "Plant protection", "Forestry", "Environmental science", "Food technology", "Agribusiness", "Veterinary and animal science"],
      I: ["Farming practice", "Research", "Agribusiness and startups", "Environment and sustainability", "Food processing", "Forestry and wildlife", "Government schemes"],
      K: ["Field work", "Lab techniques", "Data analysis", "GIS and remote sensing", "Talking to farmers", "Agribusiness basics", "None yet"],
      E: ["Farm or field training", "Research project", "NGO or government scheme work", "Agri startup", "Certifications", "None yet"],
      G: ["Government jobs (agri officer, forest service)", "M.Sc or PhD", "Agribusiness company job", "Own farm or agri startup", "Environmental consulting", "Study abroad", "Not sure"],
      X: ["ICAR AIEEA-PG", "ICAR JRF or NET", "State agriculture services", "Indian Forest Service", "NABARD Grade A", "GATE", "GIS certifications"],
    }
  ),
  degree(
    "education",
    "Education",
    [
      course("B.Ed", 2),
      course("D.El.Ed", 2),
      course("Integrated B.A. B.Ed or B.Sc B.Ed", 4),
      course("B.El.Ed", 4),
      course("B.P.Ed", 3),
    ],
    {
      S: ["Primary teaching", "Secondary teaching", "Subject teaching (Maths, Science, English, Social Studies)", "Special education", "Physical education", "Early childhood", "Educational technology"],
      I: ["Classroom teaching", "Curriculum and content creation", "Counseling", "EdTech", "Special needs education", "School leadership", "Coaching and tutoring"],
      K: ["Classroom communication", "Lesson planning", "Subject knowledge", "Digital teaching tools", "English", "None yet"],
      E: ["Practice teaching", "Tutoring", "School internship", "Content creation", "Volunteering", "None yet"],
      G: ["Government school teacher", "Private school teacher", "Lecturer (NET)", "EdTech job", "Coaching or own tuition", "M.Ed", "Study abroad", "Not sure"],
      X: ["CTET", "State TET", "UGC NET or SET", "KVS or NVS", "DSSSB", "M.Ed entrance", "Digital teaching certifications"],
    }
  ),
  degree(
    "other_professional",
    "Other Professional Programs",
    [
      course("Hotel Management", 3, "3 to 4 years"),
      course("Aviation and Airline courses", 3),
      course("Tourism and Travel", 3),
      course("Event Management", 3),
      course("Bachelor of Social Work", 3),
      course("Sports Management and Sports Science", 3),
      course("Culinary Arts", 3),
    ],
    {
      S: ["Hospitality", "Aviation", "Tourism and travel", "Event management", "Social work", "Sports management", "Culinary", "Other"],
      I: ["Customer service", "Travel", "Events", "Cooking", "Aviation", "Helping communities", "Sports", "Managing operations"],
      K: ["Communication", "English or a foreign language", "Customer handling", "Presentation and grooming", "Technical skill of the field", "Computer basics", "None yet"],
      E: ["Industry internship (hotel, airline, event)", "Industrial training", "Part-time job", "Volunteering", "Certifications", "None yet"],
      G: ["Job in the industry", "Work abroad (cruise, hotel chains, airlines)", "Own business", "Higher studies", "Government jobs", "Not sure"],
      X: ["NCHMCT JEE", "Airline entrance tests", "IELTS", "Foreign language certificates", "Industry certifications"],
    }
  ),
];

// =====================================================================
// STAGE TEMPLATES (Question Bank, Part A)
// =====================================================================
const LACK_OPTIONS = [
  "Confidence and communication",
  "Technical skills",
  "Practical experience",
  "Contacts and guidance",
  "Clarity on my goal",
  "Money and resources",
];
const PROCESS_OPTIONS = [
  "Not started yet",
  "Preparing for exams (from list X)",
  "Registered with placement cell",
  "Applying to jobs or colleges",
  "Have an offer or admission",
  "Business idea ready",
];
const WORRY_OPTIONS = [
  "Interviews",
  "Resume and profile",
  "Exam score",
  "No experience",
  "No contacts",
  "Financial pressure",
  "Family expectations",
];

const stageTemplates = [
  stageTemplate("first_year", "First Year", [
    bankQ("fy_q1", "Which branch or specialization are you in, or interested in?", "S"),
    q("fy_q2", "Why did you choose this degree?", [
      "Personal interest",
      "Family decision",
      "Good scope and jobs",
      "Marks decided it",
      "Did not get first choice",
      "Not sure",
    ]),
    bankQ("fy_q3", "What do you want after graduation?", "G"),
    bankQ("fy_q4", "What do you enjoy most?", "I", "multi_max3"),
    bankQ("fy_q5", "What can you do right now?", "K", "multi"),
    hoursWeekDevice(
      "fy_q6",
      "How many hours a week can you give to extra learning, and what device do you have?"
    ),
  ]),
  stageTemplate("second_year", "Second Year", [
    bankQ("sy_q1", "Have you chosen a specialization?", "S", "single", ["Not yet"]),
    bankQ("sy_q2", "What have you done outside classes?", "E", "multi"),
    bankQ("sy_q3", "What is your plan after graduation?", "G"),
    bankQ("sy_q4", "What are your strongest skills right now?", "K", "multi"),
    q("sy_q5", "What do you feel you lack most?", LACK_OPTIONS),
    hoursWeekDevice("sy_q6", "How many hours a week can you give, and what device do you have?"),
  ]),
  stageTemplate("third_year", "Third Year", [
    bankQ("ty_q1", "Which focus area or electives are you going for?", "S"),
    bankQ("ty_q2", "What experience do you have so far?", "E", "multi"),
    compound("ty_q3", "What is your plan after graduation, and how sure are you?", [
      bankPart("ty_q3_goal", "Plan after graduation", "G"),
      part("ty_q3_sure", "How sure are you about this goal", ["Very sure", "Somewhat sure", "Not sure"]),
    ]),
    bankQ("ty_q4", "What are your strongest skills?", "K", "multi"),
    bankQ("ty_q5", "Which exam, test, or certification are you preparing for or planning?", "X", "multi", ["None yet"]),
    hoursWeekDevice("ty_q6", "How many hours a week can you give, and what device do you have?"),
  ]),
  stageTemplate("fourth_year", "Fourth Year", [
    bankQ("fry_q1", "What is your main focus area now?", "S"),
    bankQ("fry_q2", "What experience do you have?", "E", "multi"),
    bankQ("fry_q3", "What is your plan after graduation?", "G"),
    bankQ("fry_q4", "What are your strongest selling points?", "K", "multi"),
    q("fry_q5", "Where are you in your preparation?", PROCESS_OPTIONS),
    hoursWeekDeviceTimeline(
      "fry_q6",
      "How many hours a week can you give, and when do you need to start earning or studying further?"
    ),
  ]),
  stageTemplate("final_year", "Final Year", [
    bankQ("finy_q1", "What are you aiming for right after graduation?", "G"),
    compound("finy_q2", "What is your specialization, and what experience do you have?", [
      bankPart("finy_q2_spec", "Specialization", "S"),
      bankPart("finy_q2_exp", "Experience", "E", "multi"),
    ]),
    q("finy_q3", "Where are you in the process?", PROCESS_OPTIONS),
    bankQ("finy_q4", "What are your strongest selling points?", "K", "multi"),
    q("finy_q5", "What worries you most?", WORRY_OPTIONS),
    hoursWeekDeviceTimeline(
      "finy_q6",
      "How many hours a week can you give, and when do you need to start earning or begin further studies?"
    ),
  ]),
  stageTemplate("recent_graduate", "Recent Graduate", [
    q("rg_q1", "When did you graduate?", ["Less than 3 months ago", "3 to 12 months ago", "More than 1 year ago"]),
    q("rg_q2", "What are you doing right now?", [
      "Job hunting",
      "Preparing for exams or entrance",
      "Working already",
      "Running a business",
      "Doing higher studies",
      "Doing nothing yet",
    ]),
    bankQ("rg_q3", "What do you want in the next 12 months?", "G"),
    compound("rg_q4", "What is your specialization, and what experience do you have?", [
      bankPart("rg_q4_spec", "Specialization", "S"),
      bankPart("rg_q4_exp", "Experience", "E", "multi"),
    ]),
    bankQ("rg_q5", "What are your strongest selling points?", "K", "multi"),
    q("rg_q6", "What is stopping you right now?", [
      "Few or no interview calls",
      "Weak interviews",
      "No experience",
      "Low exam score",
      "No clarity on goal",
      "Family or money pressure",
      "Skills do not match jobs",
    ]),
    compound("rg_q7", "How long can you search, and are you open to relocating?", [
      part("rg_q7_window", "How long can you search before you need income", SEARCH_WINDOW),
      part("rg_q7_relocate", "Open to relocating", ["Yes", "No"]),
    ]),
  ]),
];

// =====================================================================
// YEARS BY DURATION
// =====================================================================
const yearsByDuration = {
  2: ["first_year", "final_year"],
  3: ["first_year", "second_year", "final_year"],
  4: ["first_year", "second_year", "third_year", "final_year"],
  5: ["first_year", "second_year", "third_year", "fourth_year", "final_year"],
};

// =====================================================================
// PARENT SECTIONS (Question Bank v2.0, Section 3)
// =====================================================================
const parentSections = [
  parentSection("after_10th", "After 10th", "Help choose the right stream", [
    q("p10_q1", "What is your child interested in?", [
      "Science and technology",
      "Business and money",
      "Reading, writing and current affairs",
      "Creative work (art, design, music)",
      "Helping people",
      "Not sure yet",
      "My child is also confused",
    ]),
    q("p10_q2", "What do you expect from your child's career?", [
      "A stable government job",
      "A high paying corporate job",
      "Own business or family business",
      "Study abroad",
      "Doctor or engineer",
      "Whatever makes them happy",
      "Not sure",
    ]),
    q("p10_q3", "What is your child's strongest subject in 10th?", [
      "Maths",
      "Science",
      "Social studies",
      "English",
      "All equal",
      "Struggling in most",
    ]),
    q("p10_q4", "What is your budget for higher education?", [
      "Up to 2 lakhs per year",
      "2 to 5 lakhs per year",
      "5 to 10 lakhs per year",
      "More than 10 lakhs",
      "Not sure yet",
    ]),
    q("p10_q5", "Does your family have a business your child may join?", [
      "Yes, we want them to join",
      "Yes, but it is their choice",
      "No family business",
    ]),
    q("p10_q6", "How involved are you in your child's studies and career decisions?", [
      "Very involved, I guide everything",
      "Involved but I give them freedom",
      "They decide, I support",
      "I am not sure how to help",
    ]),
  ]),
  parentSection("in_11th", "In 11th", "Support stream and entrance prep", [
    q("p11_q1", "Which stream is your child in?", [
      "Science PCM",
      "Science PCB",
      "Science PCMB",
      "Commerce",
      "Arts and Humanities",
      "Vocational",
      "Not sure",
    ]),
    q("p11_q2", "Is your child clear about what they want after 12th?", [
      "Yes, very clear",
      "Somewhat clear",
      "Not clear at all",
      "They say they know but I am not sure",
    ]),
    q("p11_q3", "What is your expectation for your child after 12th?", [
      "Engineering or medicine",
      "CA or finance",
      "Government job",
      "Business or MBA",
      "Study abroad",
      "Their choice",
      "Not sure",
    ]),
    q("p11_q4", "Is your child attending coaching or extra classes?", [
      "Yes, offline coaching",
      "Yes, online coaching",
      "Self study only",
      "No extra preparation yet",
    ]),
    q("p11_q5", "What is your biggest concern as a parent right now?", [
      "My child is not studying enough",
      "Too much pressure on them",
      "Wrong stream choice",
      "Financial planning for college",
      "No guidance available",
      "Not sure how to help",
    ]),
    q("p11_q6", "What is your budget for college and coaching?", [
      "Up to 2 lakhs per year",
      "2 to 5 lakhs per year",
      "5 to 10 lakhs per year",
      "More than 10 lakhs",
      "Not decided yet",
    ]),
  ]),
  parentSection("in_12th", "In 12th", "College options and entrance exams", [
    q("p12_q1", "Which stream is your child in?", [
      "Science PCM",
      "Science PCB",
      "Science PCMB",
      "Commerce",
      "Arts and Humanities",
      "Vocational",
    ]),
    q("p12_q2", "What entrance exam is your child preparing for?", [
      "JEE",
      "NEET",
      "CLAT",
      "CUET",
      "CA Foundation",
      "NDA",
      "No entrance exam",
      "Not sure",
    ]),
    q("p12_q3", "What is your expectation after 12th?", [
      "Top engineering or medical college",
      "Good degree college",
      "CA or professional course",
      "Government job path",
      "Study abroad",
      "Their choice",
      "Not sure",
    ]),
    q("p12_q4", "What is your biggest concern right now?", [
      "Board exam performance",
      "Entrance exam score",
      "College fees and admission",
      "My child has no direction",
      "Too much stress on my child",
      "Not sure",
    ]),
    q("p12_q5", "What is your budget for college?", [
      "Up to 2 lakhs per year",
      "2 to 5 lakhs per year",
      "5 to 10 lakhs per year",
      "More than 10 lakhs",
      "Not decided yet",
    ]),
    q("p12_q6", "Have you started researching colleges or courses?", [
      "Yes, we have a list ready",
      "Somewhat, still exploring",
      "No, not started yet",
      "Need help with this",
    ]),
  ]),
  parentSection("in_graduation", "In Graduation", "Support college life and career", [
    compound("pg_q1", "What degree and year is your child in?", [
      part("pg_q1_degree", "Degree", [
        "Engineering",
        "Medicine",
        "Commerce",
        "BBA or Management",
        "Arts",
        "Law",
        "Science",
        "Design",
        "Other",
      ]),
      part("pg_q1_year", "Current year", [
        "First year",
        "Middle year",
        "Final year",
        "Recent graduate",
      ]),
    ]),
    q("pg_q2", "What is your expectation for your child after graduation?", [
      "Good corporate job",
      "Government job",
      "MBA or higher studies",
      "Study abroad",
      "Own business or startup",
      "Join family business",
      "Their choice",
      "Not sure",
    ]),
    q("pg_q3", "Is your child clear about their goal?", [
      "Yes, very clear and working toward it",
      "Somewhat clear",
      "Not clear, just going with the flow",
      "They seem lost and I am worried",
    ]),
    q("pg_q4", "What is your biggest concern right now?", [
      "No internship or experience",
      "Poor academic performance",
      "No job offers",
      "My child is demotivated",
      "Financial pressure",
      "No guidance",
      "Not sure how to help",
    ]),
    q("pg_q5", "Are you open to your child studying further after graduation?", [
      "Yes, fully supportive",
      "Yes, if it leads to a good job",
      "Only if they get a scholarship",
      "No, need them to start earning",
      "Not sure",
    ]),
    q("pg_q6", "What is your budget for further studies if needed?", [
      "Up to 2 lakhs",
      "2 to 5 lakhs",
      "5 to 10 lakhs",
      "More than 10 lakhs",
      "Not applicable",
    ]),
  ]),
];

// =====================================================================
// JOB LIBRARY (Job Library v1.0)
// =====================================================================
const jobLibrary = [
  // Engineering — 22
  job("eng_01", "Software Developer / SDE", "engineering", ["CSE", "IT", "AI/ML", "Data Science"], ["Software job", "Startup"], "final_year", "4–18", "IT / Tech"),
  job("eng_02", "Data Analyst", "engineering", ["CSE", "IT", "AI/ML", "Data Science"], ["Software job", "Startup"], "final_year", "4–12", "IT / Analytics"),
  job("eng_03", "Data Scientist", "engineering", ["AI/ML", "Data Science", "CSE"], ["Software job", "MS abroad"], "recent_graduate", "6–20", "IT / AI"),
  job("eng_04", "Machine Learning Engineer", "engineering", ["AI/ML", "Data Science", "CSE"], ["Software job", "MS abroad"], "recent_graduate", "7–22", "IT / AI"),
  job("eng_05", "Frontend / Backend Developer", "engineering", ["CSE", "IT"], ["Software job", "Startup"], "final_year", "3–14", "IT / Tech"),
  job("eng_06", "DevOps / Cloud Engineer", "engineering", ["CSE", "IT"], ["Software job"], "recent_graduate", "5–18", "IT / Cloud"),
  job("eng_07", "Cybersecurity Analyst", "engineering", ["CSE", "IT", "ECE"], ["Software job"], "final_year", "4–15", "IT / Security"),
  job("eng_08", "Embedded Systems Engineer", "engineering", ["ECE", "EEE"], ["Core engineering job"], "final_year", "3–10", "Electronics"),
  job("eng_09", "VLSI Design Engineer", "engineering", ["ECE", "EEE"], ["Core engineering job", "MS abroad"], "final_year", "4–14", "Electronics"),
  job("eng_10", "Electrical Design Engineer", "engineering", ["EEE"], ["Core engineering job"], "final_year", "3–10", "Power / Energy"),
  job("eng_11", "Mechanical Design Engineer", "engineering", ["Mechanical"], ["Core engineering job"], "final_year", "3–9", "Manufacturing"),
  job("eng_12", "CAD / CAM Engineer", "engineering", ["Mechanical", "Civil"], ["Core engineering job"], "final_year", "3–8", "Manufacturing"),
  job("eng_13", "Civil / Structural Engineer", "engineering", ["Civil"], ["Core engineering job"], "final_year", "3–9", "Infrastructure"),
  job("eng_14", "Construction Project Manager", "engineering", ["Civil"], ["Core engineering job"], "recent_graduate", "4–14", "Infrastructure"),
  job("eng_15", "Process / Chemical Engineer", "engineering", ["Chemical", "Biotechnology"], ["Core engineering job"], "final_year", "3–9", "Chemical / Pharma"),
  job("eng_16", "Biotech Research Associate", "engineering", ["Biotechnology"], ["Core engineering job", "M.Tech"], "final_year", "3–8", "Pharma / Research"),
  job("eng_17", "Product Manager", "engineering", ["CSE", "IT", "Mechanical"], ["MBA", "Startup"], "recent_graduate", "6–20", "Tech / Product"),
  job("eng_18", "IT Consultant", "engineering", ["CSE", "IT"], ["Software job", "MBA"], "recent_graduate", "5–18", "Consulting"),
  job("eng_19", "PSU Engineer (BHEL, ONGC, NTPC etc.)", "engineering", ["All branches"], ["GATE", "PSU or government job"], "final_year", "5–12", "Government / PSU"),
  job("eng_20", "GATE / M.Tech / MS Researcher", "engineering", ["All branches"], ["M.Tech or MS abroad"], "final_year", "Stipend", "Research / Academia"),
  job("eng_21", "Startup Founder / Technical Co-founder", "engineering", ["CSE", "IT", "Mechanical", "ECE"], ["Startup"], "recent_graduate", "Variable", "Startup"),
  job("eng_22", "Campus Placement – Any Core Role", "engineering", ["All branches"], ["Core engineering job"], "final_year", "3–8", "Various"),

  // Medicine and Healthcare — 14
  job("med_01", "MBBS Doctor / Junior Resident", "medicine_healthcare", ["General clinical", "Surgery"], ["Own practice", "PG specialization"], "final_year", "6–15", "Healthcare"),
  job("med_02", "Specialist Doctor (after PG)", "medicine_healthcare", ["All specializations"], ["PG specialization"], "recent_graduate", "12–40", "Healthcare"),
  job("med_03", "Dentist (BDS Graduate)", "medicine_healthcare", ["BDS"], ["Own practice", "PG"], "final_year", "4–12", "Dental / Healthcare"),
  job("med_04", "Pharmacist", "medicine_healthcare", ["B.Pharm", "Clinical"], ["Hospital job", "Pharma industry"], "final_year", "3–8", "Pharma"),
  job("med_05", "Clinical Research Associate", "medicine_healthcare", ["All"], ["Pharma or clinical research"], "final_year", "3–10", "Pharma / Research"),
  job("med_06", "Medical Coder / Biller", "medicine_healthcare", ["BMLT", "Allied health"], ["Hospital job"], "final_year", "2–6", "Healthcare IT"),
  job("med_07", "Lab Technician / BMLT", "medicine_healthcare", ["Diagnostics", "BMLT"], ["Diagnostics lab job"], "final_year", "2–5", "Diagnostics"),
  job("med_08", "Physiotherapist", "medicine_healthcare", ["BPT", "Rehab"], ["Hospital job", "Own clinic"], "final_year", "3–8", "Rehab / Healthcare"),
  job("med_09", "Nurse (Staff Nurse / ICU Nurse)", "medicine_healthcare", ["Nursing"], ["Hospital job", "Study abroad"], "final_year", "3–8", "Healthcare"),
  job("med_10", "Public Health Officer", "medicine_healthcare", ["Public health", "MPH"], ["MPH or healthcare management"], "recent_graduate", "4–10", "Government / NGO"),
  job("med_11", "Healthcare Administrator / Manager", "medicine_healthcare", ["Hospital management", "MPH"], ["Healthcare management", "MBA"], "recent_graduate", "5–14", "Healthcare Mgmt"),
  job("med_12", "Pharma Sales / Medical Rep", "medicine_healthcare", ["B.Pharm", "Clinical"], ["Pharma industry"], "final_year", "2–6", "Pharma Sales"),
  job("med_13", "AYUSH Practitioner (BAMS / BHMS)", "medicine_healthcare", ["BAMS", "BHMS"], ["Own practice", "Government"], "final_year", "3–8", "AYUSH / Healthcare"),
  job("med_14", "USMLE / PLAB Aspirant (Study Abroad)", "medicine_healthcare", ["MBBS", "BDS"], ["Study or work abroad"], "recent_graduate", "15–50", "International"),

  // Computer Applications — 13
  job("ca_01", "Software Developer", "computer_applications", ["Web development", "App development"], ["Software job", "Startup"], "final_year", "3–14", "IT / Tech"),
  job("ca_02", "Web Developer (Frontend / Backend / Full-stack)", "computer_applications", ["Web development"], ["Software job", "Freelancing"], "final_year", "3–12", "IT / Web"),
  job("ca_03", "Mobile App Developer (Android / iOS)", "computer_applications", ["App development"], ["Software job", "Startup"], "final_year", "4–14", "Mobile"),
  job("ca_04", "Data Analyst", "computer_applications", ["Data and AI"], ["Software job"], "final_year", "3–10", "Analytics"),
  job("ca_05", "Business Intelligence Analyst", "computer_applications", ["Data and AI"], ["Software job"], "recent_graduate", "4–12", "Analytics / BI"),
  job("ca_06", "UI / UX Designer", "computer_applications", ["Web development", "App development"], ["Software job", "Freelancing"], "final_year", "3–10", "Design / Tech"),
  job("ca_07", "QA / Test Engineer", "computer_applications", ["Testing and QA"], ["Software job"], "final_year", "3–9", "IT / QA"),
  job("ca_08", "Cybersecurity Analyst", "computer_applications", ["Cybersecurity"], ["Software job"], "final_year", "4–14", "IT / Security"),
  job("ca_09", "Cloud Support / DevOps Associate", "computer_applications", ["Cloud and DevOps"], ["Software job"], "final_year", "4–14", "IT / Cloud"),
  job("ca_10", "IT Support / System Administrator", "computer_applications", ["All"], ["IT job", "Government IT"], "final_year", "2–6", "IT Support"),
  job("ca_11", "Freelance Developer", "computer_applications", ["Web development", "App development"], ["Freelancing"], "second_year", "Variable", "Freelance"),
  job("ca_12", "MCA / Higher Studies", "computer_applications", ["All"], ["MCA", "MS abroad"], "final_year", "Stipend", "Academia"),
  job("ca_13", "Government IT Officer", "computer_applications", ["All"], ["Government IT jobs"], "final_year", "5–10", "Government"),

  // Commerce and Finance — 14
  job("com_01", "Chartered Accountant (CA)", "commerce_finance", ["Accounting", "Auditing"], ["CA, CMA or CFA"], "recent_graduate", "7–25", "Finance / Audit"),
  job("com_02", "Cost and Management Accountant (CMA)", "commerce_finance", ["Accounting", "Auditing"], ["CA, CMA or CFA"], "recent_graduate", "5–15", "Finance / Cost"),
  job("com_03", "Company Secretary (CS)", "commerce_finance", ["Accounting", "Corporate"], ["CA, CMA or CFA"], "recent_graduate", "4–12", "Corporate / Legal"),
  job("com_04", "Financial Analyst", "commerce_finance", ["Investments", "Banking", "Financial analytics"], ["Finance or analyst job", "MBA"], "final_year", "4–14", "Finance"),
  job("com_05", "Investment Analyst / Equity Research", "commerce_finance", ["Investments", "Stock markets"], ["Finance or analyst job", "CFA"], "recent_graduate", "5–18", "Finance / Research"),
  job("com_06", "CFA Charterholder", "commerce_finance", ["Investments", "Financial analytics"], ["CA, CMA or CFA"], "recent_graduate", "8–30", "Asset Mgmt / Finance"),
  job("com_07", "ACCA / International Accountant", "commerce_finance", ["Accounting"], ["CA, CMA or CFA", "Study abroad"], "recent_graduate", "6–20", "Finance / International"),
  job("com_08", "Bank PO / Clerk (IBPS / SBI)", "commerce_finance", ["Banking", "Accounting"], ["Banking jobs"], "final_year", "4–8", "Banking / PSU"),
  job("com_09", "Insurance Analyst / Actuary", "commerce_finance", ["Finance", "Insurance"], ["Finance or analyst job"], "recent_graduate", "5–15", "Insurance"),
  job("com_10", "Tax Consultant / GST Practitioner", "commerce_finance", ["Accounting", "Taxation"], ["Own practice", "Finance job"], "final_year", "3–10", "Tax / Consulting"),
  job("com_11", "Accounts Executive / Tally Operator", "commerce_finance", ["Accounting"], ["Finance or analyst job"], "final_year", "2–5", "Accounting"),
  job("com_12", "Stock Market / Trading Analyst", "commerce_finance", ["Investments", "Stock markets"], ["Finance or analyst job"], "final_year", "3–12", "Capital Markets"),
  job("com_13", "NISM Certified Financial Planner", "commerce_finance", ["Investments", "Banking"], ["Finance or analyst job"], "final_year", "3–10", "Wealth Mgmt"),
  job("com_14", "MBA Finance Graduate", "commerce_finance", ["All"], ["MBA or M.Com"], "recent_graduate", "6–20", "Finance / Corporate"),

  // Business and Management — 14
  job("biz_01", "Digital Marketing Executive", "business_management", ["Marketing"], ["Corporate job", "Startup"], "final_year", "2–8", "Marketing / Digital"),
  job("biz_02", "Brand Manager", "business_management", ["Marketing"], ["MBA", "Corporate job"], "recent_graduate", "5–18", "Marketing / FMCG"),
  job("biz_03", "Sales Executive / Business Development", "business_management", ["Marketing", "Entrepreneurship"], ["Corporate job"], "final_year", "2–8", "Sales / BD"),
  job("biz_04", "HR Executive / Recruiter", "business_management", ["HR"], ["Corporate job"], "final_year", "2–7", "HR"),
  job("biz_05", "HR Business Partner", "business_management", ["HR"], ["MBA", "Corporate job"], "recent_graduate", "5–15", "HR"),
  job("biz_06", "Operations Analyst / Executive", "business_management", ["Operations"], ["Corporate job"], "final_year", "3–9", "Operations"),
  job("biz_07", "Supply Chain / Logistics Executive", "business_management", ["Operations"], ["Corporate job", "MBA"], "final_year", "3–9", "Supply Chain"),
  job("biz_08", "Business Analyst", "business_management", ["Business analytics", "Operations"], ["Corporate job", "MBA"], "recent_graduate", "4–14", "Consulting / Tech"),
  job("biz_09", "Financial Analyst (Commerce side)", "business_management", ["Finance"], ["Corporate job", "MBA"], "final_year", "3–10", "Finance"),
  job("biz_10", "Entrepreneur / Startup Founder", "business_management", ["Entrepreneurship", "Marketing"], ["Own startup", "Family business"], "recent_graduate", "Variable", "Startup"),
  job("biz_11", "Management Trainee (MT Programme)", "business_management", ["All"], ["Corporate job"], "final_year", "3–8", "Corporate"),
  job("biz_12", "MBA Graduate (IIM / Top B-school)", "business_management", ["All"], ["MBA"], "recent_graduate", "10–40", "Corporate / Consulting"),
  job("biz_13", "Product Manager", "business_management", ["Marketing", "Business analytics"], ["MBA", "Startup"], "recent_graduate", "6–22", "Tech / Product"),
  job("biz_14", "Bank PO / Government Exam", "business_management", ["Finance", "All"], ["Government or banking exams"], "final_year", "4–8", "Banking / PSU"),

  // Science — 12
  job("sci_01", "Research Scientist / JRF", "science", ["Physics", "Chemistry", "Biotechnology", "Microbiology"], ["PhD or research"], "final_year", "Stipend", "Research / Academia"),
  job("sci_02", "Data Analyst (Science background)", "science", ["Statistics", "Mathematics", "Biotechnology"], ["Industry job", "M.Sc"], "final_year", "3–10", "Analytics"),
  job("sci_03", "Statistician / Data Scientist", "science", ["Statistics", "Mathematics"], ["Industry job", "M.Sc"], "final_year", "4–14", "Analytics / Finance"),
  job("sci_04", "Quality Control / QA Analyst (Pharma)", "science", ["Chemistry", "Biochemistry", "Microbiology"], ["Pharma industry"], "final_year", "3–8", "Pharma / Chemical"),
  job("sci_05", "Lab Technician / Research Assistant", "science", ["All sciences"], ["Industry job", "M.Sc"], "final_year", "2–6", "Lab / Research"),
  job("sci_06", "Environmental Analyst / Consultant", "science", ["Environmental science", "Botany"], ["Industry job"], "final_year", "3–8", "Environment"),
  job("sci_07", "Biotechnology / Biotech Associate", "science", ["Biotechnology", "Microbiology"], ["Industry job", "M.Sc"], "final_year", "3–8", "Biotech / Pharma"),
  job("sci_08", "Science Teacher / Lecturer", "science", ["All sciences"], ["Teaching or lectureship"], "final_year", "3–8", "Education"),
  job("sci_09", "CSIR NET / UGC NET Qualified", "science", ["All sciences"], ["Teaching or lectureship", "PhD"], "recent_graduate", "Stipend", "Research / Education"),
  job("sci_10", "M.Sc / PhD Abroad (GRE route)", "science", ["Physics", "Chemistry", "Maths"], ["Study abroad"], "recent_graduate", "Stipend", "International Research"),
  job("sci_11", "Actuary / Risk Analyst (Statistics)", "science", ["Statistics", "Mathematics"], ["Industry job"], "recent_graduate", "5–18", "Finance / Insurance"),
  job("sci_12", "Government Scientist (DRDO, BARC, ISRO)", "science", ["Physics", "Chemistry", "Maths"], ["Government exams"], "recent_graduate", "5–12", "Government / Defence"),

  // Arts and Humanities — 13
  job("arts_01", "IAS / IPS / IFS Officer (UPSC)", "arts_humanities", ["Political Science", "History", "Public Admin"], ["Government jobs (UPSC)"], "recent_graduate", "10–20", "Government / IAS"),
  job("arts_02", "State Civil Services Officer", "arts_humanities", ["Political Science", "History"], ["Government jobs (State PSC)"], "recent_graduate", "6–14", "Government"),
  job("arts_03", "SSC CGL / CHSL Officer", "arts_humanities", ["All subjects"], ["Government jobs (SSC)"], "final_year", "4–8", "Government"),
  job("arts_04", "Content Writer / Copywriter", "arts_humanities", ["English", "Journalism"], ["Media and content", "Freelancing"], "second_year", "2–8", "Media / Content"),
  job("arts_05", "Journalist / News Reporter", "arts_humanities", ["Journalism", "English", "Political Sci"], ["Media and content"], "final_year", "3–8", "Media / Journalism"),
  job("arts_06", "Digital Content Creator / Social Media", "arts_humanities", ["Journalism", "English"], ["Media and content", "Startup"], "second_year", "2–10", "Digital Media"),
  job("arts_07", "Psychologist / Counselor", "arts_humanities", ["Psychology"], ["MA", "Social sector"], "recent_graduate", "3–10", "Healthcare / Counseling"),
  job("arts_08", "HR Executive (Arts background)", "arts_humanities", ["Psychology", "Sociology", "English"], ["Corporate roles"], "final_year", "2–6", "HR / Corporate"),
  job("arts_09", "Teacher / Lecturer (NET / SET)", "arts_humanities", ["All subjects"], ["Teaching (B.Ed, TET, NET)"], "recent_graduate", "3–8", "Education"),
  job("arts_10", "Social Worker / NGO Professional", "arts_humanities", ["Sociology", "Political Science"], ["NGO or social sector"], "final_year", "2–6", "NGO / Social"),
  job("arts_11", "Public Relations Executive", "arts_humanities", ["English", "Journalism", "Mass Comm"], ["Corporate roles", "Media"], "final_year", "2–8", "PR / Communications"),
  job("arts_12", "UGC NET / MA Researcher", "arts_humanities", ["All subjects"], ["MA", "Teaching"], "recent_graduate", "Stipend", "Academia"),
  job("arts_13", "Foreign Language Specialist / Translator", "arts_humanities", ["Languages"], ["Corporate roles", "Study abroad"], "final_year", "3–10", "Language / Translation"),

  // Law — 11 readable of 12 (source gap recorded)
  job("law_01", "Litigation Lawyer / Advocate", "law", ["Criminal", "Civil", "Constitutional"], ["Litigation"], "final_year", "2–20", "Legal / Courts"),
  job("law_02", "Corporate Lawyer / In-house Counsel", "law", ["Corporate", "Contracts", "IPR"], ["Corporate law firm"], "recent_graduate", "6–25", "Corporate Legal"),
  job("law_03", "Associate at Law Firm", "law", ["All specializations"], ["Corporate law firm"], "final_year", "4–15", "Legal / Law Firm"),
  job("law_04", "Legal Advisor / Compliance Officer", "law", ["Corporate", "Cyber law", "Constitutional"], ["In-house or compliance"], "recent_graduate", "5–18", "Corporate Compliance"),
  job("law_05", "Judicial Services Officer / Judge", "law", ["All"], ["Judiciary"], "recent_graduate", "7–15", "Judiciary / Government"),
  job("law_06", "Government Legal Services", "law", ["Constitutional", "Public law"], ["Government legal services"], "recent_graduate", "6–14", "Government"),
  job("law_07", "Cyber Law Specialist", "law", ["Cyber law", "Corporate"], ["Corporate law firm", "Startup"], "recent_graduate", "5–18", "Tech / Legal"),
  job("law_08", "Intellectual Property (IPR) Lawyer", "law", ["IPR", "Corporate"], ["Corporate law firm"], "recent_graduate", "5–20", "IPR / Corporate"),
  job("law_09", "Legal Researcher / Policy Analyst", "law", ["Constitutional", "International law"], ["LLM", "Civil services"], "recent_graduate", "4–10", "Research / Policy"),
  job("law_10", "Civil Services via Law (UPSC)", "law", ["Constitutional", "Public law"], ["Civil services"], "recent_graduate", "Variable", "Government / IAS"),
  job("law_11", "AIBE Enrolled Advocate", "law", ["All"], ["Litigation", "Any law career"], "final_year", "2–10", "Legal"),

  // Design and Craft — 13
  job("des_01", "UI / UX Designer", "design_craft", ["UX and UI", "Digital design"], ["Design job", "Freelancing"], "final_year", "4–16", "Tech / Design"),
  job("des_02", "Graphic Designer", "design_craft", ["Graphic and visual"], ["Design job", "Freelancing"], "final_year", "3–10", "Design / Branding"),
  job("des_03", "Product / Industrial Designer", "design_craft", ["Product and industrial"], ["Design job"], "final_year", "4–12", "Manufacturing / Design"),
  job("des_04", "Fashion Designer", "design_craft", ["Fashion and textile"], ["Design job", "Own brand"], "final_year", "3–10", "Fashion"),
  job("des_05", "Interior Designer", "design_craft", ["Interior"], ["Design job", "Own studio"], "final_year", "3–10", "Architecture / Interior"),
  job("des_06", "Architect", "design_craft", ["Architecture"], ["Design job", "Own studio"], "final_year", "4–14", "Architecture"),
  job("des_07", "3D Animator / VFX Artist", "design_craft", ["Animation and VFX"], ["Design job", "Freelancing"], "final_year", "3–10", "Media / Animation"),
  job("des_08", "Brand Identity Designer", "design_craft", ["Graphic and visual", "UX and UI"], ["Design job", "Freelancing"], "final_year", "4–14", "Branding"),
  job("des_09", "Motion Graphics Artist", "design_craft", ["Animation and VFX", "Digital design"], ["Design job", "Freelancing"], "final_year", "3–10", "Media / Motion"),
  job("des_10", "Photographer / Filmmaker", "design_craft", ["Photography and film"], ["Freelancing", "Own studio"], "second_year", "2–10", "Media / Photography"),
  job("des_11", "M.Des / NID / Design Research", "design_craft", ["All"], ["M.Des or higher studies"], "recent_graduate", "Stipend", "Design Research"),
  job("des_12", "Freelance Designer", "design_craft", ["All"], ["Freelancing"], "second_year", "Variable", "Freelance"),
  job("des_13", "Design Educator", "design_craft", ["All"], ["M.Des", "Own studio"], "recent_graduate", "3–8", "Education / Design"),

  // Agriculture and Environment — 12
  job("agr_01", "Agriculture Officer (State Govt.)", "agriculture_environment", ["Agronomy", "Horticulture", "All agri"], ["Government jobs"], "recent_graduate", "5–10", "Government / Agriculture"),
  job("agr_02", "Indian Forest Service (IFS)", "agriculture_environment", ["Forestry", "Environmental science"], ["Government jobs (Forest Svc)"], "recent_graduate", "8–15", "Government / Forest"),
  job("agr_03", "NABARD Grade A Officer", "agriculture_environment", ["Agribusiness", "Agriculture"], ["Government jobs"], "recent_graduate", "6–12", "Banking / Agriculture"),
  job("agr_04", "Agri Business Manager", "agriculture_environment", ["Agribusiness"], ["Agribusiness company job"], "final_year", "4–12", "Agribusiness"),
  job("agr_05", "Farm Manager / Agri Entrepreneur", "agriculture_environment", ["Agronomy", "Horticulture"], ["Own farm or agri startup"], "recent_graduate", "Variable", "Startup / Farming"),
  job("agr_06", "Food Technologist", "agriculture_environment", ["Food technology"], ["Food processing job"], "final_year", "3–9", "Food Processing"),
  job("agr_07", "Environmental Consultant", "agriculture_environment", ["Environmental science"], ["Environmental consulting"], "recent_graduate", "4–10", "Environment"),
  job("agr_08", "Soil / Crop Scientist (Research)", "agriculture_environment", ["Agronomy", "Soil science"], ["M.Sc or PhD", "Research"], "recent_graduate", "Stipend", "Research / Agriculture"),
  job("agr_09", "Veterinary Doctor / Officer", "agriculture_environment", ["Veterinary and animal science"], ["Government jobs", "Own clinic"], "final_year", "4–12", "Veterinary"),
  job("agr_10", "ICAR / JRF Researcher", "agriculture_environment", ["All agri and environment"], ["M.Sc or PhD"], "recent_graduate", "Stipend", "Research / ICAR"),
  job("agr_11", "Plant Protection / Pest Management", "agriculture_environment", ["Plant protection"], ["Government jobs", "Industry"], "final_year", "3–8", "Agri / Government"),
  job("agr_12", "GIS / Remote Sensing Analyst", "agriculture_environment", ["Environmental science", "Forestry"], ["Industry job", "Government"], "final_year", "3–9", "GIS / Environment"),

  // Education — 12
  job("edu_01", "Primary School Teacher (Govt.)", "education", ["Primary teaching"], ["Government school teacher"], "final_year", "3–7", "Government / Education"),
  job("edu_02", "Secondary School Teacher (Govt.)", "education", ["Secondary teaching", "Subject teaching"], ["Government school teacher"], "final_year", "3–8", "Government / Education"),
  job("edu_03", "Private School Teacher", "education", ["All teaching areas"], ["Private school teacher"], "final_year", "2–7", "Private Education"),
  job("edu_04", "College Lecturer (NET / SET qualified)", "education", ["All subjects"], ["Lecturer", "NET"], "recent_graduate", "4–10", "Higher Education"),
  job("edu_05", "Special Educator", "education", ["Special education"], ["Govt or private school"], "final_year", "3–8", "Special Education"),
  job("edu_06", "Physical Education Teacher", "education", ["Physical education"], ["Govt or private school"], "final_year", "3–7", "Sports / PE"),
  job("edu_07", "Curriculum Designer / Content Creator", "education", ["All teaching areas"], ["EdTech job"], "recent_graduate", "4–10", "EdTech"),
  job("edu_08", "EdTech Executive / Online Tutor", "education", ["All teaching areas"], ["EdTech job"], "final_year", "3–9", "EdTech"),
  job("edu_09", "School Counselor", "education", ["Early childhood", "Special education"], ["Private school", "NGO"], "recent_graduate", "3–8", "Counseling"),
  job("edu_10", "KVS / NVS / DSSSB Teacher", "education", ["All subjects"], ["Government school teacher"], "final_year", "4–9", "Government / KVS NVS"),
  job("edu_11", "Coaching Institute Educator", "education", ["All subjects"], ["Coaching or own tuition"], "final_year", "2–8", "Coaching / Private"),
  job("edu_12", "M.Ed Researcher / School Principal", "education", ["All"], ["M.Ed", "School leadership"], "recent_graduate", "5–14", "Education Leadership"),

  // Other Professional Programs — 12
  job("oth_01", "Hotel / Resort Manager", "other_professional", ["Hospitality"], ["Job in the industry"], "final_year", "3–10", "Hospitality"),
  job("oth_02", "Front Office / Guest Relations Executive", "other_professional", ["Hospitality", "Customer service"], ["Job in the industry"], "final_year", "2–6", "Hospitality"),
  job("oth_03", "Cabin Crew / Flight Attendant", "other_professional", ["Aviation"], ["Job in the industry"], "final_year", "3–8", "Aviation"),
  job("oth_04", "Airport Operations Executive", "other_professional", ["Aviation", "Tourism and travel"], ["Job in the industry"], "final_year", "3–8", "Aviation"),
  job("oth_05", "Travel Consultant / Tour Operator", "other_professional", ["Tourism and travel"], ["Job in the industry", "Own business"], "final_year", "2–7", "Travel"),
  job("oth_06", "Event Manager / Coordinator", "other_professional", ["Event management"], ["Job in the industry", "Own business"], "final_year", "2–8", "Events"),
  job("oth_07", "Social Worker / NGO Professional", "other_professional", ["Social work"], ["Government jobs", "NGO"], "final_year", "2–6", "Social Sector"),
  job("oth_08", "Sports Coach / Trainer", "other_professional", ["Sports management"], ["Job in the industry"], "final_year", "2–7", "Sports"),
  job("oth_09", "Chef / Culinary Professional", "other_professional", ["Culinary arts", "Hospitality"], ["Job in the industry", "Own business"], "final_year", "3–9", "F&B / Hospitality"),
  job("oth_10", "Cruise Ship Professional", "other_professional", ["Hospitality", "Aviation"], ["Work abroad"], "final_year", "4–12", "International / Cruise"),
  job("oth_11", "Hotel Chain (International)", "other_professional", ["Hospitality"], ["Work abroad"], "recent_graduate", "5–15", "International Hospitality"),
  job("oth_12", "Higher Studies (MBA / Specialized PG)", "other_professional", ["All"], ["Higher studies"], "recent_graduate", "Variable", "Higher Education"),
];

// =====================================================================
// SCORING LOGIC
// =====================================================================
const scoringLogic = {
  weights: {
    goal_match: 15,
    specialization_match: 10,
    interest_match: 30,
    skill_match: 25,
    stage_fit: 10,
    experience_bonus: 5,
    exam_match: 5,
  },
  max_score: 100,
  year_filter: {
    rule: "Hide roles where min_year is beyond the student's current academic stage.",
    year_order: ["second_year", "third_year", "fourth_year", "final_year", "recent_graduate"],
  },
  notes: [
    "Approved NAVORA v3 100-point allocation: Interest (30), Skill (25), Goal (15) + Specialization (10), Education Stage Fit (10), Experience (5), Entrance Exam (5).",
    "Active-question normalization divides earned points by ActiveMax (the sum of weights for questions actually shown to the student).",
    "Explicit 'None yet' and 'Not sure' responses earn 0 points while keeping their slot weight in ActiveMax.",
    "A role's min_year of 'second_year' is available from second year onward; 'final_year' from final year onward; 'recent_graduate' only after graduation.",
    "Roles beyond the current stage are tracked separately as future roles and never hidden from career discovery.",
  ],
};

// =====================================================================
// ASSEMBLE
// =====================================================================
const questionBank = {
  stages,
  tenthQuestions,
  twelfthCoreQuestions,
  twelfthConditionalQuestions,
  streams,
  degrees,
  stageTemplates,
  yearsByDuration,
  parentSections,
  jobLibrary,
  scoringLogic,
};

// =====================================================================
// VALIDATION
// =====================================================================
const checks = [];
const missingContent = [];
const conflictingContent = [];
const duplicateIdentifiers = [];

function check(name, fn) {
  try {
    const detail = fn();
    checks.push({ name, status: "pass", detail });
  } catch (err) {
    checks.push({ name, status: "fail", detail: err.message });
  }
}

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

const REQUIRED_TOP_LEVEL = ["stages", "tenthQuestions", "twelfthCoreQuestions", "twelfthConditionalQuestions", "streams", "degrees", "stageTemplates", "yearsByDuration", "parentSections", "jobLibrary", "scoringLogic"];

check("Required top-level keys", () => {
  const missing = REQUIRED_TOP_LEVEL.filter((k) => !(k in questionBank));
  assert(missing.length === 0, `Missing keys: ${missing.join(", ")}`);
  return REQUIRED_TOP_LEVEL.join(", ");
});

check("Stages", () => {
  assert(stages.length === 6, `Expected 6 stages, found ${stages.length}`);
  const ids = stages.map((s) => s.id);
  assert(new Set(ids).size === ids.length, "Duplicate stage id");
  assert(ids.includes("tenth"), "Missing tenth stage");
  const tenthStage = stages.find((s) => s.id === "tenth");
  assert(tenthStage?.flow === "stream", "Class 10 must route to stream flow, never degree job-role scoring");
  return `${stages.length} stages`;
});

check("Class 10 questions", () => {
  assert(tenthQuestions.length === 6, `Expected 6 tenth questions, found ${tenthQuestions.length}`);
  const expectedIds = ["c10_q1", "c10_q2", "c10_q3", "c10_q4", "c10_q5", "c10_q6"];
  assert(
    JSON.stringify(tenthQuestions.map((item) => item.id)) === JSON.stringify(expectedIds),
    "Class 10 question IDs must match c10_q1..c10_q6",
  );
  return "6 Class 10 stream discovery questions (c10_q1..c10_q6)";
});

check("Class 12 hybrid common core & conditionals", () => {
  assert(twelfthCoreQuestions.length === 12, `Expected 12 Class 12 common core questions, found ${twelfthCoreQuestions.length}`);
  assert(twelfthConditionalQuestions.length >= 9, `Expected >= 9 Class 12 conditional questions, found ${twelfthConditionalQuestions.length}`);
  return `${twelfthCoreQuestions.length} common core + ${twelfthConditionalQuestions.length} conditional templates`;
});

check("Streams", () => {
  assert(streams.length === 6, `Expected 6 streams, found ${streams.length}`);
  for (const s of streams) {
    assert(s.eleventh_questions.length === 6, `${s.id}: expected 6 eleventh questions, found ${s.eleventh_questions.length}`);
    assert(s.twelfth_questions.length >= 1, `${s.id}: expected >=1 twelfth stream question, found ${s.twelfth_questions.length}`);
  }
  const ids = streams.map((s) => s.id);
  assert(new Set(ids).size === ids.length, "Duplicate stream id");
  return "6 streams, 6 eleventh + stream-specific twelfth modules";
});

check("Degrees and banks", () => {
  assert(degrees.length === 12, `Expected 12 degrees, found ${degrees.length}`);
  const banks = ["S", "I", "K", "E", "G", "X"];
  for (const d of degrees) {
    assert(d.courses.length > 0, `${d.id}: no courses`);
    for (const b of banks) {
      assert(Array.isArray(d.banks[b]) && d.banks[b].length > 0, `${d.id}: missing bank ${b}`);
    }
  }
  const ids = degrees.map((d) => d.id);
  assert(new Set(ids).size === ids.length, "Duplicate degree id");
  return `${degrees.length} degrees, all six banks present`;
});

check("Stage templates", () => {
  const expected = {
    first_year: 6,
    second_year: 6,
    third_year: 6,
    fourth_year: 6,
    final_year: 6,
    recent_graduate: 7,
  };
  assert(stageTemplates.length === 6, `Expected 6 templates, found ${stageTemplates.length}`);
  for (const t of stageTemplates) {
    assert(t.questions.length === expected[t.id], `${t.id}: expected ${expected[t.id]} questions, found ${t.questions.length}`);
  }
  const multiSkillIds = new Set(["sy_q4", "ty_q4", "fry_q4", "finy_q4", "rg_q5"]);
  for (const t of stageTemplates) {
    for (const qItem of t.questions) {
      if (multiSkillIds.has(qItem.id)) {
        assert(qItem.type === "multi", `${qItem.id} must be multi-select`);
      }
    }
  }
  return "6 templates (37 questions, Y2-RG skill questions multi-select)";
});

check("Bank references resolve", () => {
  const bankIds = new Set(degrees.flatMap((d) => Object.keys(d.banks)));
  const refs = [];
  for (const t of stageTemplates) {
    for (const question of t.questions) {
      if (question.bank) refs.push([t.id, question.id, question.bank]);
      for (const p of question.parts ?? []) if (p.bank) refs.push([t.id, question.id, p.bank]);
    }
  }
  const bad = refs.filter(([, , b]) => !bankIds.has(b));
  assert(bad.length === 0, `Unresolved bank refs: ${bad.map((x) => `${x[0]}/${x[1]}->${x[2]}`).join(", ")}`);
  return `${refs.length} bank references resolve`;
});

check("Year mappings", () => {
  const known = new Set(stageTemplates.map((t) => t.id));
  for (const [dur, stagesForDur] of Object.entries(yearsByDuration)) {
    assert([2, 3, 4, 5].includes(Number(dur)), `Unexpected duration ${dur}`);
    for (const s of stagesForDur) assert(known.has(s), `yearsByDuration[${dur}] references unknown stage ${s}`);
  }
  for (const d of degrees) {
    for (const c of d.courses) {
      assert(c.duration_years >= 2 && c.duration_years <= 5, `${d.id}/${c.name}: duration ${c.duration_years} outside 2-5`);
      assert(yearsByDuration[c.duration_years], `${d.id}/${c.name}: no year mapping for ${c.duration_years}`);
    }
  }
  return "2/3/4/5-year mappings valid; all courses map";
});

check("Parent sections", () => {
  assert(parentSections.length === 4, `Expected 4 parent sections, found ${parentSections.length}`);
  for (const p of parentSections) assert(p.questions.length === 6, `${p.id}: expected 6 questions, found ${p.questions.length}`);
  return "4 sub-sections, 6 questions each";
});

check("Job library", () => {
  assert(jobLibrary.length === 162, `Expected 162 job records, found ${jobLibrary.length}`);
  const lawCount = jobLibrary.filter((j) => j.degree_id === "law").length;
  assert(lawCount === 11, `Expected 11 readable Law roles, found ${lawCount}`);
  const ids = jobLibrary.map((j) => j.id);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) duplicateIdentifiers.push(...new Set(dupes.map((d) => `job:${d}`)));
  assert(dupes.length === 0, `Duplicate job ids: ${[...new Set(dupes)].join(", ")}`);
  const degreeIds = new Set(degrees.map((d) => d.id));
  for (const j of jobLibrary) {
    assert(degreeIds.has(j.degree_id), `${j.id}: unknown degree_id ${j.degree_id}`);
    assert(Array.isArray(j.spec_tags) && j.spec_tags.length > 0, `${j.id}: no spec_tags`);
    assert(Array.isArray(j.goal_tags) && j.goal_tags.length > 0, `${j.id}: no goal_tags`);
    assert(["second_year", "third_year", "fourth_year", "final_year", "recent_graduate"].includes(j.min_year), `${j.id}: invalid min_year ${j.min_year}`);
    assert(typeof j.salary_lpa === "string" && j.salary_lpa.length > 0, `${j.id}: no salary`);
  }
  return `${jobLibrary.length} job records (11 readable Law roles preserved)`;
});

check("Scoring logic", () => {
  const w = scoringLogic.weights;
  assert(w.interest_match === 30, "interest_match must be 30");
  assert(w.skill_match === 25, "skill_match must be 25");
  assert(w.goal_match === 15, "goal_match must be 15");
  assert(w.specialization_match === 10, "specialization_match must be 10");
  assert(w.stage_fit === 10, "stage_fit must be 10");
  assert(w.experience_bonus === 5, "experience_bonus must be 5");
  assert(w.exam_match === 5, "exam_match must be 5");
  const total = w.interest_match + w.skill_match + w.goal_match + w.specialization_match + w.stage_fit + w.experience_bonus + w.exam_match;
  assert(total === 100 && scoringLogic.max_score === 100, "Total weight and max_score must equal 100");
  return "weights 30/25/15/10/10/5/5, max 100";
});

check("Duplicate question IDs", () => {
  const all = [];
  const collect = (questions, scope) => {
    for (const question of questions) {
      all.push({ id: question.id, scope });
      for (const p of question.parts ?? []) all.push({ id: p.id, scope });
    }
  };
  collect(tenthQuestions, "tenth");
  collect(twelfthCoreQuestions, "twelfth_core");
  collect(twelfthConditionalQuestions, "twelfth_conditional");
  for (const s of streams) {
    collect(s.eleventh_questions, `${s.id}.eleventh`);
    collect(s.twelfth_questions, `${s.id}.twelfth`);
  }
  for (const t of stageTemplates) collect(t.questions, t.id);
  for (const p of parentSections) collect(p.questions, p.id);
  const seen = new Map();
  const dupes = [];
  for (const item of all) {
    if (seen.has(item.id)) dupes.push(`${item.id} (${seen.get(item.id)} / ${item.scope})`);
    else seen.set(item.id, item.scope);
  }
  if (dupes.length) duplicateIdentifiers.push(...dupes);
  assert(dupes.length === 0, `Duplicate question ids: ${dupes.join(", ")}`);
  return `${all.length} question/part ids unique`;
});

// Source gaps that are explicit, not inferred
missingContent.push(
  "Law job library: the quick-count table states 12 Law roles, but only 11 role rows are readable in the supplied Job Library text. One role record is missing/unreadable and was not invented. The 11 readable roles are included."
);
conflictingContent.push(
  "Job Library numeric weights: the Product Owner approved the v3 100-point allocation (Interest 30, Skill 25, Goal 15, Specialization 10, Education Stage Fit 10, Experience 5, Entrance Exam 5) replacing the legacy 40/30/10/5/5 table."
);

const countQuestions = () => {
  let n = tenthQuestions.length + twelfthCoreQuestions.length + twelfthConditionalQuestions.length;
  for (const s of streams) n += s.eleventh_questions.length + s.twelfth_questions.length;
  for (const t of stageTemplates) n += t.questions.length;
  for (const p of parentSections) n += p.questions.length;
  return n;
};
const countBanks = () => degrees.reduce((sum, d) => sum + Object.values(d.banks).reduce((a, b) => a + b.length, 0), 0);
const countCourses = () => degrees.reduce((sum, d) => sum + d.courses.length, 0);

const failed = checks.filter((c) => c.status === "fail");
const validationStatus = failed.length ? "fail" : missingContent.length ? "pass_with_source_gaps" : "pass";

const validation = {
  generatedAt: new Date().toISOString(),
  sourceDocuments: [
    "Question Bank: Student Journey Roadmap App (graduation stages, 12 degree banks)",
    "FuturePath — Job Library v1.0 (163 stated roles)",
    "FuturePath — Complete Question Bank v2.0 (11th, 12th, parent)",
    "NAVORA Approved Class 10 Stream & Subject Discovery Template (c10_q1..c10_q6)",
    "NAVORA Class 12 Hybrid Adaptive Core & Conditionals (c12_core_01..12 + c12_cond_*)",
  ],
  totals: {
    storedQuestionObjects: countQuestions(),
    effectiveQuestionInstantiations: 444 + countQuestions() - 37,
    tenthQuestions: tenthQuestions.length,
    twelfthCoreQuestions: twelfthCoreQuestions.length,
    twelfthConditionalQuestions: twelfthConditionalQuestions.length,
    stages: stages.length,
    streams: streams.length,
    degrees: degrees.length,
    courses: countCourses(),
    stageTemplates: stageTemplates.length,
    parentSections: parentSections.length,
    jobRecords: jobLibrary.length,
    jobRecordsStatedBySource: 163,
    answerBankEntries: countBanks(),
  },
  missingContent,
  conflictingContent,
  duplicateIdentifiers,
  checks,
  validationStatus,
  note:
    "storedQuestionObjects includes 37 graduation + 36 eleventh + 6 stream-specific twelfth + 12 twelfth common core + 9 twelfth conditional templates + 24 parent + 6 tenth. effectiveQuestionInstantiations expands graduation templates across 12 degrees (444) plus all school/parent items. A course duration of 5.5 or 4.5 is stored as 5 or 4 with duration_note preserving the original text.",
};

// ---------- write ----------
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(resolve(OUT_DIR, "questionBank.json"), JSON.stringify(questionBank, null, 2) + "\n", "utf8");
writeFileSync(resolve(OUT_DIR, "questionBank.validation.json"), JSON.stringify(validation, null, 2) + "\n", "utf8");

console.log("Wrote questionBank.json");
console.log("Wrote questionBank.validation.json");
console.log(`Validation status: ${validationStatus}`);
for (const c of checks) console.log(`  [${c.status}] ${c.name}: ${c.detail}`);
if (failed.length) process.exitCode = 1;
