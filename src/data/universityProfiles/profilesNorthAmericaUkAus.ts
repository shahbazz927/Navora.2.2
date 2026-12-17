import type { UniversityDetailedProfile } from "../studyAbroad";

export const PROFILES_NORTH_AMERICA_UK_AUS: Record<string, UniversityDetailedProfile> = {
  "georgiatech-usa": {
    id: "georgiatech-usa",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Georgia Institute of Technology (Georgia Tech)",
      foundedYear: "1885 (classes opened 1888)",
      locationSummary: "Midtown Atlanta, Georgia, United States",
      campusLocations: ["Atlanta Main Campus (Midtown)", "Georgia Tech-Europe (Metz, France)", "Georgia Tech-Shenzhen"],
      institutionType: "Public research university (University System of Georgia)",
      historySummary:
        "Founded in 1885 to drive industrial and technological education in the American South, Georgia Tech is a premier public STEM research institution with major strengths in Engineering, Computing, Architecture, and Business.",
      officialPortalUrl: "https://www.gatech.edu",
    },
    coursesAndProgrammes: {
      summary:
        "Offers 40+ undergraduate majors and 100+ graduate/doctoral degrees spanning Engineering, Computing, Sciences, Scheller Business, Design, and Ivan Allen Liberal Arts.",
      undergraduate: [
        "BS in Computer Science (Threads curriculum)",
        "BS in Aerospace, Biomedical, Chemical, Civil, Electrical, Industrial, Mechanical & Nuclear Engineering",
        "BS in Business Administration & Economics",
        "BS in Mathematics, Physics & Architecture",
      ],
      postgraduate: [
        "MS in Computer Science (on-campus & OMSCS online)",
        "MS in Analytics, Quantitative & Computational Finance",
        "MS in Electrical & Computer, Mechanical, Aerospace & Robotics Engineering",
        "Scheller MBA",
      ],
      doctoral: ["PhD across College of Engineering, College of Computing, and College of Sciences"],
      specializations: [
        "Industrial & Systems Engineering (consistently ranked #1 US)",
        "Robotics, AI & High-Performance Computing",
        "Aerospace & Automotive Engineering",
        "Co-Op & Paid Industry Practicum",
      ],
      durations: "Bachelor's: 4 years (often 4.5–5 years with optional Co-Op) · Master's: 1.5–2 years · PhD: 4–6 years",
      languageOfInstruction: "English",
      coursesUrl: "https://catalog.gatech.edu/programs",
    },
    tuitionFees: {
      academicYear: "2025–2026 out-of-state / international schedule",
      currency: "USD",
      annualFeeSummary:
        "Undergraduate non-resident tuition ~$34,500–$35,610/year (estimated total COA ~$54,800–$56,500/yr incl. housing/dining/fees); Graduate tuition ~$24,000–$45,000+/yr depending on degree.",
      undergraduateTuition: "~$34,500–$35,610/yr (out-of-state tuition + mandatory student fees; lower than private US peers).",
      postgraduateTuition: "~$24,000–$35,000/yr standard MS Engineering/CS; specialized MS Analytics/Finance & MBA up to ~$42,000–$55,000+.",
      additionalCharges: "Mandatory US student health insurance (~$2,500–$3,200/yr), student activity/athletic fees, and books.",
      tuitionUrl: "https://finaid.gatech.edu/costs/cost-of-attendance",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Highly competitive holistic admission; SAT or ACT required (Georgia Tech reinstated test requirement across USG research institutions), strong math/science rigor, essays, and activities.",
      postgraduateEligibility:
        "Recognised 4-year Bachelor's degree (engineering/CS/science equivalents), strong GPA (~3.3+/4.0 typical), GRE (required or recommended by department), SOP, CV, and 3 LORs.",
      indianStudentsGuidance:
        "CBSE/ISC Class 12 with Physics, Chemistry, and Calculus-track Math plus strong SAT/ACT for UG. For MS Engineering/CS, a 4-year B.Tech/B.E. is standard; 3-year degrees generally require an extra postgrad year or NACES/credential review for select programmes.",
      requiredSubjects: "Pre-Calculus / Calculus and Laboratory Sciences required for Engineering & Computing.",
      requiredDocuments: [
        "Common App (UG) or GT GradApp (PG)",
        "Official transcripts (Grades 9–12 or Bachelor's mark sheets)",
        "SAT/ACT (UG) or GRE/GMAT (departmental PG)",
        "English test score report + recommendations",
      ],
      admissionsUrl: "https://admission.gatech.edu",
    },
    englishRequirements: {
      ielts: "IELTS Academic 7.0–7.5+ (min 6.5 sections typical for Grad; check exact department).",
      toefl: "TOEFL iBT 90–100+ (minimum 19–20 per section per Grad Studies).",
      pte: "Not universally accepted across graduate departments; IELTS/TOEFL preferred.",
      duolingo: "Not accepted as primary Grad English proof; verify UG current status on admission.gatech.edu.",
      acceptedAlternatives: "Exempt if qualifying degree was completed in an exempted English-speaking country (India does NOT qualify for automatic waiver for GT Graduate Admissions).",
      englishUrl: "https://grad.gatech.edu/english-proficiency",
    },
    scholarships: {
      summary:
        "International undergraduates receive minimal institutional aid as a state university; graduate funding comes mainly via PhD/MS Graduate Research Assistantships (GRA) and Teaching Assistantships (GTA).",
      awards: [
        {
          name: "Graduate Research / Teaching Assistantships (GRA / GTA)",
          eligibility: "Admitted PhD (and select MS thesis) students hired by faculty labs or departments.",
          awardAmount: "Full or near-full tuition waiver + monthly living stipend (students still pay minor mandatory fees)",
          deadline: "Apply by Fall priority deadlines (typically December 1–15)",
          url: "https://grad.gatech.edu/funding",
        },
        {
          name: "Stamps President's Scholars / External Fellowships",
          eligibility: "Limited merit opportunities + external awards (Fulbright-Nehru, Inlaks, JN Tata Endowment).",
          awardAmount: "Varies by sponsor",
          deadline: "Early Action 1 / external timelines",
          url: "https://finaid.gatech.edu",
        },
      ],
      scholarshipsUrl: "https://finaid.gatech.edu",
    },
    accommodationAndLiving: {
      housingSummary: "Over 9,000 on-campus residence beds across East & West Campus plus abundant Midtown Atlanta apartments.",
      onCampusOptions: "First-year undergraduates usually live in Freshman Experience halls; graduate/upperclass apartments available (~$8,500–$12,000/academic yr + dining plans).",
      offCampusOptions: "Midtown/Home Park/Tech Square shared apartments typically $900–$1,600+/month.",
      estimatedMonthlyLiving: "$1,600–$2,300/month in Atlanta (more affordable than NYC, Boston, or Bay Area).",
      foodAndTransportNote: "Campus Stinger buses connect directly to MARTA rapid rail stations (Midtown & North Avenue) and Hartsfield-Jackson Airport.",
      accommodationUrl: "https://housing.gatech.edu",
    },
    careerOpportunities: {
      careerServices: "Center for Career Discovery and Development (C2D2) operates one of the nation's largest collegiate Co-Op and Career Fairs.",
      internshipsAndPlacements: "Georgia Tech Co-Op (alternating full-time paid work terms with study) and summer internships with Fortune 500 tech and aerospace employers.",
      industryConnections: "Tech Square Atlanta anchors corporate R&D labs (Microsoft, Google, Delta, NCR, Coca-Cola, Honeywell, Lockheed Martin).",
      graduateEmploymentNote: "Georgia Tech publishes programme career outcome dashboards on career.gatech.edu; international F-1 employment requires CPT/OPT compliance.",
      careersUrl: "https://career.gatech.edu",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "U.S. News Undergraduate Engineering", rankOrStatus: "Consistently Top 5 US Engineering Schools (#1 Industrial Engineering)" },
        { body: "QS / THE World Rankings", rankOrStatus: "Ranked Top 100–125 globally and Top 15 US Public Universities" },
      ],
      accreditations: ["SACSCOC regional accreditation", "ABET accredited engineering & computing programmes", "AACSB for Scheller College"],
      degreeRecognition: "Top-tier US public research university degrees recognized globally.",
      rankingsUrl: "https://www.gatech.edu/about/rankings",
    },
    campusAndStudentLife: {
      facilities: ["Crosland Tower & Price Gilbert Library", "Klaus Advanced Computing Building & Marcus Nanotechnology", "Campus Recreation Center (CRC Olympic pool & gym)"],
      clubsAndCommunity: "400+ student organizations including RoboJackets, Formula SAE, and active Indian Students Association (India Club).",
      internationalCommunity: "One of the largest international graduate engineering communities in the US.",
      campusLifeUrl: "https://studentlife.gatech.edu",
    },
    studentSupport: {
      internationalOffice: "Office of International Education (OIE) manages F-1/J-1 advising, iStart portal, and CPT/OPT immigration processing.",
      academicSupport: "Tutoring & Academic Support (TAS), Communication Center, and faculty mentoring.",
      wellbeingAndCounselling: "Stamps Health Services and Georgia Tech Counseling Center.",
      supportUrl: "https://oie.gatech.edu",
    },
    visaAndWork: {
      universityVisaSupport: "OIE handles I-20 / DS-2019 issuance via iStart upon proof of first-year financial resources (~$56k UG or ~$55k+ PG).",
      universityComplianceUrl: "https://isss.oie.gatech.edu",
      visaNote: "F-1 status, on-campus work limits, and STEM OPT (up to 36 months) follow US federal policy summarized in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Submit Common App (UG) or GT GradApp (PG) with fee ($85–$105 approx).",
        "Upload transcripts, SAT/ACT (UG) or GRE (PG), TOEFL/IELTS, and LORs.",
        "Monitor admission portal for decisions; accept offer and upload bank/sponsor affidavit in iStart.",
        "Receive Form I-20 and book US F-1 visa interview.",
      ],
      applicationFee: "UG international ~$85 · Graduate international ~$105",
      intakes: ["Fall (August — main)", "Spring (January — select Grad/transfer)", "Summer (limited)"],
      deadlines: "UG Early Action 2 (Non-GA): early Nov · Regular Decision: early Jan · MS/PhD: typically Dec 1–15 (or Feb for select MS).",
      applicationPortalUrl: "https://admission.gatech.edu",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Elite US Engineering/CS reputation at a substantially lower public tuition price than private peers.",
        "Strong Co-Op ecosystem and direct corporate presence in Midtown Atlanta's Tech Square.",
        "Lower living expenses than California, New York, or Boston.",
      ],
      considerations: [
        "Virtually zero need-based/merit aid for international undergraduates.",
        "Intense academic workload with competitive engineering/CS cutoff standards.",
        "Standard F-1 visa limits and H-1B sponsorship apply after graduation.",
      ],
    },
    faqs: [
      {
        question: "Are international undergraduate students eligible for financial aid at Georgia Tech?",
        answer:
          "As a public Georgia university, Georgia Tech provides essentially no need-based institutional aid to international undergraduates. Graduate students have stronger funding opportunities via GRA/GTA assistantships.",
      },
      {
        question: "Does Georgia Tech require SAT/ACT and GRE?",
        answer:
          "Yes, SAT or ACT scores are required for first-year undergraduate admission. For Master's and PhD admissions, GRE rules vary by school (confirm your specific department).",
      },
      {
        question: "What makes Atlanta attractive for international tech/engineering students?",
        answer:
          "Midtown Atlanta blends Fortune 500 corporate headquarters and Tech Square R&D centers with noticeably lower housing costs than Silicon Valley or New York.",
      },
    ],
    sources: [
      { label: "Georgia Tech Official Website", url: "https://www.gatech.edu", category: "Institution" },
      { label: "Georgia Tech Cost of Attendance", url: "https://finaid.gatech.edu/costs/cost-of-attendance", category: "Fees" },
      { label: "Georgia Tech Office of International Education", url: "https://oie.gatech.edu", category: "Visa" },
      { label: "Georgia Tech Graduate English Proficiency", url: "https://grad.gatech.edu/english-proficiency", category: "Admissions" },
    ],
  },

  "eth-like-usa2": {
    id: "eth-like-usa2",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "University of Michigan – Ann Arbor",
      foundedYear: "1817 (relocated to Ann Arbor in 1837)",
      locationSummary: "Ann Arbor, Michigan, United States",
      campusLocations: ["Central Campus (LSA, Ross, Rackham)", "North Campus (College of Engineering, Taubman Arch, Music)"],
      institutionType: "Public research university (Big Ten)",
      historySummary:
        "Founded in 1817, the University of Michigan is one of the United States' premier public research institutions, spanning 19 schools and colleges across Ann Arbor with top-ranked Engineering, Ross Business, Data Science, Law, and Public Policy programmes.",
      officialPortalUrl: "https://umich.edu",
    },
    coursesAndProgrammes: {
      summary: "Over 280 degree programmes across LSA (Arts & Sciences), College of Engineering, Ross School of Business, School of Information, and Rackham Graduate School.",
      undergraduate: [
        "BSE in Computer Science, Data Science, Mechanical, Electrical & Aerospace Engineering",
        "BBA at Stephen M. Ross School of Business",
        "BS/BA in Economics, Statistics, Cognitive Science & Molecular Biology",
      ],
      postgraduate: [
        "MS / MEng in Computer Science, Robotics, Automotive & Electrical Engineering",
        "Master of Science in Information (MSI) & Master of Data Science",
        "Ross MBA / Master of Supply Chain Management",
      ],
      doctoral: ["PhD across Rackham Graduate School disciplines (typically funded)"],
      specializations: [
        "Autonomous Systems, Mobility & Automotive Engineering",
        "Stephen M. Ross Business Analytics & Strategy",
        "Information Science & UX Research",
        "Quantitative Social Sciences",
      ],
      durations: "Bachelor's: 4 years · Master's: 1–2 years · PhD: 4–6 years",
      languageOfInstruction: "English",
      coursesUrl: "https://admissions.umich.edu/academics-majors/majors-degrees",
    },
    tuitionFees: {
      academicYear: "2025–2026 international / non-resident rates",
      currency: "USD",
      annualFeeSummary:
        "International UG non-resident tuition ~$60,946–$66,602+/year (total COA ~$80,000–$88,394+); Graduate ranges ~$35,000–$81,000+/year by school (MBA highest).",
      undergraduateTuition: "Lower-division ~$60,946–$63,900/yr; upper-division LSA/Engineering ~$64,000–$66,602+/yr (+ mandatory fees & intl fee).",
      postgraduateTuition: "Rackham MS Engineering/Science ~$55,000–$62,000/yr non-resident; Ross MBA ~$78,000–$82,000+/yr.",
      additionalCharges: "Mandatory US International Student Health Insurance (~$2,500–$3,200+/yr), $500/semester International Student Fee, books & housing.",
      tuitionUrl: "https://ro.umich.edu/tuition-residency/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Highly selective holistic review via Common App; SAT/ACT currently optional for undergraduate entry (confirm annual policy; high academic rigor & essays weigh heavily).",
      postgraduateEligibility:
        "4-year Bachelor's degree (or U-M recognized equivalent; 3-year Indian Bachelor's often needs 1-year PG Diploma/Master's for Rackham unless evaluated equivalent), strong GPA, SOP, CV, 3 LORs; GRE varies by department.",
      indianStudentsGuidance:
        "CBSE/ISC Class 12 top percentile scores across 5 subjects (typically 90%+ competitive) + strong extracurricular profile for UG; Indian B.Tech/BE/MSc for Rackham MS/PhD.",
      requiredSubjects: "Calculus & Sciences for College of Engineering and BBA quantitative readiness.",
      requiredDocuments: [
        "Common App (UG) or Rackham/Ross application (PG)",
        "Official transcripts and exam results",
        "English test score report",
        "Recommendations and essays/SOP",
      ],
      admissionsUrl: "https://admissions.umich.edu/apply/international-applicants",
    },
    englishRequirements: {
      ielts: "IELTS Academic 7.0 overall (min 6.5 each section for UG; Rackham PG varies ~6.5–7.0).",
      toefl: "TOEFL iBT 100+ (UG minimum 23 listening/reading, 21 speaking/writing; Rackham minimum typically 84–100+ by dept).",
      pte: "PTE Academic accepted in select UG/PG cases (~68+ benchmark; confirm per dept).",
      duolingo: "Duolingo English Test 130+ (UG accepted alongside IELTS/TOEFL; confirm graduate department rules).",
      acceptedAlternatives: "Exempt if all 4 years of prior high school or complete Bachelor's was completed at an exempted English-country institution (India generally requires proof).",
      englishUrl: "https://rackham.umich.edu/admissions/applying/tests/",
    },
    scholarships: {
      summary:
        "International undergraduates should assume full-pay capability (financial aid for non-US citizens is virtually nonexistent); graduate aid centers on PhD fellowships and GSI/GSRA roles.",
      awards: [
        {
          name: "Rackham PhD Fellowships & GSI/GSRA Appointments",
          eligibility: "Admitted doctoral students (and competitive MS students hired as Graduate Student Instructors/Research Assistants).",
          awardAmount: "Full tuition waiver + monthly stipend + GradCare health insurance",
          deadline: "December 1–15 departmental deadlines",
          url: "https://rackham.umich.edu/funding/",
        },
      ],
      scholarshipsUrl: "https://finaid.umich.edu",
    },
    accommodationAndLiving: {
      housingSummary: "18 University Residence Halls housing ~10,000 students (~97% of first-years live on campus), plus Northwood Graduate Apartments.",
      onCampusOptions: "Undergraduate dorms + dining plans (~$14,500–$16,500/yr); Northwood family/graduate apartments.",
      offCampusOptions: "Kerrytown, State Street, and North Campus private shared rentals ~$950–$1,700+/month.",
      estimatedMonthlyLiving: "$1,800–$2,500/month in Ann Arbor.",
      foodAndTransportNote: "Free U-M Blue Buses connect Central and North Campuses constantly; free local TheRide city bus passes with MCard; DTW Detroit Metro Airport ~30 min away.",
      accommodationUrl: "https://housing.umich.edu",
    },
    careerOpportunities: {
      careerServices: "University Career Center + dedicated Engineering Career Resource Center (ECRC) & Ross Career Development Office.",
      internshipsAndPlacements: "Deep Midwest & national recruiting across automotive/EV mobility (Ford, GM, Rivian), tech, Wall Street, and consulting.",
      industryConnections: "Mcity autonomous vehicle test facility + 650,000+ global Michigan alumni network.",
      graduateEmploymentNote: "Ross MBA and Engineering publish detailed annual employment snapshots; international F-1 work depends on CPT/OPT eligibility.",
      careersUrl: "https://careercenter.umich.edu",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS / U.S. News Global & National", rankOrStatus: "Top 25–35 globally; consistently Top 3–5 US Public Universities" },
      ],
      accreditations: ["Higher Learning Commission (HLC)", "ABET (Engineering)", "AACSB (Ross)"],
      degreeRecognition: "Flagship US public university qualification recognized worldwide.",
      rankingsUrl: "https://umich.edu/about/",
    },
    campusAndStudentLife: {
      facilities: ["Hatcher & Shapiro Libraries + Duderstadt Center (24/7 North Campus)", "Michigan Stadium ('The Big House') & Intramural Sports Buildings", "Kelsey Museum & Hill Auditorium"],
      clubsAndCommunity: "1,600+ student organizations including Indian American Student Association (IASA) & graduate cultural guilds.",
      internationalCommunity: "Hosts over 8,000 international students & scholars across Ann Arbor.",
      campusLifeUrl: "https://campusinvolvement.umich.edu",
    },
    studentSupport: {
      internationalOffice: "International Center supports F-1/J-1 documentation, orientation, tax clinics, and CPT/OPT workshops.",
      academicSupport: "Sweetland Center for Writing, Science Learning Center, and engineering advising.",
      wellbeingAndCounselling: "University Health Service (UHS) and CAPS (Counseling & Psychological Services).",
      supportUrl: "https://internationalcenter.umich.edu",
    },
    visaAndWork: {
      universityVisaSupport: "International Center issues I-20 / DS-2019 upon financial guarantee (~$80,000–$88,000+ UG; ~$75k–$95k+ PG).",
      universityComplianceUrl: "https://internationalcenter.umich.edu",
      visaNote: "F-1 rules, on-campus limits, and 12–36 month OPT/STEM OPT follow US federal immigration policy in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Submit Common App (UG) or Rackham/Ross portal application (PG) + fee ($75–$90).",
        "Upload official academic transcripts, recommendations, and English scores.",
        "Await admission decision; submit bank statement + Sponsor Affidavit for Form I-20.",
      ],
      applicationFee: "UG $75 · Rackham Grad international $90",
      intakes: ["Fall (late August/September — primary)"],
      deadlines: "UG Early Action: Nov 1 · Regular Decision: Feb 1 · Grad MS/PhD: typically Dec 1–Jan 15.",
      applicationPortalUrl: "https://admissions.umich.edu/apply",
    },
    advantagesAndConsiderations: {
      advantages: [
        "One of the broadest and highest-ranked public research portfolios in the US (Engineering + Ross Business + Information).",
        "Classic college town atmosphere in Ann Arbor with huge alumni network and strong Midwest/national recruiting.",
      ],
      considerations: [
        "Very expensive for international students (~$80k–$88k+ UG COA/year) with essentially no international undergraduate aid.",
        "Cold snowy Michigan winters from November through March.",
      ],
    },
    faqs: [
      {
        question: "Does University of Michigan offer scholarships for international undergraduate students?",
        answer:
          "Institutional financial aid for international undergraduates is virtually unavailable. Non-resident international students should plan to fund full out-of-state Cost of Attendance (~$80k–$88k/year).",
      },
      {
        question: "Are 3-year Indian Bachelor's degrees accepted for Rackham Graduate School?",
        answer:
          "Historically, Rackham generally required the equivalent of a 4-year US Bachelor's (e.g., B.Tech/BE or 3-year Bachelor's plus 1 year Master's), though certain evaluations apply — always confirm with Rackham Admissions before applying.",
      },
    ],
    sources: [
      { label: "University of Michigan Official Site", url: "https://umich.edu", category: "Institution" },
      { label: "U-M Registrar Tuition & Fees", url: "https://ro.umich.edu/tuition-residency/tuition-fees", category: "Fees" },
      { label: "U-M International Center", url: "https://internationalcenter.umich.edu", category: "Visa" },
      { label: "U-M Rackham English Requirements", url: "https://rackham.umich.edu/admissions/applying/tests/", category: "Admissions" },
    ],
  },

  "uoe": {
    id: "uoe",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "The University of Edinburgh",
      foundedYear: "1582 (chartered; opened 1583)",
      locationSummary: "Edinburgh, Scotland, United Kingdom",
      campusLocations: ["Central Area (George Square — Humanities, Informatics, Law)", "King's Buildings (Science & Engineering)", "Little France / BioQuarter (Medicine)"],
      institutionType: "Public ancient Scottish Russell Group university",
      historySummary:
        "One of Scotland's four ancient universities and a founding member of the Russell Group, globally renowned for AI & Informatics, Medicine, Humanities, Business, and Sustainable Energy.",
      officialPortalUrl: "https://www.ed.ac.uk",
    },
    coursesAndProgrammes: {
      summary: "Offers ~400 undergraduate honours degrees (4-year Scottish MA/BSc/BEng system) and 300+ taught Master's & PhD programmes across 3 colleges.",
      undergraduate: [
        "BSc / BEng / MInf Computer Science & Artificial Intelligence",
        "MA (Hons) Economics, Politics, International Relations & Architecture",
        "BEng Mechanical, Chemical, Electronics & Civil Engineering",
        "MA / BSc International Business & Finance",
      ],
      postgraduate: [
        "MSc Artificial Intelligence, Data Science, Cyber Security & Design Informatics (1 yr)",
        "MSc Finance, Business Analytics, International Business & MBA",
        "LLM Global Environment, Innovation & Medical Law",
      ],
      doctoral: ["PhD across Informatics, Engineering, Science, Medicine & Humanities (3–4 yrs)"],
      specializations: ["School of Informatics (largest AI/CS research hub in UK)", "Edinburgh Futures Institute", "Renewable Energy & BioQuarter Medicine"],
      durations: "Scottish Bachelor's: 4 years (MEng/MInf 5 years) · Taught Master's (PGT): 1 year · PhD: 3–4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.ed.ac.uk/studying",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 international (overseas) schedule",
      currency: "GBP",
      annualFeeSummary:
        "International UG fees typically £26,500–£37,500+/year (arts vs lab/clinical); 1-year PGT Master's typically £23,600–£42,000+ depending on school.",
      undergraduateTuition: "Classroom/Arts/Social Sciences ~£26,500–£29,500/yr; Informatics/Science/Engineering ~£34,800–£37,500+/yr (fixed or band-linked by entry year).",
      postgraduateTuition: "Humanities ~£23,600–£30,000; Business/Data/AI ~£33,000–£43,000+ total for 1-year MSc.",
      additionalCharges: "UK Immigration Health Surcharge (IHS £776/year) + Student Route visa fee paid alongside CAS.",
      tuitionUrl: "https://www.ed.ac.uk/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "UCAS application; competitive UK A-Level AAA–A*AA or IB 34–43+ equivalents plus required Mathematics for quantitative tracks.",
      postgraduateEligibility:
        "UK 2:1 honours equivalent Bachelor's degree in a relevant discipline (specific high-demand Informatics/Business MSc tracks apply stringent grade cutoffs).",
      indianStudentsGuidance:
        "CBSE / ISC Class 12 typically requires ~80–90%+ overall with 80–85%+ in required subjects (Math for CS/Eng/Econ). For PGT Master's, Edinburgh maps Indian institutions into Band A–C (~60%–70%+ depending on university tier).",
      requiredSubjects: "Mathematics (often CBSE/ISC 80%–85%+) essential for Informatics, Engineering, Economics & Finance.",
      requiredDocuments: [
        "UCAS form (UG) or EUCLID direct portal (PGT)",
        "Academic transcripts & final/predicted mark sheets",
        "Personal Statement & Academic Reference(s)",
        "English test score report + ATAS certificate for select engineering/physics PGT/PhDs",
      ],
      admissionsUrl: "https://www.ed.ac.uk/studying/international/country/asia/india",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall (min 5.5–6.0 per band) standard UG & Engineering; 7.0 overall (min 6.0) for Law, Business, Humanities.",
      toefl: "TOEFL iBT 92+ (min 20/section) or 100+ (min 20/section) for higher-band degrees.",
      pte: "PTE Academic 62–70 overall depending on school.",
      duolingo: "Not accepted for Student Route degree entry.",
      acceptedAlternatives: "CBSE/ISC Class 12 English (>=75–80% depending on degree) is accepted for selected UG/PG tracks when within validity rules; verify on Edinburgh's India page.",
      englishUrl: "https://www.ed.ac.uk/studying/international/english",
    },
    scholarships: {
      summary: "Mix of Edinburgh India-focused merit bursaries, doctoral studentships, and major UK government fellowships.",
      awards: [
        {
          name: "Edinburgh Global / India Merit Postgraduate Scholarship",
          eligibility: "Indian-domiciled applicants holding an offer for an eligible full-time PGT Master's programme.",
          awardAmount: "Typically £5,000–£10,000 tuition fee waiver (confirm exact annual round)",
          deadline: "Spring (usually March–May depending on School)",
          url: "https://www.ed.ac.uk/student-funding",
        },
        {
          name: "Chevening & Scotland's Saltire Scholarships",
          eligibility: "Indian citizens applying to 1-year UK/Scottish Master's programmes.",
          awardAmount: "Saltire: £8,000 tuition discount; Chevening: fully funded",
          deadline: "Chevening Nov; Saltire May",
          url: "https://www.scotland.org/study/saltire-scholarships",
        },
      ],
      scholarshipsUrl: "https://www.ed.ac.uk/student-funding",
    },
    accommodationAndLiving: {
      housingSummary: "Pollock Halls (catered) and self-catered flats near George Square and King's Buildings.",
      onCampusOptions: "First-year international undergraduates & timely PGT applicants guaranteed University accommodation by the July/August deadline (~£6,500–£11,500+/yr).",
      offCampusOptions: "Marchmont, Newington, and Leith shared tenement flats (~£750–£1,200+/month).",
      estimatedMonthlyLiving: "£1,150–£1,600/month in Edinburgh (aligned with UKVI non-London benchmark £1,136/mo minimum).",
      foodAndTransportNote: "Walkable compact city centre with 24/7 Lothian Buses connecting King's Buildings and Central Campus (~15–20 mins).",
      accommodationUrl: "https://www.accom.ed.ac.uk",
    },
    careerOpportunities: {
      careerServices: "Careers Service (MyCareerHub) supports students during study and up to 2 years post-graduation with fairs and CV workshops.",
      internshipsAndPlacements: "Employ.ed on Campus paid internships, Edinburgh Innovations startup incubator, and UK summer internships.",
      industryConnections: "Deep ties across UK fintech, AI/data startups, life sciences, and Scottish asset management.",
      graduateEmploymentNote: "Graduates qualify for the UK Graduate Route post-study work visa; confirm current UKVI visa duration rules on GOV.UK.",
      careersUrl: "https://www.ed.ac.uk/careers",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "Consistently Top 30–35 globally (and Top 5–6 in UK)" },
      ],
      accreditations: ["UK Privy Council degree-awarding powers", "Russell Group", "Triple-accredited Business School (AACSB, EQUIS, AMBA)"],
      degreeRecognition: "Ancient UK university degree recognized globally.",
      rankingsUrl: "https://www.ed.ac.uk/about/facts-and-figures",
    },
    campusAndStudentLife: {
      facilities: ["Main Library at George Square", "Informatics Forum & Bayes Centre", "Pleasance Sports Complex & Peffermill"],
      clubsAndCommunity: "Edinburgh University Students' Association (EUSA) hosts 300+ societies including Indian Society.",
      internationalCommunity: "Students from 150+ nations make up ~45% of the total student body.",
      campusLifeUrl: "https://www.ed.ac.uk/studying/student-life",
    },
    studentSupport: {
      internationalOffice: "Student Immigration Service provides CAS issuance, visa guidance, and arrival help.",
      academicSupport: "Institute for Academic Development (IAD), Personal/Cohort Lead tutors, and Disability & Learning Support.",
      wellbeingAndCounselling: "Student Counselling Service and on-campus Health Centre.",
      supportUrl: "https://www.ed.ac.uk/student-immigration",
    },
    visaAndWork: {
      universityVisaSupport: "Issues Confirmation of Acceptance for Studies (CAS) after deposit & unconditional offer verification.",
      universityComplianceUrl: "https://www.ed.ac.uk/student-immigration",
      visaNote: "UKVI Student Route financial proof (£1,136/mo outside London), IHS fees, 20 hr/wk work cap, and UK Graduate Route rules are tracked in the Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Apply via UCAS (UG) or EUCLID direct portal (PGT — note Informatics/Business use round deadlines).",
        "Upload transcripts, SOP, references & English proof.",
        "Pay PGT tuition deposit (where required) to trigger CAS issuance and apply for Student Visa.",
      ],
      applicationFee: "UCAS ~£28.50 · Select PGT Business/Informatics/Econ MSc ~£60 application fee",
      intakes: ["September (main UG & PGT entry)"],
      deadlines: "UCAS Equal Consideration: late Jan (Medicine Oct 15) · PGT rounds typically Nov–Apr (earlier better for India).",
      applicationPortalUrl: "https://www.ed.ac.uk/studying/international/applying",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Global Top 35 prestige, world-leading AI/Informatics, and 1-year UK Master's ROI.",
        "Accommodation guarantee for first-year international students meeting deadline.",
      ],
      considerations: [
        "UG degrees in Scotland take 4 years (longer than 3-year English degrees), raising 4-year tuition totals.",
        "High living/rent pressure in Edinburgh, especially during August Festival season.",
      ],
    },
    faqs: [
      {
        question: "Why is an undergraduate degree at the University of Edinburgh 4 years instead of 3?",
        answer:
          "Scotland's higher education system uses a 4-year Honours curriculum offering broader first-year subject exploration and a deeper final Honours year compared with 3-year degrees in England.",
      },
      {
        question: "Does Edinburgh accept CBSE/ISC Class 12 English instead of IELTS?",
        answer:
          "Yes, for several programmes CBSE/ISC Class 12 English with strong scores (~75–80%+) can satisfy language entry within validity limits — verify programme-specific exemptions on Edinburgh's India page.",
      },
    ],
    sources: [
      { label: "University of Edinburgh Official Site", url: "https://www.ed.ac.uk", category: "Institution" },
      { label: "Edinburgh India Entry Requirements", url: "https://www.ed.ac.uk/studying/international/country/asia/india", category: "Admissions" },
      { label: "Edinburgh Tuition Fees", url: "https://www.ed.ac.uk/tuition-fees", category: "Fees" },
      { label: "Edinburgh Student Immigration Service", url: "https://www.ed.ac.uk/student-immigration", category: "Visa" },
    ],
  },

  "uoft": {
    id: "uoft",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "University of Toronto",
      foundedYear: "1827 (non-sectarian charter 1850)",
      locationSummary: "Toronto & Mississauga (Greater Toronto Area), Ontario, Canada",
      campusLocations: [
        "St. George Campus (Downtown Toronto — 7 federated colleges + Engineering, Architecture, Rotman)",
        "University of Toronto Mississauga (UTM)",
        "University of Toronto Scarborough (UTSC — strong Co-Op programmes)",
      ],
      institutionType: "Public research university (U15 Canada)",
      historySummary:
        "Canada's largest and highest-ranked research university (~99,000 students), combining a historic St. George collegiate system with major Computer Science, Engineering, Rotman Commerce/MBA, and Life Sciences research centres.",
      officialPortalUrl: "https://www.utoronto.ca",
    },
    coursesAndProgrammes: {
      summary: "700+ undergraduate programmes and 200+ Master's/doctoral programmes across St. George, UTM, and UTSC.",
      undergraduate: [
        "HBSc Computer Science, Data Science, Actuarial Science & Life Sciences",
        "BASc Computer, Electrical, Mechanical, Engineering Science & Industrial Engineering",
        "BCom Rotman Commerce / BBA Management Co-op (UTSC)",
      ],
      postgraduate: [
        "MSc Applied Computing (MScAC), MSc Computer Science & Vector Institute AI tracks",
        "MEng / MASc Engineering",
        "Rotman MBA & Master of Financial Risk Management (MFRM)",
      ],
      doctoral: ["PhD across Arts & Science, Applied Science & Engineering, Medicine, and Management"],
      specializations: [
        "Machine Learning & Vector Institute AI Ecosystem",
        "PEY Co-op (12–16 month paid engineering/CS internship)",
        "Rotman Finance & Management",
        "Biomedical & Health Sciences",
      ],
      durations: "Bachelor's: 4 years (4–5 yrs with PEY/Co-op) · Master's: 1–2 years · PhD: 4–5 years",
      languageOfInstruction: "English",
      coursesUrl: "https://future.utoronto.ca/academics/undergraduate-programs",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 international fee schedule",
      currency: "CAD",
      annualFeeSummary:
        "International UG tuition ranges CAD $60,000–$67,000/yr (Arts/Science) up to ~$68,000–$75,000+/yr (Engineering, CS & Rotman Commerce); Graduate Master's vary CAD $30,000–$65,000+/yr.",
      undergraduateTuition: "Arts & Science ~$60,000–$64,000/yr; Applied Science & Engineering, CS & Rotman Commerce ~$66,000–$75,000+/yr (upper-year deregulated fees).",
      postgraduateTuition: "Research Master's (MASc/MSc funded) lower net cost; Professional MEng/MScAC ~$45,000–$65,000 total; Rotman MBA >CAD $130,000 total.",
      additionalCharges: "University Health Insurance Plan (UHIP ~$756+/yr) and incidental student society fees (~CAD $1,900–$2,400/yr).",
      tuitionUrl: "https://planningandbudget.utoronto.ca/tuition-fee-lookup-tool/",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "OUAC application; top high-school grades plus Supplemental Profiles (Engineering Online Student Profile / Rotman video/written assessment / CS supplementary).",
      postgraduateEligibility:
        "Recognised Bachelor's degree (4-year Honours or Indian B.Tech/BE; 3-year degrees often require a Master's for SGS entry unless specifically accepted), B+/A- final-year average, SOP, CV, 2–3 LORs.",
      indianStudentsGuidance:
        "CBSE/ISC Class 12 (five academic subjects incl. Calculus/Math, Physics, Chemistry for Engineering; Calculus for CS/Rotman) with Class 10 official results + predicted/final Class 12 grades (~85–95%+ typical competitiveness). SAT/ACT optional.",
      requiredSubjects: "Calculus & Vectors, English, Chemistry & Physics for Engineering; Calculus & English for CS & Rotman.",
      requiredDocuments: [
        "OUAC 105 / International portal (UG) or School of Graduate Studies portal (PG)",
        "Official Class 10 & 12 transcripts or university mark sheets",
        "English test proof (IELTS/TOEFL/PTE)",
        "Supplemental video/essays (for Eng, CS, Rotman)",
      ],
      admissionsUrl: "https://future.utoronto.ca/apply/requirements/international-high-school-secondary/india/",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall with no band below 6.0 (some Grad departments require 7.0).",
      toefl: "TOEFL iBT 89+ (min 22 Writing & Speaking for UG; Grad typically 93+ min 22 W/S).",
      pte: "PTE Academic 65 overall (no part below 60) for UG.",
      duolingo: "Accepted conditionally for select UG verification in recent cycles — confirm current year on future.utoronto.ca.",
      acceptedAlternatives: "4 years full-time study in an English-language school inside exempt countries (CBSE/ISC in India still generally requires IELTS/TOEFL/PTE).",
      englishUrl: "https://future.utoronto.ca/apply/english-language-requirements/",
    },
    scholarships: {
      summary:
        "Combines prestigious full-ride nomination awards (Lester B. Pearson) with automatic entrance awards and funded PhD/MASc research fellowships.",
      awards: [
        {
          name: "Lester B. Pearson International Scholarship",
          eligibility: "High-school seniors nominated by their school (one nominee per school) demonstrating exceptional academics and leadership.",
          awardAmount: "Full 4-year tuition, books, incidental fees & full residence support",
          deadline: "School nomination usually Oct; U of T app ~Oct/Nov; Pearson app Nov",
          url: "https://future.utoronto.ca/pearson/",
        },
        {
          name: "University of Toronto Scholars & International Scholar Awards",
          eligibility: "Automatically considered upon UG admission to St. George, UTM, or UTSC.",
          awardAmount: "CAD $10,000–$100,000+ across 4 years (automatic merit tiers)",
          deadline: "Automatic with early UG application",
          url: "https://future.utoronto.ca/finances/awards/admission-awards/",
        },
      ],
      scholarshipsUrl: "https://future.utoronto.ca/finances/awards/",
    },
    accommodationAndLiving: {
      housingSummary: "St. George collegiate residences (Innis, New, Trinity, UC, Victoria, Woodsworth, Chestnut), plus UTM & UTSC halls.",
      onCampusOptions: "First-year residence guaranteed if you confirm interest on StarRez by March 31 (~CAD $14,000–$24,000+/yr with meal plan).",
      offCampusOptions: "Downtown Annex, Spadina, Mississauga, or Scarborough shared flats typically CAD $1,200–$2,100+/month.",
      estimatedMonthlyLiving: "CAD $1,900–$2,700+/month in Greater Toronto.",
      foodAndTransportNote: "TTC subway and streetcars run directly through St. George Campus; GO Transit connects Mississauga & Scarborough.",
      accommodationUrl: "https://studentlife.utoronto.ca/department/housing-services/",
    },
    careerOpportunities: {
      careerServices: "Career Exploration & Education + Engineering Career Centre (PEY Co-op) + UTSC Arts & Science Co-op.",
      internshipsAndPlacements: "Professional Experience Year (PEY Co-op) places Engineering/CS students in paid 12–16 month Canadian industry internships.",
      industryConnections: "Deep Toronto-Waterloo tech corridor, Bay Street banking, Vector AI Institute, and MaRS Discovery District.",
      graduateEmploymentNote: "Eligible graduates apply for Canada's Post-Graduation Work Permit (PGWP); confirm current IRCC PGWP language & field-of-study rules.",
      careersUrl: "https://studentlife.utoronto.ca/department/career-exploration-education/",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS / THE / U.S. News Global", rankOrStatus: "#1 in Canada; consistently ranked Top 20–30 globally across major rankings" },
      ],
      accreditations: ["Ontario Ministry of Colleges and Universities", "CEAB (Engineering)", "AACSB (Rotman)"],
      degreeRecognition: "Flagship Canadian public degree recognized worldwide.",
      rankingsUrl: "https://www.utoronto.ca/about-u-of-t/quick-facts",
    },
    campusAndStudentLife: {
      facilities: ["Robarts Library (Canada's largest academic library)", "Myhal Centre & Bahen Centre", "Goldring Centre & Varsity Stadium"],
      clubsAndCommunity: "1,000+ student clubs across 3 campuses plus college societies and Indian Student Associations.",
      internationalCommunity: "Over 29,000 international students (~28% of student population) from 160+ countries.",
      campusLifeUrl: "https://studentlife.utoronto.ca",
    },
    studentSupport: {
      internationalOffice: "Centre for International Experience (CIE) delivers immigration advising, UHIP health plan enrollment, and arrival transition.",
      academicSupport: "College Writing Centres, Math Aid Centres, and Accessibility Services.",
      wellbeingAndCounselling: "Health & Wellness Centre and MySSP 24/7 multilingual counselling.",
      supportUrl: "https://studentlife.utoronto.ca/department/centre-for-international-experience/",
    },
    visaAndWork: {
      universityVisaSupport: "Provides Provincial Attestation Letter (PAL) allocation steps (for eligible UG/non-exempt cohorts) & LOA for Canadian Study Permits.",
      universityComplianceUrl: "https://studentlife.utoronto.ca/wp-content/uploads/Immigration_Guide.pdf",
      visaNote: "Canadian Study Permit rules, IRCC GIC thresholds, 24 hr/wk off-campus work policy, and PGWP eligibility are tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply via OUAC (International) for St. George / UTM / UTSC UG, or SGS portal for Graduate.",
        "Complete Engineering / CS / Rotman supplementary profiles and upload CBSE/university transcripts.",
        "Declare Residence Guarantee before March 31 (UG) and secure LOA/PAL for Study Permit.",
      ],
      applicationFee: "UG OUAC base + U of T fee ~CAD $180–$270 total · Graduate ~CAD $125–$130 (Rotman MBA higher)",
      intakes: ["September (Fall — primary UG & PG)"],
      deadlines: "UG early recommended Nov 7 (final Jan 15) · Pearson deadline Oct–Nov · Graduate Dec–Feb.",
      applicationPortalUrl: "https://future.utoronto.ca/apply/",
    },
    advantagesAndConsiderations: {
      advantages: [
        "#1 Canadian research university with world-leading Computer Science/AI, Rotman Finance, and 12–16 month paid PEY Co-op.",
        "Three distinct campuses (downtown St. George, suburban UTM, co-op heavy UTSC).",
      ],
      considerations: [
        "High international tuition (CAD $60k–$75k+/yr) and high Toronto rent.",
        "First-year POSt / major progression requirements in select Arts & Science tracks require strong Grade/GPA maintenance.",
      ],
    },
    faqs: [
      {
        question: "How does the Lester B. Pearson Scholarship work for Indian Class 12 students?",
        answer:
          "Your high school must first nominate you (typically by October) before you apply to U of T and submit your Pearson scholarship application in November. It covers full 4-year tuition, books, and residence.",
      },
      {
        question: "Do Indian CBSE/ISC students need IELTS for U of T?",
        answer:
          "Generally yes. Study at a high school in India (even English-medium CBSE/ISC) typically requires IELTS 6.5 (min 6.0 each band), TOEFL 89+, or PTE 65 unless you qualify under U of T's specific exempt-country schooling rules.",
      },
    ],
    sources: [
      { label: "University of Toronto Official Site", url: "https://www.utoronto.ca", category: "Institution" },
      { label: "U of T Future Students (India Requirements)", url: "https://future.utoronto.ca/apply/requirements/international-high-school-secondary/india/", category: "Admissions" },
      { label: "U of T Tuition & Fee Schedule", url: "https://planningandbudget.utoronto.ca/tuition-fee-lookup-tool/", category: "Fees" },
      { label: "U of T Centre for International Experience", url: "https://studentlife.utoronto.ca/department/centre-for-international-experience/", category: "Visa" },
    ],
  },

  "unsw": {
    id: "unsw",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "UNSW Sydney (University of New South Wales)",
      foundedYear: "1949",
      locationSummary: "Kensington, Sydney (New South Wales), Australia",
      campusLocations: ["Kensington Main Campus (~7 km from Sydney CBD)", "Paddington Art & Design Campus", "UNSW Canberra (ADFA)"],
      institutionType: "Public Group of Eight research university",
      historySummary:
        "Founded in 1949 with a strong technological and professional mandate, UNSW Sydney is a top-20 global university (QS) known for Engineering, Solar Photovoltaics, Commerce (UNSW Business School), Law, and Design.",
      officialPortalUrl: "https://www.unsw.edu.au",
    },
    coursesAndProgrammes: {
      summary: "Runs a 3-Term academic calendar (UNSW3+: Feb, May/Jun, Sep intakes) with 300+ undergraduate, dual-degree, and postgraduate programmes.",
      undergraduate: [
        "BEng (Hons) Aerospace, Civil, Electrical, Mechanical, Mining, Photovoltaics & Renewable Energy, Software",
        "BCom / BSc Computer Science & Actuarial Studies",
        "BDesign / BArch Studies & LLB Double Degrees",
      ],
      postgraduate: [
        "Master of Information Technology (MIT) & Master of Data Science (2 yrs)",
        "Master of Engineering Science & MCom / MBA (AGSM)",
        "Master of Public Health & Master of Architecture",
      ],
      doctoral: ["PhD & MPhil research programmes supported by UNSW RTP / Scientia scholarships"],
      specializations: ["Solar Photovoltaics & Clean Energy", "Quantum Computing & Cybersecurity", "Actuarial Science & Finance", "Built Environment"],
      durations: "Bachelor's: 3 years (Arts/Sci/Com) or 4 years (Engineering Hons) · Master's: 1.5–2 years · PhD: 3–4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.handbook.unsw.edu.au",
    },
    tuitionFees: {
      academicYear: "2025–2026 international indicative tuition",
      currency: "AUD",
      annualFeeSummary:
        "International tuition typically ranges AUD $48,000–$61,500+/year (48 UOC standard load), subject to annual indexation.",
      undergraduateTuition: "Business, Law & Arts/Sci ~AUD $48,000–$56,000/yr; Engineering & Computing ~AUD $56,000–$61,500+/yr; Medicine higher.",
      postgraduateTuition: "MCom / MIT / MEngSci typically ~AUD $47,000–$58,000+/yr (AGSM MBA ~AUD $85,000–$95,000+ total).",
      additionalCharges: "Mandatory Overseas Student Health Cover (OSHC) for Student Visa duration, SSAF Student Services fee (~AUD $350+/yr), and books.",
      tuitionUrl: "https://www.unsw.edu.au/study/managing-your-study/fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Direct admission on ATAR equivalents (e.g., CBSE/ISC best 4/5 academic subjects or IB/A-Levels) plus required Maths/Science prerequisites.",
      postgraduateEligibility:
        "Recognised 3- or 4-year Bachelor's degree in an aligned field meeting UNSW WAM equivalent (typically ~65–70%+ depending on Indian university tier and degree).",
      indianStudentsGuidance:
        "UNSW publishes clear India Board conversions (CBSE All-India Senior School Certificate best-4 aggregate typically ~13–17 points / ~80–90%+ for Eng/Com; ISC & State Boards accepted). Direct 3-year Indian Bachelor's accepted for most 2-year MIT/MCom degrees.",
      requiredSubjects: "Mathematics (Advanced/Calculus level) required for Engineering, CS, Actuarial, and Commerce tracks.",
      requiredDocuments: [
        "UNSW Apply Online submission",
        "Certified Class 10 & 12 or Bachelor's mark sheets & degree certificates",
        "English test score OR CBSE/ISC Class 12 English mark sheet",
        "Passport bio-data page",
      ],
      admissionsUrl: "https://www.unsw.edu.au/study/how-to-apply/international",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall (min 6.0 each band) for standard UG/PG; 7.0 overall for Business/Law/Med.",
      toefl: "TOEFL iBT 90+ (min 23 Writing, 22 others) for 6.5 equivalent; 94+ for Business/Law.",
      pte: "PTE Academic 64 overall (min 54 each subtest) for 6.5 equivalent.",
      duolingo: "Not accepted by UNSW for direct degree admission.",
      acceptedAlternatives:
        "CBSE & ISC Class 12 English Core marks (typically >=75–85%+ within validity period) accepted for English waiver on many degrees; IELTS One Skill Retake also accepted.",
      englishUrl: "https://www.unsw.edu.au/study/how-to-apply/english-language-requirements",
    },
    scholarships: {
      summary: "Substantial partial and full-tuition merit scholarships automatically or competitively available for Indian & international students.",
      awards: [
        {
          name: "UNSW International Student Award (India)",
          eligibility: "Automatic / eligible high-achieving citizens of India (and select nations) commencing full-time UG or PG coursework.",
          awardAmount: "20% tuition fee reduction every year for standard degree duration",
          deadline: "Assessed automatically or per scholarship round",
          url: "https://www.scholarships.unsw.edu.au",
        },
        {
          name: "International Scientia Coursework & Global University Awards",
          eligibility: "Competitive merit scholarships requiring personal statement & academic excellence.",
          awardAmount: "Scientia: Full tuition or AUD $20,000/yr · Global Award: AUD $10,000 (1st year)",
          deadline: "Term 1, Term 2, Term 3 closing dates (~Nov, Mar, Jul)",
          url: "https://www.scholarships.unsw.edu.au",
        },
      ],
      scholarshipsUrl: "https://www.scholarships.unsw.edu.au",
    },
    accommodationAndLiving: {
      housingSummary: "Catered/self-catered campus Colleges (e.g., Kensington Colleges, Colombo House, International House) plus Kingsford/Randwick off-campus rentals.",
      onCampusOptions: "UNSW Residential Communities ~AUD $350–$650+/week depending on room and catering.",
      offCampusOptions: "Coogee, Randwick, Kingsford, and Kensington shared apartments ~AUD $320–$500+/week.",
      estimatedMonthlyLiving: "AUD $2,500–$3,200+/month in Sydney (Home Affairs proof threshold is AUD $29,710/yr min living).",
      foodAndTransportNote: "L2 & L3 Light Rail stops directly at Anzac Parade & High Street gates (~20 minutes from Sydney CBD and near Coogee Beach).",
      accommodationUrl: "https://www.unsw.edu.au/life-at-unsw/accommodation",
    },
    careerOpportunities: {
      careerServices: "UNSW Employability offers Professional Development Programs (PDP), resume checks, and STEM/Business career fairs.",
      internshipsAndPlacements: "BEng includes mandatory 60 days industrial training; Business/MIT offer credit-bearing Co-op/Practicum options.",
      industryConnections: "Consistently ranked among top employers-choice universities in Australia (AFR/QS Employer Reputation top 30 globally).",
      graduateEmploymentNote: "Graduates may apply for Australia's Temporary Graduate Visa (Subclass 485); note new 2024/2025 age limits and regional/degree durations.",
      careersUrl: "https://www.unsw.edu.au/employability",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "Top 20 globally (#19–#20 range in 2025/2026 cycles; verify exact edition)" },
      ],
      accreditations: ["TEQSA", "Engineers Australia (Washington Accord)", "AACSB & EQUIS (UNSW Business / AGSM)"],
      degreeRecognition: "Group of Eight Australian public degree recognized worldwide.",
      rankingsUrl: "https://www.unsw.edu.au/about-us/our-story/our-reputation",
    },
    campusAndStudentLife: {
      facilities: ["Main Library & Law Library", "UNSW Founders startup labs & Michael Crouch Innovation Centre", "UNSW Fitness & Aquatic Centre (50m pool)"],
      clubsAndCommunity: "Arc @ UNSW runs 300+ clubs including UNSW Indian Society (IndiSoc), robotics, and solar car (Sunswift).",
      internationalCommunity: "Large, diverse global student cohort with strong Indian alumni presence across Sydney.",
      campusLifeUrl: "https://www.arc.unsw.edu.au",
    },
    studentSupport: {
      internationalOffice: "Nucleus Student Hub handles visa/CoE queries, orientation, and peer mentoring.",
      academicSupport: "Academic Skills workshops, Smarthinking support, and Equitable Learning Services.",
      wellbeingAndCounselling: "UNSW Psychology & Wellness + free Airport Arrival Reception.",
      supportUrl: "https://www.student.unsw.edu.au/support",
    },
    visaAndWork: {
      universityVisaSupport: "Issues Confirmation of Enrolment (CoE) upon offer acceptance, deposit, and OSHC payment for Subclass 500 visa.",
      universityComplianceUrl: "https://www.student.unsw.edu.au/visa",
      visaNote: "Australia Subclass 500 financial capacity (AUD $29,710/yr living), 48 hrs/fortnight work limit, and Subclass 485 Post-Study Work rules are maintained in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Check Term 1 (Feb), Term 2 (May/Jun), or Term 3 (Sep) intake and minimum India cutoffs.",
        "Apply online via UNSW Apply Online (or UAC for eligible domestic/cert cohorts) with AUD $125–$150 fee (waiver campaigns sometimes run).",
        "Accept offer, arrange OSHC & initial tuition deposit to receive eCoE for Subclass 500.",
      ],
      applicationFee: "AUD $125–$150 standard online application fee (verify fee waiver codes)",
      intakes: ["Term 1 (February)", "Term 2 (May / June)", "Term 3 (September — UNSW3+)"],
      deadlines: "Rolling intakes — apply 4–6 months ahead of Term 1/2/3 to allow Subclass 500 visa processing.",
      applicationPortalUrl: "https://applyonline.unsw.edu.au",
    },
    advantagesAndConsiderations: {
      advantages: [
        "QS Top 20 global university with exceptional Engineering, CS, and Business employer reputation.",
        "Three flexible intakes (Feb/Jun/Sep) and generous 20% UNSW International Student Award eligibility for India.",
        "CBSE/ISC Class 12 English marks eligible for IELTS waiver on many programmes.",
      ],
      considerations: [
        "High Sydney cost of living + strict Australian Subclass 500 funds and Genuine Student (GS) scrutiny.",
        "Fast-paced 10-week trimester terms (UNSW3+) require disciplined time management.",
      ],
    },
    faqs: [
      {
        question: "Do Indian CBSE/ISC students need IELTS for UNSW Sydney?",
        answer:
          "Many UNSW degrees waive IELTS/PTE/TOEFL if you score strong English marks (typically 75–85%+) in CBSE or ISC Class 12 within the validity window. Confirm exact programme rules before applying.",
      },
      {
        question: "What scholarships can Indian students receive at UNSW?",
        answer:
          "Eligible Indian students may receive the 20% annual UNSW International Student Award or apply competitively for the International Scientia Scholarship (full or AUD $20k/yr).",
      },
    ],
    sources: [
      { label: "UNSW Sydney Official Site", url: "https://www.unsw.edu.au", category: "Institution" },
      { label: "UNSW Tuition Fees & Cost", url: "https://www.unsw.edu.au/study/managing-your-study/fees", category: "Fees" },
      { label: "UNSW Scholarships Portal", url: "https://www.scholarships.unsw.edu.au", category: "Scholarships" },
      { label: "UNSW English Requirements", url: "https://www.unsw.edu.au/study/how-to-apply/english-language-requirements", category: "Admissions" },
    ],
  },
};
