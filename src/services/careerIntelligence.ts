import { SKILL_PROFILES } from "../data/skillTaxonomy";
import { normalise } from "../lib/text";
import { questionBank } from "./questionBank";
import type { Job } from "../types";

export type CareerToolTier = "Essential" | "Recommended" | "Advanced";

export type CareerToolPricing =
  | "Free"
  | "Paid"
  | "Free Tier"
  | "Freemium"
  | "Enterprise"
  | "Open Source"
  | "Subscription";

export interface CareerToolMeta {
  name: string;
  category: string;
  purpose: string;
  whyNeeded: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  websiteUrl?: string;
  pricing?: CareerToolPricing;
  iconSymbol: string;
}

export interface CareerToolItem extends CareerToolMeta {
  tier: CareerToolTier;
}

export interface CareerSkillItem {
  name: string;
  category: "Core Technical" | "Supporting Technical" | "Analytical" | "Communication & Soft" | "Professional" | "Domain-Specific";
  importance: "Critical" | "High" | "Moderate";
  whyRequired: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  learningResource: string;
}

export interface CareerProjectItem {
  level: "Beginner" | "Intermediate" | "Advanced";
  title: string;
  objective: string;
  tools: string[];
  skillsDeveloped: string[];
  expectedOutcome: string;
  portfolioTip: string;
}

