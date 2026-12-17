import type { UniversityDetailedProfile } from "../studyAbroad";

export const PROFILES_MALAYSIA: Record<string, UniversityDetailedProfile> = {
  "apu": {
    id: "apu",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Asia Pacific University of Technology & Innovation (APU)",
      foundedYear: "1993 (originally APIIT; full university status in 2012)",
      locationSummary: "Bukit Jalil, Kuala Lumpur (inside Technology Park Malaysia / MRANTI Park), Malaysia",
      campusLocations: ["Bukit Jalil Flagship Campus (Technology Park Malaysia, Kuala Lumpur)"],
      institutionType: "Private technological university",
      historySummary:
        "Founded in 1993 as APIIT and upgraded to APU in 2012, APU is one of Malaysia's premier private technology, cybersecurity, AI, and digital business universities, housing dual-degree partnerships with De Montfort University (UK).",
      officialPortalUrl: "https://www.apu.edu.my",
    },
    coursesAndProgrammes: {
      summary: "Specialist technology & business curriculum offering Foundation, Diploma, Honours Bachelor's (many with optional DMU UK dual award), Master's, and PhD degrees.",
      undergraduate: [
        "BSc (Hons) Computer Science (AI, Data Analytics, Cyber Security & Digital Forensics)",
        "BSc (Hons) Software Engineering, Information Technology & Interactive Media/VR",
        "BEng (Hons) Mechatronic, Electrical & Electronic, Computer & Telecommunication Engineering",
        "BA (Hons) Accounting & Finance (with FinTech) / International Business Management / Actuarial Studies",
      ],
      postgraduate: [
        "MSc Data Science & Business Analytics, Cyber Security, Software Engineering & Artificial Intelligence",
        "MBA / MBA Euro-Asia Business / Master of Technology Management",
      ],
      doctoral: ["PhD in Computing, Technology, Engineering, and Management"],
      specializations: ["Cybersecurity & Ethical Hacking SOC Lab", "Data Science & AI", "Optional UK Dual Degree (De Montfort University)"],
      durations: "Foundation: 1 year · Bachelor's: 3 years (4 yrs BEng) · Master's: 1–1.5 years · PhD: 3+ years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.apu.edu.my/our-courses",
    },
    tuitionFees: {
      academicYear: "2025–2026 international fee schedule",
      currency: "MYR",
      annualFeeSummary:
        "Foundation ~RM 28,500–31,000; International Bachelor's ~RM 33,000–45,000+/yr (~RM 95,000–130,000+ total 3-yr UG incl. annual international packages); Master's ~RM 35,000–48,000+ total.",
      undergraduateTuition: "Typically ~RM 33,000–45,000/yr depending on IT/Computing vs Engineering faculty (+ optional DMU UK dual-degree fee).",
      postgraduateTuition: "MSc/MBA total programme tuition ~RM 35,000–48,000+.",
      additionalCharges: "6% Malaysian Service Tax (SST) applies to non-Malaysian private ed fees (Jul 2025 onward); EMGS student pass/visa fee (~RM 3,000–3,500+) & refundable library/facility deposits apply.",
      tuitionUrl: "https://www.apu.edu.my/international-students",
    },
    admissionRequirements: {
      undergraduateEligibility: "Recognised 12-year schooling (CBSE/ISC Class 12 with min ~55–65%+ incl. Credit in Math for Computing/Engineering) OR APU Foundation.",
      postgraduateEligibility: "Recognised Bachelor's degree in related field (min CGPA ~2.50/4.00 or 55–60%+; lower GPA may require work experience).",
      indianStudentsGuidance: "CBSE/ISC Class 12 accepted directly into Year 1; Class 10/11 students can join APU 1-year Foundation before moving to Year 1 degree.",
      requiredSubjects: "Mathematics mandatory for Computer Science, Actuarial Science & Engineering; Physics/Chemistry for BEng.",
      requiredDocuments: [
        "Certified school/Bachelor's mark sheets",
        "Passport (all pages, valid >=18 months)",
        "English test score",
        "Health declaration for EMGS Student Pass",
      ],
      admissionsUrl: "https://www.apu.edu.my/apply-online",
    },
    englishRequirements: {
      ielts: "IELTS Academic 5.0–6.0 overall depending on Foundation (5.0) vs UG IT/Engineering (5.5–6.0) vs Postgraduate (6.0).",
      toefl: "TOEFL iBT equivalent (~42–79+ by track).",
      pte: "PTE Academic / Linguaskill / MUET accepted per MQA schedule.",
      duolingo: "Confirm active cycle — APU runs its own APLC Intensive English Placement for applicants below band.",
      acceptedAlternatives: "APU English Placement Test / APLC English classes prior to degree start.",
      englishUrl: "https://www.apu.edu.my/admissions/english-requirements",
    },
    scholarships: {
      summary: "Offers merit-based international tuition fee waivers on pre-university and undergraduate grades.",
      awards: [
        {
          name: "APU International Merit Scholarships",
          eligibility: "Strong CBSE/ISC Class 12, A-Level, or Foundation academic percentages evaluated at admission.",
          awardAmount: "15%–50% tuition fee waiver (confirm active quota per intake)",
          deadline: "Intake-aligned",
          url: "https://www.apu.edu.my/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.apu.edu.my/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "APU On-Campus Residence (integrated at Bukit Jalil campus) + nearby Satellite Campus Residences (Fortune Park, Endah Promenade, Covillea).",
      onCampusOptions: "APU On-Campus Residence (~RM 1,000–1,850+/month twin/single AC suites with 24/7 security & gym/pool access).",
      offCampusOptions: "Satellite condos in Bukit Jalil / Sri Petaling (~RM 650–1,350+/month).",
      estimatedMonthlyLiving: "RM 1,900–2,900/month in Kuala Lumpur.",
      foodAndTransportNote: "Dedicated APU shuttle buses connect Bukit Jalil LRT station directly to campus (~5–10 mins).",
      accommodationUrl: "https://www.apu.edu.my/campus-life/accommodation",
    },
    careerOpportunities: {
      careerServices: "APLink Career Centre coordinates mandatory 16-week industrial internships and Malaysia's Premier Digital Tech Institution employer drives.",
      internshipsAndPlacements: "Built-in internships inside Malaysian & multinational tech, banking, and cybersecurity hubs.",
      industryConnections: "Cisco, Microsoft, AWS, SAS, and CyberSecurity Malaysia partner labs on campus.",
      graduateEmploymentNote: "APU publishes strong domestic graduate employability stats; remember Malaysia has strict post-study work sponsorship requirements for foreign nationals.",
      careersUrl: "https://www.apu.edu.my/career-services",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings / MDEC", rankOrStatus: "QS Ranked (~Top 600 globally); Premier Digital Tech University (MDEC) & SETARA Tier 5" },
      ],
      accreditations: ["MQA Malaysia", "BEM / Washington Accord for BEng", "De Montfort University (UK) Dual Degree partner"],
      degreeRecognition: "Recognised by MOHE/MQA with optional UK dual award parchment.",
      rankingsUrl: "https://www.apu.edu.my/about-apu/awards-achievements",
    },
    campusAndStudentLife: {
      facilities: ["Award-winning Bukit Jalil Tech Campus (Cyber Security SOC, XR Studio, FinTech Lab)", "On-campus Residences & Cafeterias", "Indoor sports hall"],
      clubsAndCommunity: "100+ tech & cultural clubs including Indian Cultural Society, Cybersecurity Club & Robotics.",
      internationalCommunity: "One of Malaysia's highest international concentrations (>130 countries represented).",
      campusLifeUrl: "https://www.apu.edu.my/campus-life",
    },
    studentSupport: {
      internationalOffice: "International Student Services handles EMGS visa filings, KLIA airport pickup, and orientation.",
      academicSupport: "Mentoring, Maths support, and APLC English center.",
      wellbeingAndCounselling: "Student Counselling & Wellness Centre.",
      supportUrl: "https://www.apu.edu.my/international-students",
    },
    visaAndWork: {
      universityVisaSupport: "Submits EMGS Visa Approval Letter (VAL) and manages Student Pass annual renewals.",
      universityComplianceUrl: "https://visa.educationmalaysia.gov.my",
      visaNote: "EMGS VAL processing, 6% private ed tax, semester-break part-time rules, and Malaysia post-study rules are shown in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply online via apply.apu.edu.my with transcripts, passport & English score.",
        "Pay initial registration/EMGS fee once Conditional/Full Offer arrives.",
        "Obtain EMGS VAL + eVisa prior to travel to Kuala Lumpur.",
      ],
      applicationFee: "Initial international application & EMGS processing package applies (~RM 2,800–3,500+ visa/admin)",
      intakes: ["March", "May / June", "July / August", "September", "November (multiple intakes across Foundation/UG/PG)"],
      deadlines: "Submit 8–10 weeks before intake cutoff to allow EMGS VAL issuance.",
      applicationPortalUrl: "https://www.apu.edu.my/apply-online",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Focused IT, AI, Cybersecurity & Engineering ecosystem with optional De Montfort UK dual-degree parchment.",
        "Multiple annual intakes (5+ entry windows) and integrated modern on-campus Bukit Jalil residences.",
      ],
      considerations: [
        "Private tuition (+6% Malaysian SST tax for non-Malaysians) is higher than Malaysian public universities like UTM or UM.",
        "No automatic multi-year open post-study work visa in Malaysia.",
      ],
    },
    faqs: [
      {
        question: "What is the De Montfort University UK dual degree option at APU?",
        answer:
          "Eligible APU undergraduates and postgraduates can opt into a dual-award validation scheme where graduates receive certificates from both APU (Malaysia) and De Montfort University (UK) alongside additional UK validation fees.",
      },
      {
        question: "How many intakes does APU run each year?",
        answer:
          "APU operates flexible staggered intakes across the year (typically March, May, July, September, and November depending on Foundation, UG, or Master's level).",
      },
    ],
    sources: [
      { label: "APU Malaysia Official Site", url: "https://www.apu.edu.my", category: "Institution" },
      { label: "APU International Admissions", url: "https://www.apu.edu.my/international-students", category: "Admissions" },
      { label: "APU On-Campus Accommodation", url: "https://www.apu.edu.my/campus-life/accommodation", category: "Housing" },
      { label: "EMGS Malaysia Visa Portal", url: "https://visa.educationmalaysia.gov.my", category: "Visa" },
    ],
  },

  "monash-my": {
    id: "monash-my",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Monash University Malaysia",
      foundedYear: "1998",
      locationSummary: "Bandar Sunway (Subang Jaya, Greater Kuala Lumpur), Malaysia (plus Johor Bahru Clinical School)",
      campusLocations: ["Bandar Sunway Campus (Selangor, Greater KL)", "Clinical School Johor Bahru"],
      institutionType: "International branch campus (Australian Group of Eight university)",
      historySummary:
        "Established in 1998 as Malaysia's first foreign university branch campus, Monash University Malaysia awards identical Monash University (Australia) degrees at ~40–50% of Melbourne's tuition & living cost, with campus transfer options to Australia.",
      officialPortalUrl: "https://www.monash.edu.my",
    },
    coursesAndProgrammes: {
      summary: "Offers full Monash University (Australia) Foundation (MUFY via Sunway), Honours Bachelor's, Master's, and PhD degrees across 7 schools.",
      undergraduate: [
        "BEng (Hons) Chemical, Civil, Electrical & Computer Systems, Mechanical, Robotics & Mechatronics, Software Engineering",
        "Bachelor of Computer Science / Bachelor of Computer Science in Data Science",
        "Bachelor of Business & Commerce / Bachelor of Digital Business",
        "Bachelor of Medical Science & Doctor of Medicine (MD) / Bachelor of Pharmacy (Hons) / BSc Biotechnology",
      ],
      postgraduate: [
        "Master of Artificial Intelligence, Master of Data Science & Master of Business Information Systems",
        "Master of International Business & Master of Applied Engineering",
      ],
      doctoral: ["PhD & MPhil research programmes awarding Monash Australia doctoral degrees"],
      specializations: ["Inter-campus Transfer to Monash Clayton (Melbourne, Australia)", "Tropical Medicine & Pharmacy", "AI & Engineering"],
      durations: "Bachelor's: 3 years (Business/CS/Sci) or 4 years (Engineering/Pharmacy) · MD: 5 years · Master's: 1.5–2 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.monash.edu.my/study/undergraduate-and-postgraduate-courses",
    },
    tuitionFees: {
      academicYear: "2025–2026 international Malaysian campus schedule",
      currency: "MYR",
      annualFeeSummary:
        "Substantial savings vs Australia: International UG Business/IT/Science ~RM 44,000–52,000/yr; Engineering/Pharmacy ~RM 53,000–62,000/yr; Medicine (MD) ~RM 135,000+/yr. Master's ~RM 45,000–65,000 total.",
      undergraduateTuition: "Business & Commerce / CS ~RM 44,500–51,000/yr; BEng (Hons) ~RM 54,000–59,000/yr; Medicine higher.",
      postgraduateTuition: "Coursework Master's (AI/Data Science/Business) ~RM 48,000–68,000+ total programme cost.",
      additionalCharges: "6% Malaysian SST tax for non-Malaysians applies (verify branch-campus invoice breakdown), EMGS Student Pass fee, and Sunway residential fees.",
      tuitionUrl: "https://www.monash.edu.my/student-services/fees/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility: "A-Levels, IB Diploma, MUFY (Monash University Foundation Year), CBSE/ISC Class 12 (high academic cutoff matching Monash Australia standards, typically ~75–85%+ overall).",
      postgraduateEligibility: "Recognised Bachelor's degree in aligned area with minimum CGPA ~2.75–3.0/4.0 (~60–65%+ Indian First Class depending on track).",
      indianStudentsGuidance: "CBSE/ISC Class 12 accepted directly for UG (typically 75–85%+ across best 4 academic subjects + Math/Science prerequisites). Medicine (MD) requires ISAT/interview & high grades.",
      requiredSubjects: "Mathematics + Physics/Chemistry required for Engineering; Mathematics for CS & Commerce.",
      requiredDocuments: [
        "Official academic transcripts & certificates",
        "Passport & English proficiency certificate",
        "ISAT / MMI interview (Medicine/Pharmacy)",
        "EMGS medical clearance documents",
      ],
      admissionsUrl: "https://www.monash.edu.my/study/entry-requirements",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall with no individual band below 6.0 (strict Monash Australia standard!).",
      toefl: "TOEFL iBT 79 overall (Writing 21, Speaking 18, Reading 13, Listening 12).",
      pte: "PTE Academic 58 overall with no communicative skill below 50.",
      duolingo: "Not accepted for Monash degree admission.",
      acceptedAlternatives: "A-Level / IB English / Monash English Bridging (MEB) pathway or qualifying CBSE/ISC/exempt schooling rules — verify exact India English eligibility on monash.edu.my.",
      englishUrl: "https://www.monash.edu.my/study/entry-requirements/english-language-requirements",
    },
    scholarships: {
      summary: "Merit bursaries and high-achiever entrance scholarships directly off international tuition.",
      awards: [
        {
          name: "Monash University Malaysia Merit Scholarship & Bursaries",
          eligibility: "High-achieving A-Level / IB / MUFY / CBSE Class 12 & postgraduate admits maintaining continuation GPA.",
          awardAmount: "RM 5,000–RM 10,000+ per year or partial percentage tuition discount (Graduate Research Excellence scholarships cover 100% PhD tuition + stipend)",
          deadline: "Intake-aligned (Feb / Jul / Oct)",
          url: "https://www.monash.edu.my/study/scholarships-and-study-loans",
        },
      ],
      scholarshipsUrl: "https://www.monash.edu.my/study/scholarships-and-study-loans",
    },
    accommodationAndLiving: {
      housingSummary: "Located in Bandar Sunway student township with Sunway Monash Residence (SMR) and Waterfront Residence connected by covered canopy walks.",
      onCampusOptions: "Sunway Monash Residence / Sun-U (~RM 850–1,850+/month single/twin AC).",
      offCampusOptions: "Bandar Sunway / Subang Jaya shared condominiums (~RM 750–1,500+/month).",
      estimatedMonthlyLiving: "RM 2,000–3,200/month in Bandar Sunway.",
      foodAndTransportNote: "Connected by BRT Sunway Line directly to Setia Jaya KTM & USJ7 LRT rail lines plus free Sunway Shuttle bus.",
      accommodationUrl: "https://www.monash.edu.my/student-life/accommodation",
    },
    careerOpportunities: {
      careerServices: "Monash Career Services & CareerEdge platform connect students with multinational hubs across KL & Singapore.",
      internshipsAndPlacements: "Mandatory 12-week industrial placement inside BEng & Pharmacy; strong regional placement across MNCs (PwC, KPMG, Intel, Petronas, Shell, Grab).",
      industryConnections: "Global Monash alumni network + inter-campus exchange/transfer pathway to Monash Melbourne (note Australian tuition & visa apply if transferring permanently).",
      graduateEmploymentNote: "Graduates earn an identical Australian Group of Eight parchment; Malaysian local employment depends on Employer Pass sponsorship.",
      careersUrl: "https://www.monash.edu.my/student-services/careers",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings (Parent Institution)", rankOrStatus: "Monash University ranked Top 40 globally (#36–#42 recent editions); same degree awarded" },
      ],
      accreditations: ["TEQSA Australia & MQA Malaysia dual-accredited", "Engineers Australia & BEM (Washington Accord)", "AACSB / EQUIS / AMBA Business"],
      degreeRecognition: "Identical Monash University Australia parchment recognized globally.",
      rankingsUrl: "https://www.monash.edu.my/about/who-we-are/rankings",
    },
    campusAndStudentLife: {
      facilities: ["Library & Learning Commons", "Engineering & Pharmacy Labs + Clinical Simulation", "Access to Sunway sports complexes & campus recreation"],
      clubsAndCommunity: "Monash University Student Association (MUSA), Monash Indian Society & 50+ clubs.",
      internationalCommunity: ">2,000 international students from 70+ countries within a campus of ~9,500+ students.",
      campusLifeUrl: "https://www.monash.edu.my/student-life",
    },
    studentSupport: {
      internationalOffice: "International Student Pass & Welfare unit manages EMGS Student Pass, orientation & health insurance.",
      academicSupport: "Library Learning Skills Advisors & Peer Assisted Study Sessions (PASS).",
      wellbeingAndCounselling: "Monash Malaysia Counselling, Disability & Health Wellness services.",
      supportUrl: "https://www.monash.edu.my/student-services",
    },
    visaAndWork: {
      universityVisaSupport: "Processes EMGS Student Pass & VAL directly on behalf of international admissions.",
      universityComplianceUrl: "https://visa.educationmalaysia.gov.my",
      visaNote: "Malaysian EMGS rules govern your stay in Bandar Sunway (transferring to Australia later requires a separate Australian Subclass 500 visa); see Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply online via monash.edu.my/apply with transcripts, passport & IELTS/PTE/TOEFL.",
        "Accept Letter of Offer, pay initial deposit & apply for EMGS VAL.",
        "Complete eVisa and arrival medical clearance in Malaysia.",
      ],
      applicationFee: "RM 100 application processing fee (plus EMGS international pass fee post-offer)",
      intakes: ["February", "July", "October (CS/IT/Business/Select tracks; Engineering mainly Feb & Jul)"],
      deadlines: "Submit 8–12 weeks ahead of intake to satisfy EMGS VAL lead times.",
      applicationPortalUrl: "https://www.monash.edu.my/study/how-to-apply",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Earn a genuine Australian Group of Eight (QS Top-40) Monash degree at roughly half the Australian tuition and living expense.",
        "Seamless 1–2 semester exchange or transfer possibilities to Monash Clayton (Melbourne) plus Washington Accord engineering.",
      ],
      considerations: [
        "Enforces strict Monash Australia academic & IELTS 6.5 (min 6.0) entry criteria.",
        "Graduating in Malaysia gives Malaysian (not Australian) visa status unless transferring to Australia for qualifying final duration.",
      ],
    },
    faqs: [
      {
        question: "Is the degree from Monash University Malaysia identical to Monash Australia?",
        answer:
          "Yes. Graduates receive the exact same Monash University testamur accredited by Australia's TEQSA and Malaysia's MQA, and students can apply for inter-campus exchanges or transfers to Melbourne.",
      },
      {
        question: "Does studying at Monash Malaysia qualify me for an Australian post-study work visa?",
        answer:
          "No, not automatically — you only become eligible for Australia's Subclass 485 post-study visa if you officially transfer to and complete the required minimum years on campus inside Australia under an Australian Student Visa.",
      },
    ],
    sources: [
      { label: "Monash University Malaysia Official Site", url: "https://www.monash.edu.my", category: "Institution" },
      { label: "Monash Malaysia Tuition Fees", url: "https://www.monash.edu.my/student-services/fees/tuition-fees", category: "Fees" },
      { label: "Monash Malaysia English Requirements", url: "https://www.monash.edu.my/study/entry-requirements/english-language-requirements", category: "Admissions" },
      { label: "Monash Malaysia Scholarships", url: "https://www.monash.edu.my/study/scholarships-and-study-loans", category: "Scholarships" },
    ],
  },

  "taylors": {
    id: "taylors",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Taylor's University",
      foundedYear: "1969 (as Taylor's College; full university status in 2010)",
      locationSummary: "Subang Jaya (Lakeside Campus, Greater Kuala Lumpur), Malaysia",
      campusLocations: ["Taylor's Lakeside Campus (Subang Jaya, Selangor)"],
      institutionType: "Private university",
      historySummary:
        "Founded in 1969 and expanded into its flagship Lakeside Campus in 2010, Taylor's University is Malaysia's highest-ranked private university in QS World Rankings and top-ranked globally for Hospitality & Leisure Management.",
      officialPortalUrl: "https://university.taylors.edu.my",
    },
    coursesAndProgrammes: {
      summary: "Broad international portfolio across Hospitality & Culinary Arts, Business & Law, Architecture & Design, Engineering, Computing, and Health Sciences (with UK/French dual awards in select schools).",
      undergraduate: [
        "BSc (Hons) International Hospitality Management / Culinary Management (dual French Toulouse option)",
        "Bachelor of Computer Science (Hons) / Software Engineering / Business (Hons) / Accounting & Finance (with UWE Bristol option)",
        "BEng (Hons) Chemical, Electrical & Electronic, and Mechanical Engineering",
        "Bachelor of Science (Hons) Architecture / Interior Architecture / Design",
      ],
      postgraduate: [
        "MBA / Master of Management / Master of International Hospitality Management",
        "MSc Computer Science / Applied Computing / Engineering / Architecture",
      ],
      doctoral: ["PhD across Hospitality & Tourism, Business, Engineering, Computer Science & Biosciences"],
      specializations: ["Hospitality, Tourism & Culinary Arts (#1 in Southeast Asia)", "Taylor'sphere Entrepreneurship & Dual-Award Degrees", "Architecture & Design"],
      durations: "Foundation: 1 year · Bachelor's: 3–4 years · Master's: 1–2 years · PhD: 3+ years",
      languageOfInstruction: "English",
      coursesUrl: "https://university.taylors.edu.my/en/study/explore-all-programmes.html",
    },
    tuitionFees: {
      academicYear: "2025–2026 international USD-denominated fee guide",
      currency: "USD",
      annualFeeSummary:
        "Taylor's bills international tuition in USD (~$8,500–$14,500+/year for Foundation/UG Business/Computing/Hospitality; Engineering/Architecture ~USD $11k–$15k/yr; Medicine MBBS ~USD $25k+/yr).",
      undergraduateTuition: "USD ~$9,000–$14,500/year (~RM 38k–62k equivalent) across Business, Hospitality, CS & Engineering.",
      postgraduateTuition: "Coursework Master's/MBA typically ~USD $11,000–$18,000 total.",
      additionalCharges: "6% Malaysian Service Tax (SST) applies to non-Malaysian private tuition (Jul 2025 onward); EMGS visa processing (~USD $1,000+ bundled international admin/visa fee) + dual-award registration fees if opted.",
      tuitionUrl: "https://university.taylors.edu.my/en/study/fees-and-scholarships/tuition-fees.html",
    },
    admissionRequirements: {
      undergraduateEligibility: "Recognised 12-year high-school diploma (CBSE/ISC Class 12 typically min ~60–65%+ across best 5 academic subjects + prerequisites).",
      postgraduateEligibility: "Recognised Bachelor's degree (min CGPA ~2.50/4.00 or 55–60%+; work experience considered for MBA/lower CGPA).",
      indianStudentsGuidance: "CBSE/ISC Class 12 qualifies for direct Bachelor's entry; Class 10/11 can enter Taylor's Foundation or American Degree Transfer Program (ADP).",
      requiredSubjects: "Math & Physics/Chemistry for Engineering; Math credit for Computer Science & Accounting; Portfolio for Design/Architecture.",
      requiredDocuments: [
        "Certified transcripts & completion certificates",
        "Passport (valid 18+ months)",
        "IELTS/TOEFL/PTE/MUET report",
        "EMGS medical declaration",
      ],
      admissionsUrl: "https://university.taylors.edu.my/en/study/admissions.html",
    },
    englishRequirements: {
      ielts: "IELTS Academic 5.0–6.5 overall depending on programme (Foundation 5.0, Business/CS/Hospitality 5.5–6.0, Law/Med/PG 6.0–6.5).",
      toefl: "TOEFL iBT 46–79+ equivalent by degree.",
      pte: "PTE Academic / Cambridge / MUET accepted per MQA equivalence chart.",
      duolingo: "Confirm programme table — Intensive English (IEN) pathway available at Taylor's.",
      acceptedAlternatives: "Intensive English programme at Taylor's Language Centre or qualifying IGCSE First/Second Language English credits.",
      englishUrl: "https://university.taylors.edu.my/en/study/admissions/entry-requirements.html",
    },
    scholarships: {
      summary: "Generous merit awards and bursaries assessed automatically or via interview.",
      awards: [
        {
          name: "Taylor's University Excellence & Merit Scholarships",
          eligibility: "High-achieving A-Level, IB, STPM, CBSE/ISC Class 12 & postgraduate admits.",
          awardAmount: "RM 5,000–RM 13,000+/year or up to 50%–100% tuition waivers (top Talent/Distinction tiers)",
          deadline: "Intake-aligned (Jan/Feb, Mar/Apr, Aug/Sep)",
          url: "https://university.taylors.edu.my/en/study/fees-and-scholarships/scholarships.html",
        },
      ],
      scholarshipsUrl: "https://university.taylors.edu.my/en/study/fees-and-scholarships/scholarships.html",
    },
    accommodationAndLiving: {
      housingSummary: "Taylor's U Residence & Ruemz on Lakeside Campus, plus DK Senza and Nadayu 28 adjacent condominiums.",
      onCampusOptions: "U Residence & Ruemz (~RM 1,100–2,200+/month single/twin furnished overlooking Lakeside Campus).",
      offCampusOptions: "DK Senza / Nadayu 28 / Bandar Sunway walking-distance apartments (~RM 900–1,800+/month).",
      estimatedMonthlyLiving: "RM 2,000–3,200/month in Subang Jaya / Greater KL.",
      foodAndTransportNote: "Lakeside Campus features extensive Syopz retail/dining mall and shuttle connectivity to Sunway BRT & LRT Kelana Jaya line.",
      accommodationUrl: "https://university.taylors.edu.my/en/campus-life/accommodation.html",
    },
    careerOpportunities: {
      careerServices: "Taylor's Career Services Centre & BizPod incubator run graduate employability coaching and campus fairs.",
      internshipsAndPlacements: "Built-in Work-Based Learning (WBL) & 12–24 week internships across Marriott, Hyatt, Big 4, Maybank, and regional MNCs.",
      industryConnections: "Strongest private Malaysian employer reputation in Hospitality, Tourism, Design & Business.",
      graduateEmploymentNote: "Follows Malaysian Employment Pass regulations for post-graduation stay.",
      careersUrl: "https://university.taylors.edu.my/en/about-taylors/careers-services.html",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "#1 Private University in Southeast Asia; Top 260 globally overall & Top 20 Hospitality & Leisure" },
      ],
      accreditations: ["MQA Malaysia", "TedQual (UNWTO Hospitality)", "UWE Bristol & University of Toulouse Dual Awards"],
      degreeRecognition: "Internationally recognised MQA degrees with optional UK/France dual parchments.",
      rankingsUrl: "https://university.taylors.edu.my/en/about-taylors/rankings-and-recognition.html",
    },
    campusAndStudentLife: {
      facilities: ["Scenic Lakeside Campus", "Experimental Restaurants & Hotel Suites", "Taylor's Makerspace, Architecture Studios & 24/7 Library Hub"],
      clubsAndCommunity: "Over 90 clubs including Taylor's Indian Cultural Society, Debate, Performing Arts & Entrepreneurship.",
      internationalCommunity: "Hosts ~5,000+ international students across 90+ countries.",
      campusLifeUrl: "https://university.taylors.edu.my/en/campus-life.html",
    },
    studentSupport: {
      internationalOffice: "International Student Services handles EMGS VAL visas, Student Pass renewals, and arrival orientation.",
      academicSupport: "Taylor'sphere Mentor ecosystem & Academic Writing workshops.",
      wellbeingAndCounselling: "Centre for Counselling Services & Campus Clinic.",
      supportUrl: "https://university.taylors.edu.my/en/campus-life/student-support.html",
    },
    visaAndWork: {
      universityVisaSupport: "Coordinates EMGS VAL application and post-arrival medical clearance for Student Pass stickers.",
      universityComplianceUrl: "https://visa.educationmalaysia.gov.my",
      visaNote: "EMGS Student Pass, 6% private ed SST tax, and Malaysian employment pass policies are summarized in the Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Apply online via Taylor's International Portal with transcripts & English certificate.",
        "Pay deposit & EMGS package after Offer Letter issuance.",
        "Receive EMGS VAL + apply for eVisa before flying to Kuala Lumpur.",
      ],
      applicationFee: "International application/EMGS processing package applies (~USD $1,000+ combined visa/reg post-offer)",
      intakes: ["January / February", "March / April", "August / September (varies by school)"],
      deadlines: "Submit 8–12 weeks ahead of intake start.",
      applicationPortalUrl: "https://university.taylors.edu.my/en/study/admissions/how-to-apply.html",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Highest-ranked private university in Southeast Asia (QS Top 260) and Top 20 globally for Hospitality & Culinary Arts.",
        "Modern Lakeside Campus with American Degree Transfer Program (ADP) & UK/France dual awards.",
      ],
      considerations: [
        "USD-denominated international fees + 6% Malaysian SST tax make it one of Malaysia's pricier private universities.",
        "Malaysia limits post-study automatic open work permits.",
      ],
    },
    faqs: [
      {
        question: "Does Taylor's University charge international students in MYR or USD?",
        answer:
          "International tuition schedules at Taylor's University are typically denominated in USD (~$8,500–$15,000/yr depending on degree) and are subject to Malaysia's 6% Service Tax on non-Malaysian private tuition.",
      },
      {
        question: "Which programmes is Taylor's best known for globally?",
        answer:
          "Taylor's holds a global Top-20 QS Subject ranking in Hospitality & Leisure Management alongside top private Southeast Asian rankings in Business, Design/Architecture, and Computer Science.",
      },
    ],
    sources: [
      { label: "Taylor's University Official Site", url: "https://university.taylors.edu.my", category: "Institution" },
      { label: "Taylor's Fees & Scholarships", url: "https://university.taylors.edu.my/en/study/fees-and-scholarships/tuition-fees.html", category: "Fees" },
      { label: "Taylor's Accommodation (U Residence)", url: "https://university.taylors.edu.my/en/campus-life/accommodation.html", category: "Housing" },
      { label: "EMGS Visa Portal", url: "https://visa.educationmalaysia.gov.my", category: "Visa" },
    ],
  },

  "utm": {
    id: "utm",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Universiti Teknologi Malaysia (UTM)",
      foundedYear: "1972 (roots 1904 technical school; university charter 1975)",
      locationSummary: "Skudai, Johor Bahru (main 1,148-hectare campus, 20 km from Singapore) + Kuala Lumpur Campus",
      campusLocations: ["UTM Johor Bahru Main Campus (Skudai)", "UTM Kuala Lumpur (Jalan Sultan Yahya Petra — Razak & MJIIT)"],
      institutionType: "Public Research University (Malaysian Public Technical University)",
      historySummary:
        "Malaysia's premier public engineering and technological research university (~25,000+ students), offering remarkable value public tuition, massive residential hostel infrastructure, and close proximity to Singapore's Johor-Singapore industrial corridor.",
      officialPortalUrl: "https://www.utm.my",
    },
    coursesAndProgrammes: {
      summary: "All Postgraduate Master's/PhD and international Bachelor's degrees in Engineering, Computing, Built Environment, and Management are taught in English.",
      undergraduate: [
        "BEng (Hons) Mechanical, Electrical, Chemical, Civil, Bio-Medical & Naval Architecture / Petroleum Engineering",
        "BSc Computer Science (Software Engineering, Data Engineering, Computer Networks & Security, Graphics)",
        "BSc Architecture / Quantity Surveying / Urban Planning & Management (Technology)",
      ],
      postgraduate: [
        "MEng / MSc Computer Science, Data Science, Cyber Security & Information Security",
        "MEng Civil, Mechanical, Electrical Power, Energy & Petroleum Engineering",
        "MBA & Master of Science (Construction / Project Management)",
      ],
      doctoral: ["PhD across Engineering, Computing, Science & Built Environment (research-intensive)"],
      specializations: ["Malaysia-Japan International Institute of Technology (MJIIT — KL)", "Petroleum, Naval & Sustainable Engineering", "Data & Software Engineering"],
      durations: "Bachelor's: 4 years (3.5–4 yrs) · Master's: 1.5–2 years · PhD: 3–4 years",
      languageOfInstruction: "English across international UG & all PG programmes",
      coursesUrl: "https://admission.utm.my",
    },
    tuitionFees: {
      academicYear: "2025–2026 public international schedule",
      currency: "MYR",
      annualFeeSummary:
        "Outstanding public affordability: International UG ~RM 15,000–25,000/yr (~RM 65,000–95,000 total 4-yr BEng/CS!); PG Master's ~RM 12,000–24,000/yr (~RM 20,000–36,000 total).",
      undergraduateTuition: "Typically ~RM 15,000–25,000/yr for Engineering, Architecture & Computer Science (~4x lower than US/AU).",
      postgraduateTuition: "Coursework/Mixed-mode Master's ~RM 18,000–34,000 total; Research Master's ~RM 11,000–16,000/yr.",
      additionalCharges: "EMGS Student Pass (~RM 2,000–3,000), Personal Bond (varies by country; refundable upon exit), and student medical insurance.",
      tuitionUrl: "https://admission.utm.my/fees-and-financial/",
    },
    admissionRequirements: {
      undergraduateEligibility: "Recognised 12-year schooling (CBSE/ISC Class 12 minimum ~75–80%+ in Mathematics, Physics & Chemistry for Engineering/CS).",
      postgraduateEligibility: "Recognised Bachelor's degree in related discipline with CGPA >=3.00/4.00 (First Class / ~65%+ Indian equivalent; work experience helps below 3.0).",
      indianStudentsGuidance: "Public universities enforce stricter CGPA/percentage cutoffs than private colleges — prepare certified transcripts + official English score ahead of Sem I (Oct) & Sem II (Mar) deadlines.",
      requiredSubjects: "Mathematics + Physics/Chemistry mandatory for Engineering & Computer Science.",
      requiredDocuments: [
        "UTM Admission Online dossier + transcripts & certificates",
        "IELTS/TOEFL/PTE/MUET (or qualifying MOI per UTM Senate checklist)",
        "Research Proposal (for PhD / Research Master's) + Passport",
      ],
      admissionsUrl: "https://admission.utm.my/international-admissions/",
    },
    englishRequirements: {
      ielts: "IELTS Academic 5.5–6.0 overall (UG typically 5.5; Postgraduate 6.0 overall).",
      toefl: "TOEFL iBT 46–60+ (or per MQA PG table).",
      pte: "PTE Academic 51–59+ accepted.",
      duolingo: "Generally NOT accepted for Malaysian public university Senate entry — rely on IELTS/TOEFL/PTE/MUET.",
      acceptedAlternatives: "Verified 100% English-medium degree (MOI from qualifying institution) accepted for selected PG cohorts — confirm directly on admission.utm.my.",
      englishUrl: "https://admission.utm.my/english-language-requirements/",
    },
    scholarships: {
      summary: "Low baseline Malaysian public tuition plus Malaysian government & UTM postgraduate research fellowships.",
      awards: [
        {
          name: "Malaysia International Scholarship (MIS) & MTCP",
          eligibility: "Postgraduate Master's/PhD applicants from eligible countries (confirm active India allocation on MOHE portal).",
          awardAmount: "Full tuition + RM 1,500/month living stipend",
          deadline: "Spring (~March–May)",
          url: "https://biasiswa.mohe.gov.my/INTER/",
        },
        {
          name: "UTM ASCEND / Zamalah / International Doctoral Fellowships",
          eligibility: "High-GPA admitted PhD & select Master's researchers publishing in indexed journals.",
          awardAmount: "Tuition discount/waiver or monthly research stipend",
          deadline: "Sem I / Sem II intake windows",
          url: "https://sps.utm.my/financial-assistance/",
        },
      ],
      scholarshipsUrl: "https://sps.utm.my/financial-assistance/",
    },
    accommodationAndLiving: {
      housingSummary: "Massive lush green campus housing over 12,000–17,000 beds across Kolej Kediaman (Residential Colleges) in Johor Bahru + Residensi UTMKL.",
      onCampusOptions: "Kolej Kediaman on-campus hostels (~RM 300–700+/month single/twin — extraordinarily affordable!).",
      offCampusOptions: "Taman Universiti / Skudai apartments (~RM 450–1,000/month).",
      estimatedMonthlyLiving: "RM 1,300–2,000/month in Johor Bahru (~30% cheaper than central Kuala Lumpur).",
      foodAndTransportNote: "Campus shuttles operate across UTM Johor Bahru's 1,148-hectare campus; Tuas/Woodlands border to Singapore is ~30–40 minutes by bus.",
      accommodationUrl: "https://www.utm.my/about/campus-life/",
    },
    careerOpportunities: {
      careerServices: "UTM Career Centre (UTMCC) coordinates industrial fairs across Johor-Singapore semiconductor, electronics, marine & oil/gas hubs.",
      internshipsAndPlacements: "Built-in industrial training inside engineering/CS degrees across Iskandar Malaysia and multinational manufacturing plants.",
      industryConnections: "Strong ties with Petronas, Intel Malaysia, Dyson (Johor/Singapore), Sony, and Japanese firms via MJIIT.",
      graduateEmploymentNote: "Follows Malaysian Employment Pass sponsorship rules; border proximity makes Singapore job applications accessible for qualified technical talent.",
      careersUrl: "https://careercenter.utm.my",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "Top 180–200 globally overall; Top 100 Engineering & Technology worldwide" },
      ],
      accreditations: ["MQA Self-Accrediting Public Research University", "BEM / Washington Accord Engineering", "LAM Architecture"],
      degreeRecognition: "Flagship Malaysian public technical university degree recognized worldwide.",
      rankingsUrl: "https://www.utm.my/ranking/",
    },
    campusAndStudentLife: {
      facilities: ["Perpustakaan Sultanah Zanariah (PSZ Library)", "UTM Equestrian Park, Olympic pool, stadium & deer park", "Razak & MJIIT Labs in KL"],
      clubsAndCommunity: "UTM International Student Society (ISS) & active country chapters including Indian chapter.",
      internationalCommunity: ">5,000 international students (huge postgraduate engineering community) from 100+ nations.",
      campusLifeUrl: "https://www.utm.my/about/campus-life/",
    },
    studentSupport: {
      internationalOffice: "UTM International (UTMi) manages EMGS visas, Student Pass renewals, and Buddy arrival reception.",
      academicSupport: "School of Graduate Studies (SPS) thesis support & MyEnglish language courses.",
      wellbeingAndCounselling: "UTM Health Centre & Counselling Unit on campus.",
      supportUrl: "https://international.utm.my",
    },
    visaAndWork: {
      universityVisaSupport: "UTMi processes EMGS Student Pass / VAL approvals and annual immigration compliance.",
      universityComplianceUrl: "https://visa.educationmalaysia.gov.my",
      visaNote: "EMGS VAL processing, 6-month Personal Bond (refundable post-exit), and Malaysian work limits are summarized in the Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Apply online via admission.utm.my with certified transcripts, Passport & IELTS/TOEFL.",
        "Receive Offer Letter, submit health check & EMGS VAL fees.",
        "Enter Malaysia with eVisa & complete hostel check-in at Johor Bahru or KL.",
      ],
      applicationFee: "~RM 150 / USD $35–$50 application fee (confirm active portal invoice)",
      intakes: ["October (Semester I — main UG & PG)", "March (Semester II — select UG & PG)"],
      deadlines: "Sem I typically closes June/July (non-Malaysian) · Sem II typically closes November/December.",
      applicationPortalUrl: "https://admission.utm.my",
    },
    advantagesAndConsiderations: {
      advantages: [
        "QS Top-100 Engineering & Tech public university at roughly RM 15,000–25,000/yr tuition + RM 300–700/mo campus dorms.",
        "40-minute proximity to Singapore from Johor Bahru main campus and Japanese engineering labs via MJIIT in KL.",
      ],
      considerations: [
        "Very large campus in suburban Skudai (Johor Bahru) rather than central Kuala Lumpur.",
        "No automatic post-study Malaysian work permit after graduation.",
      ],
    },
    faqs: [
      {
        question: "How much cheaper is UTM compared with private universities in Malaysia?",
        answer:
          "As a Malaysian public research university, UTM charges international students roughly RM 15,000–25,000/year tuition and offers on-campus dormitories from ~RM 300–700/month — often less than half the total cost of private branch campuses.",
      },
      {
        question: "Are international Bachelor's and Master's degrees at UTM taught in English?",
        answer:
          "Yes, UTM delivers all postgraduate programmes and international undergraduate Engineering/CS/Architecture tracks in English.",
      },
    ],
    sources: [
      { label: "Universiti Teknologi Malaysia Official Site", url: "https://www.utm.my", category: "Institution" },
      { label: "UTM International Admissions & Tuition", url: "https://admission.utm.my/fees-and-financial/", category: "Fees" },
      { label: "UTM School of Graduate Studies Aid", url: "https://sps.utm.my/financial-assistance/", category: "Scholarships" },
      { label: "UTM International Office", url: "https://international.utm.my", category: "Visa" },
    ],
  },

  "um": {
    id: "um",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Universiti Malaya (University of Malaya — UM)",
      foundedYear: "1905 (King Edward VII College) / 1949 / 1962 Kuala Lumpur",
      locationSummary: "Lembah Pantai, Kuala Lumpur (urban 922-acre campus), Malaysia",
      campusLocations: ["Kuala Lumpur Main Campus (Lembah Pantai, near Bangsar & Petaling Jaya)"],
      institutionType: "Public flagship national research university",
      historySummary:
        "Malaysia's oldest and highest-ranked university (#1 in Malaysia, QS Top 60–65 globally), educating Malaysia's prime ministers, judges, engineers, physicians, and researchers on a lush urban campus 15 minutes from central KL.",
      officialPortalUrl: "https://www.um.edu.my",
    },
    coursesAndProgrammes: {
      summary: "Comprehensive research university offering Bachelor's, Master's, and PhDs across Engineering, Computer Science & IT, Business & Economics, Medicine, Law, Built Environment, and Sciences.",
      undergraduate: [
        "BSc Computer Science (AI, Data Science, Software Engineering, Cybersecurity & Information Systems)",
        "BEng Mechanical, Civil, Electrical, Chemical & Biomedical Engineering",
        "Bachelor of Accounting / Bachelor of Finance / Bachelor of Business Administration",
        "MBBS Medicine / BDS Dentistry / BPharm Pharmacy (extremely selective)",
      ],
      postgraduate: [
        "MSc Data Science, Artificial Intelligence, Software Engineering & Computer Science",
        "MBA / Master of Economics / Master of Engineering",
      ],
      doctoral: ["PhD across all 14 faculties & institutes (research powerhouse)"],
      specializations: ["Data Science & AI", "Engineering & Renewable Energy", "Business, Law & Southeast Asian Medicine"],
      durations: "Bachelor's: 3.5–4 years (MBBS 5 yrs) · Master's: 1–2 years · PhD: 3–4 years",
      languageOfInstruction: "English for international Engineering, CS, Science, Business & all Postgraduate degrees",
      coursesUrl: "https://study.um.edu.my",
    },
    tuitionFees: {
      academicYear: "2025–2026 international Open Channel (SATU / Maya) schedule",
      currency: "MYR",
      annualFeeSummary:
        "Outstanding QS Top-65 ROI: International CS/IT/Business/Social Sci UG ~RM 65,000–100,000 total (3.5–4 yrs); Engineering ~RM 95,000–130,000 total; MBBS ~RM 670,000+ total. Master's ~RM 25,000–55,000 total.",
      undergraduateTuition: "Typically ~RM 18,000–32,000/year across Business, CS & Engineering (clinical Medicine/Dentistry substantially higher ~RM 130k+/yr).",
      postgraduateTuition: "Master's coursework/mixed-mode ~RM 25,000–52,000+ total; PhD ~RM 15,000–22,000/yr.",
      additionalCharges: "EMGS Student Pass fees (~RM 2,500–3,500+), university medical screening & registration/activity fees.",
      tuitionUrl: "https://study.um.edu.my/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "High competitive academic performance (recognised 12-year schooling: A-Levels/IB/STPM/CBSE Class 12 minimum ~80%+ competitive; Medicine/CS higher + interview).",
      postgraduateEligibility: "Recognised Bachelor's degree in a matching discipline with CGPA >=3.00/4.00 (~60–65%+ Indian First Class); research proposal for Research Master's/PhD.",
      indianStudentsGuidance: "CBSE/ISC Class 12 high scores accepted directly via UM International Admissions (Maya portal); ensure exact Math/Physics/Bio prerequisites.",
      requiredSubjects: "Mathematics & Science prerequisites per faculty; interview for Architecture/Medicine/Education.",
      requiredDocuments: [
        "MAYA online application + transcripts & certificates",
        "Passport & English score report",
        "Research proposal + 2 academic referees (Research PG)",
      ],
      admissionsUrl: "https://study.um.edu.my/how-to-apply-international",
    },
    englishRequirements: {
      ielts: "IELTS Academic 5.5–6.5 overall by faculty (UG Science/IT/Eng typically 5.5–6.0; Law/Med/Business/PG 6.0–6.5+).",
      toefl: "TOEFL iBT 46–80+ depending on degree requirement.",
      pte: "PTE Academic / MUET Band 3.5–4.0+ accepted per UM Senate rules.",
      duolingo: "Not accepted for direct UM degree entry — submit IELTS/TOEFL/PTE/MUET.",
      acceptedAlternatives: "Verified English-medium instruction exemptions only under strict UM Postgraduate/UG Senate country tables.",
      englishUrl: "https://study.um.edu.my/english-requirements",
    },
    scholarships: {
      summary: "Low Malaysian public fees supplemented by Malaysia International Scholarship (MIS) and competitive PhD research assistantships (GRA).",
      awards: [
        {
          name: "Malaysia International Scholarship (MIS) & UM Graduate Research Assistantships",
          eligibility: "High-merit postgraduate/doctoral students admitted to research programmes.",
          awardAmount: "MIS: Tuition + RM 1,500/mo · UM GRA: Monthly research stipend from faculty grants",
          deadline: "Spring (MIS) / Intake-aligned",
          url: "https://study.um.edu.my/scholarships-and-financial-aid",
        },
      ],
      scholarshipsUrl: "https://study.um.edu.my/scholarships-and-financial-aid",
    },
    accommodationAndLiving: {
      housingSummary: "12 Residential Colleges (Kolej Kediaman) on campus plus nearby Pantai Dalam / Bangsar South / Petaling Jaya condominiums.",
      onCampusOptions: "UM Residential Colleges (~RM 350–900/month — priority mainly Year 1; limited rooms for upper-year/PG).",
      offCampusOptions: "Bangsar South / PJ / Pantai Hillpark shared condos (~RM 700–1,400+/month).",
      estimatedMonthlyLiving: "RM 1,800–2,700/month in central Kuala Lumpur.",
      foodAndTransportNote: "Universiti LRT & Phileo Damansara MRT stations sit right next to campus gates, connecting directly to KL Sentral (~10–15 min).",
      accommodationUrl: "https://hep.um.edu.my",
    },
    careerOpportunities: {
      careerServices: "UM Centre for Internship Training and Academic Enrichment (CITrA) + GEES career portal host top KL multinational hiring fairs.",
      internshipsAndPlacements: "Compulsory undergraduate industrial training across Malaysian banks (Maybank, CIMB), Grab, Petronas, Shell, and tech multinationals.",
      industryConnections: "UM holds Malaysia's highest QS Employer Reputation ranking globally.",
      graduateEmploymentNote: "Strong global recognition; foreign graduates require employer sponsorship for Malaysian Employment Pass.",
      careersUrl: "https://www.um.edu.my",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "#1 in Malaysia; Top 60–65 globally (2025/2026 editions)" },
      ],
      accreditations: ["MQA Malaysia", "BEM / Washington Accord Engineering", "AACSB / AMBA Business"],
      degreeRecognition: "Malaysia's flagship national public research degree recognized globally.",
      rankingsUrl: "https://www.um.edu.my/um-fact-sheet",
    },
    campusAndStudentLife: {
      facilities: ["UM Main Library & Faculty Libraries", "UM Medical Centre (PPUM)", "Varsity Stadium, Olympic Pool, Rimba Ilmu Botanical Garden"],
      clubsAndCommunity: "Over 100 student clubs + Indian Cultural Club & International Student Association.",
      internationalCommunity: ">4,000+ international students inside a 35,000+ student flagship campus.",
      campusLifeUrl: "https://www.um.edu.my/campus-life",
    },
    studentSupport: {
      internationalOffice: "International Student Centre (ISC) handles EMGS visas, KLIA arrival, and orientation.",
      academicSupport: "Academic Enhancement & Leadership Development Centre (ADeC) + Student Affairs.",
      wellbeingAndCounselling: "UM Student Health Clinic & Psychology Counselling Unit.",
      supportUrl: "https://isc.um.edu.my",
    },
    visaAndWork: {
      universityVisaSupport: "UM ISC manages EMGS Student Pass / VAL processing and annual passport sticker renewals.",
      universityComplianceUrl: "https://visa.educationmalaysia.gov.my",
      visaNote: "EMGS VAL timelines, semester-break part-time rules, and national immigration rules are summarized in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Submit application on MAYA UM portal (maya.um.edu.my) with transcripts & IELTS/TOEFL.",
        "Pay RM 300 / USD $70 processing fee; attend faculty interview if shortlisted (Med/Law/Arch).",
        "Accept Offer Letter, pay initial deposit & initiate EMGS VAL visa.",
      ],
      applicationFee: "~RM 300 / USD $70 international processing fee",
      intakes: ["October (Semester I — main UG & PG)", "March (Semester II — select PG & UG)"],
      deadlines: "Sem I closes July/August (apply early!) · Sem II closes December/January.",
      applicationPortalUrl: "https://maya.um.edu.my",
    },
    advantagesAndConsiderations: {
      advantages: [
        "QS Top-65 global flagship university in Kuala Lumpur for ~RM 20k–32k/yr tuition (fraction of UK/AU/US fees).",
        "Direct LRT/MRT metro connectivity to KL Sentral and Bangsar.",
      ],
      considerations: [
        "Competitive admission cutoffs for CS, Engineering, and Medicine compared with Malaysian private colleges.",
        "On-campus Kolej Kediaman rooms are not always guaranteed beyond Year 1.",
      ],
    },
    faqs: [
      {
        question: "Why does Universiti Malaya offer exceptional value compared with QS peers?",
        answer:
          "Ranked #1 in Malaysia and Top 65 globally in QS, UM charges public international fees around RM 18,000–32,000/year for non-medical degrees in Kuala Lumpur — dramatically lower than comparably ranked Western institutions.",
      },
      {
        question: "How do international students apply to UM?",
        answer:
          "All international applicants apply directly online through UM's MAYA admissions portal (maya.um.edu.my) for either the October (Semester I) or March (Semester II) intake.",
      },
    ],
    sources: [
      { label: "Universiti Malaya Official Site", url: "https://www.um.edu.my", category: "Institution" },
      { label: "UM Study International Admissions & Fees", url: "https://study.um.edu.my/tuition-fees", category: "Fees" },
      { label: "UM International Student Centre (ISC)", url: "https://isc.um.edu.my", category: "Visa" },
      { label: "EMGS Malaysia Portal", url: "https://visa.educationmalaysia.gov.my", category: "Visa" },
    ],
  },
};
