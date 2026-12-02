import type { Job } from "../types";

export interface RoleSkillBlueprint {
  core: string[];
  supporting: string[];
  whyPrefix: string;
}

export interface RoleInterestProfile {
  primary: string[];
  adjacent: string[];
}

export interface RoleExamRelevance {
  direct: string[];
  adjacent: string[];
}

/**
 * Deterministic expansion of Bank K & E selections into canonical role skill equivalents.
 */
export const SKILL_EXPANSIONS: Record<string, string[]> = {
  "programming": ["Programming", "C, Java or Python"],
  "cad": ["CAD", "3D or CAD"],
  "electronics and circuits": ["Electronics and circuits"],
  "excel and data": ["Excel and data", "Excel", "Data analysis"],
  "excel": ["Excel", "Excel and data"],
  "data analysis (excel, python, r)": ["Data analysis (Excel, Python, R)", "Excel and data", "Excel", "Data analysis", "Programming"],
  "data analysis": ["Data analysis", "Excel and data", "Excel"],
  "c, java or python": ["C, Java or Python", "Programming"],
  "html, css and javascript": ["HTML, CSS and JavaScript", "Programming"],
  "sql": ["SQL", "Excel and data"],
  "git": ["Git", "GitHub or portfolio", "GitHub profile"],
  "github or portfolio": ["GitHub or portfolio", "GitHub profile", "Portfolio projects", "Git"],
  "github profile": ["GitHub profile", "GitHub or portfolio", "Git"],
  "problem solving": ["Problem solving"],
  "communication": ["Communication", "English speaking", "Patient communication"],
  "english speaking": ["English speaking", "English", "Communication"],
  "english": ["English", "English speaking"],
  "english or a foreign language": ["English or a foreign language", "English speaking", "Communication"],
  "research and writing": ["Research and writing", "Research writing", "Legal research", "Writing"],
  "research writing": ["Research writing", "Research and writing", "Writing"],
  "legal writing and drafting": ["Legal writing and drafting", "Writing"],
  "public speaking and moots": ["Public speaking and moots"],
  "digital teaching tools": ["Digital teaching tools", "Computer basics"],
  "classroom communication": ["Classroom communication", "Communication"],
  "clinical skills": ["Clinical skills"],
  "clinical postings": ["Clinical postings"],
  "lab techniques": ["Lab techniques"],
  "lab internship": ["Lab internship"],
  "farm or field training": ["Farm or field training"],
  "practice teaching": ["Practice teaching"],
  "school internship": ["School internship"],
  "studio internship": ["Studio internship"],
  "industry internship (hotel, airline, event)": ["Industry internship (hotel, airline, event)"],
  "college project": ["College project", "Personal or college projects"],
  "personal or college projects": ["Personal or college projects", "College project"],
  "cloud or google certifications": ["Cloud or Google certifications", "Certifications"],
  "technical skill of the field": ["Technical skill of the field"],
};

/**
 * Curated semantic expansions fixing all DEC-08 Goal, Specialization, and Interest gaps
 * across all 12 degrees without modifying original question wording.
 */
export const SIGNAL_EXPANSIONS: Record<string, string[]> = {
  // Study Abroad across all degrees (DEC-08 fix)
  "study abroad": [
    "MS abroad",
    "Study or work abroad",
    "Study abroad",
    "Work abroad",
    "ACCA",
    "MBA Finance Graduate",
    "M.Sc / PhD Abroad (GRE route)",
    "Foreign Language Specialist / Translator",
    "Legal Researcher / Policy Analyst",
    "M.Des / NID / Design Research",
    "Soil / Crop Scientist (Research)",
    "ICAR / JRF Researcher",
    "M.Ed Researcher / School Principal",
    "Hotel Chain (International)",
    "Cruise Ship Professional",
    "Higher Studies (MBA / Specialized PG)",
  ],
  "study or work abroad": ["Study abroad", "Work abroad", "Study or work abroad", "MS abroad", "USMLE / PLAB Aspirant"],

  // Commerce & Business Management
  "ca, cma or cfa": ["CA, CMA or CFA", "Chartered Accountant (CA)", "Cost and Management Accountant (CMA)", "CFA Charterholder", "ACCA", "CS"],
  "ca": ["Chartered Accountant (CA)", "Accounting", "Auditing"],
  "financial analysis": ["Financial analytics", "Financial Analyst", "Investments", "Investment Analyst", "Stock markets"],
  "business and entrepreneurship": ["Own practice", "MBA", "Finance job", "Entrepreneurship", "Startup"],
  "selling and persuading": ["Marketing", "Sales", "Entrepreneurship", "Business Development", "Brand Manager"],
  "numbers": ["Finance", "Financial Analyst", "Business analytics", "Accounting", "Bank PO"],
  "managing people": ["HR", "Management Trainee", "Operations", "Product Manager", "Leadership"],
  "creating content": ["Marketing", "Digital Marketing", "Brand Manager", "Content Writer"],
  "organizing events": ["Operations", "Marketing", "Supply Chain", "Event management"],
  "solving problems": ["Business analytics", "Operations", "Product Manager", "MBA", "Software Developer"],
  "starting a business": ["Entrepreneurship", "Startup", "Own startup", "Family business"],
  "own practice or business": ["Own practice", "Startup", "Entrepreneurship", "Tax Consultant"],
  "mba or m.com": ["MBA", "MBA Finance Graduate", "M.Com"],
  "mba": ["MBA", "MBA Finance Graduate", "Product Manager", "Management Trainee", "Business Intelligence Analyst", "Data Analyst", "MCA / Higher Studies"],
  "government exams": ["Banking jobs", "Government exams", "Government or banking exams", "UPSC", "SSC", "Agriculture Officer", "NABARD Grade A Officer"],
  "international business": ["MBA", "Corporate job", "Supply Chain", "Business analytics"],

  // Engineering & Computer Applications
  "coding": ["CSE", "IT", "Software Developer", "Frontend / Backend Developer", "Software job", "Web development", "App development"],
  "building machines or hardware": ["Mechanical", "ECE", "EEE", "Embedded Systems", "VLSI", "CAD"],
  "cad and design": ["CAD", "Mechanical", "Civil", "CAD / CAM Engineer"],
  "data and ai": ["AI/ML", "Data Science", "Data Analyst", "Data Scientist", "Machine Learning", "Business Intelligence Analyst"],
  "managing projects": ["Product Manager", "Construction Project Manager", "MBA", "Startup"],
  "starting a company": ["Startup", "Entrepreneur", "Founder"],
  "building apps and websites": ["Web development", "App development", "Software Developer", "Web Developer", "Mobile App Developer"],
  "security": ["Cybersecurity", "Cybersecurity Analyst"],
  "ui and design": ["UI / UX Designer", "UX and UI", "Web development", "App development"],
  "games": ["Gaming and animation", "App development", "Freelance Developer", "Software Developer", "UI / UX Designer"],
  "gaming and animation": ["Gaming and animation", "Software Developer", "Web Developer", "Mobile App Developer", "UI / UX Designer", "Freelance Developer"],
  "it support": ["IT Support", "IT job", "Cloud Support", "System Administrator"],
  "starting a tech company": ["Startup", "Freelancing", "Software Developer", "Mobile App Developer"],
  "startup or freelancing": ["Startup", "Freelancing", "Freelance Developer"],
  "cybersecurity analyst": ["Cybersecurity"],
  "testing and qa": ["QA / Test Engineer", "Software job"],
  "other branch": ["All branches", "Core engineering job", "PSU Engineer", "GATE / M.Tech"],

  // Medicine & Healthcare (DEC-08 fixes for med_07, med_11, med_12)
  "general clinical": ["MBBS Doctor / Junior Resident", "General clinical", "Own practice", "PG specialization"],
  "surgery side": ["MBBS Doctor / Junior Resident", "Specialist Doctor (after PG)", "Surgery"],
  "treating patients": ["General clinical", "MBBS", "Nursing", "BDS", "BPT", "BAMS", "Hospital job", "Own practice"],
  "surgery": ["MBBS Doctor / Junior Resident", "Specialist Doctor (after PG)"],
  "pharmacy": ["B.Pharm", "Pharmacist", "Pharma Sales / Medical Rep", "Pharma industry"],
  "pharma or clinical research": ["Clinical Research Associate", "Pharma industry", "Pharmacist", "Pharma Sales / Medical Rep"],
  "pharma industry": ["Pharma industry", "B.Pharm", "Clinical Research Associate", "Pharma Sales / Medical Rep"],
  "lab and diagnostics": ["Diagnostics", "BMLT", "Lab Technician", "Clinical Research"],
  "diagnostics and lab": ["Diagnostics", "BMLT", "Lab Technician / BMLT", "Diagnostics lab job", "Medical Coder / Biller"],
  "diagnostics lab job": ["Diagnostics and lab", "Hospital job", "Lab Technician / BMLT"],
  "rehab and physiotherapy": ["Rehab", "BPT", "Physiotherapist"],
  "physiotherapy and rehab": ["Rehab", "BPT", "Physiotherapist"],
  "nursing and patient care": ["Nursing", "Hospital job"],
  "public health": ["Public health", "Public Health Officer", "Healthcare Administrator / Manager", "Hospital management", "MPH"],
  "hospital management": ["Hospital management", "Healthcare Administrator / Manager", "MPH or healthcare management"],
  "mph or healthcare management": ["Public Health Officer", "Healthcare Administrator / Manager", "Hospital management"],
  "hospital job": ["General clinical", "MBBS Doctor / Junior Resident", "Nurse", "Physiotherapist", "Lab Technician / BMLT", "Medical Coder / Biller", "Pharmacist", "Healthcare Administrator / Manager"],
  "pg specialization": ["MBBS Doctor / Junior Resident", "Specialist Doctor (after PG)", "Dentist (BDS Graduate)"],

  // Science
  "botany, zoology or life sciences": ["Botany", "Life Sciences", "Biotechnology", "Lab Technician / Research Assistant", "Environmental Analyst"],
  "lab work": ["Lab Technician", "Quality Control", "Biotechnology", "Chemistry", "Microbiology", "Research", "M.Sc", "PhD or research"],
  "applied science in industry": ["Industry job", "Pharma industry", "Quality Control", "Biotechnology", "Data Analyst"],
  "medical or health science": ["Pharma industry", "Biotechnology", "Microbiology", "Quality Control"],
  "technology": ["Data Analyst", "Data Scientist", "Government Scientist", "Statistics"],
  "data and statistics": ["Statistics", "Mathematics", "Data Analyst", "Statistician", "Actuary"],
  "m.sc": ["M.Sc", "PhD or research", "Research Scientist / JRF", "Industry job"],

  // Arts & Humanities
  "current affairs and civil services": ["UPSC", "State PSC", "Civil Services", "SSC", "Political Science", "Public Admin"],
  "writing": ["Content Writer", "Copywriter", "Journalist", "English", "Journalism", "Media and content"],
  "speaking and debate": ["Public Relations", "Journalist", "Teacher", "Political Science", "Public speaking and moots"],
  "social work": ["Social Worker", "NGO", "Sociology", "Social sector", "Helping communities"],
  "psychology and counseling": ["Psychologist", "Counselor", "HR Executive", "Psychology"],
  "geography or public administration": ["Public Admin", "Political Science", "UPSC", "State PSC"],
  "economics": ["Civil Services", "Corporate roles", "Researcher", "MBA", "Banking", "SSC"],
  "research": ["Researcher", "M.Tech", "PhD", "UGC NET", "LLM", "Clinical Research", "Legal Researcher"],
  "ma": ["MA", "Psychologist / Counselor", "UGC NET / MA Researcher"],

  // Law
  "courtroom advocacy": ["Litigation", "Criminal", "Civil", "AIBE"],
  "corporate and contracts": ["Corporate", "Contracts", "Corporate law firm", "IPR"],
  "research and writing": ["LLM", "Legal Researcher", "Civil services", "Judiciary"],
  "negotiation and mediation": ["Corporate", "Contracts", "In-house", "Litigation"],
  "human rights": ["Constitutional", "Public law", "Civil"],
  "policy": ["Constitutional", "Public law", "Policy Analyst", "Civil services"],
  "intellectual property": ["IPR", "Corporate"],
  "family law": ["Civil", "Litigation"],

  // Design & Craft
  "making things by hand": ["Product and industrial", "Fashion and textile", "Interior"],
  "storytelling and animation": ["Animation and VFX", "Motion Graphics", "Photography and film"],
  "spaces and architecture": ["Interior", "Architect", "Civil"],
  "branding": ["Brand Identity Designer", "Graphic and visual", "UX and UI"],
  "user research": ["UX and UI", "Design Research", "Digital design"],
  "digital design": ["UX and UI", "Graphic and visual", "UI / UX Designer"],
  "design job at a company or studio": ["Design job", "UI / UX Designer", "Graphic Designer", "Product / Industrial Designer", "Fashion Designer", "Interior Designer", "Architect", "3D Animator / VFX Artist", "Brand Identity Designer", "Motion Graphics Artist"],
  "own brand or studio": ["Own brand", "Own studio", "Fashion Designer", "Interior Designer", "Architect", "Photographer / Filmmaker", "Design Educator"],

  // Agriculture & Environment (DEC-08 fixes for agr_02, agr_06)
  "farming practice": ["Agronomy", "Horticulture", "Farm Manager", "Agriculture Officer"],
  "environment and sustainability": ["Environmental science", "Environmental Consultant", "Forestry", "Indian Forest Service (IFS)", "GIS / Remote Sensing Analyst"],
  "forestry and wildlife": ["Forestry", "Indian Forest Service", "Indian Forest Service (IFS)"],
  "agribusiness and startups": ["Agribusiness", "Own farm or agri startup", "NABARD"],
  "food processing": ["Food technology", "Food Technologist"],
  "food technology": ["Food technology", "Food Technologist", "Industry job"],
  "government jobs (agri officer, forest service)": ["Government jobs", "Government jobs (Forest Svc)", "Agriculture Officer", "Indian Forest Service (IFS)", "NABARD Grade A Officer", "Veterinary Doctor / Officer", "Plant Protection / Pest Management", "GIS / Remote Sensing Analyst"],
  "government schemes": ["Agriculture Officer", "NABARD", "Government jobs", "Indian Forest Service (IFS)"],

  // Education (DEC-08 fixes for edu_05, edu_06)
  "classroom teaching": ["Primary teaching", "Secondary teaching", "Subject teaching", "Private School Teacher", "Government school teacher", "Special Educator", "Physical Education Teacher"],
  "curriculum and content creation": ["Curriculum Designer", "Content Creator", "EdTech job"],
  "counseling": ["School Counselor", "Special education", "Early childhood"],
  "coaching and tutoring": ["Coaching Institute Educator", "EdTech Executive", "Online Tutor"],
  "special needs education": ["Special education", "Special Educator", "School Counselor"],
  "special education": ["Special education", "Special Educator", "School Counselor"],
  "physical education": ["Physical education", "Physical Education Teacher"],
  "government school teacher": ["Government school teacher", "Govt or private school", "KVS / NVS / DSSSB Teacher"],
  "private school teacher": ["Private school teacher", "Govt or private school", "Private school"],
  "lecturer (net)": ["Lecturer", "NET", "College Lecturer (NET / SET qualified)"],
  "educational technology": ["EdTech job", "Curriculum Designer", "EdTech Executive"],
  "school leadership": ["School Principal", "M.Ed Researcher", "M.Ed Researcher / School Principal"],

  // Other Professional
  "cooking": ["Culinary arts", "Chef", "Hospitality"],
  "culinary": ["Culinary arts", "Chef / Culinary Professional", "Hospitality"],
  "helping communities": ["Social work", "NGO"],
  "managing operations": ["Hotel / Resort Manager", "Airport Operations Executive", "Event Manager", "Hotel Chain (International)"],
  "customer service": ["Hospitality", "Front Office", "Customer service", "Aviation", "Cruise Ship Professional"],
  "travel": ["Tourism and travel", "Travel Consultant", "Aviation", "Cruise Ship Professional"],
  "events": ["Event management", "Event Manager"],
  "sports": ["Sports management", "Sports Coach / Trainer"],
  "government jobs": ["Social Worker / NGO Professional", "Government jobs"],
  "work abroad (cruise, hotel chains, airlines)": ["Work abroad", "Cruise Ship Professional", "Hotel Chain (International)"],
};

