import type { UniversityDetailedProfile } from "../studyAbroad";

export const PROFILES_SINGAPORE: Record<string, UniversityDetailedProfile> = {
  "ntu": {
    id: "ntu",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Nanyang Technological University (NTU Singapore)",
      foundedYear: "1991 (roots 1955 Nanyang University & 1981 NTI)",
      locationSummary: "Jurong West (200-hectare Yunnan Garden Campus), Singapore",
      campusLocations: ["Yunnan Garden Main Campus (Jurong West)", "NTU Novena Campus (Lee Kong Chian Medicine)"],
      institutionType: "Autonomous public research university",
      historySummary:
        "One of Asia's highest-ranked engineering, AI, business, and sustainability research universities (~35,000 students), featuring the world's largest university campus eco-buildings ('The Hive' and 'Gaia') and Singapore's MOE Tuition Grant subsidy.",
      officialPortalUrl: "https://www.ntu.edu.sg",
    },
    coursesAndProgrammes: {
      summary: "4-year Honours Bachelor's (with Double Degrees & Renaissance Engineering), Research/Coursework Master's, and PhDs across 6 colleges including CCDS Computing & Data Science and Nanyang Business School.",
      undergraduate: [
        "BEng Computer Science, Artificial Intelligence & Society, Electrical & Electronic, Mechanical & Aerospace Engineering",
        "BSc Data Science & Artificial Intelligence / Mathematical Sciences / Biological Sciences",
        "Bachelor of Accountancy / Bachelor of Business (Nanyang Business School — 3 to 4 yr options)",
        "Renaissance Engineering Programme (4.5-yr BEng + MSc Tech Management incl. 1 yr overseas)",
      ],
      postgraduate: [
        "MSc Artificial Intelligence, Cyber Security, Data Science & Analytics",
        "MSc Financial Engineering / Nanyang MBA / MSc Supply Chain & Logistics",
        "MEng & MSc Power, Communications, Civil & Precision Engineering",
      ],
      doctoral: ["PhD across Engineering, Science, Computing, Humanities & Medicine (heavily funded via NTU/SINGA)"],
      specializations: ["AI, Robotics & Semiconductor Fabrication", "Materials Science & Clean Energy", "Nanyang Business & Fintech"],
      durations: "Bachelor's (Hons): 4 years (Accountancy/Business 3–4 yrs) · Master's: 1–1.5 years · PhD: 4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.ntu.edu.sg/admissions/undergraduate/programmes",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 official NTU schedule",
      currency: "SGD",
      annualFeeSummary:
        "Two-tier international UG tuition: WITH Singapore MOE Tuition Grant (requires 3-yr full-time work bond in Singapore post-graduation): ~S$21,150–S$22,200/yr (Medicine higher). WITHOUT MOE Grant (no bond): ~S$33,400–S$45,600+/yr. Non-subsidised PG MSc typically S$38,000–S$68,000+ total.",
      undergraduateTuition:
        "With MOE Tuition Grant (3-yr SG bond): Engineering/CS/Sci ~S$21,400/yr; Business ~S$21,150–S$22,200/yr. Without Grant (non-subsidised): Engineering/CS ~S$39,700/yr; Business ~S$33,400–S$45,600/yr.",
      postgraduateTuition:
        "Full-fee MSc programmes (AI/Data Science/FinEng/MBA) ~S$42,000–S$85,000+ total; Research MEng/PhD with MOE Grant ~S$15k–S$22k/yr before scholarships.",
      additionalCharges: "Compulsory Miscellaneous Student Fees (~S$500–S$700/yr) + ICA Student's Pass fees (~S$90–S$120) + medical insurance.",
      tuitionUrl: "https://www.ntu.edu.sg/admissions/undergraduate/financial-matters/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Extremely competitive international intake: requires top national/international Grade 12 (IB 39–43+, A-Levels 4 A/A*s, or Indian CBSE/ISC >=95%+ in 5 subjects + JEE Advanced / Olympiads strengthen STEM!).",
      postgraduateEligibility:
        "Recognised Bachelor's degree with strong Honours (Indian First Class >=70–75%+ / 8.0+ CGPA competitive), GRE/GMAT for quantitative/MBA tracks, SOP & 2 LORs.",
      indianStudentsGuidance:
        "CBSE & ISC Class 12 applicants must submit ALL 5 Class 12 board subjects + Class 10 results before mid-March! Notice that students graduating in India in May/June submit predicted/available scores first and upload final Class 12 results immediately on release.",
      requiredSubjects: "Mathematics + Physics/Chemistry essential for Engineering & CS (no Biology-only route for Engineering).",
      requiredDocuments: [
        "NTU International Online Application",
        "Class 10 & Class 12 CBSE/ISC mark sheets (or Bachelor's transcripts)",
        "Passport, standardized test scores (SAT/ACT/GRE/GMAT where applicable)",
        "MOE Tuition Grant declaration (bonded vs non-bonded choice)",
      ],
      admissionsUrl: "https://www.ntu.edu.sg/admissions/undergraduate/admission-guide/international-qualifications",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall (Writing min 6.0) when required (Grad tracks 6.5–7.0).",
      toefl: "TOEFL iBT 90–100+ (confirm programme).",
      pte: "PTE Academic 55–65+ (Grad tracks confirm faculty).",
      duolingo: "Explicitly NOT accepted by NTU.",
      acceptedAlternatives:
        "CBSE & ISC Class 12 graduates whose entire schooling was conducted in English generally have IELTS/TOEFL WAIVED for NTU undergraduate admissions (confirmed on NTU International Qualifications table — verify PG depts individually!).",
      englishUrl: "https://www.ntu.edu.sg/admissions/undergraduate/admission-guide/international-qualifications",
    },
    scholarships: {
      summary: "Prestige Nanyang Scholarships (full tuition + living) alongside ASEAN/India awards and SINGA full PhD fellowships.",
      awards: [
        {
          name: "Nanyang Scholarship & College Scholarships (UG)",
          eligibility: "Top ~1–2% admitted international undergraduates (no separate work bond beyond standard MOE Tuition Grant if taken).",
          awardAmount: "Full subsidised tuition coverage + S$6,500+/yr living allowance + accommodation allowance (verify bond terms!)",
          deadline: "Apply directly alongside NTU UG admission (mid-March)",
          url: "https://www.ntu.edu.sg/admissions/undergraduate/scholarships",
        },
        {
          name: "SINGA (Singapore International Graduate Award) & NTU Research Scholarship",
          eligibility: "Outstanding international PhD admits across Science, Computing & Engineering.",
          awardAmount: "Full tuition + S$2,700–S$3,200/month stipend + airfare/settling grant",
          deadline: "Dec 1 / Jun 1 (for Aug / Jan intakes)",
          url: "https://www.a-star.edu.sg/Scholarships/for-graduate-studies/singapore-international-graduate-award-singa",
        },
      ],
      scholarshipsUrl: "https://www.ntu.edu.sg/admissions/undergraduate/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "Largest on-campus residential system in Singapore: 23+ Yunnan Garden Halls of Residence (>12,000 beds) guaranteeing Years 1 & 2 UG on-campus housing!",
      onCampusOptions: "NTU Halls of Residence (~S$350–S$750/month single/double — extraordinarily affordable vs Singapore private rents!).",
      offCampusOptions: "Jurong West / Pioneer / Boon Lay HDB & condo shared rooms (~S$900–S$1,700+/month).",
      estimatedMonthlyLiving: "S$1,200–S$1,800/month if living on-campus (~S$1,800–S$2,600 off-campus) incl. campus hawker canteens.",
      foodAndTransportNote: "Campus shuttles connect directly to Pioneer & Boon Lay MRT (East-West Line) plus upcoming Jurong Region Line MRT stations directly inside NTU!",
      accommodationUrl: "https://www.ntu.edu.sg/life-at-ntu/accommodation",
    },
    careerOpportunities: {
      careerServices: "NTU Career & Attachment Office (CAO) + CareerAxis portal coordinate mandatory Credit-Bearing Internships (PI / PA) and major APAC hiring fairs.",
      internshipsAndPlacements: "20-week Professional Internship built into BEng/CS curricula across Singapore banks, Grab, Shopee, Google APAC, Dyson, Micron & Micron/TSMC fabs.",
      industryConnections: "Deep R&D alliances with Rolls-Royce, Volvo, Alibaba, Continental & Singapore A*STAR.",
      graduateEmploymentNote: "Singapore MOE Tuition Grant recipients commit to 3 years full-time employment in Singapore-registered entities upon graduation (Employment Pass / S Pass rules apply).",
      careersUrl: "https://www.ntu.edu.sg/life-at-ntu/student-life/career-services",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "Consistently Top 15 globally (#12–#15 range in 2025/2026 editions; Top 10 Engineering/Materials/AI)" },
      ],
      accreditations: ["Singapore Ministry of Education (MOE)", "IES / Washington Accord Engineering", "AACSB & EQUIS (Nanyang Business School)"],
      degreeRecognition: "Global Top-15 flagship autonomous university degree.",
      rankingsUrl: "https://www.ntu.edu.sg/about-us/facts-figures",
    },
    campusAndStudentLife: {
      facilities: ["The Hive & Gaia Net-Zero Eco-Buildings", "8 NTU Libraries (Lee Wee Nam Science/Eng)", "The Wave Sports Hall & Olympic Swimming Complex"],
      clubsAndCommunity: "150+ student clubs, NTU Indian Society, Hall Jamborees & TechFest.",
      internationalCommunity: "Large vibrant Indian & international undergraduate/PhD community on Yunnan Garden Campus.",
      campusLifeUrl: "https://www.ntu.edu.sg/life-at-ntu",
    },
    studentSupport: {
      internationalOffice: "Office of Global Education & Mobility & Student & Academic Services manage ICA Student's Pass onboarding & Transition Orientation.",
      academicSupport: "Student Care, Communication Cubes, and Peer Tutoring.",
      wellbeingAndCounselling: "University Counselling Centre & Fullerton Health @ NTU campus clinic.",
      supportUrl: "https://www.ntu.edu.sg/life-at-ntu/student-life/student-care",
    },
    visaAndWork: {
      universityVisaSupport: "Submits Student's Pass Registration Acknowledgement Letter (IPA) via ICA SOLAR portal upon offer acceptance.",
      universityComplianceUrl: "https://www.ica.gov.sg/reside/STP/apply",
      visaNote: "ICA Student's Pass rules, 16 hr/wk approved part-time cap, and 3-year MOE Tuition Grant bond / LTVP post-study rules are tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply via NTU International Admissions (CBSE/ISC portal opens Oct/Nov — closes mid-March).",
        "Select up to 5 programme choices, declare MOE Tuition Grant preference, and complete online interview/scholarship essays if invited.",
        "Upload final Class 12 mark sheet within 3 days of board results release; accept offer and complete ICA SOLAR Student's Pass.",
      ],
      applicationFee: "S$30 international UG application fee · S$50–S$100 PG depending on degree",
      intakes: ["August (Main UG & PG intake)", "January (Select MSc/PhD intakes)"],
      deadlines: "UG CBSE/ISC: usually March 19 · Coursework MSc: Dec–Mar by faculty.",
      applicationPortalUrl: "https://www.ntu.edu.sg/admissions/undergraduate/how-to-apply",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Global Top-15 STEM university ~5–6 hours from India with subsidised ~S$21,400/yr MOE Tuition Grant + affordable on-campus Halls guaranteed Years 1 & 2.",
        "CBSE/ISC Class 12 English typically exempts IELTS/TOEFL for undergraduate applications.",
      ],
      considerations: [
        "Accepting the Singapore MOE Tuition Grant imposes a legally binding 3-year full-time Singapore work bond after graduation (liquidated damages apply if broken).",
        "Extremely selective admission standards for Indian CBSE/ISC (~95%+ typical competitive range for CS/AI/Engineering).",
      ],
    },
    faqs: [
      {
        question: "How does the Singapore MOE Tuition Grant work for international undergraduates at NTU?",
        answer:
          "Eligible international students can opt into the Singapore Ministry of Education (MOE) Tuition Grant, reducing tuition from ~S$39,700/yr to ~S$21,400/yr in exchange for a binding agreement to work full-time in a Singapore-registered entity for 3 years after graduating.",
      },
      {
        question: "Do CBSE/ISC students need IELTS for NTU undergraduate admission?",
        answer:
          "No, applicants presenting Indian CBSE or ISC Class 12 qualifications whose schooling was taught entirely in English are generally exempt from submitting IELTS or TOEFL for NTU undergraduate entry.",
      },
    ],
    sources: [
      { label: "NTU Singapore Official Site", url: "https://www.ntu.edu.sg", category: "Institution" },
      { label: "NTU International UG Tuition Fees", url: "https://www.ntu.edu.sg/admissions/undergraduate/financial-matters/tuition-fees", category: "Fees" },
      { label: "NTU International Qualifications Guide", url: "https://www.ntu.edu.sg/admissions/undergraduate/admission-guide/international-qualifications", category: "Admissions" },
      { label: "NTU Housing & Halls", url: "https://www.ntu.edu.sg/life-at-ntu/accommodation", category: "Housing" },
    ],
  },

  "nus": {
    id: "nus",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "National University of Singapore (NUS)",
      foundedYear: "1905 (King Edward VII College / 1980 merger as NUS)",
      locationSummary: "Kent Ridge (Main Campus) & Bukit Timah (Law & Public Policy), Singapore",
      campusLocations: ["Kent Ridge Main Campus (incl. University Town / UTown)", "Bukit Timah Campus (Faculty of Law & LKYSPP)", "Outram Campus (Duke-NUS Medical School)"],
      institutionType: "Public autonomous flagship research university",
      historySummary:
        "Singapore's oldest and highest-ranked university (QS #8 globally — Asia's #1 university), combining the College of Humanities & Sciences (CHS), NUS Computing, College of Design & Engineering (CDE), NUS Business School, and residential colleges at UTown.",
      officialPortalUrl: "https://www.nus.edu.sg",
    },
    coursesAndProgrammes: {
      summary: "Flexible multidisciplinary 4-year Honours Bachelor's system alongside world-ranked Master's, MBA, Medicine, Law, and fully funded PhD programmes.",
      undergraduate: [
        "BComp (Hons) Computer Science, Information Security, Business Analytics & Artificial Intelligence",
        "BEng (Hons) Computer, Electrical, Mechanical, Chemical, Biomedical & Civil Engineering (CDE)",
        "BBA (Hons) / BBA Accountancy (NUS Business School) & BSc Data Science & Economics / Quantitative Finance (CHS)",
        "LLB Law / MBBS Medicine / BArch Architecture (require interviews/additional tests)",
      ],
      postgraduate: [
        "MSc Computer Science, Artificial Intelligence & Innovation, Data Science & Machine Learning, Financial Engineering",
        "NUS MBA / MSc Finance / MSc Business Analytics / Master in Public Policy (LKYSPP)",
      ],
      doctoral: ["PhD across Computing, Engineering, Sciences, Business, Law & Medicine"],
      specializations: ["NUS Overseas Colleges (NOC entrepreneurial internships in Silicon Valley, Stockholm, Munich, Bangalore)", "University Town (UTown) Residential Colleges", "Computing & AI Research"],
      durations: "Bachelor's (Hons): 4 years · Master's: 1–2 years · PhD: 4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.nus.edu.sg/oam/academics/programmes",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 official NUS schedule",
      currency: "SGD",
      annualFeeSummary:
        "With MOE Tuition Grant (3-yr Singapore work bond): Arts/Sci/Computing/Engineering ~S$18,050–S$21,400/yr (Business ~S$22,200; Medicine/Dentistry ~S$74,100–S$91,250+/yr). Without Grant: ~S$31,500–S$45,600+/yr (non-medical) up to S$190k+ Medicine.",
      undergraduateTuition:
        "With MOE Grant: Humanities/Science ~S$18,050/yr; Computing/Engineering ~S$21,400/yr; Business ~S$22,200/yr. Without Grant: ~S$31,500–S$45,600/yr.",
      postgraduateTuition:
        "Non-subsidised MSc programmes (Comp, Data Sci, FinEng, Analytics, MBA) range ~S$45,000–S$96,000+ total; PhD/Research tracks heavily funded via scholarships.",
      additionalCharges: "Compulsory Miscellaneous Student Fees (~S$400–S$500/semester) + ICA Student's Pass (~S$90) + NUS Health/Medical Insurance.",
      tuitionUrl: "https://www.nus.edu.sg/registrar/academic-information-policies/undergraduate-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Ultra-selective international admission: top 1% national school marks (e.g., CBSE/ISC Class 12 generally >=95%–97%+ across 5 academic subjects + strong Aptitude-Based Admissions achievements/Olympiads).",
      postgraduateEligibility:
        "Strong Honours Bachelor's degree (First Class / >=75–80%+ CGPA from recognised university), GRE/GMAT (often mandatory for NUS Computing/Business/FinEng/Economics!), SOP & LORs.",
      indianStudentsGuidance:
        "CBSE/ISC Class 12 requires minimum 5 subjects including English and Mathematics (Core Math mandatory for CS/Engineering/Data Sci; Applied Math insufficient for Engineering/CS!). SAT/ACT optional for CBSE/ISC but strong subject Olympiads/JEE boost holistic ABA review.",
      requiredSubjects: "Mathematics (Core/Standard Class 12 Math) + Physics/Chemistry for CDE Engineering & Computing.",
      requiredDocuments: [
        "NUS OAM Online Application + Short Answer Questions (ABA)",
        "CBSE/ISC Class 10 & Class 12 final/predicted transcripts",
        "GRE/GMAT (for eligible PG degrees)",
        "MOE Tuition Grant declaration",
      ],
      admissionsUrl: "https://www.nus.edu.sg/oam/admissions/international-qualifications/international-qualifications/indian-standard-12",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall (min 6.0 Reading & Writing) when required (Grad tracks 6.5–7.0).",
      toefl: "TOEFL iBT 92–100+.",
      pte: "PTE Academic accepted in select PG schools (confirm faculty).",
      duolingo: "Explicitly NOT accepted by NUS.",
      acceptedAlternatives:
        "CBSE & ISC Class 12 applicants taught in English generally have IELTS/TOEFL WAIVED for NUS UG admissions (State Boards MUST submit IELTS/TOEFL/SAT/ACT/MUET!).",
      englishUrl: "https://www.nus.edu.sg/oam/admissions/international-qualifications",
    },
    scholarships: {
      summary: "Prestige full-ride undergraduate & postgraduate research scholarships (including SINGA & NUS Global Merit).",
      awards: [
        {
          name: "NUS International Undergraduate / Science & Technology (S&T) Scholarship",
          eligibility: "Outstanding Asian/Indian UG admits — note S&T Undergraduate Scholarship traditionally carries an additional 6-year bond if in Singapore-bonded corporate path (verify exact offer bond terms!).",
          awardAmount: "Full subsidised tuition + S$6,000/yr living allowance + accommodation allowance + travel",
          deadline: "Simultaneous with NUS UG admission (~Feb–Mar)",
          url: "https://www.nus.edu.sg/oam/scholarships",
        },
        {
          name: "SINGA & NUS Research Scholarships (PhD)",
          eligibility: "Admitted PhD candidates across STEM & Computing.",
          awardAmount: "Full tuition + S$2,700–S$3,200/month stipend",
          deadline: "December 1 / June 1",
          url: "https://nusgs.nus.edu.sg/scholarships/",
        },
      ],
      scholarshipsUrl: "https://www.nus.edu.sg/oam/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "World-class UTown Residential Colleges (Tembusu, Cinnamon, CAPT, RC4), Kent Ridge Halls of Residence (Eusoff, Temasek, Sheares, Raffles, Kent Ridge, King Edward VII), and Prince George's Park Residences (PGPR).",
      onCampusOptions: "First-year international UG students have strong housing priority (~S$420–S$950/month single/AC depending on Hall/RC/PGPR & meal plan).",
      offCampusOptions: "Clementi, Kent Ridge, Queenstown, and Dover private apartments (~S$1,100–S$1,900+/month).",
      estimatedMonthlyLiving: "S$1,300–S$2,100/month with on-campus housing (~S$2,000–S$2,800+ private off-campus).",
      foodAndTransportNote: "Free internal NUS shuttle buses loop across Kent Ridge & UTown; Kent Ridge MRT (Circle Line) and Clementi/Dover MRT (East-West Line) serve the campus.",
      accommodationUrl: "https://nus.edu.sg/osa/student-services/hostel-admission",
    },
    careerOpportunities: {
      careerServices: "NUS Centre for Future-ready Graduates (CFG) integrates Career Advisory, NUS TalentConnect, and mandatory Roots & Wings career prep.",
      internshipsAndPlacements: "NUS Overseas Colleges (NOC) sends selected students for 6–12 month full-time startup internships in Silicon Valley, New York, Europe, China & Bangalore.",
      industryConnections: "Asia's premier recruiting ground for Sea/Shopee, Grab, ByteDance, Google APAC, Jane Street, Goldman Sachs & GovTech Singapore.",
      graduateEmploymentNote: "NUS Graduate Employment Survey publishes transparent starting medians annually; non-citizens taking MOE Tuition Grant fulfill a 3-year Singapore employment bond.",
      careersUrl: "https://nus.edu.sg/cfg/",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "#1 in Asia; Ranked #8 globally (2025/2026 cycles)" },
      ],
      accreditations: ["Singapore MOE", "IES / Washington Accord", "AACSB & EQUIS Business School"],
      degreeRecognition: "Asia's top-ranked comprehensive autonomous university qualification globally.",
      rankingsUrl: "https://www.nus.edu.sg/about/rankings",
    },
    campusAndStudentLife: {
      facilities: ["University Town (UTown) Create/Town Plaza & 24/7 Learning Commons", "Central Library & 7 specialist libraries", "Stephen Riady Sports Centre & Olympic Pool"],
      clubsAndCommunity: "Over 200 NUS Students' Union clubs + NUS Indian Cultural Society & Sangam.",
      internationalCommunity: ">100 countries represented with large Indian UG, MSc Computing & PhD presence.",
      campusLifeUrl: "https://nus.edu.sg/osa/",
    },
    studentSupport: {
      internationalOffice: "Global Relations Office (GRO) & Office of Student Affairs support ICA Student's Pass onboarding & Peer Student Supporters.",
      academicSupport: "Centre for English Language Communication (CELC), Faculty Advisors, and Disability Support.",
      wellbeingAndCounselling: "University Health Centre & University Counselling Services (UCS).",
      supportUrl: "https://nus.edu.sg/osa/",
    },
    visaAndWork: {
      universityVisaSupport: "Registers accepted students on ICA SOLAR+ for Student's Pass IPA issuance prior to Singapore entry.",
      universityComplianceUrl: "https://www.ica.gov.sg/reside/STP/apply",
      visaNote: "ICA Student's Pass limits, MOE Tuition Grant 3-yr bond, and Singapore Employment Pass (EP) / COMPASS rules are captured in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Submit NUS International Application (~Feb deadline for CBSE/ISC) with Short Answer ABA responses.",
        "Declare MOE Tuition Grant & Scholarship preferences.",
        "Upload official final Class 12 marks immediately upon CBSE/ISC release in May; accept offer & initiate ICA SOLAR Student's Pass.",
      ],
      applicationFee: "S$20 international UG · S$50–S$100 PG depending on faculty",
      intakes: ["August (Main UG & PG intake)", "January (Select MSc/PhD programmes)"],
      deadlines: "UG CBSE/ISC: typically late February (usually Feb 26 — earlier than NTU!) · Coursework MSc: Nov–Mar.",
      applicationPortalUrl: "https://www.nus.edu.sg/oam/apply-to-nus/international-qualifications",
    },
    advantagesAndConsiderations: {
      advantages: [
        "#1 University in Asia (QS #8 globally) with exceptional Computing, Business & Engineering outcomes and NUS Overseas Colleges.",
        "MOE Tuition Grant slashes tuition to ~S$18k–S$21.4k/yr, plus CBSE/ISC English waives IELTS for UG.",
      ],
      considerations: [
        "Extremely competitive Indian cutoff (often 95%–98%+ across 5 CBSE/ISC subjects with Core Math mandatory).",
        "3-year binding Singapore work obligation if accepting MOE Tuition Grant (6-year bond on full S&T Scholarship).",
      ],
    },
    faqs: [
      {
        question: "Does NUS accept Applied Mathematics for Computer Science or Engineering?",
        answer:
          "No — Indian CBSE/ISC applicants aiming for NUS Computing, Engineering, or Data Science generally require standard/Core Class 12 Mathematics alongside strong Physics/Chemistry grades where listed.",
      },
      {
        question: "When is the NUS undergraduate deadline for Indian Class 12 students?",
        answer:
          "NUS's international application window for Indian CBSE/ISC applicants typically closes in late February (~Feb 26), noticeably earlier than many other Asian/Australian deadlines — even though final Class 12 scores are uploaded later in May.",
      },
    ],
    sources: [
      { label: "National University of Singapore Official Site", url: "https://www.nus.edu.sg", category: "Institution" },
      { label: "NUS Indian Standard 12 Admissions Guide", url: "https://www.nus.edu.sg/oam/admissions/international-qualifications/international-qualifications/indian-standard-12", category: "Admissions" },
      { label: "NUS Undergraduate Tuition Fees", url: "https://www.nus.edu.sg/registrar/academic-information-policies/undergraduate-fees", category: "Fees" },
      { label: "NUS Hostel Admissions & UTown", url: "https://nus.edu.sg/osa/student-services/hostel-admission", category: "Housing" },
    ],
  },

  "sit": {
    id: "sit",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Singapore Institute of Technology (SIT)",
      foundedYear: "2009 (autonomous university status 2014)",
      locationSummary: "Punggol Campus (Punggol Digital District — new consolidated smart campus), Singapore",
      campusLocations: ["SIT Punggol Campus (Punggol Digital District — opened 2024/2025)"],
      institutionType: "Autonomous public university of applied learning",
      historySummary:
        "Singapore's first university of applied learning (~11,000 students), newly consolidated at the smart Punggol Digital District campus alongside JTC tech employers, anchored by its mandatory 8-to-12-month Integrated Work Study Programme (IWSP).",
      officialPortalUrl: "https://www.singaporetech.edu.sg",
    },
    coursesAndProgrammes: {
      summary: "Applied industry-co-designed Honours Bachelor's (SIT-conferred and joint/overseas partner degrees with TUM, DigiPen, Glasgow & Newcastle) plus applied Master's.",
      undergraduate: [
        "BEng (Hons) Information & Communications Technology (Software Engineering / Information Security)",
        "BEng (Hons) Robotics Systems, Aerospace Engineering, Chemical Engineering (with TUM / Newcastle) & Sustainable Infrastructure",
        "BSc Computer Science in Real-Time Interactive Simulation / Digital Art (with DigiPen)",
        "BAcc (Hons) Accountancy / Hospitality Business / Diagnostic Radiography & Allied Health",
      ],
      postgraduate: [
        "Master of Engineering Technology / Master of Science in Electrical & Electronic / Industrial Systems",
        "Doctor of Engineering (EngD) & PhD in Applied Research",
      ],
      doctoral: ["Applied Engineering & Technology PhDs"],
      specializations: ["Applied Cybersecurity & Embedded IoT (Punggol Digital District)", "Mandatory 8–12 Month Paid IWSP Co-Op", "Game Dev / DigiPen & TUM Joint Degrees"],
      durations: "Applied Honours Bachelor's: 3–4 years (incl. IWSP) · Master's: 1–2 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.singaporetech.edu.sg/undergraduate-programmes",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 official trimester schedule",
      currency: "SGD",
      annualFeeSummary:
        "International UG students eligible for Singapore MOE Tuition Grant (3-yr Singapore work bond) pay ~S$15,900–S$20,500+/yr (joint overseas partner tracks higher); non-subsidised international rates ~S$28,000–S$40,000+/yr depending on degree.",
      undergraduateTuition: "Subsidised (with MOE Tuition Grant): typically ~S$15,900–S$20,500/yr (~S$7,950–S$10,250+/trimester or per credit module). Joint TUM/Glasgow/DigiPen tracks vary.",
      postgraduateTuition: "Applied PG Master's typically ~S$25,000–S$38,000+ total non-subsidised.",
      additionalCharges: "Miscellaneous Student Fees ~S$121.70/trimester + Overseas Immersion Programme (OIP ~3–6 weeks for joint overseas partner degrees) + ICA Student's Pass.",
      tuitionUrl: "https://www.singaporetech.edu.sg/admissions/undergraduate/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Holistic admissions evaluating academic results AND interview/aptitude (polytechnic diplomas, A-Levels, IB, or recognised 12-year international qualifications such as CBSE/ISC Class 12 — note international seats are tight and prioritize relevant math/science + aptitude!).",
      postgraduateEligibility: "Recognised Bachelor's degree in related technical discipline + relevant industry experience.",
      indianStudentsGuidance: "CBSE/ISC Class 12 with high Maths & Science marks + mandatory admissions interview (MMI/academic panel). Verify international seat availability per intake since SIT predominantly trains Singapore polytechnic & A-level talent.",
      requiredSubjects: "Mathematics & Physics/Computing for Engineering/ICT; Portfolio for DigiPen Art/Game tracks.",
      requiredDocuments: [
        "SIT Online Admission portal + personal statement",
        "Official transcripts (Class 10 & 12 / Diploma / Bachelor's)",
        "English test score (or qualifying exemption) + interview",
      ],
      admissionsUrl: "https://www.singaporetech.edu.sg/admissions/undergraduate/international-qualifications",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall (when required).",
      toefl: "TOEFL iBT 90+.",
      pte: "PTE Academic / C1 Advanced accepted per SIT admissions verification.",
      duolingo: "Not listed as standard direct substitute.",
      acceptedAlternatives: "Prior full English-medium schooling checked case-by-case — check international admissions guide for India-board exemption rules.",
      englishUrl: "https://www.singaporetech.edu.sg/admissions/undergraduate/requirements",
    },
    scholarships: {
      summary: "MOE Tuition Grant subsidy (for eligible UG admits) + SIT & Industry Donor Scholarships (often paired with sponsor company internships).",
      awards: [
        {
          name: "SIT Scholarships & Industry-Sponsored Awards",
          eligibility: "Admitted full-time undergraduates demonstrating strong academics, aptitude & interview performance (verify citizenship eligibility per donor award — many industry scholarships prefer Singapore Citizens/PRs!).",
          awardAmount: "Full subsidised tuition coverage + allowance (varies by donor)",
          deadline: "Simultaneous with UG admissions window (Jan–Mar)",
          url: "https://www.singaporetech.edu.sg/admissions/undergraduate/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.singaporetech.edu.sg/admissions/undergraduate/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "IMPORTANT: SIT's Punggol Campus is largely a commuter campus WITHOUT large traditional student dormitories — international students must arrange private/external accommodation in northeast Singapore!",
      onCampusOptions: "No large-scale SIT-owned student residence halls on the Punggol campus.",
      offCampusOptions: "Punggol, Sengkang, Hougang, or Serangoon private HDB rooms/condos (~S$950–S$1,700+/month).",
      estimatedMonthlyLiving: "S$1,600–S$2,400/month including external private room rent in Singapore.",
      foodAndTransportNote: "Served directly by new Punggol Coast MRT station (North East Line — ~30 min to Dhoby Ghaut/City Centre).",
      accommodationUrl: "https://www.singaporetech.edu.sg/life-at-sit",
    },
    careerOpportunities: {
      careerServices: "Centre for Career Readiness runs the signature mandatory 8-to-12-month Integrated Work Study Programme (IWSP).",
      internshipsAndPlacements: "Over 1,000+ industry partners embed students in real salaried 8–12 month full-time engineering/cybersecurity placements prior to graduation.",
      industryConnections: "Co-located inside JTC's Punggol Digital District (home to Cyber Security Agency, GovTech & global digital firms).",
      graduateEmploymentNote: "SIT posts ~88–90%+ overall employment on Singapore GES; MOE Tuition Grant recipients complete a 3-year Singapore full-time work bond.",
      careersUrl: "https://www.singaporetech.edu.sg/industries/iwsp",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "Singapore Autonomous University", rankOrStatus: "Singapore's 5th public autonomous university specializing in applied engineering & tech" },
      ],
      accreditations: ["Singapore MOE", "IES / Washington Accord for SIT Engineering", "Partner accreditations (TUM, DigiPen, University of Glasgow)"],
      degreeRecognition: "Singapore public autonomous university Honours degree recognized across industry.",
      rankingsUrl: "https://www.singaporetech.edu.sg/about",
    },
    campusAndStudentLife: {
      facilities: ["Smart Punggol Digital District Campus (opened 2024/2025)", "Applied Robotics, Food Innovation & Cybersecurity Labs", "Campus Maker Spaces & waterfront promenade"],
      clubsAndCommunity: "80+ student clubs, Student Management Committees, Sports & Performing Arts.",
      internationalCommunity: "Smaller international student proportion than NUS/NTU (~5–10% range; primarily domestic/ASEAN cohort).",
      campusLifeUrl: "https://www.singaporetech.edu.sg/life-at-sit",
    },
    studentSupport: {
      internationalOffice: "Registrar & Student Life Division supports ICA Student's Pass onboarding and orientation.",
      academicSupport: "Academic Coaches, Peer Tutoring, and IWSP Career Advisors.",
      wellbeingAndCounselling: "Student Wellness & Counselling Services.",
      supportUrl: "https://www.singaporetech.edu.sg/life-at-sit/student-support",
    },
    visaAndWork: {
      universityVisaSupport: "Coordinates ICA SOLAR Student's Pass IPA upon acceptance and verified offer conditions.",
      universityComplianceUrl: "https://www.ica.gov.sg/reside/STP/apply",
      visaNote: "ICA Student's Pass limits, MOE Tuition Grant 3-year Singapore work bond, and Employment Pass rules are tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Submit online application between January and mid-March.",
        "Shortlisted candidates attend compulsory aptitude/panel interviews (online or in-person).",
        "Confirm MOE Tuition Grant preference upon offer and register on ICA SOLAR for Student's Pass.",
      ],
      applicationFee: "~S$15–S$35 admission application fee",
      intakes: ["September (Academic Year — main intake on 3-trimester calendar)"],
      deadlines: "UG international window: mid-January to mid-March (usually March 19).",
      applicationPortalUrl: "https://www.singaporetech.edu.sg/admissions/undergraduate/apply-now",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Mandatory 8–12 month paid IWSP co-op integrates real Singapore work experience directly into your Bachelor's.",
        "Public Singapore autonomous university tuition (~S$16k–S$20k/yr with MOE Grant) inside brand-new Punggol Digital District.",
      ],
      considerations: [
        "Does NOT offer on-campus dormitories — international students must budget for private HDB/condo room rentals.",
        "Smaller international admission quota than NUS/NTU and focuses heavily on applied engineering/IT rather than pure academic research.",
      ],
    },
    faqs: [
      {
        question: "What is SIT's Integrated Work Study Programme (IWSP)?",
        answer:
          "IWSP is a mandatory 8-to-12-month salaried industry work attachment embedded into SIT's applied degrees, giving students substantial real Singapore employer experience before graduation.",
      },
      {
        question: "Does SIT Punggol Campus offer on-campus student hostels?",
        answer:
          "No. Unlike NUS or NTU, SIT operates primarily as a commuter campus without university-owned residential halls, so international students arrange off-campus housing in nearby Punggol or Sengkang.",
      },
    ],
    sources: [
      { label: "Singapore Institute of Technology Official Site", url: "https://www.singaporetech.edu.sg", category: "Institution" },
      { label: "SIT Undergraduate Tuition Fees", url: "https://www.singaporetech.edu.sg/admissions/undergraduate/tuition-fees", category: "Fees" },
      { label: "SIT IWSP Industry Co-Op", url: "https://www.singaporetech.edu.sg/industries/iwsp", category: "Careers" },
      { label: "ICA Singapore Student's Pass", url: "https://www.ica.gov.sg/reside/STP/apply", category: "Visa" },
    ],
  },

  "smu": {
    id: "smu",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Singapore Management University (SMU)",
      foundedYear: "2000",
      locationSummary: "Bras Basah / Bugis (Central Civic District, Downtown Singapore)",
      campusLocations: ["Downtown Bras Basah City Campus (6 Schools + Law)"],
      institutionType: "Public-funded autonomous university",
      historySummary:
        "Established in 2000 modeled on Wharton's seminar pedagogy, SMU (~13,000 students) sits right in Singapore's downtown business district, acclaimed for Business, Accountancy, Economics, Information Systems, Law, and top graduate starting salaries.",
      officialPortalUrl: "https://www.smu.edu.sg",
    },
    coursesAndProgrammes: {
      summary: "Seminar-style interactive 4-year Honours Bachelor's degrees (guaranteed second major option!), specialized Master's, MBA, and PhDs across 8 schools including LKCSB & SCIS.",
      undergraduate: [
        "BBM Bachelor of Business Management / BAcc Bachelor of Accountancy (Lee Kong Chian School of Business)",
        "BSc Computer Science, Information Systems & Software Engineering (SCIS)",
        "BSc Economics (with Quantitative Finance / Data Science) & BSocSc Social Sciences / Politics, Law & Economics",
        "LLB Bachelor of Laws",
      ],
      postgraduate: [
        "MSc Quantitative Finance, Wealth Management, Applied Finance & Business Analytics (MITB — Master of IT in Business)",
        "SMU MBA / Master of Science in Management (MiM) / Master of Laws (LLM)",
      ],
      doctoral: ["PhD in Business, Economics, Computer Science & Psychology"],
      specializations: ["Lee Kong Chian Business & Wealth Management", "MITB (AI, FinTech & Analytics)", "Guaranteed Second Major / Seminar-Based Curriculum"],
      durations: "Bachelor's (Hons): 4 years · Master's (MITB/Finance/MBA): 1–1.5 years · PhD: 4–5 years",
      languageOfInstruction: "English",
      coursesUrl: "https://admissions.smu.edu.sg/programmes",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 official fixed non-ASEAN schedule",
      currency: "SGD",
      annualFeeSummary:
        "Fixed cohort tuition across 4 years! Non-ASEAN International UG WITH MOE Tuition Grant (3-yr Singapore bond): S$26,200/yr (Business/Econ/CS/SocSci) and S$30,450/yr (Law). WITHOUT Grant: S$47,700/yr (Non-Law) / S$56,150/yr (Law). PG Master's ~S$45,000–S$78,000+ total.",
      undergraduateTuition: "With MOE Grant (fixed): S$26,200/yr (Biz/Econ/CS/IS/Accountancy); S$30,450/yr (Law). Without Grant: S$47,700–S$56,150/yr.",
      postgraduateTuition: "Specialized MSc (MITB, Wealth Mgmt, Quant Finance, MiM, MBA) typically ~S$48,000–S$78,000+ total tuition.",
      additionalCharges: "Compulsory Miscellaneous Student Fees (~S$200–S$400/yr) + ICA Student's Pass + compulsory overseas exposure / community service programme costs.",
      tuitionUrl: "https://admissions.smu.edu.sg/financial-matters/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Holistic admissions evaluating high-school grades + compulsory Admission Interview (online/in-person) + mandatory SAT or ACT or UCAS/SMU test for many international qualifications (confirm CBSE/ISC SAT rules yearly!).",
      postgraduateEligibility:
        "Recognised Bachelor's degree (3-year & 4-year degrees evaluated by school), GMAT/GRE or SMU Admissions Test (strongly recommended/required for MBA, Fin, MITB), essays & 2 LORs.",
      indianStudentsGuidance:
        "Indian CBSE/ISC Class 12 applicants typically require >=90–93%+ plus SAT (~1380–1450+ competitive; verify if SAT is strictly required or optional for CBSE in current cycle!) AND must pass SMU's interactive interview.",
      requiredSubjects: "Mathematics required for Economics, Accountancy, Computer Science & Information Systems.",
      requiredDocuments: [
        "SMU Online Application + essays",
        "Official CBSE/ISC Class 10 & 12 transcripts + SAT/ACT (where required)",
        "English test score (if schooling rule requires)",
        "Panel interview attendance",
      ],
      admissionsUrl: "https://admissions.smu.edu.sg/admissions-requirements/international-and-other-qualifications",
    },
    englishRequirements: {
      ielts: "IELTS Academic 7.0 overall (Reading 7.0, Writing 6.5 minimum — stricter than NTU/NUS!) for non-exempt UG.",
      toefl: "TOEFL iBT 93+ (Reading 22, Writing 22).",
      pte: "Confirm PG faculty rules; IELTS/TOEFL remain standard.",
      duolingo: "Not accepted.",
      acceptedAlternatives: "CBSE/ISC Class 12 English grades or high SAT Evidence-Based Reading & Writing may satisfy exemption rules — verify exact India requirements on admissions.smu.edu.sg!",
      englishUrl: "https://admissions.smu.edu.sg/admissions-requirements/international-and-other-qualifications",
    },
    scholarships: {
      summary: "Prestige merit scholarships covering full tuition + living (including Lee Kong Chian Scholars' Programme).",
      awards: [
        {
          name: "Lee Kong Chian Scholars' Programme & SMU Global Impact Scholarship",
          eligibility: "Top-tier international UG admits demonstrating leadership, global outlook, and stellar interview performance.",
          awardAmount: "Full subsidised tuition + study/global exposure allowance (~S$16k–S$20k+ perks; confirm bond status!)",
          deadline: "Simultaneous with UG application (~mid-March)",
          url: "https://admissions.smu.edu.sg/scholarships",
        },
      ],
      scholarshipsUrl: "https://admissions.smu.edu.sg/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "City campus without huge traditional halls — international students utilize Prinsep Street Residences (PSR), partner private hostels, or nearby downtown/Bugis rentals.",
      onCampusOptions: "Prinsep Street Residences (PSR ~255 places walking distance from campus — priority international first-years ~S$750–S$1,050/month).",
      offCampusOptions: "Bugis, Little India, Lavender, Novena & Rochor private rooms/hostels (~S$1,100–S$1,900+/month).",
      estimatedMonthlyLiving: "S$1,800–S$2,700/month in downtown Singapore.",
      foodAndTransportNote: "Walkable across 3 MRT lines directly beneath campus: Bras Basah MRT (Circle Line), Bencoolen MRT (Downtown Line) & Dhoby Ghaut / City Hall MRT!",
      accommodationUrl: "https://www.smu.edu.sg/campus-life/living-in-singapore/housing",
    },
    careerOpportunities: {
      careerServices: "Dato' Khoo Hui Meng Career Centre (DKHMCC) assigns a dedicated Career Coach to every undergraduate from Year 1 through Year 4.",
      internshipsAndPlacements: "Compulsory 10+ week internship (students routinely complete 2–5 internships!) plus mandatory Global Exposure & Community Service.",
      industryConnections: "Adjacent to Singapore's Marina Bay & Raffles Place financial district — top recruiting campus for Goldman Sachs, JPMorgan, McKinsey, BCG, Deloitte, Visa & Meta.",
      graduateEmploymentNote: "SMU regularly reports some of Singapore's highest starting salaries across Finance, Law, Information Systems & Business; MOE Tuition Grant entails a 3-yr Singapore work bond.",
      careersUrl: "https://www.smu.edu.sg/campus-life/career-services",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS Business Masters / UTD Business Research", rankOrStatus: "Specialist Singapore autonomous university; Lee Kong Chian Business School Top 40–50 globally & MITB Top 30 Business Analytics" },
      ],
      accreditations: ["Singapore MOE", "Triple Crown Business School (AACSB, EQUIS, AMBA)"],
      degreeRecognition: "Flagship Singapore public autonomous business & IT university degree.",
      rankingsUrl: "https://www.smu.edu.sg/about/university-information/rankings",
    },
    campusAndStudentLife: {
      facilities: ["Li Ka Shing & Kwa Geok Choo Law Libraries", "SMU Connexion Net-Zero Innovation Hub", "City Campus Sports Hall & underground concourse"],
      clubsAndCommunity: "150+ SMU Student Association clubs including SMU Indian Cultural Society (ICS) & Investment/Consulting clubs.",
      internationalCommunity: "Hosts students from 45+ countries in a dynamic downtown environment.",
      campusLifeUrl: "https://www.smu.edu.sg/campus-life",
    },
    studentSupport: {
      internationalOffice: "International Students & Scholar Integration team manages ICA Student's Pass onboarding and Freshmen Orientation.",
      academicSupport: "Academic Writing Coach, Core Curriculum advisors & Peer Helpers.",
      wellbeingAndCounselling: "Mrs Wong Kwok Leong Student Wellness Centre (counselling & health referrals).",
      supportUrl: "https://www.smu.edu.sg/campus-life/student-wellness",
    },
    visaAndWork: {
      universityVisaSupport: "Submits ICA SOLAR Student's Pass registration & issues IPA letter after admission deposit.",
      universityComplianceUrl: "https://www.ica.gov.sg/reside/STP/apply",
      visaNote: "ICA Student's Pass rules, 16 hr/wk work limits, and 3-yr MOE Tuition Grant work bond follow Singapore regulations tracked in the Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Apply online between mid-November and mid-March (~March 19 cutoff).",
        "Submit Class 10/12 transcripts, SAT/ACT (where mandated), essays & English certificate.",
        "Complete mandatory interactive SMU Admission Interview if shortlisted.",
      ],
      applicationFee: "S$100 UG international application fee (confirm active year)",
      intakes: ["August (Main UG & MBA/MiM intake)", "January (Select MITB/MSc intakes)"],
      deadlines: "UG international window: mid-November to mid-March (~March 19) · MITB/MSc rolling.",
      applicationPortalUrl: "https://admissions.smu.edu.sg/how-to-apply",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Interactive Wharton-style small seminars (~45 students/class), guaranteed Second Major, and 4-year personal career coach.",
        "Prime downtown Bras Basah location minutes from Marina Bay banking & tech HQs with fixed 4-year cohort tuition.",
      ],
      considerations: [
        "More expensive (~S$26,200/yr with MOE Grant) and fewer campus dorm beds than NUS/NTU (higher central Singapore rent).",
        "Higher English requirement (IELTS 7.0) and mandatory interview for all applicants.",
      ],
    },
    faqs: [
      {
        question: "How is SMU's teaching style different from NUS and NTU?",
        answer:
          "SMU models its undergraduate pedagogy on the Wharton School: small seminar-style interactive classes (~40–50 students), mandatory class participation, and guaranteed access to a Second Major across Business, Economics, Computing, or Social Sciences.",
      },
      {
        question: "Is an admissions interview mandatory for SMU?",
        answer:
          "Yes, shortlisted international and local undergraduate applicants must clear an interactive SMU Admissions Interview in addition to academic/SAT criteria.",
      },
    ],
    sources: [
      { label: "SMU Singapore Official Site", url: "https://www.smu.edu.sg", category: "Institution" },
      { label: "SMU Tuition Fees", url: "https://admissions.smu.edu.sg/financial-matters/tuition-fees", category: "Fees" },
      { label: "SMU International Qualifications", url: "https://admissions.smu.edu.sg/admissions-requirements/international-and-other-qualifications", category: "Admissions" },
      { label: "SMU Housing & Prinsep Street", url: "https://www.smu.edu.sg/campus-life/living-in-singapore/housing", category: "Housing" },
    ],
  },

  "sutd": {
    id: "sutd",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Singapore University of Technology and Design (SUTD)",
      foundedYear: "2009 (established in collaboration with MIT)",
      locationSummary: "Changi / Upper Changi (near Changi Business Park & Expo MRT), Singapore",
      campusLocations: ["SUTD Changi Campus (8 Somapah Road, East Singapore)"],
      institutionType: "Public autonomous specialized technological & design university",
      historySummary:
        "Singapore's fourth autonomous university, established in collaboration with MIT to fuse engineering, computer science, AI, and architecture/design through multidisciplinary cohort learning and mandatory capstone projects.",
      officialPortalUrl: "https://www.sutd.edu.sg",
    },
    coursesAndProgrammes: {
      summary: "Common Freshmore Year followed by 5 focused undergraduate degree pillars + MSc/MArch/PhD programmes emphasizing human-centered AI and Design.",
      undergraduate: [
        "BEng Computer Science & Design (CSD)",
        "BEng Engineering Product Development (EPD — robotics, healthcare, aerospace) & Engineering Systems & Design (ESD)",
        "BEng Design & Artificial Intelligence (DAI)",
        "BSc Architecture & Sustainable Design (ASD — pathway to MArch)",
      ],
      postgraduate: [
        "Master of Architecture (MArch)",
        "Master of Engineering (Research) / MSc Security by Design / MSc Urban Science, Policy & Planning / Innovation by Design",
      ],
      doctoral: ["SUTD PhD (with full research scholarships & industry mentorship)"],
      specializations: ["Design & Artificial Intelligence (DAI)", "Human-Centered Robotics & Product Design", "MIT-Influenced Freshmore Cohort Learning"],
      durations: "Bachelor's: 3.5–4 years (8 terms across accelerated calendar) · Master's: 1–2 years · PhD: 4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.sutd.edu.sg/Education/Undergraduate",
    },
    tuitionFees: {
      academicYear: "2025–2026 official SUTD international schedule",
      currency: "SGD",
      annualFeeSummary:
        "International UG WITH MOE Tuition Grant (3-yr Singapore work bond): ~S$31,247–S$33,000/year (~S$29k–S$32k range depending on entry year). WITHOUT MOE Grant: ~S$48,000–S$50,777+/year. Master's ~S$38,000–S$55,000+ total.",
      undergraduateTuition: "With MOE Grant: ~S$31,247+/yr; Without Grant: ~S$50,777/yr (verify current cohort fee table on sutd.edu.sg).",
      postgraduateTuition: "Coursework Master's ~S$38,000–S$55,000 total; Research MEng/PhD frequently covered by research scholarships.",
      additionalCharges: "Miscellaneous Student Fees (~S$250–S$350/term) + ICA Student's Pass + Hostel fees in Freshmore Year.",
      tuitionUrl: "https://www.sutd.edu.sg/Admissions/Undergraduate/Fees-Financial-Aid/Tuition-Fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Holistic admissions requiring top Class 12 Math & Physics/Chemistry (CBSE/ISC >=90%+ competitive) PLUS mandatory Admissions Conversation/Interview; design/coding portfolios valued.",
      postgraduateEligibility: "Recognised technical/architecture Bachelor's (First Class equivalent), SOP, portfolio (ASD/MArch) & 2 LORs.",
      indianStudentsGuidance:
        "Indian CBSE/ISC Class 12 candidates submit 5 academic subjects (Mathematics & Physics strongly required/recommended) and must attend an online SUTD Admissions Interview.",
      requiredSubjects: "Mathematics + Physics (recommended Chemistry) for CSD, EPD, ESD & DAI; Math + creative aptitude for ASD Architecture.",
      requiredDocuments: [
        "SUTD Online Application + personal insight questions",
        "Official CBSE/ISC Class 10 & 12 transcripts",
        "Optional Portfolio / SAT / Olympiad certificates",
        "Online Admission Interview",
      ],
      admissionsUrl: "https://www.sutd.edu.sg/Admissions/Undergraduate/Application/International-Qualifications",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall (when required).",
      toefl: "TOEFL iBT 90+.",
      pte: "Confirmed per individual applicant documentation; IELTS/TOEFL standard.",
      duolingo: "Not listed as standard.",
      acceptedAlternatives: "CBSE/ISC Class 12 applicants educated in English generally verified through application + mandatory interview (confirm yearly exemption on admissions page).",
      englishUrl: "https://www.sutd.edu.sg/Admissions/Undergraduate",
    },
    scholarships: {
      summary: "Strong boutique scholarships covering tuition and travel/overseas exchange grants.",
      awards: [
        {
          name: "SUTD Global Distinguished / SUTD Undergraduate Merit Scholarships",
          eligibility: "Top admitted international students selected during Admissions Interview.",
          awardAmount: "Full or partial tuition waiver + S$5,000–S$15,000+ Global Exchange/Capstone grant",
          deadline: "Applied seamlessly inside UG admissions form (early Jan–Mar)",
          url: "https://www.sutd.edu.sg/Admissions/Undergraduate/Scholarships",
        },
        {
          name: "SUTD PhD Fellowship & SINGA",
          eligibility: "Admitted doctoral researchers.",
          awardAmount: "Full tuition + S$2,700–S$3,200/month stipend",
          deadline: "Dec / Jun cycles",
          url: "https://www.sutd.edu.sg/Admissions/Graduate/Scholarships",
        },
      ],
      scholarshipsUrl: "https://www.sutd.edu.sg/Admissions/Undergraduate/Scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "Compact on-campus residential hostels (Blocks 55, 57, 59) — Freshmore (Year 1) students enjoy compulsory/guaranteed campus living for cohort bonding!",
      onCampusOptions: "SUTD Hostel single/double rooms (~S$450–S$850/month; Freshmore cohort lives on campus).",
      offCampusOptions: "Tampines, Simei, Tanah Merah & Bedok East-Singapore HDB/condos (~S$950–S$1,650+/month).",
      estimatedMonthlyLiving: "S$1,300–S$2,000/month on-campus (~S$1,800–S$2,500 off-campus).",
      foodAndTransportNote: "Sits directly at Upper Changi MRT (Downtown Line) and one stop from Expo MRT (Changi Business Park & Changi Airport ~10 mins away!).",
      accommodationUrl: "https://www.sutd.edu.sg/Campus-Life/Housing",
    },
    careerOpportunities: {
      careerServices: "Career Development Centre (CDC) connects small graduating cohorts directly with Changi Business Park banks (JPMorgan, DBS, Citibank, IBM), Dyson, ST Engineering, and GovTech.",
      internshipsAndPlacements: "Compulsory 16-week internship + industry-sponsored final-year Capstone project (real client engineering/AI prototypes).",
      industryConnections: "Adjacent to Changi Business Park & Changi Aviation/Tech Park.",
      graduateEmploymentNote: "High median graduate pay matching top Singapore autonomous peers; MOE Tuition Grant involves a 3-year Singapore full-time work bond.",
      careersUrl: "https://www.sutd.edu.sg/Campus-Life/Career-Development",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "Singapore Autonomous University / MIT Design Alliance", rankOrStatus: "Boutique Singapore public STEM & Design university (~2,500 students — small cohort mentorship)" },
      ],
      accreditations: ["Singapore MOE", "IES / Washington Accord Engineering", "Board of Architects Singapore (MArch)"],
      degreeRecognition: "Singapore public autonomous university Honours/Master's degree.",
      rankingsUrl: "https://www.sutd.edu.sg/About/Overview",
    },
    campusAndStudentLife: {
      facilities: ["Fab Lab (3D printing, laser cutters, CNC workshops open to all students)", "Dyson-SUTD Innovation Studio", "SUTD Sports & Recreation Centre"],
      clubsAndCommunity: "Over 90 'Fifth Row' student clubs (robotics, entrepreneurship, cultural arts) built directly into weekly academic timetable!",
      internationalCommunity: "Tight-knit diverse East Singapore campus (~15%+ international mix).",
      campusLifeUrl: "https://www.sutd.edu.sg/Campus-Life",
    },
    studentSupport: {
      internationalOffice: "Office of Student Administration & Student Life guides ICA Student's Pass formalities and Freshmore orientation.",
      academicSupport: "Cohort-based classrooms (<50 students), Writing Centre, and Faculty Mentors.",
      wellbeingAndCounselling: "SUTD Counselling & Wellness Services.",
      supportUrl: "https://www.sutd.edu.sg/Campus-Life/Student-Support",
    },
    visaAndWork: {
      universityVisaSupport: "Submits ICA SOLAR Student's Pass IPA prior to Singapore travel.",
      universityComplianceUrl: "https://www.ica.gov.sg/reside/STP/apply",
      visaNote: "ICA Student's Pass rules, 16 hr/wk work limit, and 3-yr MOE Tuition Grant work bond follow Singapore policy tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Submit online application between January 2 and mid-March (~Feb/Mar CBSE window).",
        "Attend compulsory online Admissions Conversation/Interview.",
        "Confirm MOE Tuition Grant preference, Freshmore Hostel, and ICA SOLAR Student's Pass upon offer.",
      ],
      applicationFee: "~S$25–S$50 online application fee",
      intakes: ["September (Freshmore UG intake)", "January / September (Graduate)"],
      deadlines: "UG International window closes ~early March (usually Feb 28 / mid-Mar; check exact yearly date!).",
      applicationPortalUrl: "https://www.sutd.edu.sg/Admissions/Undergraduate/Application",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Small-cohort (~50-student) hands-on MIT-designed curriculum blending AI, Engineering & Product Design + compulsory Year 1 Hostel.",
        "Adjacent to Changi Business Park & Airport with mandatory industry Capstone + 16-week internship.",
      ],
      considerations: [
        "Higher MOE-subsidised tuition (~S$31k/yr) than NUS/NTU (~S$21.4k/yr) and smaller global brand recognition outside Asia.",
        "Only offers 5 specialized Engineering/Computing/Architecture pillars (no general Business, Law, or Medicine degrees).",
      ],
    },
    faqs: [
      {
        question: "What is SUTD's 'Freshmore' year?",
        answer:
          "All first-year undergraduates complete a shared interdisciplinary 'Freshmore' curriculum in mathematics, physics, computing, and design thinking while living together in campus hostels before specializing into one of the five pillars.",
      },
      {
        question: "Is SUTD affiliated with MIT?",
        answer:
          "MIT partnered heavily with Singapore in designing SUTD's founding curriculum, pedagogy, and Fab Labs, though SUTD is an independent public autonomous university in Singapore.",
      },
    ],
    sources: [
      { label: "SUTD Singapore Official Site", url: "https://www.sutd.edu.sg", category: "Institution" },
      { label: "SUTD Tuition Fees & Aid", url: "https://www.sutd.edu.sg/Admissions/Undergraduate/Fees-Financial-Aid/Tuition-Fees", category: "Fees" },
      { label: "SUTD International Qualifications", url: "https://www.sutd.edu.sg/Admissions/Undergraduate/Application/International-Qualifications", category: "Admissions" },
      { label: "SUTD Housing & Fifth Row", url: "https://www.sutd.edu.sg/Campus-Life/Housing", category: "Housing" },
    ],
  },
};