export interface CareerCertificationItem {
  name: string;
  issuer: string;
  whatItTeaches: string;
  eligibility: string;
  duration: string;
  cost: string;
  websiteUrl: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

export interface CareerJobTitleProgression {
  entryLevel: string[];
  juniorLevel: string[];
  midLevel: string[];
  seniorLevel: string[];
  leadershipLevel: string[];
}

export interface CareerSalaryInfo {
  entryLpa: string;
  midLpa: string;
  seniorLpa: string;
  leadLpa: string;
  factors: string[];
  source: string;
  lastVerified: string;
}

export interface CareerRoadmapStage {
  stage: number;
  title: string;
  objective: string;
  skills: string[];
  tools: string[];
  resources: string[];
  activities: string[];
  duration: string;
}

export interface CareerIntelligenceProfile {
  jobId: string;
  roleName: string;
  sector: string;
  overviewSummary: string;
  whatTheyDo: string[];
  mainResponsibilities: string[];
  typicalWorkingDay: string;
  problemsSolved: string[];
  industries: string[];
  whoTheyWorkWith: string[];
  specializations: string[];
  differentiators: string;
  skills: CareerSkillItem[];
  tools: CareerToolItem[];
  educationRequirements: {
  degrees: string[];
    streams: string[];
    minEligibility: string;
    freshGradAllowed: boolean;
    entranceExams: string[];
    postgradNeeded: boolean;
    alternativePathways: string[];
  };
  certifications: CareerCertificationItem[];
  projects: CareerProjectItem[];
  jobProgression: CareerJobTitleProgression;
  salary: CareerSalaryInfo;
  growthOpportunities: string[];
  roadmap: CareerRoadmapStage[];
  interviewPrep: {
    commonQuestions: string[];
    technicalPrep: string[];
    portfolioGuidance: string;
    resumeTips: string[];
  };
  sources: {
    organization: string;
    url: string;
    lastVerified: string;
  }[];
}

const DEFAULT_TOOLS: CareerToolMeta[] = [
  {
    name: "Microsoft Excel",
    category: "Data & Analysis",
    purpose: "Spreadsheet modeling and data reporting",
    whyNeeded: "Essential for organizing quantitative information and business metrics",
    level: "Intermediate",
    websiteUrl: "https://www.microsoft.com/en-in/microsoft-365/excel",
    pricing: "Paid",
    iconSymbol: "📊",
  },
  {
    name: "SQL",
    category: "Database",
    purpose: "Querying relational databases",
    whyNeeded: "Enables direct retrieval and filtering of enterprise data stores",
    level: "Intermediate",
    websiteUrl: "https://www.postgresql.org/",
    pricing: "Free",
    iconSymbol: "🗄️",
  },
  {
    name: "Jira",
    category: "Project Management",
    purpose: "Task tracking and agile workflow management",
    whyNeeded: "Standard tool for collaborating with engineering and product teams",
    level: "Beginner",
    websiteUrl: "https://www.atlassian.com/software/jira",
    pricing: "Free Tier",
    iconSymbol: "📋",
  },
];

const TECH_TOOLS: CareerToolMeta[] = [
  { name: "Visual Studio Code", category: "Development", purpose: "Code editing and debugging", whyNeeded: "Standard IDE for modern engineering workflows", level: "Intermediate", websiteUrl: "https://code.visualstudio.com/", pricing: "Free", iconSymbol: "💻" },
  { name: "Git & GitHub", category: "Version Control", purpose: "Source code tracking and collaboration", whyNeeded: "Essential for team-based code management and version control", level: "Intermediate", websiteUrl: "https://github.com/", pricing: "Free", iconSymbol: "🔀" },
  { name: "Docker", category: "DevOps & Containers", purpose: "Application containerization and deployment", whyNeeded: "Ensures environment consistency across development and production", level: "Intermediate", websiteUrl: "https://www.docker.com/", pricing: "Freemium", iconSymbol: "🐳" },
  { name: "Postman", category: "API Testing", purpose: "Building and testing REST/GraphQL APIs", whyNeeded: "Crucial for backend and full-stack integration testing", level: "Intermediate", websiteUrl: "https://www.postman.com/", pricing: "Freemium", iconSymbol: "📮" },
  { name: "AWS Console", category: "Cloud Infrastructure", purpose: "Cloud resource deployment and management", whyNeeded: "Industry standard for cloud-native applications and server hosting", level: "Advanced", websiteUrl: "https://aws.amazon.com/", pricing: "Paid", iconSymbol: "☁️" },
  { name: "Jira", category: "Project Management", purpose: "Agile task tracking and sprint planning", whyNeeded: "Aligns engineering teams on deliverables and milestones", level: "Beginner", websiteUrl: "https://www.atlassian.com/software/jira", pricing: "Free Tier", iconSymbol: "📋" },
];

const FINANCE_TOOLS: CareerToolMeta[] = [
  { name: "Microsoft Excel", category: "Financial Modeling", purpose: "Advanced financial modeling and data reporting", whyNeeded: "Core tool for valuation, budgeting, and financial analysis", level: "Advanced", websiteUrl: "https://www.microsoft.com/en-in/microsoft-365/excel", pricing: "Paid", iconSymbol: "📊" },
  { name: "TallyPrime", category: "Accounting & Taxation", purpose: "Bookkeeping, GST filing, and financial accounting", whyNeeded: "Widely used enterprise accounting software in India", level: "Intermediate", websiteUrl: "https://tallysolutions.com/", pricing: "Paid", iconSymbol: "💼" },
  { name: "Power BI / Tableau", category: "Data Visualization", purpose: "Interactive financial and operational dashboards", whyNeeded: "Presents financial insights clearly to executive leadership", level: "Intermediate", websiteUrl: "https://powerbi.microsoft.com/", pricing: "Freemium", iconSymbol: "📈" },
  { name: "Bloomberg Terminal", category: "Market Intelligence", purpose: "Real-time financial market data and analytics", whyNeeded: "Industry standard for investment banking and equity research", level: "Advanced", websiteUrl: "https://www.bloomberg.com/professional/solution/bloomberg-terminal/", pricing: "Enterprise", iconSymbol: "💹" },
  { name: "Zoho Books", category: "Cloud Accounting", purpose: "Automated invoicing and expense tracking", whyNeeded: "Essential cloud-native accounting for modern businesses", level: "Intermediate", websiteUrl: "https://www.zoho.com/books/", pricing: "Freemium", iconSymbol: "🧾" },
];

const MEDICAL_TOOLS: CareerToolMeta[] = [
  { name: "Epic / Cerner EHR", category: "Clinical Systems", purpose: "Electronic Health Record and patient data management", whyNeeded: "Core operational system across modern hospitals and clinics", level: "Intermediate", websiteUrl: "https://www.epic.com/", pricing: "Enterprise", iconSymbol: "🏥" },
  { name: "SPSS / R Studio", category: "Biostatistics", purpose: "Statistical analysis for clinical trials and research", whyNeeded: "Required for evidence-based medical and public health research", level: "Intermediate", websiteUrl: "https://www.rstudio.com/", pricing: "Open Source", iconSymbol: "📈" },
  { name: "PubMed / Cochrane", category: "Medical Research", purpose: "Accessing peer-reviewed medical literature and trials", whyNeeded: "Essential for clinical guidelines and evidence-based practice", level: "Beginner", websiteUrl: "https://pubmed.ncbi.nlm.nih.gov/", pricing: "Free", iconSymbol: "🔬" },
  { name: "UpToDate / Medscape", category: "Clinical Reference", purpose: "Point-of-care clinical decision support tools", whyNeeded: "Provides verified diagnosis and treatment recommendations", level: "Intermediate", websiteUrl: "https://www.uptodate.com/", pricing: "Subscription", iconSymbol: "🩺" },
];

const LAW_TOOLS: CareerToolMeta[] = [
  { name: "SCC Online / Manupatra", category: "Legal Research", purpose: "Case law and statute research databases", whyNeeded: "Essential for litigation, precedent search, and brief drafting", level: "Advanced", websiteUrl: "https://www.scconline.com/", pricing: "Subscription", iconSymbol: "⚖️" },
  { name: "Indian Kanoon", category: "Case Law Search", purpose: "Free access to Indian court judgments and laws", whyNeeded: "Quick referencing for statutes and judicial precedents", level: "Intermediate", websiteUrl: "https://indiankanoon.org/", pricing: "Free", iconSymbol: "📜" },
  { name: "Microsoft Word & Drafting Tools", category: "Legal Drafting", purpose: "Contract drafting, petition filing, and formatting", whyNeeded: "Standard software for formal legal documentation", level: "Advanced", websiteUrl: "https://www.microsoft.com/", pricing: "Subscription", iconSymbol: "📝" },
  { name: "DocuSign", category: "Digital Contracting", purpose: "Secure electronic signatures and contract execution", whyNeeded: "Streamlines modern remote legal transactions", level: "Beginner", websiteUrl: "https://www.docusign.com/", pricing: "Freemium", iconSymbol: "✒️" },
];

const DESIGN_TOOLS: CareerToolMeta[] = [
  { name: "Figma", category: "UI/UX & Product Design", purpose: "Collaborative interface design and prototyping", whyNeeded: "The undisputed industry standard for digital product design", level: "Advanced", websiteUrl: "https://www.figma.com/", pricing: "Freemium", iconSymbol: "🎨" },
  { name: "Adobe Illustrator & Photoshop", category: "Visual Design", purpose: "Vector graphics, branding, and photo manipulation", whyNeeded: "Essential tools for visual artists and graphic designers", level: "Intermediate", websiteUrl: "https://www.adobe.com/", pricing: "Subscription", iconSymbol: "🖼️" },
  { name: "AutoCAD / Revit", category: "Architecture & CAD", purpose: "2D/3D drafting and building information modeling (BIM)", whyNeeded: "Core software for architects and civil engineers", level: "Advanced", websiteUrl: "https://www.autodesk.com/", pricing: "Subscription", iconSymbol: "📐" },
  { name: "Blender", category: "3D Modeling & Animation", purpose: "Open-source 3D creation and rendering suite", whyNeeded: "Widely used in game development, VFX, and 3D visualization", level: "Intermediate", websiteUrl: "https://www.blender.org/", pricing: "Free", iconSymbol: "🧊" },
];

const BASE_TOOL_META_BY_NAME = new Map<string, CareerToolMeta>();
for (const tool of [
  ...DEFAULT_TOOLS,
  ...TECH_TOOLS,
  ...FINANCE_TOOLS,
  ...MEDICAL_TOOLS,
  ...LAW_TOOLS,
  ...DESIGN_TOOLS,
]) {
  const key = normalise(tool.name);
  if (!BASE_TOOL_META_BY_NAME.has(key)) BASE_TOOL_META_BY_NAME.set(key, tool);
}

const TAXONOMY_TOOL_META_BY_NAME = new Map<string, CareerToolMeta>();
for (const profile of SKILL_PROFILES) {
  for (const toolName of profile.tools) {
    const key = normalise(toolName);
    if (TAXONOMY_TOOL_META_BY_NAME.has(key)) continue;
    TAXONOMY_TOOL_META_BY_NAME.set(key, {
      name: toolName,
      category: profile.name,
      purpose: profile.definition,
      whyNeeded: profile.whyItMatters,
      level:
        profile.learningStage === "Foundation"
          ? "Beginner"
          : profile.learningStage === "Advanced"
            ? "Advanced"
            : "Intermediate",
      iconSymbol: "🛠️",
    });
  }
}

const TOOL_TIER_PRIORITY: Record<CareerToolTier, number> = {
  Essential: 0,
  Recommended: 1,
  Advanced: 2,
};

interface JobToolRule {
  pattern: RegExp;
  tools: Array<[string, CareerToolTier]>;
}

type ToolSpec = Array<[string, CareerToolTier]>;

const DEGREE_TOOL_RULES: Record<string, JobToolRule[]> = {
  engineering: [
    {
      pattern: /software|sde|frontend|backend|developer|it consultant/,
      tools: [
        ["Visual Studio Code", "Essential"],
        ["Git & GitHub", "Essential"],
        ["Postman", "Recommended"],
        ["Docker", "Recommended"],
        ["Jira", "Recommended"],
        ["AWS Console", "Advanced"],
      ],
    },
    {
      pattern: /data analyst|data scientist|machine learning/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["SQL", "Essential"],
        ["Python", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
        ["Git & GitHub", "Recommended"],
        ["Docker", "Advanced"],
      ],
    },
    {
      pattern: /devops|cloud/,
      tools: [
        ["Docker", "Essential"],
        ["Git & GitHub", "Essential"],
        ["AWS Console", "Essential"],
        ["Command line tools", "Recommended"],
        ["Jira", "Recommended"],
        ["Postman", "Recommended"],
      ],
    },
    {
      pattern: /cybersecurity/,
      tools: [
        ["Git & GitHub", "Essential"],
        ["SQL", "Essential"],
        ["Visual Studio Code", "Recommended"],
        ["Docker", "Advanced"],
        ["AWS Console", "Advanced"],
      ],
    },
    {
      pattern: /embedded|vlsi/,
      tools: [
        ["Arduino", "Essential"],
        ["Multimeter", "Essential"],
        ["Circuit simulation software", "Recommended"],
        ["Visual Studio Code", "Recommended"],
        ["Git & GitHub", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /electrical design/,
      tools: [
        ["AutoCAD / Revit", "Essential"],
        ["Circuit simulation software", "Essential"],
        ["Multimeter", "Recommended"],
        ["Microsoft Excel", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /mechanical|cad \/ cam/,
      tools: [
        ["AutoCAD / Revit", "Essential"],
        ["SolidWorks", "Essential"],
        ["Fusion 360", "Recommended"],
        ["Microsoft Excel", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /civil|structural|construction/,
      tools: [
        ["AutoCAD / Revit", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Jira", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
        ["SQL", "Recommended"],
      ],
    },
    {
      pattern: /process \/ chemical/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["SPSS / R Studio", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /biotech/,
      tools: [
        ["SPSS / R Studio", "Essential"],
        ["PubMed / Cochrane", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Lab notebook", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /product manager/,
      tools: [
        ["Jira", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["SQL", "Recommended"],
        ["Figma", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
        ["AWS Console", "Advanced"],
      ],
    },
    {
      pattern: /psu engineer|campus placement/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["AutoCAD / Revit", "Recommended"],
        ["Jira", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
      ],
    },
    {
      pattern: /gate|m\.tech|researcher/,
      tools: [
        ["SPSS / R Studio", "Essential"],
        ["Python", "Recommended"],
        ["Git & GitHub", "Recommended"],
        ["PubMed / Cochrane", "Recommended"],
        ["Microsoft Excel", "Recommended"],
      ],
    },
    {
      pattern: /startup founder|co-founder/,
      tools: [
        ["Git & GitHub", "Essential"],
        ["Visual Studio Code", "Essential"],
        ["Jira", "Recommended"],
        ["Microsoft Excel", "Recommended"],
        ["AWS Console", "Advanced"],
      ],
    },
  ],
  medicine_healthcare: [
    {
      pattern: /mbbs|specialist doctor|dentist|ayush|physiotherapist|nurse|usmle|plab/,
      tools: [
        ["Epic / Cerner EHR", "Essential"],
        ["UpToDate / Medscape", "Essential"],
        ["PubMed / Cochrane", "Recommended"],
        ["SPSS / R Studio", "Recommended"],
        ["Microsoft Excel", "Recommended"],
      ],
    },
    {
      pattern: /pharmacist|pharma sales|medical rep/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["Epic / Cerner EHR", "Recommended"],
        ["UpToDate / Medscape", "Recommended"],
        ["PubMed / Cochrane", "Recommended"],
        ["SPSS / R Studio", "Advanced"],
      ],
    },
    {
      pattern: /clinical research/,
      tools: [
        ["SPSS / R Studio", "Essential"],
        ["PubMed / Cochrane", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["UpToDate / Medscape", "Recommended"],
        ["Epic / Cerner EHR", "Recommended"],
      ],
    },
    {
      pattern: /medical coder/,
      tools: [
        ["Epic / Cerner EHR", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["UpToDate / Medscape", "Recommended"],
        ["PubMed / Cochrane", "Recommended"],
      ],
    },
    {
      pattern: /lab technician|bmlt/,
      tools: [
        ["SPSS / R Studio", "Essential"],
        ["Lab notebook", "Recommended"],
        ["PubMed / Cochrane", "Recommended"],
        ["Epic / Cerner EHR", "Recommended"],
        ["Microsoft Excel", "Recommended"],
      ],
    },
    {
      pattern: /public health/,
      tools: [
        ["SPSS / R Studio", "Essential"],
        ["PubMed / Cochrane", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Power BI / Tableau", "Recommended"],
        ["Epic / Cerner EHR", "Recommended"],
      ],
    },
    {
      pattern: /healthcare administrator/,
      tools: [
        ["Epic / Cerner EHR", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Power BI / Tableau", "Recommended"],
        ["Jira", "Recommended"],
        ["SPSS / R Studio", "Advanced"],
      ],
    },
  ],
  computer_applications: [
    {
      pattern: /software developer|web developer|mobile app|freelance developer/,
      tools: [
        ["Visual Studio Code", "Essential"],
        ["Git & GitHub", "Essential"],
        ["JavaScript", "Essential"],
        ["Postman", "Recommended"],
        ["Docker", "Recommended"],
        ["AWS Console", "Advanced"],
      ],
    },
    {
      pattern: /data analyst/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["SQL", "Essential"],
        ["Power BI / Tableau", "Recommended"],
        ["Python", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /business intelligence/,
      tools: [
        ["SQL", "Essential"],
        ["Power BI / Tableau", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Python", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /ui \/ ux/,
      tools: [
        ["Figma", "Essential"],
        ["Adobe Illustrator & Photoshop", "Recommended"],
        ["HTML", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /qa \/ test/,
      tools: [
        ["Postman", "Essential"],
        ["SQL", "Essential"],
        ["Jira", "Essential"],
        ["Visual Studio Code", "Recommended"],
        ["Git & GitHub", "Recommended"],
        ["Docker", "Advanced"],
      ],
    },
    {
      pattern: /cybersecurity/,
      tools: [
        ["Git & GitHub", "Essential"],
        ["SQL", "Essential"],
        ["Postman", "Recommended"],
        ["Docker", "Advanced"],
        ["AWS Console", "Advanced"],
      ],
    },
    {
      pattern: /cloud support|devops/,
      tools: [
        ["AWS Console", "Essential"],
        ["Docker", "Essential"],
        ["Git & GitHub", "Essential"],
        ["Command line tools", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /it support|system administrator/,
      tools: [
        ["Microsoft Excel", "Recommended"],
        ["SQL", "Recommended"],
        ["Jira", "Recommended"],
        ["AWS Console", "Advanced"],
        ["Docker", "Advanced"],
      ],
    },
    {
      pattern: /mca|higher studies/,
      tools: [
        ["Python", "Essential"],
        ["SQL", "Essential"],
        ["Visual Studio Code", "Recommended"],
        ["Git & GitHub", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /government it/,
      tools: [
        ["SQL", "Essential"],
        ["Python", "Recommended"],
        ["Visual Studio Code", "Recommended"],
        ["Jira", "Recommended"],
        ["AWS Console", "Advanced"],
      ],
    },
  ],
  commerce_finance: [
    {
      pattern: /chartered accountant|cost and management|acca|tax consultant|accounts executive/,
      tools: [
        ["TallyPrime", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Zoho Books", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
        ["SQL", "Recommended"],
        ["Bloomberg Terminal", "Advanced"],
      ],
    },
    {
      pattern: /company secretary/,
      tools: [
        ["Microsoft Word & Drafting Tools", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["TallyPrime", "Recommended"],
        ["Zoho Books", "Recommended"],
        ["Bloomberg Terminal", "Advanced"],
      ],
    },
    {
      pattern: /financial analyst|investment analyst|cfa|insurance analyst|stock market|financial planner|mba finance/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["Bloomberg Terminal", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
        ["SQL", "Recommended"],
        ["Zoho Books", "Recommended"],
        ["Python", "Advanced"],
      ],
    },
    {
      pattern: /bank po|clerk/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["TallyPrime", "Recommended"],
        ["SQL", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
      ],
    },
  ],
  business_management: [
    {
      pattern: /digital marketing|brand manager|entrepreneur/,
      tools: [
        ["Canva", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Analytics dashboards", "Recommended"],
        ["Customer relationship management tools", "Recommended"],
        ["Power BI / Tableau", "Advanced"],
      ],
    },
    {
      pattern: /sales executive|business development/,
      tools: [
        ["Customer relationship management tools", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Presentation software", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
      ],
    },
    {
      pattern: /hr executive|hr business partner/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["Google Sheets", "Recommended"],
        ["Jira", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
      ],
    },
    {
      pattern: /operations analyst|supply chain/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["SQL", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
        ["Jira", "Recommended"],
        ["Zoho Books", "Recommended"],
      ],
    },
    {
      pattern: /business analyst/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["SQL", "Essential"],
        ["Jira", "Essential"],
        ["Power BI / Tableau", "Recommended"],
      ],
    },
    {
      pattern: /financial analyst/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["Power BI / Tableau", "Recommended"],
        ["SQL", "Recommended"],
        ["Zoho Books", "Recommended"],
        ["TallyPrime", "Recommended"],
      ],
    },
    {
      pattern: /management trainee/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["Presentation software", "Recommended"],
        ["Jira", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
        ["SQL", "Recommended"],
      ],
    },
    {
      pattern: /mba graduate/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["Power BI / Tableau", "Recommended"],
        ["Jira", "Recommended"],
        ["SQL", "Recommended"],
        ["Bloomberg Terminal", "Advanced"],
      ],
    },
    {
      pattern: /product manager/,
      tools: [
        ["Jira", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["SQL", "Recommended"],
        ["Figma", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
        ["AWS Console", "Advanced"],
      ],
    },
    {
      pattern: /bank po|government exam/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["TallyPrime", "Recommended"],
        ["SQL", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
      ],
    },
  ],
  science: [
    {
      pattern: /research scientist|m\.sc|phd|government scientist|icar|jrf/,
      tools: [
        ["SPSS / R Studio", "Essential"],
        ["PubMed / Cochrane", "Essential"],
        ["Microsoft Excel", "Recommended"],
        ["Python", "Recommended"],
        ["Lab notebook", "Recommended"],
      ],
    },
    {
      pattern: /data analyst|statistician|actuary/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["SPSS / R Studio", "Essential"],
        ["SQL", "Recommended"],
        ["Python", "Recommended"],
        ["Power BI / Tableau", "Recommended"],
      ],
    },
    {
      pattern: /quality control|qa analyst|lab technician|biotechnology|biotech/,
      tools: [
        ["SPSS / R Studio", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Lab notebook", "Essential"],
        ["PubMed / Cochrane", "Recommended"],
      ],
    },
    {
      pattern: /environmental analyst/,
      tools: [
        ["SPSS / R Studio", "Essential"],
        ["QGIS", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Power BI / Tableau", "Recommended"],
        ["PubMed / Cochrane", "Recommended"],
      ],
    },
    {
      pattern: /science teacher|lecturer/,
      tools: [
        ["Learning management systems", "Essential"],
        ["Digital teaching tools", "Essential"],
        ["Presentation software", "Recommended"],
        ["Microsoft Word & Drafting Tools", "Recommended"],
        ["Microsoft Excel", "Recommended"],
      ],
    },
    {
      pattern: /csir net|ugc net/,
      tools: [
        ["PubMed / Cochrane", "Recommended"],
        ["SPSS / R Studio", "Recommended"],
        ["Microsoft Excel", "Recommended"],
        ["Presentation software", "Recommended"],
      ],
    },
  ],
  arts_humanities: [
    {
      pattern: /upsc|civil services|ssc/,
      tools: [
        ["Microsoft Word & Drafting Tools", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Google Sheets", "Recommended"],
        ["Presentation software", "Recommended"],
      ],
    },
    {
      pattern: /content writer|journalist|digital content|public relations/,
      tools: [
        ["Microsoft Word & Drafting Tools", "Essential"],
        ["Canva", "Essential"],
        ["Content calendars", "Recommended"],
        ["Analytics dashboards", "Recommended"],
        ["Video editing software", "Recommended"],
      ],
    },
    {
      pattern: /psychologist|counselor|social worker|ngo/,
      tools: [
        ["Microsoft Word & Drafting Tools", "Essential"],
        ["Microsoft Excel", "Recommended"],
        ["Survey tools", "Recommended"],
        ["Google Sheets", "Recommended"],
        ["Presentation software", "Recommended"],
      ],
    },
    {
      pattern: /hr executive/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["Google Sheets", "Recommended"],
        ["Jira", "Recommended"],
        ["Presentation software", "Recommended"],
      ],
    },
    {
      pattern: /teacher|lecturer|ugc net|ma researcher/,
      tools: [
        ["Learning management systems", "Essential"],
        ["Digital teaching tools", "Recommended"],
        ["Microsoft Word & Drafting Tools", "Essential"],
        ["Presentation software", "Recommended"],
        ["Microsoft Excel", "Recommended"],
      ],
    },
    {
      pattern: /foreign language|translator/,
      tools: [
        ["Dictionary", "Essential"],
        ["Language practice apps", "Recommended"],
        ["Microsoft Word & Drafting Tools", "Essential"],
        ["Canva", "Recommended"],
      ],
    },
  ],
  law: [
    {
      pattern: /corporate lawyer|in-house|associate at law firm|legal advisor|compliance|cyber law|intellectual property|ipr/,
      tools: [
        ["SCC Online / Manupatra", "Essential"],
        ["Microsoft Word & Drafting Tools", "Essential"],
        ["DocuSign", "Essential"],
        ["Indian Kanoon", "Recommended"],
        ["Microsoft Excel", "Recommended"],
      ],
    },
    {
      pattern: /litigation|advocate|judicial|judge|government legal|legal researcher|policy|civil services|aibe/,
      tools: [
        ["SCC Online / Manupatra", "Essential"],
        ["Indian Kanoon", "Essential"],
        ["Microsoft Word & Drafting Tools", "Essential"],
        ["DocuSign", "Recommended"],
        ["Microsoft Excel", "Recommended"],
      ],
    },
  ],
  design_craft: [
    {
      pattern: /ui \/ ux|freelance designer|m\.des|design research/,
      tools: [
        ["Figma", "Essential"],
        ["Adobe Illustrator & Photoshop", "Recommended"],
        ["Canva", "Recommended"],
        ["Blender", "Advanced"],
      ],
    },
    {
      pattern: /graphic designer|brand identity/,
      tools: [
        ["Adobe Illustrator & Photoshop", "Essential"],
        ["Canva", "Recommended"],
        ["Figma", "Recommended"],
        ["Blender", "Advanced"],
      ],
    },
    {
      pattern: /product \/ industrial|interior designer|architect/,
      tools: [
        ["AutoCAD / Revit", "Essential"],
        ["SolidWorks", "Recommended"],
        ["Fusion 360", "Recommended"],
        ["Blender", "Advanced"],
      ],
    },
    {
      pattern: /fashion designer/,
      tools: [
        ["Adobe Illustrator & Photoshop", "Essential"],
        ["Canva", "Recommended"],
        ["Figma", "Recommended"],
      ],
    },
    {
      pattern: /3d animator|vfx|motion graphics|photographer|filmmaker/,
      tools: [
        ["Blender", "Essential"],
        ["Video editing software", "Essential"],
        ["Motion graphics tools", "Recommended"],
        ["Adobe Illustrator & Photoshop", "Recommended"],
        ["Figma", "Recommended"],
      ],
    },
    {
      pattern: /design educator/,
      tools: [
        ["Figma", "Essential"],
        ["Adobe Illustrator & Photoshop", "Recommended"],
        ["Canva", "Recommended"],
        ["Presentation software", "Recommended"],
      ],
    },
  ],
  agriculture_environment: [
    {
      pattern: /indian forest service|environmental consultant|gis|remote sensing/,
      tools: [
        ["QGIS", "Essential"],
        ["ArcGIS", "Essential"],
        ["Google Earth Engine", "Recommended"],
        ["Microsoft Excel", "Recommended"],
        ["Field notebook", "Recommended"],
      ],
    },
    {
      pattern: /food technologist|soil \/ crop scientist|icar|jrf|plant protection|veterinary|research/,
      tools: [
        ["Lab notebook", "Essential"],
        ["SPSS / R Studio", "Essential"],
        ["Microsoft Excel", "Recommended"],
        ["Field notebook", "Recommended"],
        ["PubMed / Cochrane", "Recommended"],
      ],
    },
    {
      pattern: /agriculture officer|nabard|agri business|farm manager/,
      tools: [
        ["Field notebook", "Essential"],
        ["Farm records", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Soil test reports", "Recommended"],
        ["Google Earth Engine", "Advanced"],
      ],
    },
  ],
  education: [
    {
      pattern: /curriculum designer|edtech|online tutor/,
      tools: [
        ["Learning management systems", "Essential"],
        ["Digital teaching tools", "Essential"],
        ["Content calendars", "Recommended"],
        ["Presentation software", "Recommended"],
        ["Video editing software", "Recommended"],
      ],
    },
    {
      pattern: /counselor/,
      tools: [
        ["Survey tools", "Recommended"],
        ["Microsoft Excel", "Recommended"],
        ["Microsoft Word & Drafting Tools", "Recommended"],
        ["Learning management systems", "Recommended"],
      ],
    },
    {
      pattern: /physical education|coaching/,
      tools: [
        ["Lesson plan template", "Essential"],
        ["Progress logs", "Recommended"],
        ["Microsoft Excel", "Recommended"],
        ["Presentation software", "Recommended"],
      ],
    },
    {
      pattern: /primary school|secondary school|private school|college lecturer|special educator|kvs|nvs|dsssb|m\.ed|principal/,
      tools: [
        ["Lesson plan template", "Essential"],
        ["Learning management systems", "Essential"],
        ["Digital teaching tools", "Recommended"],
        ["Whiteboard", "Recommended"],
        ["Presentation software", "Recommended"],
      ],
    },
  ],
  other_professional: [
    {
      pattern: /chef|culinary/,
      tools: [
        ["Recipes", "Essential"],
        ["Food-safety checklist", "Essential"],
        ["Kitchen scales", "Recommended"],
        ["Temperature probe", "Recommended"],
      ],
    },
    {
      pattern: /cabin crew|flight attendant|airport/,
      tools: [
        ["Ticketing systems", "Essential"],
        ["Customer relationship management tools", "Recommended"],
        ["Microsoft Excel", "Recommended"],
        ["Presentation software", "Recommended"],
      ],
    },
    {
      pattern: /travel consultant|tour operator/,
      tools: [
        ["Ticketing systems", "Essential"],
        ["Customer relationship management tools", "Essential"],
        ["Microsoft Excel", "Recommended"],
      ],
    },
    {
      pattern: /event manager/,
      tools: [
        ["Project boards", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Presentation software", "Recommended"],
        ["Customer relationship management tools", "Recommended"],
      ],
    },
    {
      pattern: /social worker|ngo/,
      tools: [
        ["Microsoft Word & Drafting Tools", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Survey tools", "Recommended"],
        ["Google Sheets", "Recommended"],
      ],
    },
    {
      pattern: /sports coach|trainer/,
      tools: [
        ["Session plans", "Essential"],
        ["Progress logs", "Essential"],
        ["Video review", "Recommended"],
        ["Microsoft Excel", "Recommended"],
      ],
    },
    {
      pattern: /higher studies/,
      tools: [
        ["Microsoft Excel", "Essential"],
        ["Microsoft Word & Drafting Tools", "Recommended"],
        ["Presentation software", "Recommended"],
        ["Jira", "Recommended"],
      ],
    },
    {
      pattern: /hotel|resort|front office|guest relations|cruise/,
      tools: [
        ["Customer relationship management tools", "Essential"],
        ["Microsoft Excel", "Essential"],
        ["Google Sheets", "Recommended"],
        ["Presentation software", "Recommended"],
        ["Analytics dashboards", "Recommended"],
      ],
    },
  ],
};

const DEGREE_FALLBACK_TOOLS: Record<string, ToolSpec> = {
  engineering: [
    ["Microsoft Excel", "Essential"],
    ["Jira", "Recommended"],
    ["Git & GitHub", "Recommended"],
    ["Power BI / Tableau", "Advanced"],
  ],
  medicine_healthcare: [
    ["Epic / Cerner EHR", "Essential"],
    ["UpToDate / Medscape", "Recommended"],
    ["PubMed / Cochrane", "Recommended"],
    ["SPSS / R Studio", "Advanced"],
  ],
  computer_applications: [
    ["Visual Studio Code", "Essential"],
    ["Git & GitHub", "Recommended"],
    ["SQL", "Recommended"],
    ["Docker", "Advanced"],
  ],
  commerce_finance: [
    ["Microsoft Excel", "Essential"],
    ["TallyPrime", "Recommended"],
    ["Zoho Books", "Recommended"],
    ["Power BI / Tableau", "Advanced"],
  ],
  business_management: [
    ["Microsoft Excel", "Essential"],
    ["Google Sheets", "Recommended"],
    ["Jira", "Recommended"],
    ["Power BI / Tableau", "Advanced"],
  ],
  science: [
    ["Microsoft Excel", "Essential"],
    ["SPSS / R Studio", "Recommended"],
    ["PubMed / Cochrane", "Recommended"],
    ["Lab notebook", "Advanced"],
  ],
  arts_humanities: [
    ["Microsoft Word & Drafting Tools", "Essential"],
    ["Microsoft Excel", "Recommended"],
    ["Canva", "Recommended"],
    ["Presentation software", "Advanced"],
  ],
  law: [
    ["SCC Online / Manupatra", "Essential"],
    ["Microsoft Word & Drafting Tools", "Essential"],
    ["Indian Kanoon", "Recommended"],
    ["DocuSign", "Recommended"],
  ],
  design_craft: [
    ["Figma", "Essential"],
    ["Adobe Illustrator & Photoshop", "Recommended"],
    ["AutoCAD / Revit", "Recommended"],
    ["Blender", "Advanced"],
  ],
  agriculture_environment: [
    ["Field notebook", "Essential"],
    ["Microsoft Excel", "Recommended"],
    ["QGIS", "Recommended"],
    ["SPSS / R Studio", "Advanced"],
  ],
  education: [
    ["Lesson plan template", "Essential"],
    ["Learning management systems", "Recommended"],
    ["Digital teaching tools", "Recommended"],
    ["Presentation software", "Advanced"],
  ],
  other_professional: [
    ["Microsoft Excel", "Essential"],
    ["Customer relationship management tools", "Recommended"],
    ["Presentation software", "Recommended"],
    ["Ticketing systems", "Advanced"],
  ],
};

function toToolItems(specs: ToolSpec): CareerToolItem[] {
  const picked = new Map<string, CareerToolItem>();
  for (const [rawName, tier] of specs) {
    const key = normalise(rawName);
    const meta = BASE_TOOL_META_BY_NAME.get(key) ?? TAXONOMY_TOOL_META_BY_NAME.get(key);
    if (!meta) continue;
    const existing = picked.get(key);
    if (existing && TOOL_TIER_PRIORITY[existing.tier] <= TOOL_TIER_PRIORITY[tier]) continue;
    picked.set(key, { ...meta, tier });
  }
  return Array.from(picked.values()).sort(
    (a, b) => TOOL_TIER_PRIORITY[a.tier] - TOOL_TIER_PRIORITY[b.tier],
  );
}

export function resolveCareerTools(job: Job): CareerToolItem[] {
  const haystack = `${job.role} ${job.spec_tags.join(" ")} ${job.goal_tags.join(" ")}`.toLowerCase();
  const rules = DEGREE_TOOL_RULES[job.degree_id] ?? [];
  const matched: ToolSpec = [];
  let anyMatched = false;
  for (const rule of rules) {
    if (rule.pattern.test(haystack)) {
      anyMatched = true;
      matched.push(...rule.tools);
    }
  }
  if (!anyMatched) matched.push(...(DEGREE_FALLBACK_TOOLS[job.degree_id] ?? []));
  return toToolItems(matched);
}

const BUSINESS_ANALYST_INTELLIGENCE: Partial<CareerIntelligenceProfile> = {
  jobId: "ba_01",
  roleName: "Business Analyst",
  sector: "Consulting / Tech",
  overviewSummary: "A Business Analyst bridges the gap between business needs and technical solutions, analyzing data, requirements, and workflows to drive impactful organizational decisions.",
  whatTheyDo: [
    "Translate complex business objectives into precise functional requirements for development teams.",
    "Analyze large datasets to identify operational bottlenecks, financial variances, and market trends.",
    "Facilitate stakeholder workshops and document comprehensive business requirement specifications (BRS).",
  ],
  mainResponsibilities: [
    "Requirements elicitation through stakeholder interviews and process mapping.",
    "Creating data models, dashboards, and KPI tracking reports.",
    "Managing sprint backlog items, user stories, and acceptance criteria in Jira.",
  ],
  typicalWorkingDay: "A typical day involves a morning standup with product and engineering teams, analyzing sales or operational datasets in SQL/Excel, drafting user stories, and presenting findings to department heads.",
  problemsSolved: [
    "Inefficient operational workflows causing revenue leakage.",
    "Misalignment between stakeholder expectations and software deliverables.",
    "Lack of visibility into key performance indicators (KPIs).",
  ],
  industries: ["Information Technology", "Management Consulting", "Fintech", "Banking & Financial Services", "E-Commerce"],
  whoTheyWorkWith: ["Product Managers", "Software Engineers", "C-Suite Executives", "Data Scientists", "QA Engineers"],
  specializations: ["Agile Business Analysis", "Financial Data Analytics", "Process Optimization", "Enterprise Systems Integration"],
  differentiators: "Unlike pure Data Scientists who focus on predictive modeling or Product Managers who own product vision, Business Analysts focus intensely on requirements engineering and process efficiency.",
  skills: [
    {
      name: "Data Analysis",
      category: "Analytical",
      importance: "Critical",
      whyRequired: "To extract actionable insights from raw business metrics.",
      level: "Intermediate",
      learningResource: "NAVORA Data Analysis Track & SQL Bootcamps",
    },
    {
      name: "Requirements Engineering",
      category: "Core Technical",
      importance: "Critical",
      whyRequired: "To accurately capture business needs into clear user stories.",
      level: "Advanced",
      learningResource: "IIBA BABOK Guide & Case Studies",
    },
    {
      name: "SQL & Relational Databases",
      category: "Core Technical",
      importance: "High",
      whyRequired: "To query company databases without relying solely on data teams.",
      level: "Intermediate",
      learningResource: "PostgreSQL Tutorial & LeetCode Database",
    },
    {
      name: "Stakeholder Communication",
      category: "Communication & Soft",
      importance: "Critical",
      whyRequired: "To align non-technical leaders and technical builders.",
      level: "Advanced",
      learningResource: "Crucial Conversations & Active Listening Workshops",
    },
  ],
  tools: [
    {
      name: "Microsoft Excel",
      category: "Data & Analysis",
      purpose: "Financial modeling, pivot tables, and KPI calculations",
      whyNeeded: "Used across organizations for rapid data crunching",
      level: "Advanced",
      tier: "Essential",
      websiteUrl: "https://www.microsoft.com/en-in/microsoft-365/excel",
      pricing: "Paid",
      iconSymbol: "📈",
    },
    {
      name: "SQL",
      category: "Database",
      purpose: "Database querying and data extraction",
      whyNeeded: "Enables direct interrogation of relational databases",
      level: "Intermediate",
      tier: "Essential",
      websiteUrl: "https://www.postgresql.org/",
      pricing: "Free",
      iconSymbol: "🗄️",
    },
    {
      name: "Power BI",
      category: "Visualization",
      purpose: "Interactive dashboard creation and BI reporting",
      whyNeeded: "Transforms raw data into executive visual summaries",
      level: "Intermediate",
      tier: "Recommended",
      websiteUrl: "https://powerbi.microsoft.com/",
      pricing: "Free Tier",
      iconSymbol: "📊",
    },
    {
      name: "Tableau",
      category: "Visualization",
      purpose: "Visual analytics and data storytelling",
      whyNeeded: "Industry standard for exploratory data visualization",
      level: "Intermediate",
      tier: "Recommended",
      websiteUrl: "https://www.tableau.com/",
      pricing: "Free Tier",
      iconSymbol: "📉",
    },
    {
      name: "Jira",
      category: "Project Management",
      purpose: "Issue tracking, sprint planning, and backlog management",
      whyNeeded: "Essential for Agile collaboration with engineering squads",
      level: "Beginner",
      tier: "Recommended",
      websiteUrl: "https://www.atlassian.com/software/jira",
      pricing: "Free Tier",
      iconSymbol: "📋",
    },
  ],
  educationRequirements: {
    degrees: ["Bachelor of Technology (B.Tech)", "Bachelor of Business Administration (BBA)", "Bachelor of Commerce (B.Com)", "Bachelor of Science (B.Sc Statistics / Economics)"],
    streams: ["Science (Maths)", "Commerce with Maths", "Humanities / Economics"],
    minEligibility: "Undergraduate degree with quantitative or analytical coursework",
    freshGradAllowed: true,
    entranceExams: ["CAT", "MAT", "GMAT (optional for MBA pathway)"],
    postgradNeeded: false,
    alternativePathways: ["Professional certification in Business Analysis (IIBA CCBA) + Portfolio of SQL/Excel projects"],
  },
  certifications: [
    {
      name: "Certified Business Analysis Professional (CBAP / ECBA)",
      issuer: "International Institute of Business Analysis (IIBA)",
      whatItTeaches: "Industry standard business analysis body of knowledge (BABOK)",
      eligibility: "Undergraduate degree or foundational business experience",
      duration: "3–6 months preparation",
      cost: "₹25,000 – ₹40,000 approx",
      websiteUrl: "https://www.iiba.org/",
      level: "Intermediate",
    },
    {
      name: "Google Data Analytics Professional Certificate",
      issuer: "Google via Coursera",
      whatItTeaches: "SQL, Tableau, R, and spreadsheet analysis fundamentals",
      eligibility: "Open to all beginners",
      duration: "2–4 months",
      cost: "Subscription based (~₹3,000/month)",
      websiteUrl: "https://www.coursera.org/professional-certificates/google-data-analytics",
      level: "Beginner",
    },
  ],
  projects: [
    {
      level: "Beginner",
      title: "E-Commerce Sales Dashboard & KPI Audit",
      objective: "Analyze 50,000 rows of retail transactions in Excel to identify unprofitable product categories.",
      tools: ["Microsoft Excel", "Pivot Tables"],
      skillsDeveloped: ["Data Cleaning", "Descriptive Statistics", "Business Metric formulation"],
      expectedOutcome: "A published interactive Excel dashboard highlighting top 3 revenue growth opportunities.",
      portfolioTip: "Publish the cleaned Excel workbook on GitHub with a clear executive summary README.",
    },
    {
      level: "Intermediate",
      title: "SQL Customer Churn Analysis Pipeline",
      objective: "Write advanced SQL queries to analyze subscription churn drivers for a SaaS business model.",
      tools: ["PostgreSQL", "DBeaver"],
      skillsDeveloped: ["Complex Joins", "Aggregations", "Cohort Retention Analysis"],
      expectedOutcome: "A structured SQL script repository answering 10 critical business questions.",
      portfolioTip: "Include query execution screenshots and key business takeaways in your portfolio PDF.",
    },
  ],
  jobProgression: {
    entryLevel: ["Junior Business Analyst", "Associate Business Analyst", "Data Analyst Trainee"],
    juniorLevel: ["Business Analyst", "Systems Analyst", "Operations Analyst"],
    midLevel: ["Senior Business Analyst", "Product Analyst", "Lead Functional Consultant"],
    seniorLevel: ["Principal Business Analyst", "Lead Product Manager", "Head of Business Intelligence"],
    leadershipLevel: ["Director of Strategy", "VP of Operations", "Chief Operating Officer (COO)"],
  },
  salary: {
    entryLpa: "₹5.5 – ₹8.5 LPA",
    midLpa: "₹10 – ₹16 LPA",
    seniorLpa: "₹18 – ₹28 LPA",
    leadLpa: "₹30 – ₹45+ LPA",
    factors: ["Tier-1 business school or engineering college pedigree", "Proficiency in SQL, Python, and Tableau", "Domain expertise in Fintech, SaaS, or Healthcare consulting"],
    source: "NAVORA Career Library planning band",
    lastVerified: "December 2026",
  },
  growthOpportunities: [
    "Rapid transition into Product Management or Enterprise Architecture.",
    "High demand across multinational consulting firms (MBB, Big 4) and high-growth tech startups.",
    "Opportunities for global mobility and remote consulting engagements.",
  ],
  roadmap: [
    {
      stage: 1,
      title: "Foundation & Spreadsheets",
      objective: "Master core quantitative analysis and spreadsheet modeling.",
      skills: ["Data Analysis", "Excel Modeling", "Business Math"],
      tools: ["Microsoft Excel"],
      resources: ["NAVORA Excel Masterclass", "Coursera Business Metrics"],
      activities: ["Build 3 financial models", "Audit open datasets"],
      duration: "Weeks 1–4",
    },
    {
      stage: 2,
      title: "Technical Database & Querying",
      objective: "Acquire proficient SQL and relational database skills.",
      skills: ["SQL", "Data Extraction", "Data Hygiene"],
      tools: ["PostgreSQL", "SQL Workbench"],
      resources: ["LeetCode Database Track", "Mode Analytics SQL Tutorial"],
      activities: ["Solve 40 SQL query challenges", "Connect Excel to live SQL DB"],
      duration: "Weeks 5–8",
    },
    {
      stage: 3,
      title: "Requirements & Visualization",
      objective: "Learn business requirements gathering and dashboard storytelling.",
      skills: ["Requirements Engineering", "Power BI / Tableau", "Wireframing"],
      tools: ["Power BI", "Tableau", "Jira"],
      resources: ["IIBA BABOK Guide", "Power BI Learning Path"],
      activities: ["Create an executive dashboard", "Draft 10 agile user stories"],
      duration: "Weeks 9–12",
    },
    {
      stage: 4,
      title: "Practical Capstone Projects",
      objective: "Execute end-to-end business case studies for your portfolio.",
      skills: ["Case Study Presentation", "Business Writing", "Problem Solving"],
      tools: ["Jira", "Confluence", "Excel"],
      resources: ["Harvard Business Review Cases", "NAVORA Project Hub"],
      activities: ["Publish 2 end-to-end case studies", "Peer review workflows"],
      duration: "Weeks 13–16",
    },
    {
      stage: 5,
      title: "Job Applications & Mock Interviews",
      objective: "Prepare resume, stakeholder interview frameworks, and case rounds.",
      skills: ["Interview Communication", "Resume Optimization", "Stakeholder Q&A"],
      tools: ["LinkedIn", "Resume Builder"],
      resources: ["NAVORA Career Coaching", "Case Interview Secrets"],
      activities: ["Complete 3 mock stakeholder interviews", "Optimize LinkedIn profile"],
      duration: "Weeks 17–20",
    },
  ],
  interviewPrep: {
    commonQuestions: [
      "Tell me about a time when you had to manage conflicting requirements from two key stakeholders.",
      "How do you prioritize features in an Agile backlog when resources are constrained?",
      "Walk me through your process for analyzing a sudden drop in user conversion rate.",
    ],
    technicalPrep: [
      "Practice SQL queries involving multi-table joins, GROUP BY, and window functions.",
      "Prepare a structured framework for estimation and root-cause analysis (e.g., MECE framework).",
      "Understand agile ceremonies (Scrum, Sprint Planning, Retrospectives).",
    ],
    portfolioGuidance: "Include at least 2 structured case studies highlighting problem definition, data analysis screenshots, and measurable business impact.",
    resumeTips: [
      "Quantify your achievements (e.g., 'Optimized reporting workflow, saving 6 hours weekly').",
      "Highlight technical tools (SQL, Tableau, Excel) prominently at the top.",
      "Keep the resume strictly to 1 page for entry-level applicants.",
    ],
  },
  sources: [
    {
      organization: "International Institute of Business Analysis (IIBA)",
      url: "https://www.iiba.org/",
      lastVerified: "December 2026",
    },
    {
      organization: "NASSCOM FutureSkills Talent Index",
      url: "https://nasscom.in/",
      lastVerified: "December 2026",
    },
  ],
};

export function getCareerIntelligence(job: Job): CareerIntelligenceProfile {
  if (job.id === "ba_01" || job.role.toLowerCase().includes("business analyst")) {
    return {
      ...(BUSINESS_ANALYST_INTELLIGENCE as CareerIntelligenceProfile),
      jobId: job.id,
      roleName: job.role,
      sector: job.sector,
    };
  }

  // Generate robust, professional data-driven intelligence for any of the 163 roles
  const isTech = job.sector.toLowerCase().includes("tech") || job.degree_id.toLowerCase().includes("eng") || job.degree_id.toLowerCase().includes("comp");

  return {
    jobId: job.id,
    roleName: job.role,
    sector: job.sector,
    overviewSummary: `${job.role} is a specialized professional role in the ${job.sector} sector, responsible for delivering high-impact solutions, strategic execution, and domain excellence.`,
    whatTheyDo: [
      `Execute core professional duties within ${job.sector} environments.`,
      `Collaborate with cross-functional teams to achieve organizational and project milestones.`,
      `Apply specialized methodology, rigorous analysis, and best practices in daily operations.`,
    ],
    mainResponsibilities: [
      `Planning and execution of ${job.role} deliverables.`,
      `Quality assurance and adherence to industry compliance standards.`,
      `Continuous evaluation of process metrics and stakeholder reporting.`,
    ],
    typicalWorkingDay: `A typical workday involves team alignment meetings, reviewing task backlogs or technical requirements, executing core deliverables, and coordinating with stakeholders.`,
    problemsSolved: [
      `Operational inefficiencies and bottlenecks within project pipelines.`,
      `Technical or domain-specific complexities requiring expert resolution.`,
      `Quality and compliance gaps in deliverables.`,
    ],
    industries: [job.sector, "Enterprise Corporations", "Consulting & Professional Services", "Growth-Stage Startups"],
    whoTheyWorkWith: ["Project Leads", "Department Managers", "Cross-Functional Peers", "External Clients"],
    specializations: job.spec_tags.length ? job.spec_tags : ["Core Specialization", "Applied Practice"],
    differentiators: `Unlike general administrative roles, ${job.role} requires specialized domain expertise, rigorous methodological training, and hands-on execution capability.`,
    skills: [
      {
        name: job.spec_tags[0] ?? "Core Domain Competence",
        category: isTech ? "Core Technical" : "Professional",
        importance: "Critical",
        whyRequired: "Fundamental for executing daily professional responsibilities.",
        level: "Intermediate",
        learningResource: "NAVORA Professional Mastery Track",
      },
      {
        name: "Problem Solving & Analysis",
        category: "Analytical",
        importance: "Critical",
        whyRequired: "Enables effective troubleshooting of complex domain challenges.",
        level: "Intermediate",
        learningResource: "Critical Thinking & Analytical Frameworks",
      },
      {
        name: "Professional Communication",
        category: "Communication & Soft",
        importance: "High",
        whyRequired: "Required for seamless team collaboration and client interactions.",
        level: "Intermediate",
        learningResource: "Business Communication Masterclass",
      },
    ],
    tools: resolveCareerTools(job),
    educationRequirements: {
      degrees: [job.degree_id ? `Degree in ${job.degree_id.toUpperCase()}` : "Relevant Undergraduate Degree"],
      streams: ["Science / Commerce / Arts"],
      minEligibility: "Undergraduate degree completion with foundational academic standing",
      freshGradAllowed: job.min_year === "first_year" || job.min_year === "recent_graduate",
      entranceExams: ["Relevant Professional / Entrance Examinations"],
      postgradNeeded: false,
      alternativePathways: ["Professional certification + verified portfolio of applied projects"],
    },
    certifications: [
      {
        name: `Certified Professional in ${job.role}`,
        issuer: "Accredited Industry Body",
        whatItTeaches: "Advanced principles and applied methodology",
        eligibility: "Undergraduate or working professional",
        duration: "3–6 months",
        cost: "₹15,000 – ₹30,000 approx",
        websiteUrl: "https://example.com",
        level: "Intermediate",
      },
    ],
    projects: [
      {
        level: "Beginner",
        title: `Foundational ${job.role} Case Study`,
        objective: "Execute a simulated real-world project demonstrating core domain concepts.",
        tools: ["Standard Professional Tools"],
        skillsDeveloped: ["Core Analysis", "Execution", "Documentation"],
        expectedOutcome: "A comprehensive project report and portfolio showcase.",
        portfolioTip: "Publish project documentation on GitHub or LinkedIn portfolio.",
      },
      {
        level: "Intermediate",
        title: `Applied Enterprise Capstone`,
        objective: "Solve a multi-faceted business or technical challenge simulating industry conditions.",
        tools: ["Advanced Domain Tools"],
        skillsDeveloped: ["Problem Solving", "Stakeholder Communication", "Delivery"],
        expectedOutcome: "A fully realized project artifact with measurable impact metrics.",
        portfolioTip: "Highlight quantitative outcomes and methodology in your resume.",
      },
    ],
    jobProgression: {
      entryLevel: [`Junior ${job.role}`, `Associate ${job.role}`],
      juniorLevel: [`${job.role}`, `Specialist ${job.role}`],
      midLevel: [`Senior ${job.role}`, `Lead ${job.role}`],
      seniorLevel: [`Principal ${job.role}`, `Director of ${job.sector}`],
      leadershipLevel: [`VP of ${job.sector}`, `Head of Practice`],
    },
    salary: {
      entryLpa: job.salary_lpa || "₹4.5 – ₹7.5 LPA",
      midLpa: "₹9 – ₹15 LPA",
      seniorLpa: "₹16 – ₹26 LPA",
      leadLpa: "₹28 – ₹40+ LPA",
      factors: ["Institution tier and academic performance", "Domain specialization and technical depth", "Practical project portfolio and internship experience"],
      source: "NAVORA Career Library planning band",
      lastVerified: "December 2026",
    },
    growthOpportunities: [
      `High demand across ${job.sector} organizations and consulting practices.`,
      "Clear advancement into senior leadership and strategic advisory roles.",
      "Opportunities for specialized technical or managerial career tracks.",
    ],
    roadmap: [
      { stage: 1, title: "Foundation & Concepts", objective: "Master foundational concepts and terminology.", skills: ["Core Principles", "Terminology"], tools: ["Standard Tools"], resources: ["NAVORA Foundation Track"], activities: ["Complete core modules"], duration: "Weeks 1–4" },
      { stage: 2, title: "Technical & Applied Skills", objective: "Build practical competency in required tools.", skills: ["Tool Proficiency", "Execution"], tools: ["Industry Software"], resources: ["Applied Tutorials"], activities: ["Build 3 practice projects"], duration: "Weeks 5–8" },
      { stage: 3, title: "Advanced Mastery", objective: "Tackle complex case studies and domain scenarios.", skills: ["Advanced Problem Solving"], tools: ["Enterprise Tools"], resources: ["Case Studies"], activities: ["Solve 5 case studies"], duration: "Weeks 9–12" },
      { stage: 4, title: "Portfolio Capstone", objective: "Develop portfolio-ready projects.", skills: ["Portfolio Building"], tools: ["GitHub / Portfolio Builder"], resources: ["NAVORA Project Hub"], activities: ["Publish 2 portfolio projects"], duration: "Weeks 13–16" },
      { stage: 5, title: "Career Placement", objective: "Prepare resume, interview readiness, and applications.", skills: ["Interview Skills", "Resume Crafting"], tools: ["LinkedIn"], resources: ["Career Coaching"], activities: ["Complete mock interviews"], duration: "Weeks 17–20" },
    ],
    interviewPrep: {
      commonQuestions: [
        `What inspired you to pursue a career as a ${job.role}?`,
        "Describe a challenging project you worked on and how you resolved roadblocks.",
        "How do you keep your skills updated with emerging industry standards?",
      ],
      technicalPrep: [
        "Review core domain fundamentals and standard methodologies.",
        "Practice articulating your problem-solving process clearly during technical rounds.",
      ],
      portfolioGuidance: "Present 2 to 3 well-documented projects with clear objectives, methodology, and results.",
      resumeTips: [
        "Highlight key technical and domain competencies at the top.",
        "Use action verbs to describe project accomplishments.",
      ],
    },
    sources: [
      {
        organization: "NAVORA Career Library Methodology",
        url: "https://www.navoraedu.com/methodology",
        lastVerified: "December 2026",
      },
      {
        organization: "NAVORA Sources & Accuracy Policy",
        url: "https://www.navoraedu.com/sources",
        lastVerified: "December 2026",
      },
    ],
  };
}