/**
 * Curated Role-Specific Skill Blueprints for all 162 roles.
 * Every core and supporting skill maps directly or via SKILL_EXPANSIONS to that degree's Bank K & E options.
 */
export const ROLE_SKILL_BLUEPRINTS: Record<string, RoleSkillBlueprint> = {
  // Engineering (22)
  eng_01: { core: ["Programming", "College project", "GitHub or portfolio"], supporting: ["Internship", "Communication", "Hackathon"], whyPrefix: "Software engineering hiring screens on coding depth, problem-solving, and verifiable GitHub projects." },
  eng_02: { core: ["Excel and data", "Programming", "College project"], supporting: ["Communication", "Certifications"], whyPrefix: "Data analysts convert raw spreadsheets and datasets into clear business insights." },
  eng_03: { core: ["Programming", "Excel and data", "College project", "GitHub or portfolio"], supporting: ["Research paper", "Certifications"], whyPrefix: "Data science roles require statistical fluency, Python modeling, and documented portfolio experiments." },
  eng_04: { core: ["Programming", "Excel and data", "College project", "GitHub or portfolio"], supporting: ["Research paper", "Hackathon"], whyPrefix: "ML engineering combines strong software engineering with reproducible model training pipelines." },
  eng_05: { core: ["Programming", "College project", "GitHub or portfolio"], supporting: ["Internship", "Communication"], whyPrefix: "Full-stack and web teams hire candidates who ship working applications cleanly." },
  eng_06: { core: ["Programming", "GitHub or portfolio", "Certifications"], supporting: ["College project", "Internship"], whyPrefix: "Cloud and DevOps teams value automation scripts, deployment reliability, and cloud credentials." },
  eng_07: { core: ["Programming", "Certifications", "College project"], supporting: ["Electronics and circuits", "Communication"], whyPrefix: "Security roles prioritize system networking fundamentals, certifications, and hands-on labs." },
  eng_08: { core: ["Electronics and circuits", "Programming", "College project"], supporting: ["CAD", "Internship"], whyPrefix: "Embedded engineers bridge C/C++ firmware with hardware schematics and microcontrollers." },
  eng_09: { core: ["Electronics and circuits", "College project", "Certifications"], supporting: ["Programming", "Research paper"], whyPrefix: "VLSI verification and RTL design demand strong digital circuit theory and lab project proof." },
  eng_10: { core: ["Electronics and circuits", "CAD", "College project"], supporting: ["Excel and data", "Internship"], whyPrefix: "Electrical design engineers rely on circuit simulation, load calculations, and CAD schematics." },
  eng_11: { core: ["CAD", "College project", "Internship"], supporting: ["Excel and data", "Communication"], whyPrefix: "Mechanical design interviews focus on solid CAD modeling, tolerances, and manufacturability." },
  eng_12: { core: ["CAD", "College project", "Certifications"], supporting: ["Excel and data", "Internship"], whyPrefix: "CAD/CAM specialists translate engineering drawings cleanly into precision manufacturing files." },
  eng_13: { core: ["CAD", "Excel and data", "College project"], supporting: ["Internship", "Communication"], whyPrefix: "Civil/structural engineering requires accurate drafting, site load spreadsheets, and field exposure." },
  eng_14: { core: ["Excel and data", "Communication", "Internship"], supporting: ["CAD", "College project"], whyPrefix: "Construction project managers coordinate timelines, vendor estimates, and site communication." },
  eng_15: { core: ["Excel and data", "College project", "Internship"], supporting: ["CAD", "Communication"], whyPrefix: "Process engineering depends on mass-energy balances, plant data analysis, and safety discipline." },
  eng_16: { core: ["Research paper", "College project", "Excel and data"], supporting: ["Internship", "Communication"], whyPrefix: "Biotech research associates combine experimental lab discipline with clean technical reporting." },
  eng_17: { core: ["Communication", "Excel and data", "College project"], supporting: ["Programming", "Internship"], whyPrefix: "Product managers align engineering trade-offs, user analytics, and stakeholder clarity." },
  eng_18: { core: ["Communication", "Excel and data", "Programming"], supporting: ["Internship", "Certifications"], whyPrefix: "IT consultants translate technical systems into clear client delivery roadmaps." },
  eng_19: { core: ["Electronics and circuits", "CAD", "College project"], supporting: ["Communication", "Excel and data"], whyPrefix: "PSU technical interviews test core undergraduate fundamentals alongside project comprehension." },
  eng_20: { core: ["Research paper", "Programming", "College project"], supporting: ["Excel and data", "Communication"], whyPrefix: "M.Tech/MS research tracks evaluate conceptual rigor, experimental depth, and academic writing." },
  eng_21: { core: ["Programming", "College project", "Communication"], supporting: ["Hackathon", "GitHub or portfolio"], whyPrefix: "Early-stage founders must ship MVP builds quickly while pitching clearly to users." },
  eng_22: { core: ["Communication", "College project", "Internship"], supporting: ["Excel and data", "Programming"], whyPrefix: "Campus core recruiters evaluate foundational domain clarity, internship proof, and teamwork." },

  // Medicine & Healthcare (14)
  med_01: { core: ["Clinical skills", "Patient communication", "Clinical postings", "Internship"], supporting: ["Research and writing", "Certifications (such as BLS)"], whyPrefix: "Junior residency relies on bedside clinical accuracy, empathetic patient counseling, and posting logs." },
  med_02: { core: ["Clinical skills", "Research and writing", "Clinical postings", "Internship"], supporting: ["Basic biostatistics", "Patient communication"], whyPrefix: "Specialty clinical tracks combine residency proficiency with case research and diagnostic rigor." },
  med_03: { core: ["Clinical skills", "Patient communication", "Clinical postings", "Internship"], supporting: ["Certifications (such as BLS)", "Research and writing"], whyPrefix: "Dental practice requires procedural dexterity, clear patient hygiene guidance, and clinic hours." },
  med_04: { core: ["Lab techniques", "Clinical skills", "Patient communication"], supporting: ["Internship", "Basic biostatistics"], whyPrefix: "Pharmacists balance formulation/dispensing precision with clear patient dosage communication." },
  med_05: { core: ["Research and writing", "Basic biostatistics", "Lab techniques"], supporting: ["Research project", "Internship"], whyPrefix: "Clinical research associates audit trial protocols, safety data, and regulatory documentation." },
  med_06: { core: ["Medical coding", "Clinical skills", "Certifications (such as BLS)"], supporting: ["Basic biostatistics", "Patient communication"], whyPrefix: "Medical coding requires accuracy in clinical terminology, ICD/CPT standards, and audit compliance." },
  med_07: { core: ["Lab techniques", "Clinical postings", "Basic biostatistics"], supporting: ["Internship", "Medical coding"], whyPrefix: "Diagnostic lab roles depend on specimen handling accuracy, assay quality checks, and reporting." },
  med_08: { core: ["Clinical skills", "Patient communication", "Clinical postings"], supporting: ["Internship", "Health camps or volunteering"], whyPrefix: "Physiotherapists design tailored rehab plans requiring hands-on evaluation and patient motivation." },
  med_09: { core: ["Clinical skills", "Patient communication", "Clinical postings", "Certifications (such as BLS)"], supporting: ["Internship", "Health camps or volunteering"], whyPrefix: "ICU and ward nursing demands fast clinical response, calm triage, and clear patient care." },
  med_10: { core: ["Basic biostatistics", "Research and writing", "Health camps or volunteering"], supporting: ["Patient communication", "Research project"], whyPrefix: "Public health officers interpret epidemiology data to design and monitor community programs." },
  med_11: { core: ["Patient communication", "Basic biostatistics", "Internship"], supporting: ["Medical coding", "Clinical postings"], whyPrefix: "Healthcare managers align clinical operations, quality metrics, and patient-flow efficiency." },
  med_12: { core: ["Patient communication", "Clinical skills", "Internship"], supporting: ["Research and writing", "Lab techniques"], whyPrefix: "Pharma field representatives communicate mechanism-of-action evidence clearly to clinicians." },
  med_13: { core: ["Clinical skills", "Patient communication", "Clinical postings"], supporting: ["Internship", "Health camps or volunteering"], whyPrefix: "AYUSH practice blends clinical diagnosis, preventive lifestyle guidance, and outpatient trust." },
  med_14: { core: ["Clinical skills", "Research and writing", "Basic biostatistics"], supporting: ["Research project", "Clinical postings"], whyPrefix: "International licensing tracks test high-yield clinical reasoning, research ethics, and English fluency." },

  // Computer Applications (13)
  ca_01: { core: ["C, Java or Python", "Problem solving", "Git", "Personal or college projects"], supporting: ["SQL", "Communication"], whyPrefix: "Software developers need clean coding habits, debugging fluency, and version-controlled builds." },
  ca_02: { core: ["HTML, CSS and JavaScript", "SQL", "Git", "Personal or college projects"], supporting: ["GitHub profile", "Communication"], whyPrefix: "Web development hiring checks live responsive interfaces, APIs, and database integration." },
  ca_03: { core: ["C, Java or Python", "Git", "Problem solving", "Personal or college projects"], supporting: ["HTML, CSS and JavaScript", "GitHub profile"], whyPrefix: "Mobile roles look for published app builds, state management, and smooth UI responsiveness." },
  ca_04: { core: ["SQL", "C, Java or Python", "Problem solving"], supporting: ["Personal or college projects", "Communication"], whyPrefix: "Data analysts rely heavily on SQL querying, Python scripts, and structured reporting." },
  ca_05: { core: ["SQL", "Problem solving", "Communication"], supporting: ["C, Java or Python", "Internship"], whyPrefix: "BI roles turn SQL metrics and warehouse tables into clear executive dashboards." },
  ca_06: { core: ["HTML, CSS and JavaScript", "Communication", "Personal or college projects"], supporting: ["GitHub profile", "Freelancing"], whyPrefix: "UI/UX roles inside tech teams pair user empathy with interactive front-end prototyping." },
  ca_07: { core: ["Problem solving", "SQL", "C, Java or Python"], supporting: ["Git", "Communication"], whyPrefix: "QA/test engineers write structured test cases, automation scripts, and SQL data checks." },
  ca_08: { core: ["C, Java or Python", "Problem solving", "Cloud or Google certifications"], supporting: ["SQL", "Personal or college projects"], whyPrefix: "Cybersecurity roles evaluate system troubleshooting, scripting, and verified security credentials." },
  ca_09: { core: ["Git", "Cloud or Google certifications", "C, Java or Python"], supporting: ["SQL", "Personal or college projects"], whyPrefix: "Cloud/DevOps associates maintain deployments, CI/CD pipelines, and cloud infrastructure." },
  ca_10: { core: ["Communication", "Problem solving", "Cloud or Google certifications"], supporting: ["SQL", "Internship"], whyPrefix: "IT support administrators resolve hardware, OS, and access issues calmly for end users." },
  ca_11: { core: ["HTML, CSS and JavaScript", "Git", "Communication", "Personal or college projects"], supporting: ["Freelancing", "C, Java or Python"], whyPrefix: "Freelancers win clients through live demos, reliable delivery, and clear scope communication." },
  ca_12: { core: ["C, Java or Python", "Problem solving", "Personal or college projects"], supporting: ["SQL", "Git"], whyPrefix: "MCA and PG admissions reward strong core programming and logical problem-solving." },
  ca_13: { core: ["C, Java or Python", "SQL", "Problem solving"], supporting: ["Communication", "Cloud or Google certifications"], whyPrefix: "Government IT officers need broad CS fundamentals across databases, networking, and coding." },

  // Commerce & Finance (14)
  com_01: { core: ["Accounting basics", "GST and taxation", "Excel", "CA, CMA or CS foundation cleared"], supporting: ["Internship (CA firm, bank, company)", "Communication"], whyPrefix: "Chartered accountancy demands mastery of statutory accounting, tax compliance, and articleship practice." },
  com_02: { core: ["Accounting basics", "Excel", "CA, CMA or CS foundation cleared"], supporting: ["Financial modeling basics", "Communication"], whyPrefix: "CMA roles combine cost accounting ledgers, variance tracking, and management reporting." },
  com_03: { core: ["Accounting basics", "Communication", "CA, CMA or CS foundation cleared"], supporting: ["GST and taxation", "Excel"], whyPrefix: "Company secretaries oversee board governance, regulatory filings, and precise legal documentation." },
  com_04: { core: ["Excel", "Accounting basics", "Financial modeling basics"], supporting: ["Communication", "Internship (CA firm, bank, company)"], whyPrefix: "Financial analysts build 3-statement forecasts, ratio comparisons, and investment memos." },
  com_05: { core: ["Financial modeling basics", "Excel", "Accounting basics", "Stock market practice"], supporting: ["Communication", "Online certifications"], whyPrefix: "Equity research analysts evaluate company fundamentals, valuation multiples, and market catalysts." },
  com_06: { core: ["Financial modeling basics", "Excel", "Accounting basics"], supporting: ["Stock market practice", "Online certifications"], whyPrefix: "CFA-track roles emphasize rigorous valuation modeling, portfolio risk, and ethical standards." },
  com_07: { core: ["Accounting basics", "Excel", "Communication"], supporting: ["GST and taxation", "Financial modeling basics"], whyPrefix: "International accounting roles test IFRS standards, Excel analysis, and client communication." },
  com_08: { core: ["Accounting basics", "Communication", "Excel"], supporting: ["Online certifications", "Internship (CA firm, bank, company)"], whyPrefix: "Banking selection combines numerical speed, accounting awareness, and clear customer judgment." },
  com_09: { core: ["Excel", "Financial modeling basics", "Accounting basics"], supporting: ["Communication", "Online certifications"], whyPrefix: "Insurance and actuarial analysts model risk ratios cleanly using spreadsheet and quantitative tools." },
  com_10: { core: ["GST and taxation", "Tally", "Accounting basics", "Excel"], supporting: ["Part-time accounting work", "Communication"], whyPrefix: "Tax consultants handle GST returns, ledger reconciliations, and client compliance advisories." },
  com_11: { core: ["Tally", "Accounting basics", "Excel", "GST and taxation"], supporting: ["Part-time accounting work"], whyPrefix: "Accounts executives manage daily vouchers, Tally entries, GST reconciliations, and MIS reports." },
  com_12: { core: ["Stock market practice", "Financial modeling basics", "Excel"], supporting: ["Accounting basics", "Online certifications"], whyPrefix: "Capital market analysts track price volume trends, valuation drivers, and portfolio discipline." },
  com_13: { core: ["Stock market practice", "Communication", "Financial modeling basics"], supporting: ["Online certifications", "Excel"], whyPrefix: "Wealth planners combine market asset-allocation knowledge with clear client relationship trust." },
  com_14: { core: ["Financial modeling basics", "Excel", "Accounting basics", "Communication"], supporting: ["Internship (CA firm, bank, company)", "Online certifications"], whyPrefix: "MBA finance roles expect strong corporate finance modeling alongside executive communication." },

  // Business & Management (14)
  biz_01: { core: ["Social media", "Design basics", "Excel", "English speaking"], supporting: ["Internship", "Certifications"], whyPrefix: "Digital marketers run measurable social campaigns, creative briefs, and spreadsheet ROI tracking." },
  biz_02: { core: ["Social media", "English speaking", "Leadership"], supporting: ["Design basics", "Internship"], whyPrefix: "Brand managers craft consumer positioning, creative messaging, and cross-team campaigns." },
  biz_03: { core: ["Sales", "English speaking", "Leadership"], supporting: ["Excel", "Internship"], whyPrefix: "Sales and BD executives succeed through persuasive discovery calls, pipeline tracking, and grit." },
  biz_04: { core: ["English speaking", "Excel", "Leadership"], supporting: ["Club or event work", "Internship"], whyPrefix: "HR recruiters screen candidates cleanly, coordinate hiring trackers in Excel, and manage people." },
  biz_05: { core: ["Leadership", "English speaking", "Excel"], supporting: ["Internship", "Live project"], whyPrefix: "HR business partners align people strategy, retention metrics, and organizational leadership." },
  biz_06: { core: ["Excel", "Leadership", "English speaking"], supporting: ["Live project", "Internship"], whyPrefix: "Operations analysts spot process bottlenecks using spreadsheet metrics and vendor coordination." },
  biz_07: { core: ["Excel", "Leadership", "Live project"], supporting: ["English speaking", "Internship"], whyPrefix: "Supply chain coordinators optimize inventory schedules, logistics SLA trackers, and vendor teams." },
  biz_08: { core: ["Excel", "English speaking", "Live project"], supporting: ["Leadership", "Certifications"], whyPrefix: "Business analysts structure messy problems with Excel models and clear stakeholder recommendations." },
  biz_09: { core: ["Excel", "English speaking", "Live project"], supporting: ["Internship", "Certifications"], whyPrefix: "Corporate finance analysts in BBA tracks build P&L models, variance decks, and budget forecasts." },
  biz_10: { core: ["Leadership", "Sales", "English speaking"], supporting: ["Helping in a family business", "Freelance work"], whyPrefix: "Startup founders validate customer demand through direct sales, resourcefulness, and team ownership." },
  biz_11: { core: ["Leadership", "English speaking", "Excel", "Internship"], supporting: ["Club or event work", "Live project"], whyPrefix: "Management trainee rotations screen for high leadership ownership, structured analytics, and poise." },
  biz_12: { core: ["Leadership", "English speaking", "Excel"], supporting: ["Internship", "Live project"], whyPrefix: "Top B-school MBA roles demand analytical sharpness, leadership impact, and crisp communication." },
  biz_13: { core: ["Leadership", "Excel", "Design basics", "English speaking"], supporting: ["Live project", "Internship"], whyPrefix: "Product managers align user design sensibility, funnel metrics, and cross-functional roadmaps." },
  biz_14: { core: ["Excel", "English speaking", "Certifications"], supporting: ["Leadership"], whyPrefix: "Banking and government management exams reward structured quantitative prep and clear interviews." },

  // Science (12)
  sci_01: { core: ["Lab techniques", "Research writing", "Research project"], supporting: ["Data analysis (Excel, Python, R)", "Summer fellowship"], whyPrefix: "JRF and research scientist tracks require disciplined lab protocols and peer-reviewed writing." },
  sci_02: { core: ["Data analysis (Excel, Python, R)", "Mathematics", "Communication"], supporting: ["Research project", "Certifications"], whyPrefix: "Science-trained data analysts excel when pairing statistical domain rigor with Python/R skills." },
  sci_03: { core: ["Mathematics", "Data analysis (Excel, Python, R)", "Research writing"], supporting: ["Research project", "Certifications"], whyPrefix: "Statisticians design valid experiments, probability models, and clean analytical scripts." },
  sci_04: { core: ["Lab techniques", "Research writing", "Lab internship"], supporting: ["Data analysis (Excel, Python, R)", "Certifications"], whyPrefix: "Pharma QA/QC analysts enforce batch testing standards, assay accuracy, and SOP documentation." },
  sci_05: { core: ["Lab techniques", "Lab internship", "Research writing"], supporting: ["Data analysis (Excel, Python, R)", "Communication"], whyPrefix: "Lab assistants keep instrumentation calibrated, experiments logged, and safety protocols tight." },
  sci_06: { core: ["Lab techniques", "Research writing", "Data analysis (Excel, Python, R)"], supporting: ["Research project", "Communication"], whyPrefix: "Environmental analysts combine field/lab sampling with regulatory compliance reporting." },
  sci_07: { core: ["Lab techniques", "Lab internship", "Research writing"], supporting: ["Data analysis (Excel, Python, R)", "Research project"], whyPrefix: "Biotech associates run wet-lab assays reliably and document experimental outcomes." },
  sci_08: { core: ["Communication", "Tutoring or teaching", "Mathematics"], supporting: ["Research writing", "Science competitions"], whyPrefix: "Science educators simplify complex laws clearly and build student curiosity." },
  sci_09: { core: ["Research writing", "Lab techniques", "Research project"], supporting: ["Tutoring or teaching", "Communication"], whyPrefix: "NET-qualified researchers and lecturers balance independent inquiry with clear teaching." },
  sci_10: { core: ["Research writing", "Research project", "Lab techniques"], supporting: ["Summer fellowship", "Data analysis (Excel, Python, R)"], whyPrefix: "International M.Sc/PhD admissions value published/fellowship research and strong SOP clarity." },
  sci_11: { core: ["Mathematics", "Data analysis (Excel, Python, R)", "Communication"], supporting: ["Certifications", "Research writing"], whyPrefix: "Actuarial and risk tracks require heavy probability mastery alongside spreadsheet risk modeling." },
  sci_12: { core: ["Lab techniques", "Mathematics", "Research project"], supporting: ["Research writing", "Science competitions"], whyPrefix: "National lab exams (DRDO/ISRO/BARC) test deep undergraduate theory and lab rigor." },

  // Arts & Humanities (13)
  arts_01: { core: ["Writing", "Research", "English speaking"], supporting: ["Debate or MUN", "Volunteering"], whyPrefix: "Civil services demand structured analytical writing, current-affairs synthesis, and poised interview answers." },
  arts_02: { core: ["Writing", "Research", "English speaking"], supporting: ["Volunteering", "Debate or MUN"], whyPrefix: "State PSC roles test administrative judgment, regional awareness, and concise written answers." },
  arts_03: { core: ["Computer basics", "English speaking", "Writing"], supporting: ["Research", "Certifications"], whyPrefix: "SSC officer roles require fast quantitative/verbal accuracy and administrative computer fluency." },
  arts_04: { core: ["Writing", "Content creation", "Research"], supporting: ["College magazine or blog", "English speaking"], whyPrefix: "Content writers win clients and agencies via crisp editing, SEO structure, and published clips." },
  arts_05: { core: ["Writing", "Research", "English speaking"], supporting: ["Media or NGO internship", "College magazine or blog"], whyPrefix: "News reporters verify sources rapidly and file accurate stories on tight deadlines." },
  arts_06: { core: ["Content creation", "Writing", "Computer basics"], supporting: ["College magazine or blog", "English speaking"], whyPrefix: "Digital creators pair engaging narrative hooks with consistent audience publishing." },
  arts_07: { core: ["Research", "English speaking", "Writing"], supporting: ["Media or NGO internship", "Volunteering"], whyPrefix: "Counselors and psychologists apply empathetic listening, ethical intake, and research literacy." },
  arts_08: { core: ["English speaking", "Computer basics", "Writing"], supporting: ["Media or NGO internship", "Volunteering"], whyPrefix: "HR executives from Humanities backgrounds bring strong communication and people organization." },
  arts_09: { core: ["English speaking", "Writing", "Research"], supporting: ["Volunteering", "Debate or MUN"], whyPrefix: "Academic lecturers need deep subject command, research clarity, and engaging class delivery." },
  arts_10: { core: ["English speaking", "Research", "Volunteering"], supporting: ["Media or NGO internship", "Writing"], whyPrefix: "Social-sector roles rely on field empathy, community coordination, and grant/impact reporting." },
  arts_11: { core: ["English speaking", "Writing", "Content creation"], supporting: ["Debate or MUN", "Media or NGO internship"], whyPrefix: "PR executives manage media pitches, press briefs, and calm crisis messaging." },
  arts_12: { core: ["Research", "Writing", "English speaking"], supporting: ["College magazine or blog", "Certifications"], whyPrefix: "MA and NET researchers produce literature syntheses and structured academic arguments." },
  arts_13: { core: ["A foreign language", "Writing", "English speaking"], supporting: ["Certifications", "Content creation"], whyPrefix: "Translators and localization specialists pair high bilingual precision with cultural fluency." },

  // Law (11 — exact 11 readable roles preserved)
  law_01: { core: ["Public speaking and moots", "Legal writing and drafting", "Reading case law", "Moot court"], supporting: ["Internship with advocate or firm", "Legal research"], whyPrefix: "Litigation chambers look for courtroom articulation, crisp pleadings, and case-law recall." },
  law_02: { core: ["Legal writing and drafting", "Legal research", "English", "Internship with advocate or firm"], supporting: ["Reading case law", "Moot court"], whyPrefix: "Corporate legal teams test contract drafting accuracy, due diligence, and commercial clarity." },
  law_03: { core: ["Legal research", "Legal writing and drafting", "Reading case law", "Internship with advocate or firm"], supporting: ["Moot court", "English"], whyPrefix: "Law firm associates require multi-internship proof, statutory research speed, and clean memos." },
  law_04: { core: ["Legal writing and drafting", "Legal research", "Reading case law"], supporting: ["English", "Internship with advocate or firm"], whyPrefix: "In-house compliance counsel interpret regulatory updates cleanly for business teams." },
  law_05: { core: ["Reading case law", "Legal writing and drafting", "Legal research"], supporting: ["English", "Moot court"], whyPrefix: "Judicial service exams rigorously evaluate bare-act mastery, judgment writing, and case reasoning." },
  law_06: { core: ["Legal research", "Legal writing and drafting", "Reading case law"], supporting: ["Legal aid clinic", "English"], whyPrefix: "Public legal services require procedural command across constitutional and administrative law." },
  law_07: { core: ["Legal research", "Legal writing and drafting", "Reading case law"], supporting: ["Research paper", "English"], whyPrefix: "Cyber law specialists navigate IT Act compliance, data privacy frameworks, and tech contracts." },
  law_08: { core: ["Legal research", "Legal writing and drafting", "English"], supporting: ["Research paper", "Internship with advocate or firm"], whyPrefix: "IPR lawyers handle trademark/patent filings, licensing drafts, and infringement research." },
  law_09: { core: ["Legal research", "Legal writing and drafting", "Research paper"], supporting: ["Reading case law", "English"], whyPrefix: "Legal researchers and policy analysts author white papers backed by deep comparative citations." },
  law_10: { core: ["Reading case law", "Legal research", "English"], supporting: ["Debate or MUN", "Legal writing and drafting"], whyPrefix: "Law optional in UPSC rewards structured constitutional reasoning and crisp essay writing." },
  law_11: { core: ["Reading case law", "Legal writing and drafting", "Public speaking and moots"], supporting: ["Legal aid clinic", "Moot court"], whyPrefix: "Enrolled advocates need practical court procedures, drafting petitions, and AIBE statutory fluency." },

  // Design & Craft (13)
  des_01: { core: ["Figma", "Communication", "Portfolio projects"], supporting: ["Adobe tools", "Studio internship"], whyPrefix: "UI/UX hiring revolves around interactive Figma prototypes, usability case studies, and user clarity." },
  des_02: { core: ["Adobe tools", "Figma", "Portfolio projects"], supporting: ["Sketching", "Communication"], whyPrefix: "Graphic designers need strong typography, Adobe layout mastery, and diverse brand visuals." },
  des_03: { core: ["3D or CAD", "Sketching", "Portfolio projects"], supporting: ["Figma", "Studio internship"], whyPrefix: "Product/industrial designers iterate from rapid hand sketches to manufacturable 3D CAD models." },
  des_04: { core: ["Sketching", "Adobe tools", "Portfolio projects"], supporting: ["Studio internship", "Exhibitions"], whyPrefix: "Fashion designers showcase textile sensibility, garment illustration, and lookbook collections." },
  des_05: { core: ["3D or CAD", "Sketching", "Portfolio projects"], supporting: ["Communication", "Studio internship"], whyPrefix: "Interior designers combine spatial 3D visualization, material boards, and client walkthroughs." },
  des_06: { core: ["3D or CAD", "Sketching", "Portfolio projects"], supporting: ["Communication", "Studio internship"], whyPrefix: "Architects translate site constraints into technical CAD plans, physical massing, and studio critiques." },
  des_07: { core: ["3D or CAD", "Adobe tools", "Portfolio projects"], supporting: ["Sketching", "Freelance work"], whyPrefix: "3D/VFX artists compete on showreel polish, lighting/rigging craft, and shot timing." },
  des_08: { core: ["Adobe tools", "Figma", "Communication", "Portfolio projects"], supporting: ["Sketching", "Freelance work"], whyPrefix: "Brand identity studios look for cohesive visual systems and persuasive client pitch decks." },
  des_09: { core: ["Adobe tools", "Portfolio projects", "Photography or video"], supporting: ["Figma", "3D or CAD"], whyPrefix: "Motion designers turn static assets into dynamic kinetic stories with tight pacing." },
  des_10: { core: ["Photography or video", "Adobe tools", "Portfolio projects"], supporting: ["Communication", "Freelance work"], whyPrefix: "Photographers and filmmakers stand out through lighting control, visual composition, and edit reels." },
  des_11: { core: ["Sketching", "Portfolio projects", "Communication"], supporting: ["Figma", "Design competitions"], whyPrefix: "M.Des and NID admissions evaluate design thinking depth, problem framing, and studio portfolios." },
  des_12: { core: ["Portfolio projects", "Communication", "Figma"], supporting: ["Adobe tools", "Freelance work"], whyPrefix: "Independent freelance designers win repeat projects via strong portfolios and reliable communication." },
  des_13: { core: ["Communication", "Sketching", "Portfolio projects"], supporting: ["Figma", "Exhibitions"], whyPrefix: "Design educators combine multi-disciplinary studio critique skills with structured pedagogy." },

  // Agriculture & Environment (12)
  agr_01: { core: ["Field work", "Talking to farmers", "Farm or field training"], supporting: ["Data analysis", "NGO or government scheme work"], whyPrefix: "State agriculture officers translate agronomy advisories and government schemes directly on farms." },
  agr_02: { core: ["Field work", "GIS and remote sensing", "NGO or government scheme work"], supporting: ["Lab techniques", "Data analysis"], whyPrefix: "Forest service officers combine ecological fieldwork, spatial GIS awareness, and conservation policy." },
  agr_03: { core: ["Agribusiness basics", "Data analysis", "Talking to farmers"], supporting: ["NGO or government scheme work", "Field work"], whyPrefix: "NABARD roles evaluate rural credit analysis, agri economics, and development scheme execution." },
  agr_04: { core: ["Agribusiness basics", "Talking to farmers", "Data analysis"], supporting: ["Agri startup", "Farm or field training"], whyPrefix: "Agribusiness managers connect farm supply procurement, distributor networks, and margin analytics." },
  agr_05: { core: ["Field work", "Agribusiness basics", "Farm or field training"], supporting: ["Talking to farmers", "Agri startup"], whyPrefix: "Agri entrepreneurs combine hands-on crop operations with realistic unit-economics planning." },
  agr_06: { core: ["Lab techniques", "Data analysis", "Certifications"], supporting: ["Research project", "Agribusiness basics"], whyPrefix: "Food technologists ensure processing safety, shelf-life stability, and FSSAI quality standards." },
  agr_07: { core: ["GIS and remote sensing", "Data analysis", "Field work"], supporting: ["Lab techniques", "Research project"], whyPrefix: "Environmental consultants conduct impact audits, GIS mapping, and sustainability compliance." },
  agr_08: { core: ["Lab techniques", "Field work", "Research project"], supporting: ["Data analysis", "Farm or field training"], whyPrefix: "Soil and crop scientists design controlled field trials and interpret soil nutrient chemistry." },
  agr_09: { core: ["Field work", "Lab techniques", "Talking to farmers"], supporting: ["Farm or field training", "NGO or government scheme work"], whyPrefix: "Veterinary officers balance clinical animal diagnosis, livestock outreach, and public health." },
  agr_10: { core: ["Research project", "Lab techniques", "Field work"], supporting: ["Data analysis", "Farm or field training"], whyPrefix: "ICAR JRF tracks reward rigorous experimental design, lab discipline, and domain mastery." },
  agr_11: { core: ["Field work", "Lab techniques", "Talking to farmers"], supporting: ["Farm or field training", "Certifications"], whyPrefix: "Plant protection specialists diagnose crop pests accurately and recommend safe IPM practices." },
  agr_12: { core: ["GIS and remote sensing", "Data analysis", "Field work"], supporting: ["Certifications", "Research project"], whyPrefix: "GIS/remote sensing analysts turn satellite imagery and field ground-truthing into spatial maps." },

  // Education (12)
  edu_01: { core: ["Classroom communication", "Lesson planning", "Practice teaching"], supporting: ["English", "School internship"], whyPrefix: "Primary teachers create warm, structured lesson plans tailored to foundational literacy and numeracy." },
  edu_02: { core: ["Subject knowledge", "Lesson planning", "Classroom communication", "Practice teaching"], supporting: ["Digital teaching tools", "School internship"], whyPrefix: "Secondary teachers combine deep board-subject command with disciplined classroom pacing." },
  edu_03: { core: ["Classroom communication", "Subject knowledge", "English"], supporting: ["Lesson planning", "Digital teaching tools"], whyPrefix: "Private schools screen heavily on live demo classes, English fluency, and modern pedagogy." },
  edu_04: { core: ["Subject knowledge", "Classroom communication", "English"], supporting: ["Content creation", "Digital teaching tools"], whyPrefix: "College lecturers require scholarly subject rigor paired with clear seminar instruction." },
  edu_05: { core: ["Classroom communication", "Lesson planning", "Volunteering"], supporting: ["Practice teaching", "School internship"], whyPrefix: "Special educators adapt individualized learning plans with patience, structure, and empathy." },
  edu_06: { core: ["Classroom communication", "Lesson planning", "Practice teaching"], supporting: ["Volunteering", "School internship"], whyPrefix: "PE teachers design safe athletic drills, team leadership activities, and fitness assessments." },
  edu_07: { core: ["Lesson planning", "Digital teaching tools", "Content creation"], supporting: ["Subject knowledge", "English"], whyPrefix: "Curriculum designers turn learning objectives into engaging assessments, modules, and scripts." },
  edu_08: { core: ["Digital teaching tools", "Subject knowledge", "Classroom communication"], supporting: ["Tutoring", "Content creation"], whyPrefix: "EdTech educators excel at interactive screen delivery, quick doubt resolution, and retention." },
  edu_09: { core: ["Classroom communication", "English", "Volunteering"], supporting: ["School internship", "Lesson planning"], whyPrefix: "School counselors partner calmly with students, teachers, and parents on wellbeing and goals." },
  edu_10: { core: ["Subject knowledge", "Lesson planning", "Classroom communication"], supporting: ["Practice teaching", "English"], whyPrefix: "KVS/NVS/DSSSB selection tests rigorous NCERT mastery alongside live teaching demonstrations." },
  edu_11: { core: ["Subject knowledge", "Classroom communication", "Tutoring"], supporting: ["Lesson planning", "Content creation"], whyPrefix: "Coaching educators stand out through fast problem-solving shortcuts and high student engagement." },
  edu_12: { core: ["Lesson planning", "Classroom communication", "Subject knowledge"], supporting: ["School internship", "Digital teaching tools"], whyPrefix: "Education leaders and M.Ed researchers align curriculum quality, teacher mentoring, and policy." },

  // Other Professional Programs (12)
  oth_01: { core: ["Customer handling", "Communication", "Industry internship (hotel, airline, event)"], supporting: ["Presentation and grooming", "Computer basics"], whyPrefix: "Hotel managers orchestrate guest satisfaction, housekeeping/F&B shifts, and property budgets." },
  oth_02: { core: ["Customer handling", "Presentation and grooming", "English or a foreign language"], supporting: ["Communication", "Computer basics"], whyPrefix: "Front-office executives set first impressions with polished etiquette, reservation systems, and calm." },
  oth_03: { core: ["Presentation and grooming", "Customer handling", "Communication"], supporting: ["English or a foreign language", "Certifications"], whyPrefix: "Cabin crew hiring prioritizes safety poise, hospitality warmth, and clear multilingual communication." },
  oth_04: { core: ["Communication", "Customer handling", "Computer basics"], supporting: ["Presentation and grooming", "Industry internship (hotel, airline, event)"], whyPrefix: "Airport ground operations coordinate check-in SLAs, baggage flow, and passenger assistance." },
  oth_05: { core: ["Communication", "Customer handling", "Computer basics"], supporting: ["English or a foreign language", "Certifications"], whyPrefix: "Travel consultants design accurate itineraries, visa/fare lookups, and responsive client support." },
  oth_06: { core: ["Communication", "Customer handling", "Industry internship (hotel, airline, event)"], supporting: ["Presentation and grooming", "Part-time job"], whyPrefix: "Event managers thrive on vendor coordination, tight live run-sheets, and calm troubleshooting." },
  oth_07: { core: ["Communication", "Volunteering", "Customer handling"], supporting: ["Computer basics", "Part-time job"], whyPrefix: "Social work professionals drive community programs through field trust, empathy, and documentation." },
  oth_08: { core: ["Technical skill of the field", "Communication", "Certifications"], supporting: ["Customer handling", "Volunteering"], whyPrefix: "Sports coaches and trainers pair kinesiology fundamentals with clear athlete motivation." },
  oth_09: { core: ["Technical skill of the field", "Industrial training", "Industry internship (hotel, airline, event)"], supporting: ["Presentation and grooming", "Communication"], whyPrefix: "Culinary professionals prove themselves in kitchen line speed, food safety, and plating consistency." },
  oth_10: { core: ["Customer handling", "English or a foreign language", "Industry internship (hotel, airline, event)"], supporting: ["Presentation and grooming", "Certifications"], whyPrefix: "Cruise lines seek resilient hospitality staff with strong spoken English and multi-month training." },
  oth_11: { core: ["Customer handling", "English or a foreign language", "Presentation and grooming"], supporting: ["Industry internship (hotel, airline, event)", "Communication"], whyPrefix: "Global hotel chains reward polished guest experience standards and cross-cultural readiness." },
  oth_12: { core: ["Communication", "Computer basics", "Industry internship (hotel, airline, event)"], supporting: ["Certifications", "English or a foreign language"], whyPrefix: "Specialized PG and MBA admissions value clear career articulation and practical industry exposure." },
};

