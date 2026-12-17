import type { UniversityDetailedProfile } from "../studyAbroad";

export const PROFILES_EUROPE_NORTH_EAST: Record<string, UniversityDetailedProfile> = {
  "kth": {
    id: "kth",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "KTH Royal Institute of Technology (Kungliga Tekniska Högskolan)",
      foundedYear: "1827",
      locationSummary: "Stockholm (Valhallavägen main campus + Kista ICT, Flemingsberg, Södertälje & Solna), Sweden",
      campusLocations: ["KTH Valhallavägen (Central Stockholm)", "KTH Kista (ICT & Ericsson hub)", "KTH Flemingsberg (Medical Tech)", "KTH Södertälje"],
      institutionType: "Public technical university",
      historySummary:
        "Founded in 1827, KTH is Sweden's largest and highest-ranked technical and engineering university (~14,000 full-time students), tightly embedded inside Stockholm's billion-dollar tech startup and clean-energy ecosystem.",
      officialPortalUrl: "https://www.kth.se/en",
    },
    coursesAndProgrammes: {
      summary: "Offers ~60+ English-taught Master's programmes across Computer Science, Electrical/Mechanical Engineering, Architecture, Sustainable Energy, and Industrial Management, plus 1 English-taught Bachelor's (ICT).",
      undergraduate: [
        "BSc Information and Communication Technology (Kista Campus — English, 3 years)",
        "Most other Civilingenjör / Högskoleingenjör Bachelor's tracks are taught in Swedish",
      ],
      postgraduate: [
        "MSc Machine Learning, Computer Science, Cybersecurity & Interactive Media Technology (English)",
        "MSc Electric Power Engineering, Vehicle Engineering, Aerospace & Industrial Management (English)",
        "MSc Sustainable Urban Planning & Architecture / Biotechnology & Medical Engineering",
      ],
      doctoral: ["Salaried PhD (Doktorand) employment contracts advertised openly year-round"],
      specializations: ["ICT & Telecom (Kista Science City)", "Clean Energy & Grid Engineering", "Nordic FinTech & Deep-Tech Startups (Spotify/Klarna city)"],
      durations: "BSc: 3 years (180 ECTS) · MSc: 2 years (120 ECTS) · PhD: 4 years",
      languageOfInstruction: "English across ~60+ Master's & BSc ICT; Swedish for domestic engineering Bachelor's",
      coursesUrl: "https://www.kth.se/en/studies/master/programmes",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 non-EU/EEA schedule",
      currency: "SEK",
      annualFeeSummary:
        "Non-EU/EEA tuition is typically SEK 155,000–205,000+/year (~SEK 310,000–410,000+ total for 2-yr Master's; Architecture ~SEK 280,000+/yr). EU/EEA & Swiss citizens pay SEK 0.",
      undergraduateTuition: "BSc ICT non-EU: ~SEK 155,000–170,000+/year (verify current rate on kth.se).",
      postgraduateTuition: "Engineering & CS MSc non-EU: ~SEK 155,000–205,000/yr; Architecture ~SEK 270,000+/yr (paid in semester instalments).",
      additionalCharges: "Central UniversityAdmissions.se application fee SEK 900; THS Student Union membership (~SEK 300/sem); personal living costs.",
      tuitionUrl: "https://www.kth.se/en/studies/master/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility: "Upper secondary diploma equivalent to Swedish gymnasieskola + advanced Mathematics & Physics prerequisites (BSc ICT).",
      postgraduateEligibility:
        "4-year B.Tech/BE (or qualifying 3-year degree where specific prerequisites met — check course-specific summary sheets), strong GPA, CV, SOP & 2 LORs.",
      indianStudentsGuidance:
        "Submit everything centrally through UniversityAdmissions.se by the strict Jan 15 deadline (docs Feb 1). Complete programme-specific KTH Summary Sheet PDFs carefully.",
      requiredSubjects: "Exact Bachelor-level Math (Calculus, Linear Algebra, Probability) & core CS/Engineering credits.",
      requiredDocuments: [
        "Official academic transcripts & degree/provisional certificates",
        "Passport & English proficiency certificate",
        "KTH Summary Sheet (for many MSc tracks) + SOP + CV + 2 references",
      ],
      admissionsUrl: "https://www.kth.se/en/studies/master/admission",
    },
    englishRequirements: {
      ielts: "English 6: IELTS Academic 6.5 overall with no section below 5.5.",
      toefl: "TOEFL iBT 90 overall (min 20 in Written Test).",
      pte: "PTE Academic 62 (writing min 61).",
      duolingo: "Not accepted by UniversityAdmissions.se.",
      acceptedAlternatives:
        "Indian 4-year Engineering/Technology Bachelor's degrees taught entirely in English frequently exempt English 6 per UniversityAdmissions.se India rules — always verify exact qualification wording on UniversityAdmissions.se.",
      englishUrl: "https://www.kth.se/en/studies/master/admission/english-requirements",
    },
    scholarships: {
      summary: "Features one of Sweden's best India-specific fellowships alongside KTH Scholarship and Swedish Institute (SI).",
      awards: [
        {
          name: "KTH India Scholarship",
          eligibility: "Indian citizens applying to KTH Master's programmes as 1st priority on UniversityAdmissions.se (typically excludes joint programmes).",
          awardAmount: "Full 2-year tuition fee waiver + monthly living allowance for 10 months/yr (2 winners/yr typical; confirm active yearly cycle!)",
          deadline: "Dec 1 – Jan 15 (alongside KTH application)",
          url: "https://www.kth.se/en/studies/master/scholarships/kth-india-scholarship-1.454738",
        },
        {
          name: "KTH Scholarship & KTH One-Year Scholarship",
          eligibility: "Fee-paying non-EU Master's applicants with outstanding academic records & sustainability/impact motivation.",
          awardAmount: "Full tuition fee waiver (does not cover living costs)",
          deadline: "January 15",
          url: "https://www.kth.se/en/studies/master/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.kth.se/en/studies/master/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "Stockholm has a competitive rental market; KTH Accommodation guarantees housing ONLY for scholarship holders and select partner tracks — register in SSSB queue immediately!",
      onCampusOptions: "KTH Accommodation (furnished studio/shared rooms ~SEK 5,000–7,500+/month) and SSSB student housing cooperative.",
      offCampusOptions: "SSSB queue (join THS union immediately to earn queue days) and private shared rooms across Stockholm (~SEK 6,500–9,500+/month).",
      estimatedMonthlyLiving: "SEK 11,000–13,500/month in Stockholm.",
      foodAndTransportNote: "KTH Valhallavägen sits directly on Stockholm Metro Red Line (Tekniska Högskolan stop); SL student transit discount.",
      accommodationUrl: "https://www.kth.se/en/studies/master/accommodation",
    },
    careerOpportunities: {
      careerServices: "KTH Careers & THS Armada (Scandinavia's largest student-led engineering/architecture career fair with 160+ employers).",
      internshipsAndPlacements: "Final-semester MSc Degree Project (Exjobb — 30 ECTS) is overwhelmingly paid/hosted inside Ericsson, Scania, ABB, Volvo, Spotify, Klarna, and Northvolt.",
      industryConnections: "Produces founders & engineers feeding Stockholm's unicorn startup ecosystem.",
      graduateEmploymentNote: "Non-EU graduates qualify for Sweden's 12-month residence permit to seek work or start a business.",
      careersUrl: "https://www.kth.se/en/student/karriar",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "#1 technical university in Sweden; Top 75–95 globally overall and Top 40 Engineering & Tech" },
      ],
      accreditations: ["Swedish Higher Education Authority (UKÄ)", "CESAER & Nordic Five Tech"],
      degreeRecognition: "Flagship Nordic engineering degree recognized worldwide.",
      rankingsUrl: "https://www.kth.se/en/om/fakta/ranking",
    },
    campusAndStudentLife: {
      facilities: ["Historic brick Valhallavägen campus & KTH Library", "KTH Innovation hub", "THS Nymble Student Union building & KTH-Hallen"],
      clubsAndCommunity: "THS Student Union societies, KTH Formula Student & Indian Student Association Stockholm.",
      internationalCommunity: "Hosts students from 100+ nations across English MSc tracks.",
      campusLifeUrl: "https://www.kth.se/en/student/studentliv",
    },
    studentSupport: {
      internationalOffice: "KTH International Student Office hosts Arrival Days at Arlanda Airport, Buddy pairing & Migration Agency guidance.",
      academicSupport: "Centre for Academic Writing, mentoring, and Funnystudies disability accommodations.",
      wellbeingAndCounselling: "Stockholm Student Health Services (Studenthälsan).",
      supportUrl: "https://www.kth.se/en/student/stod",
    },
    visaAndWork: {
      universityVisaSupport: "Provides official Notification of Selection Results & tuition invoice needed for Swedish Migration Agency residence permits.",
      universityComplianceUrl: "https://www.migrationsverket.se/English.html",
      visaNote: "Migrationsverket proof-of-funds, unlimited student part-time work rights, and 12-month job-seeker permits follow Swedish law shown in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Submit up to 4 MSc programmes (set KTH #1 if applying for KTH India Scholarship!) on UniversityAdmissions.se by Jan 15.",
        "Submit KTH Scholarship / KTH India Scholarship form by Jan 15 and upload transcripts by Feb 1.",
        "Pay 1st tuition instalment upon March/April admission result and register in SSSB housing queue.",
      ],
      applicationFee: "SEK 900 via UniversityAdmissions.se",
      intakes: ["Autumn (late August — sole intake for MSc & BSc ICT)"],
      deadlines: "Strict January 15 (apply Oct 16–Jan 15); supporting documents due Feb 1.",
      applicationPortalUrl: "https://www.universityadmissions.se",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Top Nordic engineering reputation right in Stockholm's global tech hub (Spotify, Ericsson, Klarna, Scania).",
        "4-year Indian B.Tech graduates often qualify for English 6 waiver on UniversityAdmissions.se AND can apply for the dedicated KTH India Scholarship.",
      ],
      considerations: [
        "Housing in Stockholm is NOT guaranteed for all fee-paying students and rents/living costs are high.",
        "Strict Jan 15 deadline for both admissions and scholarships; dark cold winters require adjustment.",
      ],
    },
    faqs: [
      {
        question: "What does the KTH India Scholarship cover?",
        answer:
          "Historically aimed at top Indian Master's applicants ranking a KTH degree #1 on UniversityAdmissions.se, it covers full 2-year tuition plus a monthly living allowance for 10 months per academic year (verify yearly openness on kth.se before Jan 15).",
      },
      {
        question: "Can Indian B.Tech graduates get an English test exemption at KTH?",
        answer:
          "Under Sweden's national country rules on UniversityAdmissions.se, a 4-year Indian Bachelor's degree in Engineering/Technology taught exclusively in English typically satisfies the English 6 requirement automatically.",
      },
    ],
    sources: [
      { label: "KTH Royal Institute of Technology Official Site", url: "https://www.kth.se/en", category: "Institution" },
      { label: "KTH Tuition Fees & KTH India Scholarship", url: "https://www.kth.se/en/studies/master/scholarships", category: "Scholarships" },
      { label: "KTH Accommodation Guide", url: "https://www.kth.se/en/studies/master/accommodation", category: "Housing" },
      { label: "UniversityAdmissions.se India Guidelines", url: "https://www.universityadmissions.se/en/apply-to-masters/provide-application-documents-masters/country-instructions/india/", category: "Admissions" },
    ],
  },

  "ntnu": {
    id: "ntnu",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Norwegian University of Science and Technology (NTNU)",
      foundedYear: "1996 (merger; roots from 1760 Gunnerus Society & 1910 NTH)",
      locationSummary: "Trondheim (main campus — Gløshaugen & Dragvoll), plus Gjøvik and Ålesund, Norway",
      campusLocations: ["Trondheim Main Campus (Gløshaugen & Dragvoll)", "Gjøvik Campus (Cybersecurity & Design)", "Ålesund Campus (Marine & Maritime)"],
      institutionType: "Public national research university",
      historySummary:
        "Norway's largest public university (~43,000 students) and principal national center for engineering, marine technology, renewable/hydropower, AI, and architecture, centered in the lively student city of Trondheim.",
      officialPortalUrl: "https://www.ntnu.edu",
    },
    coursesAndProgrammes: {
      summary: "Offers ~30–40+ international English-taught 2-year Master's (MSc) degrees; Bachelor's degrees are taught in Norwegian.",
      undergraduate: ["Undergraduate programmes are taught in Norwegian (requires Norwegian B2 / Bergenstest competence)."],
      postgraduate: [
        "MSc Information Security (Gjøvik), Applied Computer Science & Simulation & Visualization (English)",
        "MSc Electric Power Engineering, Sustainable Energy, Hydropower Development & Offshore Wind (English)",
        "MSc Marine Technology, Subsea Technology, Urban Ecological Planning & Industrial Ecology (English)",
      ],
      doctoral: ["Salaried PhD Research Fellow positions (Norway treats PhD candidates as paid university staff)"],
      specializations: ["Marine, Subsea & Offshore Engineering", "Hydropower & Clean Energy Transition", "Cybersecurity (Gjøvik)"],
      durations: "Master's: 2 years (120 ECTS) · Salaried PhD: 3–4 years",
      languageOfInstruction: "English for international MSc programmes; Norwegian for Bachelor's",
      coursesUrl: "https://www.ntnu.edu/studies/all-studies",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 non-EU/EEA fee policy",
      currency: "NOK",
      annualFeeSummary:
        "IMPORTANT UPDATE: Norway abolished tuition-free status for non-EU/EEA students starting Autumn 2023. Non-EU tuition at NTNU is set per programme (typically ~NOK 130,000–270,000+/yr; ~NOK 200k–260k/yr for Engineering/Lab MSc). EU/EEA remains NOK 0 (+ ~NOK 600–750 semester fee).",
      undergraduateTuition: "Norwegian-taught only (non-EU fee schedule applies if non-EU/non-exempt).",
      postgraduateTuition: "Non-EU MSc tuition varies by faculty category (Humanities/SocSci lower ~NOK 135k–160k/yr; Engineering/Tech/Lab ~NOK 200,000–270,000+/yr).",
      additionalCharges: "Mandatory SiT semester fee (~NOK 650–750/semester) + UDI student visa fee (~NOK 6,300) + blocked UDI living deposit.",
      tuitionUrl: "https://www.ntnu.edu/studies/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility: "Norwegian proficiency mandatory for Bachelor's entry (plus 1 year recognised Indian university study for HZB equivalence).",
      postgraduateEligibility:
        "Completed Bachelor's degree in a closely relevant field with equivalent of Norwegian 'C' or higher (Indian First Class / >=60–65%+), exact course match, SOP & CV.",
      indianStudentsGuidance:
        "India's non-EU deadline is strictly December 1! Apply via Søknadsweb well ahead of Dec 1 and deposit UDI living funds + tuition promptly if admitted.",
      requiredSubjects: "Exact Bachelor-level quantitative & lab prerequisites specified per MSc programme page.",
      requiredDocuments: [
        "Official Bachelor's transcripts & degree certificate",
        "Passport & valid IELTS/TOEFL report (no older than 2 years!)",
        "SOP & CV via Søknadsweb",
      ],
      admissionsUrl: "https://www.ntnu.edu/studies/international/admissions",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall (test result must be valid / <= 2 years old at application).",
      toefl: "TOEFL iBT 90 overall.",
      pte: "PTE Academic 62 overall.",
      duolingo: "Not accepted.",
      acceptedAlternatives: "Indian Bachelor's taught in English does NOT generally waive IELTS/TOEFL at NTNU — submit IELTS 6.5 / TOEFL 90 / PTE 62.",
      englishUrl: "https://www.ntnu.edu/studies/langcourses/english_requirements",
    },
    scholarships: {
      summary: "CRITICAL: NTNU explicitly offers NO institutional tuition scholarships or living grants for non-EU fee-paying Master's students.",
      awards: [
        {
          name: "Institutional Tuition Scholarships (Unavailable for Non-EU Fee-Payers)",
          eligibility: "NTNU does not offer internal scholarships for non-EU students; applicants must self-fund full tuition + UDI living proof (external home-country grants like JN Tata/Fulbright-style or NORPART partner tracks only).",
          awardAmount: "NOK 0 institutional scholarship support",
          deadline: "Not applicable",
          url: "https://www.ntnu.edu/studies/financingandscholarships",
        },
      ],
      scholarshipsUrl: "https://www.ntnu.edu/studies/financingandscholarships",
    },
    accommodationAndLiving: {
      housingSummary: "SiT (Student Welfare Organisation) manages over 5,000+ student rooms across Trondheim, Gjøvik & Ålesund with strong first-semester allocation for timely non-EU students.",
      onCampusOptions: "SiT student villages (Moholt, Steinan, Berg, Voll) ~NOK 4,500–7,200/month furnished (incl. heating/internet).",
      offCampusOptions: "Private shared flats in Trondheim (~NOK 6,000–8,500+/month).",
      estimatedMonthlyLiving: "NOK 12,500–14,500/month (Norwegian UDI requires ~NOK 151,690/yr living proof on top of tuition).",
      foodAndTransportNote: "Compact student city; AtB buses link Gløshaugen, Moholt & city centre; grocery costs in Norway are high compared with central/southern Europe.",
      accommodationUrl: "https://www.sit.no/en/housing",
    },
    careerOpportunities: {
      careerServices: "NTNU Bridge career portal & UKA / Tekna engineering student fairs connect students with Norwegian maritime, clean energy, and software employers.",
      internshipsAndPlacements: "Strong research project integration with SINTEF (Scandinavia's largest independent research organisation co-located on Gløshaugen!).",
      industryConnections: "Equinor, Kongsberg, DNV, Statkraft, SINTEF, and Trondheim tech startups.",
      graduateEmploymentNote: "Graduates may apply for Norway's 12-month skilled job-seeker residence permit; Norwegian language skills significantly expand job opportunities beyond English R&D/energy.",
      careersUrl: "https://www.ntnu.edu/bridge",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS / THE World Rankings", rankOrStatus: "#1 in Engineering & Technology in Norway; Top 250–300 globally overall (Top 25 Marine/Petroleum)" },
      ],
      accreditations: ["NOKUT (Norwegian Agency for Quality Assurance in Education)"],
      degreeRecognition: "Public Norwegian national Bologna degree recognized internationally.",
      rankingsUrl: "https://www.ntnu.edu/facts",
    },
    campusAndStudentLife: {
      facilities: ["Gløshaugen Main Campus & SINTEF research labs", "Samfundet (Norway's famous red round student society building)", "SiT Idrett Sports Centres & cabins in Norwegian mountains"],
      clubsAndCommunity: "Over 200 student organizations under NTNUI (Norway's largest sports club), Revolve NTNU Formula Student & Indian Student Association Trondheim.",
      internationalCommunity: "High student share in Trondheim (~1 in 5 residents is a student!).",
      campusLifeUrl: "https://www.ntnu.edu/lifeandhousing/trondheim",
    },
    studentSupport: {
      internationalOffice: "Office of International Relations runs Orientation Week, buddy groups, and UDI deposit guidance.",
      academicSupport: "Departmental study advisors & complimentary beginner Norwegian language courses.",
      wellbeingAndCounselling: "SiT Health & Counselling Services.",
      supportUrl: "https://www.ntnu.edu/studies/international",
    },
    visaAndWork: {
      universityVisaSupport: "Provides official Admission Letter and NTNU Deposit Account instructions required for UDI Study Permit filing via VFS India.",
      universityComplianceUrl: "https://www.udi.no/en/want-to-apply/studies/",
      visaNote: "Norwegian UDI living deposit (~NOK 151,690/yr + tuition), 20 hr/wk work rights, and 12-month skilled job-seeker permit follow Norwegian immigration law tracked in the Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Apply strictly before December 1 (non-EU deadline for Autumn intake) via Søknadsweb.",
        "Upload transcripts, SOP, CV, and valid IELTS/TOEFL (<=2 yrs old).",
        "Transfer tuition + UDI living deposit to NTNU deposit account upon spring offer to apply for Norwegian visa.",
      ],
      applicationFee: "NOK 0 application fee (UDI visa fee ~NOK 6,300 applies upon admission)",
      intakes: ["August / Autumn (sole MSc international intake)"],
      deadlines: "Strict December 1 for non-EU/EEA applicants (opens Oct 1).",
      applicationPortalUrl: "https://www.ntnu.edu/studies/international/admissions",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Norway's #1 engineering university with extraordinary ties to SINTEF, hydropower, clean energy, and marine tech.",
        "SiT student housing guarantee/priority for non-EU students and salaried PhD paths.",
      ],
      considerations: [
        "NO LONGER tuition-free for non-EU students (~NOK 135k–270k+/yr tuition) AND zero NTNU institutional scholarships for fee-paying non-EU students.",
        "Strict December 1 deadline, high Norwegian grocery/living costs, and dark sub-arctic winters in Trondheim.",
      ],
    },
    faqs: [
      {
        question: "Is studying a Master's at NTNU Norway still free for Indian students?",
        answer:
          "No. Following Norway's 2023 national policy change, non-EU/EEA students pay institutional tuition at NTNU (generally NOK 130,000–270,000+/year depending on programme), and NTNU does not provide internal scholarships to offset these fees.",
      },
      {
        question: "When is the application deadline for NTNU Master's programmes?",
        answer:
          "December 1 is the strict annual deadline for non-EU/EEA applicants targeting the following August intake.",
      },
    ],
    sources: [
      { label: "NTNU Official English Site", url: "https://www.ntnu.edu", category: "Institution" },
      { label: "NTNU Tuition Fees for Non-EU Students", url: "https://www.ntnu.edu/studies/tuition-fees", category: "Fees" },
      { label: "NTNU Financing & Scholarships Notice", url: "https://www.ntnu.edu/studies/financingandscholarships", category: "Scholarships" },
      { label: "SiT Student Housing Trondheim", url: "https://www.sit.no/en/housing", category: "Housing" },
    ],
  },

  "uwarsaw": {
    id: "uwarsaw",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "University of Warsaw (Uniwersytet Warszawski)",
      foundedYear: "1816",
      locationSummary: "Warsaw (Main Campus on Krakowskie Przedmieście, Ochota Science Campus & Służew), Poland",
      campusLocations: ["Central Campus (Krakowskie Przedmieście)", "Ochota Science & Physics Campus", "Służew Campus (Management)"],
      institutionType: "Public research university",
      historySummary:
        "Founded in 1816, the University of Warsaw is Poland's largest and #1 ranked university (~37,000 students), distinguished across Economics, Computer Science/Mathematics, International Relations, Management, and Humanities.",
      officialPortalUrl: "https://en.uw.edu.pl",
    },
    coursesAndProgrammes: {
      summary: "Over 40 English-taught Bachelor's and Master's degrees alongside large Polish degree catalogues across 25 faculties.",
      undergraduate: [
        "BA International Relations / European Politics & Economics / English Studies",
        "BA Finance, International Investment & Accounting (SGH/UW Faculty of Economic Sciences)",
        "BSc Data Science / Chemistry / Biotechnology / Archaeology (English)",
      ],
      postgraduate: [
        "MSc Quantitative Finance, Data Science & Business Analytics, International Economics (Faculty of Economic Sciences — top-ranked)",
        "MA International Relations / Security Studies / Diplomacy / European Studies",
        "MSc Computer Science / Bioinformatics / Sustainable Development",
      ],
      doctoral: ["Doctoral Schools in Humanities, Social Sciences, Exact & Natural Sciences (all PhDs receive state stipends)"],
      specializations: ["Quantitative Finance & Data Science", "International Relations & Diplomacy", "Mathematics & Algorithms (world-class Olympiad heritage)"],
      durations: "Bachelor's (Licencjat): 3 years · Master's (Magister): 2 years · Doctoral School: 4 years",
      languageOfInstruction: "English for international programmes; Polish for domestic tracks",
      coursesUrl: "https://rekrutacja.uw.edu.pl/en/",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 international English schedule",
      currency: "EUR",
      annualFeeSummary:
        "Highly cost-effective EU capital education: English-taught UG & PG tuition ranges ~€2,200–€5,500/year depending on faculty (Economics/Data Science ~€3,500–€4,500/yr; Humanities ~€2,200–€3,000/yr).",
      undergraduateTuition: "English Bachelor's typically ~€2,200–€4,200/year.",
      postgraduateTuition: "English Master's typically ~€2,400–€5,500/year (Faculty of Management/Economics ~€3,800–€5,500/yr).",
      additionalCharges: "IRK recruitment fee (~85–100 PLN / ~€20–€25), Apostille/Nostryfikacja recognition fees if needed, and NFZ voluntary Polish health insurance (~€15/mo once registered) or private travel medical insurance.",
      tuitionUrl: "https://en.uw.edu.pl/education/tuition-fees/",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "12-year high school completion (CBSE/ISC Class 12) eligible for higher education in India + NAWA Polish Kuratorium/Director recognition if outside automatic bilateral list + Faculty interview/rank assessment.",
      postgraduateEligibility:
        "Recognised 3- or 4-year Bachelor's degree in a matching or related discipline (apostilled by MEA India!), strong transcript average, English B2 proof & Skype/online interview for several programmes.",
      indianStudentsGuidance:
        "India's Hague Apostille on Class 12/Bachelor's certificates AND Polish NAWA/Kuratorium academic recognition steps are crucial — start document legalisation 2–3 months ahead of Polish Visa slot booking!",
      requiredSubjects: "Mathematics/Statistics readiness for Economics, Finance & Data Science tracks.",
      requiredDocuments: [
        "IRK Portal registration & recruitment fee",
        "Hague Apostilled Diploma + Transcript (CBSE Class 12 or Bachelor's) + sworn translation if requested",
        "B2/IELTS 6.0+ English certificate",
        "Passport bio-data & photo",
      ],
      admissionsUrl: "https://rekrutacja.uw.edu.pl/en/",
    },
    englishRequirements: {
      ielts: "Minimum CEFR B2 equivalence: IELTS Academic 5.5–6.5+ (most UW faculties require IELTS 6.0 or TOEFL 72–87+).",
      toefl: "TOEFL iBT 72–87+.",
      pte: "PTE Academic / Cambridge FCE (B2) / CAE accepted per UW Language Council resolution.",
      duolingo: "Check individual recruitment guide — generally IELTS/TOEFL/Cambridge FCE is safer for official UW confirmation & Polish Embassy visas.",
      acceptedAlternatives: "University of Warsaw online English proficiency interview/exam offered in select recruitment rounds if lacking an external test.",
      englishUrl: "https://rekrutacja.uw.edu.pl/en/language-requirements/",
    },
    scholarships: {
      summary: "Relies mainly on Poland's national NAWA scholarships and low baseline public tuition rather than large internal waivers.",
      awards: [
        {
          name: "NAWA Stefan Banach & Anders Scholarships",
          eligibility: "International Master's/UG candidates from eligible partner nations (confirm current annual India inclusion on NAWA!).",
          awardAmount: "Public tuition exemption + monthly Polish stipend (~1,500–1,700 PLN/mo)",
          deadline: "Spring (~March–May)",
          url: "https://nawa.gov.pl/en/students/foreign-students",
        },
        {
          name: "UW Rector's Scholarship & Social Grants",
          eligibility: "Enrolled students completing Year 1 with top-10% faculty GPA.",
          awardAmount: "Monthly merit grant in PLN",
          deadline: "Autumn Semester start",
          url: "https://bpm.uw.edu.pl/en/scholarships/",
        },
      ],
      scholarshipsUrl: "https://bpm.uw.edu.pl/en/scholarships/",
    },
    accommodationAndLiving: {
      housingSummary: "6 UW Student Dormitories (e.g., Hera, Żwirek, Kicki, Radomska) with limited seats allocated on distance/merit basis + private Warsaw flats.",
      onCampusOptions: "UW Dormitories (very affordable ~550–1,000 PLN / ~€130–€230/month shared; apply early upon acceptance).",
      offCampusOptions: "Warsaw shared private apartments (~1,500–2,400 PLN / ~€350–€560/month).",
      estimatedMonthlyLiving: "€650–€950/month (2,800–4,100 PLN/month — significantly cheaper than Western European capitals).",
      foodAndTransportNote: "ZTM Warsaw Metro/Trams/Buses student discount (50% off -> ~55 PLN / ~€13/month for unlimited transit!).",
      accommodationUrl: "https://bpm.uw.edu.pl/en/dormitories/",
    },
    careerOpportunities: {
      careerServices: "University of Warsaw Career Office (Biuro Karier UW) connects students with MNC shared-service centers, banking, and tech.",
      internshipsAndPlacements: "Warsaw hosts Central & Eastern Europe's largest hubs for Goldman Sachs, JPMorgan, Citi, Google, Microsoft, and McKinsey/BCG.",
      industryConnections: "Strong alumni base across Polish government, finance, fintech, and IT.",
      graduateEmploymentNote: "Graduates of full-time Polish universities do NOT need a work permit to be employed in Poland and receive a 9-month post-study job-seeker permit!",
      careersUrl: "https://biurokarier.uw.edu.pl/en/",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS / THE World University Rankings", rankOrStatus: "#1 comprehensive university in Poland; Top 250–290 globally QS" },
      ],
      accreditations: ["Polish Accreditation Committee (PKA)", "4EU+ European University Alliance (with Heidelberg, Sorbonne, Milan, Charles, Copenhagen)"],
      degreeRecognition: "Flagship Polish public EU Bologna degree recognized worldwide.",
      rankingsUrl: "https://en.uw.edu.pl/about-university/facts-and-figures/",
    },
    campusAndStudentLife: {
      facilities: ["Award-winning University of Warsaw Library (BUW roof garden)", "Modern Ochota Science Campus", "Centrum Sportu i Rekreacji"],
      clubsAndCommunity: "Over 200 student academic circles, Erasmus Student Network UW, and Indian Student Association Warsaw.",
      internationalCommunity: ">3,500 full-degree & exchange international students across Warsaw.",
      campusLifeUrl: "https://welcome.uw.edu.pl",
    },
    studentSupport: {
      internationalOffice: "Welcome Point UW assists with orientation, PESEL registration, TRP residence cards & Polish buddy pairing.",
      academicSupport: "Office for Persons with Disabilities & free Polish beginner classes.",
      wellbeingAndCounselling: "Center for Psychological Support (CPP UW).",
      supportUrl: "https://welcome.uw.edu.pl",
    },
    visaAndWork: {
      universityVisaSupport: "Issues official Acceptance Decision + tuition confirmation required for Polish National Type-D Student Visa via VFS India (note India-Poland visa appointments can be competitive — book early!).",
      universityComplianceUrl: "https://welcome.uw.edu.pl/formalities/",
      visaNote: "Polish Type-D visa funds rules, full-time student work-permit exemption, and 9-month graduate search permits are national rules summarized in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Register on UW IRK Portal (rekrutacja.uw.edu.pl), pick programme & pay ~85 PLN fee.",
        "Upload apostilled transcripts/diplomas, English proof & attend online interview if required.",
        "Pay first-year tuition promptly upon admission to receive original visa letter and apply for Polish National Visa D.",
      ],
      applicationFee: "~85–100 PLN (~€20–€25) per programme",
      intakes: ["October (main intake)", "February (very limited MA/MSc tracks)"],
      deadlines: "First round June–early July (earlier rounds open in spring for international applicants); second round Aug (mainly EU/no-visa).",
      applicationPortalUrl: "https://irk.uw.edu.pl",
    },
    advantagesAndConsiderations: {
      advantages: [
        "#1 Polish research university in a fast-growing EU finance & tech hub with very low tuition (€2,200–€5,500/yr) and affordable living.",
        "Full-time Polish university graduates enjoy exemption from Polish work permits, smoothing post-study hiring.",
      ],
      considerations: [
        "Polish National Student Visa slot availability in India (VFS/Embassy) and Apostille/NAWA document legalisation require early action.",
        "UW dormitory places are limited; budget for private rooms if dorm waitlist is full.",
      ],
    },
    faqs: [
      {
        question: "Why do full-time graduates from the University of Warsaw have an advantage finding jobs in Poland?",
        answer:
          "Under Polish labour rules, foreign graduates who complete full-time university studies in Poland are generally exempt from needing a separate work permit to take employment in Poland, plus they can apply for a 9-month job-seeker permit.",
      },
      {
        question: "How much does tuition cost for English degrees at the University of Warsaw?",
        answer:
          "English-taught Bachelor's and Master's degrees typically range between €2,200 and €5,500 per year depending on the faculty (Quantitative Finance/Economics around €3,800–€4,500/yr).",
      },
    ],
    sources: [
      { label: "University of Warsaw Official English Site", url: "https://en.uw.edu.pl", category: "Institution" },
      { label: "UW Admissions (IRK Portal)", url: "https://rekrutacja.uw.edu.pl/en/", category: "Admissions" },
      { label: "UW Welcome Point (Visas & Housing)", url: "https://welcome.uw.edu.pl", category: "Student Support" },
      { label: "NAWA Poland Government Portal", url: "https://nawa.gov.pl/en/", category: "Scholarships" },
    ],
  },

  "rtu": {
    id: "rtu",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Riga Technical University (Rīgas Tehniskā universitāte)",
      foundedYear: "1862",
      locationSummary: "Riga (Ķīpsala Island Main Campus on the Daugava River), Latvia",
      campusLocations: ["Ķīpsala Student Campus (consolidated engineering, CS, architecture & dorms)", "Regional Study Centres (Liepāja, Daugavpils, Ventspils, Cēsis)"],
      institutionType: "Public technical research university",
      historySummary:
        "Founded in 1862 as the Baltics' oldest polytechnic institute, Riga Technical University is Latvia's largest technical university (~14,000+ students including ~4,000+ international students), offering accessible English-taught EU degrees in Engineering, IT, Aviation, and Business Finance.",
      officialPortalUrl: "https://www.rtu.lv/en",
    },
    coursesAndProgrammes: {
      summary: "Wide portfolio of ~50+ English-taught Bachelor's, Master's, and PhD degrees across Engineering, Computer Science, Architecture, Aviation, and Riga Business School / Business Finance.",
      undergraduate: [
        "BSc Computer Systems, Information Technology & Adaptronics (English)",
        "BSc Civil Engineering, Mechanical Engineering & Aviation Transport (English)",
        "BBA Entrepreneurship & Management / Technical Translation (English)",
      ],
      postgraduate: [
        "MSc Computer Systems, Cyber Security Engineering & FinTech (English)",
        "MSc Industrial Engineering & Management, Business Finance & Aviation Transport (English)",
        "MSc Civil Engineering, Smart Power Systems & Medical Physics (English)",
      ],
      doctoral: ["PhD programmes across Engineering, Materials, Computer Systems & Economics"],
      specializations: ["Computer Systems & Cybersecurity", "Aviation Transport & Aircraft Maintenance", "Business Finance & Engineering Economics"],
      durations: "Bachelor's: 3–4 years · Master's: 1.5–2 years · PhD: 3–4 years",
      languageOfInstruction: "English across international degree tracks; Latvian for domestic tracks",
      coursesUrl: "https://www.rtu.lv/en/studies/all-study-programs",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 non-EU international schedule",
      currency: "EUR",
      annualFeeSummary:
        "Among the most affordable English-taught EU technical universities: UG €3,550–€5,030/year (Architecture higher); PG €3,500–€6,210/year (Architecture up to ~€9,300/yr).",
      undergraduateTuition: "Standard Engineering/CS/Business Bachelor's ~€3,550–€5,030/year.",
      postgraduateTuition: "Standard Engineering/CS/Finance Master's ~€3,500–€6,210/year (1.5–2 yr total ~€7k–€12k); Architecture up to €9,300/yr.",
      additionalCharges: "Registration/processing fee (€150–€250), compulsory AIC Academic Information Centre credential check (€50+), refundable security deposit (€500 for select countries), and annual Latvian TRP health insurance (~€50–€120/yr).",
      tuitionUrl: "https://www.rtu.lv/en/studies/fees-and-scholarships/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "12-year high school completion (CBSE/ISC/State Boards >=60% typical with Math & Physics/Chemistry) + AIC Latvia academic credential verification + online RTU entrance tests/interview.",
      postgraduateEligibility:
        "Recognised Bachelor's degree in a matching/related technical or business field (apostilled transcripts/degree!), AIC evaluation & online interview.",
      indianStudentsGuidance:
        "Indian diplomas require Hague Apostille & AIC evaluation + embassy D-visa / OCMA residence permit clearance; RTU runs online math/subject tests and video interviews for admissions.",
      requiredSubjects: "Mathematics & Physics/CS background for Engineering/IT tracks.",
      requiredDocuments: [
        "RTU online application (apply.rtu.lv) + €150 fee",
        "Apostilled transcripts & diplomas (for AIC recognition)",
        "English test certificate & Passport",
        "Bank statement matching Latvian OCMA subsistence requirement (~€8,880+ yr / €740/mo benchmark; verify current rate!)",
      ],
      admissionsUrl: "https://www.rtu.lv/en/studies/admission",
    },
    englishRequirements: {
      ielts: "IELTS Academic 5.5–6.0+ overall (UG min 5.5, select PG 6.0).",
      toefl: "TOEFL iBT 72–79+.",
      pte: "PTE Academic 51–59+.",
      duolingo: "Duolingo English Test accepted at 100–110+ in recent cycles (verify active cycle on rtu.lv/en/studies/admission).",
      acceptedAlternatives: "Prior degree taught 100% in English (verified) OR passing RTU's internal online English proficiency interview/test.",
      englishUrl: "https://www.rtu.lv/en/studies/admission/english-language-requirements",
    },
    scholarships: {
      summary: "Low baseline EU tuition complemented by Latvian State Scholarships and modest RTU merit tuition discounts.",
      awards: [
        {
          name: "Latvian State Scholarships (VIAA)",
          eligibility: "International students from bilateral partner countries (India is an eligible VIAA partner country!) enrolled in Master's/Bachelor's/Research.",
          awardAmount: "€500–€670/month living fellowship (may adjust yearly on viaa.gov.lv)",
          deadline: "February 1 – April 1 each year",
          url: "https://www.viaa.gov.lv/en/latvian-state-scholarships",
        },
        {
          name: "RTU Excellence Tuition Waivers",
          eligibility: "Enrolled students demonstrating top semester grades.",
          awardAmount: "Partial tuition fee waiver in subsequent years",
          deadline: "Assessed internally post-Year 1",
          url: "https://www.rtu.lv/en/studies/fees-and-scholarships/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.rtu.lv/en/studies/fees-and-scholarships/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "Integrated Ķīpsala Student Campus featuring renovated RTU dormitories walking distance from lecture halls.",
      onCampusOptions: "RTU Student Hostels (Ķīpsala, Āzenes, Burtnieku) ~€150–€350/month (very affordable).",
      offCampusOptions: "Central Riga & Āgenskalns shared private rooms (~€300–€550/month).",
      estimatedMonthlyLiving: "€650–€950/month total in Riga (one of the EU's lowest student living costs).",
      foodAndTransportNote: "Tram/bus Rīgas Satiksme student e-talons ~€15–€20/month unlimited across Riga.",
      accommodationUrl: "https://www.rtu.lv/en/campus/accommodation",
    },
    careerOpportunities: {
      careerServices: "RTU Career Centre organizes Career Days, CV workshops, and Latvian/Nordic employer recruitment (Accenture Baltics, Evolution, AirBaltic, MikroTik).",
      internshipsAndPlacements: "Many degrees integrate practical placements in Baltic IT, FinTech, telecom, and aviation maintenance firms.",
      industryConnections: "Strong Baltic startup & software ecosystem (Riga is an English-friendly Baltic SaaS/FinTech hub).",
      graduateEmploymentNote: "Master's and Bachelor's graduates receive up to 9 months temporary residence permit extension to search for employment in Latvia.",
      careersUrl: "https://www.rtu.lv/en/studies/career-centre",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings / EECA", rankOrStatus: "#1 technical university in Latvia; Top 750–800 globally QS" },
      ],
      accreditations: ["Latvian Ministry of Education & Science (AIKA)", "European University of Technology (EUt+) Alliance"],
      degreeRecognition: "EU-wide Bologna accredited public engineering degree recognized across Europe.",
      rankingsUrl: "https://www.rtu.lv/en/university/facts/rankings",
    },
    campusAndStudentLife: {
      facilities: ["Ķīpsala Campus Science Library & FabLab", "RTU Design Factory", "Ķīpsala Olympic Swimming Pool & Sports Club"],
      clubsAndCommunity: "ESN Riga, RTU Student Parliament, robotics teams, and a large active Indian Student Association in Riga.",
      internationalCommunity: "One of Northern Europe's most international technical campuses (>4,000 international students, significant Indian student community).",
      campusLifeUrl: "https://www.rtu.lv/en/campus",
    },
    studentSupport: {
      internationalOffice: "RTU International Cooperation & Foreign Students Department guides TRP residence card fingerprinting, OCMA approval & airport pick-ups.",
      academicSupport: "RTU Buddy Program, study tutors, and beginner Latvian language modules.",
      wellbeingAndCounselling: "Student support office & health clinic links in Riga.",
      supportUrl: "https://www.rtu.lv/en/studies/international-students",
    },
    visaAndWork: {
      universityVisaSupport: "Files OCMA (PMLP) residence permit sponsorship invitation letter once tuition & deposit are verified.",
      universityComplianceUrl: "https://www.pmlp.gov.lv/en",
      visaNote: "Latvian OCMA residence permits, 20 hr/wk (40 hr/wk break) work permission, and 9-month post-study search permit follow Latvian law shown in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply online on apply.rtu.lv (€150 fee) and submit apostilled educational documents.",
        "Complete online subject/English interview if scheduled.",
        "Pay first-year tuition + security deposit to trigger OCMA invitation letter and apply for D-visa / TRP.",
      ],
      applicationFee: "€150 processing fee",
      intakes: ["September (Autumn — main)", "February (Spring — wide Engineering & IT selection)"],
      deadlines: "Non-EU Autumn: typically early July (may close earlier for India due to embassy queues — apply Feb–May!) · Spring: mid-November.",
      applicationPortalUrl: "https://apply.rtu.lv",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Affordable EU-accredited English degrees (€3,500–€6,200/yr) + ultra-low campus dorms (€150–€350/mo) on Ķīpsala Island.",
        "Dual intakes (February & September) and strong Indian student support network.",
      ],
      considerations: [
        "Verify visa interview & OCMA processing timelines carefully — apply months before the July/November cutoff.",
        "Smaller domestic industrial base than Germany or Netherlands; many graduates target Baltic IT/FinTech or further EU mobility.",
      ],
    },
    faqs: [
      {
        question: "What makes Riga Technical University popular with Indian students?",
        answer:
          "RTU offers English-taught EU-accredited Engineering, Computer Systems, Aviation, and Business Finance degrees at €3,500–€6,210/year tuition alongside Riga campus dorms from ~€150–€350/month.",
      },
      {
        question: "Does RTU have a February intake as well as September?",
        answer:
          "Yes — RTU runs both September (Autumn) and February (Spring) intakes across many Bachelor's and Master's degrees; non-EU Spring applications usually close mid-November.",
      },
    ],
    sources: [
      { label: "Riga Technical University Official Site", url: "https://www.rtu.lv/en", category: "Institution" },
      { label: "RTU Tuition Fees & Scholarships", url: "https://www.rtu.lv/en/studies/fees-and-scholarships/tuition-fees", category: "Fees" },
      { label: "RTU Accommodation (Ķīpsala Dorms)", url: "https://www.rtu.lv/en/campus/accommodation", category: "Housing" },
      { label: "Latvian State Scholarships (VIAA)", url: "https://www.viaa.gov.lv/en/latvian-state-scholarships", category: "Scholarships" },
    ],
  },
};