/**
 * Curated Role-to-Bank-I Interest Map covering all 162 roles.
 * Ensures every Bank I option connects cleanly to relevant roles (DEC-02 & DEC-08).
 */
export const ROLE_INTEREST_SIGNALS: Record<string, RoleInterestProfile> = {
  // Engineering
  eng_01: { primary: ["Coding", "Data and AI"], adjacent: ["Managing projects", "Starting a company"] },
  eng_02: { primary: ["Data and AI", "Coding"], adjacent: ["Research", "Managing projects"] },
  eng_03: { primary: ["Data and AI", "Research", "Coding"], adjacent: ["Starting a company"] },
  eng_04: { primary: ["Data and AI", "Coding"], adjacent: ["Research"] },
  eng_05: { primary: ["Coding"], adjacent: ["Starting a company", "Managing projects"] },
  eng_06: { primary: ["Coding"], adjacent: ["Building machines or hardware", "Managing projects"] },
  eng_07: { primary: ["Coding", "Research"], adjacent: ["Managing projects"] },
  eng_08: { primary: ["Building machines or hardware", "Coding"], adjacent: ["CAD and design", "Research"] },
  eng_09: { primary: ["Building machines or hardware", "CAD and design"], adjacent: ["Research", "Coding"] },
  eng_10: { primary: ["Building machines or hardware", "CAD and design"], adjacent: ["Managing projects"] },
  eng_11: { primary: ["CAD and design", "Building machines or hardware"], adjacent: ["Managing projects"] },
  eng_12: { primary: ["CAD and design", "Building machines or hardware"], adjacent: [] },
  eng_13: { primary: ["CAD and design", "Building machines or hardware"], adjacent: ["Managing projects"] },
  eng_14: { primary: ["Managing projects", "CAD and design"], adjacent: ["Starting a company"] },
  eng_15: { primary: ["Building machines or hardware", "Research"], adjacent: ["Managing projects"] },
  eng_16: { primary: ["Research"], adjacent: ["Data and AI", "Managing projects"] },
  eng_17: { primary: ["Managing projects", "Starting a company"], adjacent: ["Coding", "Data and AI"] },
  eng_18: { primary: ["Managing projects", "Coding"], adjacent: ["Data and AI"] },
  eng_19: { primary: ["Building machines or hardware", "CAD and design"], adjacent: ["Research", "Managing projects"] },
  eng_20: { primary: ["Research", "Data and AI"], adjacent: ["Coding", "Building machines or hardware"] },
  eng_21: { primary: ["Starting a company", "Coding"], adjacent: ["Managing projects", "Data and AI"] },
  eng_22: { primary: ["Building machines or hardware", "CAD and design", "Managing projects"], adjacent: ["Coding"] },

  // Medicine & Healthcare
  med_01: { primary: ["Treating patients", "Surgery"], adjacent: ["Research", "Public health"] },
  med_02: { primary: ["Surgery", "Treating patients", "Research"], adjacent: ["Public health"] },
  med_03: { primary: ["Treating patients", "Surgery"], adjacent: ["Hospital management"] },
  med_04: { primary: ["Pharma industry", "Lab and diagnostics"], adjacent: ["Treating patients", "Research"] },
  med_05: { primary: ["Research", "Pharma industry", "Lab and diagnostics"], adjacent: ["Public health"] },
  med_06: { primary: ["Hospital management", "Lab and diagnostics"], adjacent: ["Pharma industry"] },
  med_07: { primary: ["Lab and diagnostics"], adjacent: ["Research", "Pharma industry"] },
  med_08: { primary: ["Rehab and physiotherapy", "Treating patients"], adjacent: ["Hospital management"] },
  med_09: { primary: ["Treating patients"], adjacent: ["Hospital management", "Public health"] },
  med_10: { primary: ["Public health", "Research"], adjacent: ["Hospital management"] },
  med_11: { primary: ["Hospital management", "Public health"], adjacent: ["Pharma industry"] },
  med_12: { primary: ["Pharma industry"], adjacent: ["Hospital management", "Public health"] },
  med_13: { primary: ["Treating patients"], adjacent: ["Public health", "Rehab and physiotherapy"] },
  med_14: { primary: ["Treating patients", "Surgery", "Research"], adjacent: ["Public health"] },

  // Computer Applications
  ca_01: { primary: ["Building apps and websites", "Data and AI"], adjacent: ["Starting a tech company"] },
  ca_02: { primary: ["Building apps and websites", "UI and design"], adjacent: ["Games", "Starting a tech company"] },
  ca_03: { primary: ["Building apps and websites", "Games"], adjacent: ["UI and design", "Starting a tech company"] },
  ca_04: { primary: ["Data and AI"], adjacent: ["Building apps and websites"] },
  ca_05: { primary: ["Data and AI"], adjacent: ["IT support"] },
  ca_06: { primary: ["UI and design", "Building apps and websites"], adjacent: ["Games"] },
  ca_07: { primary: ["Building apps and websites", "IT support"], adjacent: ["Security"] },
  ca_08: { primary: ["Security"], adjacent: ["IT support", "Data and AI"] },
  ca_09: { primary: ["Building apps and websites", "Security", "IT support"], adjacent: ["Data and AI"] },
  ca_10: { primary: ["IT support", "Security"], adjacent: ["Building apps and websites"] },
  ca_11: { primary: ["Building apps and websites", "UI and design", "Games", "Starting a tech company"], adjacent: [] },
  ca_12: { primary: ["Data and AI", "Building apps and websites", "Security"], adjacent: ["Games"] },
  ca_13: { primary: ["Security", "IT support", "Data and AI"], adjacent: ["Building apps and websites"] },

  // Commerce & Finance
  com_01: { primary: ["Accounting", "Taxation"], adjacent: ["Financial analysis", "Business and entrepreneurship"] },
  com_02: { primary: ["Accounting", "Financial analysis"], adjacent: ["Taxation"] },
  com_03: { primary: ["Accounting", "Business and entrepreneurship"], adjacent: ["Taxation"] },
  com_04: { primary: ["Financial analysis", "Banking"], adjacent: ["Stock markets", "Accounting"] },
  com_05: { primary: ["Stock markets", "Financial analysis"], adjacent: ["Banking"] },
  com_06: { primary: ["Financial analysis", "Stock markets"], adjacent: ["Banking"] },
  com_07: { primary: ["Accounting", "Financial analysis"], adjacent: ["Taxation", "Business and entrepreneurship"] },
  com_08: { primary: ["Banking"], adjacent: ["Insurance", "Financial analysis"] },
  com_09: { primary: ["Insurance", "Financial analysis"], adjacent: ["Banking", "Accounting"] },
  com_10: { primary: ["Taxation", "Accounting"], adjacent: ["Business and entrepreneurship"] },
  com_11: { primary: ["Accounting", "Taxation"], adjacent: ["Banking"] },
  com_12: { primary: ["Stock markets", "Financial analysis"], adjacent: ["Insurance"] },
  com_13: { primary: ["Stock markets", "Insurance", "Banking"], adjacent: ["Financial analysis"] },
  com_14: { primary: ["Financial analysis", "Banking", "Business and entrepreneurship"], adjacent: ["Stock markets"] },

  // Business & Management
  biz_01: { primary: ["Creating content", "Selling and persuading"], adjacent: ["Organizing events", "Starting a business"] },
  biz_02: { primary: ["Creating content", "Selling and persuading"], adjacent: ["Managing people", "Solving problems"] },
  biz_03: { primary: ["Selling and persuading"], adjacent: ["Managing people", "Starting a business"] },
  biz_04: { primary: ["Managing people"], adjacent: ["Organizing events", "Selling and persuading"] },
  biz_05: { primary: ["Managing people", "Solving problems"], adjacent: ["Organizing events"] },
  biz_06: { primary: ["Solving problems", "Organizing events"], adjacent: ["Managing people", "Numbers"] },
  biz_07: { primary: ["Organizing events", "Solving problems"], adjacent: ["Numbers", "Managing people"] },
  biz_08: { primary: ["Numbers", "Solving problems"], adjacent: ["Managing people"] },
  biz_09: { primary: ["Numbers"], adjacent: ["Solving problems"] },
  biz_10: { primary: ["Starting a business", "Selling and persuading"], adjacent: ["Managing people", "Creating content"] },
  biz_11: { primary: ["Managing people", "Solving problems", "Selling and persuading"], adjacent: ["Organizing events", "Numbers"] },
  biz_12: { primary: ["Solving problems", "Managing people", "Numbers"], adjacent: ["Starting a business", "Selling and persuading"] },
  biz_13: { primary: ["Solving problems", "Creating content", "Starting a business"], adjacent: ["Managing people"] },
  biz_14: { primary: ["Numbers", "Solving problems"], adjacent: ["Managing people"] },

  // Science
  sci_01: { primary: ["Research", "Lab work"], adjacent: ["Applied science in industry", "Technology"] },
  sci_02: { primary: ["Data and statistics", "Technology"], adjacent: ["Research", "Applied science in industry"] },
  sci_03: { primary: ["Data and statistics", "Technology"], adjacent: ["Research"] },
  sci_04: { primary: ["Lab work", "Applied science in industry", "Medical or health science"], adjacent: ["Research"] },
  sci_05: { primary: ["Lab work", "Medical or health science"], adjacent: ["Applied science in industry"] },
  sci_06: { primary: ["Applied science in industry", "Research"], adjacent: ["Lab work"] },
  sci_07: { primary: ["Lab work", "Medical or health science", "Applied science in industry"], adjacent: ["Research"] },
  sci_08: { primary: ["Teaching"], adjacent: ["Research", "Data and statistics"] },
  sci_09: { primary: ["Teaching", "Research"], adjacent: ["Lab work"] },
  sci_10: { primary: ["Research", "Lab work"], adjacent: ["Data and statistics", "Technology"] },
  sci_11: { primary: ["Data and statistics"], adjacent: ["Technology", "Applied science in industry"] },
  sci_12: { primary: ["Research", "Technology", "Lab work"], adjacent: ["Applied science in industry"] },

  // Arts & Humanities
  arts_01: { primary: ["Current affairs and civil services", "Speaking and debate"], adjacent: ["Writing", "Research"] },
  arts_02: { primary: ["Current affairs and civil services"], adjacent: ["Social work", "Writing"] },
  arts_03: { primary: ["Current affairs and civil services"], adjacent: ["Research"] },
  arts_04: { primary: ["Writing", "Media and content"], adjacent: ["Research"] },
  arts_05: { primary: ["Media and content", "Writing", "Current affairs and civil services"], adjacent: ["Speaking and debate"] },
  arts_06: { primary: ["Media and content", "Writing"], adjacent: ["Speaking and debate"] },
  arts_07: { primary: ["Psychology and counseling", "Social work"], adjacent: ["Research", "Teaching"] },
  arts_08: { primary: ["Psychology and counseling", "Speaking and debate"], adjacent: ["Social work"] },
  arts_09: { primary: ["Teaching", "Research"], adjacent: ["Writing", "Speaking and debate"] },
  arts_10: { primary: ["Social work", "Psychology and counseling"], adjacent: ["Current affairs and civil services"] },
  arts_11: { primary: ["Media and content", "Speaking and debate", "Writing"], adjacent: [] },
  arts_12: { primary: ["Research", "Teaching", "Writing"], adjacent: [] },
  arts_13: { primary: ["Writing", "Media and content", "Teaching"], adjacent: ["Speaking and debate"] },

  // Law (11)
  law_01: { primary: ["Courtroom advocacy", "Negotiation and mediation"], adjacent: ["Human rights", "Research and writing"] },
  law_02: { primary: ["Corporate and contracts", "Negotiation and mediation"], adjacent: ["Research and writing"] },
  law_03: { primary: ["Corporate and contracts", "Research and writing"], adjacent: ["Courtroom advocacy", "Negotiation and mediation"] },
  law_04: { primary: ["Corporate and contracts", "Policy"], adjacent: ["Negotiation and mediation"] },
  law_05: { primary: ["Judiciary", "Research and writing"], adjacent: ["Courtroom advocacy", "Human rights"] },
  law_06: { primary: ["Policy", "Human rights", "Courtroom advocacy"], adjacent: ["Judiciary"] },
  law_07: { primary: ["Corporate and contracts", "Policy"], adjacent: ["Research and writing"] },
  law_08: { primary: ["Corporate and contracts", "Research and writing"], adjacent: ["Negotiation and mediation"] },
  law_09: { primary: ["Research and writing", "Policy", "Human rights"], adjacent: ["Judiciary"] },
  law_10: { primary: ["Policy", "Human rights", "Judiciary"], adjacent: ["Research and writing"] },
  law_11: { primary: ["Courtroom advocacy", "Human rights"], adjacent: ["Negotiation and mediation", "Judiciary"] },

  // Design & Craft
  des_01: { primary: ["Digital design", "User research"], adjacent: ["Branding"] },
  des_02: { primary: ["Digital design", "Branding"], adjacent: ["Making things by hand"] },
  des_03: { primary: ["Making things by hand", "User research"], adjacent: ["Spaces and architecture"] },
  des_04: { primary: ["Fashion", "Making things by hand"], adjacent: ["Branding"] },
  des_05: { primary: ["Spaces and architecture", "Making things by hand"], adjacent: ["Branding"] },
  des_06: { primary: ["Spaces and architecture"], adjacent: ["Making things by hand", "Digital design"] },
  des_07: { primary: ["Storytelling and animation", "Digital design"], adjacent: [] },
  des_08: { primary: ["Branding", "Digital design"], adjacent: ["User research"] },
  des_09: { primary: ["Storytelling and animation", "Digital design"], adjacent: ["Branding"] },
  des_10: { primary: ["Storytelling and animation", "Digital design"], adjacent: ["Fashion", "Branding"] },
  des_11: { primary: ["User research", "Making things by hand", "Digital design"], adjacent: ["Spaces and architecture", "Storytelling and animation"] },
  des_12: { primary: ["Digital design", "Branding", "Fashion", "Storytelling and animation"], adjacent: ["Making things by hand"] },
  des_13: { primary: ["Making things by hand", "User research", "Digital design"], adjacent: ["Spaces and architecture", "Fashion"] },

  // Agriculture & Environment
  agr_01: { primary: ["Farming practice", "Government schemes"], adjacent: ["Research"] },
  agr_02: { primary: ["Forestry and wildlife", "Environment and sustainability", "Government schemes"], adjacent: [] },
  agr_03: { primary: ["Government schemes", "Agribusiness and startups"], adjacent: ["Farming practice"] },
  agr_04: { primary: ["Agribusiness and startups", "Farming practice"], adjacent: ["Food processing"] },
  agr_05: { primary: ["Farming practice", "Agribusiness and startups"], adjacent: ["Environment and sustainability"] },
  agr_06: { primary: ["Food processing", "Research"], adjacent: ["Agribusiness and startups"] },
  agr_07: { primary: ["Environment and sustainability", "Research"], adjacent: ["Forestry and wildlife", "Government schemes"] },
  agr_08: { primary: ["Research", "Farming practice"], adjacent: ["Environment and sustainability"] },
  agr_09: { primary: ["Farming practice", "Government schemes"], adjacent: ["Research"] },
  agr_10: { primary: ["Research"], adjacent: ["Farming practice", "Food processing", "Forestry and wildlife"] },
  agr_11: { primary: ["Farming practice", "Research"], adjacent: ["Government schemes"] },
  agr_12: { primary: ["Environment and sustainability", "Forestry and wildlife"], adjacent: ["Research", "Government schemes"] },

  // Education
  edu_01: { primary: ["Classroom teaching"], adjacent: ["Curriculum and content creation", "Counseling"] },
  edu_02: { primary: ["Classroom teaching", "Coaching and tutoring"], adjacent: ["Curriculum and content creation"] },
  edu_03: { primary: ["Classroom teaching", "EdTech"], adjacent: ["Curriculum and content creation"] },
  edu_04: { primary: ["Classroom teaching", "Curriculum and content creation"], adjacent: ["School leadership"] },
  edu_05: { primary: ["Special needs education", "Counseling", "Classroom teaching"], adjacent: [] },
  edu_06: { primary: ["Classroom teaching", "Coaching and tutoring"], adjacent: ["School leadership"] },
  edu_07: { primary: ["Curriculum and content creation", "EdTech"], adjacent: ["Classroom teaching"] },
  edu_08: { primary: ["EdTech", "Coaching and tutoring"], adjacent: ["Curriculum and content creation"] },
  edu_09: { primary: ["Counseling", "Special needs education"], adjacent: ["School leadership"] },
  edu_10: { primary: ["Classroom teaching"], adjacent: ["Special needs education", "Curriculum and content creation"] },
  edu_11: { primary: ["Coaching and tutoring", "EdTech"], adjacent: ["Classroom teaching"] },
  edu_12: { primary: ["School leadership", "Curriculum and content creation"], adjacent: ["Classroom teaching", "Counseling"] },

  // Other Professional
  oth_01: { primary: ["Managing operations", "Customer service"], adjacent: ["Travel", "Cooking"] },
  oth_02: { primary: ["Customer service"], adjacent: ["Managing operations", "Travel"] },
  oth_03: { primary: ["Aviation", "Customer service", "Travel"], adjacent: [] },
  oth_04: { primary: ["Aviation", "Managing operations", "Travel"], adjacent: ["Customer service"] },
  oth_05: { primary: ["Travel", "Customer service"], adjacent: ["Managing operations"] },
  oth_06: { primary: ["Events", "Managing operations"], adjacent: ["Customer service"] },
  oth_07: { primary: ["Helping communities"], adjacent: ["Managing operations"] },
  oth_08: { primary: ["Sports"], adjacent: ["Managing operations", "Helping communities"] },
  oth_09: { primary: ["Cooking"], adjacent: ["Managing operations", "Customer service"] },
  oth_10: { primary: ["Travel", "Customer service", "Aviation"], adjacent: ["Cooking", "Managing operations"] },
  oth_11: { primary: ["Customer service", "Managing operations", "Travel"], adjacent: [] },
  oth_12: { primary: ["Managing operations", "Events", "Sports", "Aviation"], adjacent: ["Travel", "Helping communities"] },
};

/**
 * Curated Role-to-Bank-X Entrance Exam & Prep Relevance (DEC-04).
 * Direct match = 5/5, Adjacent / general prep = 2/5, Unrelated = 0/5.
 */
const GENERAL_TECH_PREP = ["Coding practice (DSA)", "Campus placement prep", "Skill certifications", "DSA practice", "Interview practice", "Cloud certifications (AWS, Azure)"];
const GENERAL_SOFT_PREP = ["Skill certifications", "Tool certifications", "Portfolio review preparation", "Industry certifications"];

export function scoreExamRelevanceForRole(
  job: Job,
  selectedExams: string[],
): { points: number; matched: string[]; relevanceLevel: "direct" | "adjacent" | "none" } {
  if (!selectedExams.length) {
    return { points: 0, matched: [], relevanceLevel: "none" };
  }

  const hay = `${job.role} ${job.spec_tags.join(" ")} ${job.goal_tags.join(" ")}`.toLowerCase();
  const directMatches: string[] = [];
  const adjacentMatches: string[] = [];

  for (const exam of selectedExams) {
    const e = exam.toLowerCase().trim();
    if (!e || e === "none yet") continue;

    // Direct degree-specific mappings
    let isDirect = false;
    let isAdjacent = false;

    if (job.degree_id === "engineering") {
      if (e.includes("coding practice") || e.includes("dsa")) {
        isDirect = /software|developer|data|machine learning|devops|cyber|startup/i.test(hay);
        isAdjacent = !isDirect;
      } else if (e.includes("campus placement")) {
        isDirect = /campus|software|developer|data analyst|core engineering|consultant/i.test(hay);
        isAdjacent = !isDirect;
      } else if (e === "gate" || e.includes("psu exams")) {
        isDirect = /psu|gate|m\.tech|embedded|vlsi|electrical|mechanical|cad|civil|process|biotech|core/i.test(hay);
        isAdjacent = !isDirect;
      } else if (e.includes("gre") || e.includes("ielts")) {
        isDirect = /ms abroad|data scientist|machine learning|vlsi|m\.tech/i.test(hay);
        isAdjacent = !isDirect;
      } else if (e === "cat") {
        isDirect = /product manager|consultant|mba/i.test(hay);
        isAdjacent = /analyst|startup/i.test(hay);
      } else if (GENERAL_TECH_PREP.some((g) => g.toLowerCase() === e) || GENERAL_SOFT_PREP.some((g) => g.toLowerCase() === e)) {
        isAdjacent = true;
      }
    } else if (job.degree_id === "computer_applications") {
      if (e.includes("nimcet") || e.includes("cuet-pg") || e === "gate") {
        isDirect = /mca|higher studies|software developer|data analyst/i.test(hay);
        isAdjacent = !isDirect;
      } else if (e.includes("cloud certifications")) {
        isDirect = /cloud|devops|cybersecurity/i.test(hay);
        isAdjacent = true;
      } else if (e.includes("dsa") || e.includes("interview practice")) {
        isDirect = /software|web|mobile|qa|freelance/i.test(hay);
        isAdjacent = !isDirect;
      }
    } else if (job.degree_id === "medicine_healthcare") {
      if (e.includes("neet-pg")) isDirect = /mbbs|specialist|dentist|pg specialization/i.test(hay);
      else if (e.includes("usmle") || e.includes("plab")) isDirect = /usmle|plab|study or work abroad|specialist/i.test(hay);
      else if (e === "gpat") isDirect = /pharmacist|clinical research|pharma/i.test(hay);
      else if (e.includes("gre") || e.includes("ielts")) isDirect = /abroad|public health|nurse|research/i.test(hay);
      else if (e.includes("state health")) isDirect = /nurse|public health|lab technician|ayush|physiotherapist/i.test(hay);
      else if (e.includes("clinical research certificates")) {
        isDirect = /clinical research|medical coder|pharmacist/i.test(hay);
        isAdjacent = !isDirect;
      }
    } else if (job.degree_id === "commerce_finance") {
      if (e === "ca") isDirect = /chartered accountant|tax consultant|accounts executive/i.test(hay);
      else if (e === "cma") isDirect = /cost and management accountant|financial analyst/i.test(hay);
      else if (e === "cfa") isDirect = /cfa|investment analyst|financial analyst|stock market/i.test(hay);
      else if (e === "acca") isDirect = /acca|international accountant|chartered accountant/i.test(hay);
      else if (e === "cs") isDirect = /company secretary/i.test(hay);
      else if (e.includes("ibps") || e.includes("sbi")) isDirect = /bank po|banking/i.test(hay);
      else if (e === "cat") isDirect = /mba finance|financial analyst|investment analyst/i.test(hay);
      else if (e.includes("nism")) {
        isDirect = /nism|stock market|investment analyst|financial planner/i.test(hay);
        isAdjacent = /financial analyst|banking/i.test(hay);
      }
    } else if (job.degree_id === "business_management") {
      if (["cat", "xat", "cmat", "mat", "gmat", "ipmat"].includes(e)) {
        isDirect = /mba|brand manager|product manager|business analyst|hr business partner/i.test(hay);
        isAdjacent = /management trainee|operations|financial analyst/i.test(hay);
      } else if (e.includes("digital marketing") || e.includes("analytics certifications")) {
        isDirect = /digital marketing|business analyst|product manager|brand manager/i.test(hay);
        isAdjacent = !isDirect;
      }
    } else if (job.degree_id === "science") {
      if (e.includes("iit jam") || e.includes("cuet-pg")) isDirect = /m\.sc|research|data|statistician|biotech|lab/i.test(hay);
      else if (e.includes("csir-net") || e.includes("ugc net")) isDirect = /csir|research scientist|lecturer|teacher|phd/i.test(hay);
      else if (e === "gate") isDirect = /government scientist|research scientist|biotech|data scientist/i.test(hay);
      else if (e === "gre") isDirect = /abroad|ph\.?d/i.test(hay);
      else if (e.includes("python") || e.includes("data certifications")) {
        isDirect = /data|statistician|actuary|bio/i.test(hay);
        isAdjacent = true;
      }
    } else if (job.degree_id === "arts_humanities") {
      if (e === "upsc" || e.includes("state psc")) isDirect = /ias|civil services|upsc|state civil/i.test(hay);
      else if (e === "ssc") isDirect = /ssc|government/i.test(hay);
      else if (e.includes("ugc net")) isDirect = /lecturer|net|researcher/i.test(hay);
      else if (e.includes("ctet") || e.includes("tet")) isDirect = /teacher|lecturer/i.test(hay);
      else if (e.includes("cuet-pg")) isDirect = /psychologist|ma|journalist|social worker/i.test(hay);
      else if (e === "ielts") isDirect = /foreign language|abroad|public relations/i.test(hay);
    } else if (job.degree_id === "law") {
      if (e.includes("clat-pg")) isDirect = /corporate lawyer|associate|legal researcher|llm/i.test(hay);
      else if (e === "aibe") isDirect = /litigation|aibe|advocate/i.test(hay);
      else if (e.includes("judicial")) isDirect = /judicial|judge/i.test(hay);
      else if (e.includes("ugc net")) isDirect = /legal researcher|policy/i.test(hay);
      else if (e.includes("state psc")) isDirect = /civil services|government legal/i.test(hay);
      else if (e.includes("ielts") || e.includes("lsat")) isDirect = /corporate|ipr|researcher|abroad/i.test(hay);
    } else if (job.degree_id === "design_craft") {
      if (e.includes("nid") || e.includes("uceed") || e.includes("ceed")) isDirect = /m\.des|nid|product|ui \/ ux|design research|design educator/i.test(hay);
      else if (e === "nift") isDirect = /fashion/i.test(hay);
      else if (e.includes("nata") || e.includes("jee b.arch")) isDirect = /architect|interior/i.test(hay);
      else if (e.includes("portfolio review") || e.includes("tool certifications")) {
        isDirect = /ui \/ ux|graphic|animator|brand|motion|freelance/i.test(hay);
        isAdjacent = !isDirect;
      }
    } else if (job.degree_id === "agriculture_environment") {
      if (e.includes("icar")) isDirect = /icar|researcher|soil|crop|plant protection/i.test(hay);
      else if (e.includes("state agriculture")) isDirect = /agriculture officer|plant protection|veterinary/i.test(hay);
      else if (e.includes("forest service")) isDirect = /forest service|ifs|environmental|gis/i.test(hay);
      else if (e.includes("nabard")) isDirect = /nabard|agribusiness|farm manager/i.test(hay);
      else if (e === "gate") isDirect = /food tech|researcher/i.test(hay);
      else if (e.includes("gis certifications")) {
        isDirect = /gis|environmental/i.test(hay);
        isAdjacent = /forest/i.test(hay);
      }
    } else if (job.degree_id === "education") {
      if (e === "ctet" || e.includes("state tet")) isDirect = /primary|secondary|special educator|physical education/i.test(hay);
      else if (e.includes("ugc net")) isDirect = /lecturer|net|m\.ed/i.test(hay);
      else if (e.includes("kvs") || e.includes("nvs") || e.includes("dsssb")) isDirect = /kvs|nvs|government school|special educator/i.test(hay);
      else if (e.includes("m.ed entrance")) isDirect = /m\.ed|principal|curriculum/i.test(hay);
      else if (e.includes("digital teaching certifications")) {
        isDirect = /edtech|curriculum|online tutor|private school/i.test(hay);
        isAdjacent = true;
      }
    } else if (job.degree_id === "other_professional") {
      if (e.includes("airline")) isDirect = /cabin crew|airport|aviation/i.test(hay);
      else if (e.includes("ielts")) isDirect = /cruise|international|cabin crew|travel/i.test(hay);
      else if (e.includes("foreign language")) isDirect = /cruise|international|travel|front office/i.test(hay);
      else if (e.includes("industry certifications")) {
        isDirect = true;
      }
    }

    if (isDirect) directMatches.push(exam);
    else if (isAdjacent) adjacentMatches.push(exam);
  }

  if (directMatches.length > 0) {
    return { points: 5, matched: directMatches, relevanceLevel: "direct" };
  }
  if (adjacentMatches.length > 0) {
    return { points: 2, matched: adjacentMatches, relevanceLevel: "adjacent" };
  }
  return { points: 0, matched: [], relevanceLevel: "none" };
}

export function getRoleBlueprint(job: Job, fallbackSkills: string[]): RoleSkillBlueprint {
  return (
    ROLE_SKILL_BLUEPRINTS[job.id] ?? {
      core: fallbackSkills.slice(0, 4),
      supporting: fallbackSkills.slice(4, 6),
      whyPrefix:
        "Core competencies from your degree track form the foundation of entry-level screening.",
    }
  );
}
