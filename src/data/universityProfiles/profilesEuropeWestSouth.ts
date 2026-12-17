import type { UniversityDetailedProfile } from "../studyAbroad";

export const PROFILES_EUROPE_WEST_SOUTH: Record<string, UniversityDetailedProfile> = {
  "rwth": {
    id: "rwth",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "RWTH Aachen University (Rheinisch-Westfälische Technische Hochschule Aachen)",
      foundedYear: "1870",
      locationSummary: "Aachen (North Rhine-Westphalia, bordering Belgium and the Netherlands), Germany",
      campusLocations: ["Mitte Main Campus", "Melaten Research Campus (RWTH Campus)", "Hörn Campus"],
      institutionType: "Public TU9 University of Excellence",
      historySummary:
        "Founded in 1870, RWTH Aachen is Germany's largest technical university (~45,000 students) and a TU9 member renowned for Mechanical, Automotive, Electrical, Materials Engineering, and close corporate R&D hubs.",
      officialPortalUrl: "https://www.rwth-aachen.de",
    },
    coursesAndProgrammes: {
      summary:
        "Offers predominantly German-taught Bachelor's degrees alongside a strong portfolio of English-taught Master's of Science (MSc) and RWTH International Academy programmes.",
      undergraduate: [
        "BSc Mechanical Engineering (Maschinenbau — German)",
        "BSc Electrical Engineering, Information Technology & Computer Engineering (German)",
        "BSc Computer Science (Informatik — German) & Industrial Engineering",
        "BSc Business Administration & Economics",
      ],
      postgraduate: [
        "MSc Data Science, Software Systems Engineering & Media Informatics (English)",
        "MSc Automotive Engineering, Production Systems Engineering & Robotic Systems (English via RWTH / International Academy)",
        "MSc Electrical Power Engineering, Sustainable Management & Simulation Sciences (English)",
      ],
      doctoral: ["Dr.-Ing. / Dr. rer. nat. research positions (paid TV-L E13 research assistant contracts across institutes)"],
      specializations: [
        "RWTH Campus Melaten Research Clusters (Industry 4.0 & Mobility)",
        "Automotive, Production & Robotics Engineering",
        "Computational Engineering Science",
      ],
      durations: "Bachelor's: 3–3.5 years (6–7 semesters) · Master's: 2 years (120 ECTS, 4 semesters) · Doctorate: 3–5 years",
      languageOfInstruction: "German for virtually all Bachelor's degrees; English for select international MSc programmes",
      coursesUrl: "https://www.rwth-aachen.de/cms/root/studium/Vor-dem-Studium/Studiengaenge/~yjs/Studiengaenge-A-Z/?lidx=1",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 NRW public schedule",
      currency: "EUR",
      annualFeeSummary:
        "No general tuition fees at RWTH Aachen for regular state-funded Bachelor's and consecutive Master's degrees; students pay only the mandatory Semesterbeitrag (~€300–€380/semester). Exception: fee-based RWTH International Academy MSc programmes charge ~€5,500–€7,500+/semester.",
      undergraduateTuition: "€0 general tuition + Semesterbeitrag (~€300–€380/sem covering NRW public transit Deutschlandticket & student union).",
      postgraduateTuition: "€0 general tuition for standard consecutive MSc (+ Semesterbeitrag); RWTH International Academy executive/specialist MSc tracks charge ~€22,000–€30,000+ total.",
      additionalCharges: "Mandatory German public/statutory health insurance (~€125–€145/month) and APS India verification fee (INR 18,000).",
      tuitionUrl: "https://www.rwth-aachen.de/cms/root/studium/Im-Studium/Rueckmeldung/~bqkn/Studienbeitraege/?lidx=1",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "German HZB equivalence (Indian CBSE/ISC Class 12 typically requires 1 full year of recognised Indian Bachelor's OR passing Studienkolleg Feststellungsprüfung, or qualifying JEE Advanced admission).",
      postgraduateEligibility:
        "Recognised 4-year B.Tech / B.E. closely matching RWTH Bachelor's ECTS distribution (note RWTH audits subject-by-subject credit depth strictly); GRE required for many non-EU MSc Engineering tracks.",
      indianStudentsGuidance:
        "Mandatory APS (Akademische Prüfstelle) India certificate before German student visa filing. Ensure exact module-by-module match in Mechanics/Thermodynamics/Math; RWTH frequently rejects mismatched Bachelor curricula.",
      requiredSubjects: "Exact German-equivalent Mathematics, Mechanics, Thermodynamics, or Theoretical CS credit hours depending on target MSc.",
      requiredDocuments: [
        "APS Certificate (mandatory for Indian academic documents)",
        "RWTHonline application dossier & module descriptions / syllabus handbook",
        "GRE score report (where mandated by department, e.g., Mechanical/Electrical MSc)",
        "Verified German (DSH-2/TestDaF) and/or English proof",
      ],
      admissionsUrl: "https://www.rwth-aachen.de/cms/root/studium/Vor-dem-Studium/Bewerbung-um-einen-Studienplatz/~dqs/Bewerbung-International/?lidx=1",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.0–6.5 overall for English-taught Master's (varies ~5.5–6.5; verify exact Prüfungsordnung).",
      toefl: "TOEFL iBT 87–95+ for English MSc tracks.",
      pte: "Not universally listed across RWTH engineering exam regulations; stick to IELTS/TOEFL/Cambridge.",
      duolingo: "Not accepted for regular RWTH degree admissions.",
      acceptedAlternatives: "German-taught Bachelor's require DSH-2, TestDaF (TDN 4x4), or Goethe C1/C2; English-taught MSc require certified IELTS/TOEFL/Cambridge per department.",
      englishUrl: "https://www.rwth-aachen.de/cms/root/studium/Vor-dem-Studium/Bewerbung-um-einen-Studienplatz/Bewerbung-fuer-ein-Masterstudium/~dqk/Sprachvoraussetzungen/?lidx=1",
    },
    scholarships: {
      summary: "Because regular state tuition is €0, funding focuses on living stipends via DAAD, Deutschlandstipendium, and HiWi student research jobs.",
      awards: [
        {
          name: "DAAD Scholarships & Deutschlandstipendium",
          eligibility: "Strong academic track record; Deutschlandstipendium open once enrolled (€300/mo); DAAD EPOS/Study Scholarships prior to arrival.",
          awardAmount: "Deutschlandstipendium: €300/month · DAAD: ~€992/month stipend",
          deadline: "DAAD ~Aug–Oct; Deutschlandstipendium annual RWTH call",
          url: "https://www.rwth-aachen.de/cms/root/studium/Im-Studium/Finanzierung/~brf/Stipendien/?lidx=1",
        },
        {
          name: "RWTH HiWi (Student Research Assistant) Roles",
          eligibility: "Enrolled students hired across RWTH engineering institutes and Fraunhofer partner labs.",
          awardAmount: "Hourly wage (~€13–€16+/hr part-time within student work limits)",
          deadline: "Year-round institute postings",
          url: "https://www.rwth-aachen.de",
        },
      ],
      scholarshipsUrl: "https://www.rwth-aachen.de/cms/root/studium/Im-Studium/Finanzierung/~brf/Stipendien/?lidx=1",
    },
    accommodationAndLiving: {
      housingSummary: "Studierendenwerk Aachen student dormitories (~5,000+ places; long waiting lists — register immediately) plus private Aachen WGs (shared flats).",
      onCampusOptions: "Studierendenwerk Aachen residence halls (€260–€420/month — join waitlist 6+ months before arrival); RWTH International Academy private dorm packages.",
      offCampusOptions: "Aachen Pontviertel / Laurensberg / Burtscheid shared rooms (€400–€650/month).",
      estimatedMonthlyLiving: "€992–€1,150/month (aligned with Germany's mandatory €11,904/year blocked account figure).",
      foodAndTransportNote: "Semesterbeitrag includes the German Deutschlandticket / regional transit pass covering trains across NRW including Cologne (~50 min) and Maastricht (~45 min).",
      accommodationUrl: "https://www.studierendenwerk-aachen.de/en/housing.html",
    },
    careerOpportunities: {
      careerServices: "RWTH Career Center hosts Firmenkontaktmesse (one of Germany's largest engineering recruiting fairs) and German-workplace workshops.",
      internshipsAndPlacements: "Many engineering Master's include mandatory 12–20 week industrial internships (Praktikum) and company-sponsored Master's theses.",
      industryConnections: "Proximity to Fraunhofer IPT/ILT/IME, Ford Research Aachen, FEV, Bosch, Siemens, and Dutch Brainport Eindhoven.",
      graduateEmploymentNote: "Non-EU graduates qualify for Germany's 18-month job-seeker residence permit; German language (B1–B2+) strongly affects industrial hiring outside R&D software.",
      careersUrl: "https://www.rwth-aachen.de/cms/root/studium/Nach-dem-Studium/Karriere/~egb/Career-Center/?lidx=1",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings by Subject", rankOrStatus: "Consistently Top 20–35 globally in Mechanical & Manufacturing Engineering; Top 100 overall" },
        { body: "German Excellence Strategy", rankOrStatus: "Designated German University of Excellence & TU9 Member" },
      ],
      accreditations: ["German Ministry of Culture & Science NRW", "ASIIN / ACQUIN accredited programmes"],
      degreeRecognition: "Flagship public German technical university degree recognized worldwide.",
      rankingsUrl: "https://www.rwth-aachen.de/cms/root/Die-RWTH/Profil/~ekm/Rankings/?lidx=1",
    },
    campusAndStudentLife: {
      facilities: ["RWTH University Library & Carl (Central Auditorium)", "Melaten Research Labs & Wind Tunnel", "Hochschulsportzentrum (RWTH Sports)"],
      clubsAndCommunity: "Over 100 student initiatives (Aachen Formula Student, Space Team, AVT) plus Indian Student Association Aachen (ISA).",
      internationalCommunity: "Over 14,000 international students (~30% of student body) across 130+ nationalities.",
      campusLifeUrl: "https://www.rwth-aachen.de/cms/root/studium/Lebensraum-Hochschule/~brs/Freizeit-Sport-Kultur/?lidx=1",
    },
    studentSupport: {
      internationalOffice: "International Office (Welcome Center for International Students) manages onboarding, BeWelcome mentors, and residency tips.",
      academicSupport: "Mentoring programmes per faculty, RWTH Language Center (free/low-cost German classes), and Study Support.",
      wellbeingAndCounselling: "Psychological Counselling (ZSB) and Studierendenwerk social advisory services.",
      supportUrl: "https://www.rwth-aachen.de/cms/root/studium/Im-Studium/Beratung-Hilfe/~brg/Beratung-fuer-internationale-Studierende/?lidx=1",
    },
    visaAndWork: {
      universityVisaSupport: "Provides official Zulassungsbescheid (Admission Letter) required alongside APS India certificate and blocked account (€11,904/yr) for German Embassy visa.",
      universityComplianceUrl: "https://www.rwth-aachen.de/cms/root/studium/Im-Studium/Aufenthalt-Visum/~brh/Aufenthaltsrecht/?lidx=1",
      visaNote: "APS India rules, €11,904 blocked account thresholds, 140 full / 280 half working days, and 18-month German job-seeker visas are national rules shown in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Obtain Indian APS Certificate well in advance (allow 6–10+ weeks).",
        "Apply directly via RWTHonline (check whether GRE & German/English certificates must be uploaded pre-deadline).",
        "Submit visa dossier with Zulassungsbescheid, APS & blocked account upon admission.",
      ],
      applicationFee: "€0 for regular RWTHonline applications (note RWTH International Academy private tracks may charge fees).",
      intakes: ["Winter Semester (October — main)", "Summer Semester (April — select Master's)"],
      deadlines: "Non-EU Master's: March 1 (Winter) & September 1 (Summer) · German-taught UG: July 15 (Winter) / Jan 15 (Summer).",
      applicationPortalUrl: "https://online.rwth-aachen.de",
    },
    advantagesAndConsiderations: {
      advantages: [
        "€0 standard state tuition at one of Europe's top-ranked Mechanical & Electrical Engineering universities.",
        "Dense industry R&D ecosystem around RWTH Campus Melaten and high availability of HiWi lab jobs.",
      ],
      considerations: [
        "Strict subject-by-subject credit audits & early March 1 Winter Master's deadline for non-EU applicants.",
        "German language proficiency is mandatory for almost all Bachelor's degrees and crucial for full-time engineering jobs post-graduation.",
        "High academic exam failure/drop rigor — self-directed German university study requires strong fundamentals.",
      ],
    },
    faqs: [
      {
        question: "Does RWTH Aachen charge tuition fees to non-EU international students?",
        answer:
          "Regular consecutive Bachelor's and Master's degrees at RWTH Aachen in North Rhine-Westphalia charge €0 tuition — only the ~€300–€380 Semesterbeitrag per semester (which includes public transit). Fee-based RWTH International Academy programmes are separate.",
      },
      {
        question: "What is required from Indian students applying to RWTH Aachen?",
        answer:
          "Indian applicants need a mandatory APS certificate for German visa processing, strictly aligned Bachelor's credits for MSc entry, and GRE scores for most non-EU Engineering Master's tracks.",
      },
    ],
    sources: [
      { label: "RWTH Aachen Official Site", url: "https://www.rwth-aachen.de", category: "Institution" },
      { label: "RWTH International Admissions", url: "https://www.rwth-aachen.de/cms/root/studium/Vor-dem-Studium/Bewerbung-um-einen-Studienplatz/~dqs/Bewerbung-International/?lidx=1", category: "Admissions" },
      { label: "Studierendenwerk Aachen Housing", url: "https://www.studierendenwerk-aachen.de/en/housing.html", category: "Housing" },
      { label: "APS India Academic Evaluation Centre", url: "https://aps-india.de", category: "Visa" },
    ],
  },

  "tum": {
    id: "tum",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Technical University of Munich (Technische Universität München)",
      foundedYear: "1868",
      locationSummary: "Munich & Garching (plus Weihenstephan/Freising, Straubing & Heilbronn), Bavaria, Germany",
      campusLocations: ["Munich Main Campus (Innenstadt)", "Garching Research Campus (Engineering/CS/Physics)", "Weihenstephan (Life Sciences)", "Heilbronn (Management/CS)"],
      institutionType: "Public TU9 University of Excellence",
      historySummary:
        "Founded in 1868, TUM is Germany's highest-ranked technical university globally, bringing together engineering, computer science, natural sciences, medicine, and TUM School of Management across Bavaria and Heilbronn.",
      officialPortalUrl: "https://www.tum.de",
    },
    coursesAndProgrammes: {
      summary: "Over 170 degree programmes across 7 Schools; Bachelor's are predominantly German (with expanding English options such as Management & Technology and Aerospace), while ~50+ Master's are taught fully in English.",
      undergraduate: [
        "BSc Aerospace / Information Engineering / Management & Technology (English-taught tracks)",
        "BSc Informatics (Computer Science), Mechanical Engineering & Electrical Engineering (German)",
      ],
      postgraduate: [
        "MSc Informatics, Data Engineering & Analytics, Robotics Cognition Intelligence (English)",
        "MSc Power Engineering, Aerospace, Computational Mechanics & Communications Engineering (English)",
        "MSc Management & Technology (TUM School of Management — English)",
      ],
      doctoral: ["TUM Graduate School PhD & Dr.-Ing. positions (paid research staff contracts)"],
      specializations: ["AI, Robotics & Aerospace (Munich ecosystem)", "TUM Entrepreneurial / UnternehmerTUM", "Life Sciences & Biotechnology"],
      durations: "Bachelor's: 3 years (6 semesters) · Master's: 2 years (4 semesters, 120 ECTS) · Doctorate: 3–5 years",
      languageOfInstruction: "English for ~50+ MSc programmes and selected UG tracks; German for most Bachelor's degrees",
      coursesUrl: "https://www.tum.de/en/studies/degree-programs",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 official Bavaria / TUM schedule",
      currency: "EUR",
      annualFeeSummary:
        "IMPORTANT UPDATE: TUM now charges tuition fees for non-EU/EEA international students starting Winter 2024/25: Bachelor's €2,000–€3,000/semester (€4,000–€6,000/yr) and Master's €4,000–€6,000/semester (€8,000–€12,000/yr) + mandatory semester fee (~€85–€100+/sem). Fee waivers exist on merit/need grounds.",
      undergraduateTuition: "Non-EU/EEA students: €2,000/semester (Management/SocSci) or €3,000/semester (Engineering/Sciences) + semester fee (~€85+). EU/EEA: €0 tuition.",
      postgraduateTuition: "Non-EU/EEA students: €4,000/semester or €6,000/semester depending on faculty (€8,000–€12,000/yr) + semester fee. EU/EEA: €0 tuition.",
      additionalCharges: "Mandatory German student health insurance (~€125–€145/mo), public transit pass (Deutschlandticket discounted student rate), and APS India verification fee.",
      tuitionUrl: "https://www.tum.de/en/studies/fees/tuition",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "German HZB equivalence + uni-assist VPD (Preliminary Review Documentation); Indian CBSE/ISC requires 1 year recognised Indian university study or Studienkolleg/JEE Advanced pathway.",
      postgraduateEligibility:
        "Recognised 4-year B.Tech/B.E. or Honours equivalent; TUM uses strict Aptitude Assessment (Eignungsverfahren) weighing curriculum credits, GPA, SOP, CV, and GRE/GATE (often required for non-German/non-EU Informatics & Engineering applicants!).",
      indianStudentsGuidance:
        "Mandatory: (1) APS India certificate, (2) uni-assist VPD document verification (apply 6–8 weeks early!), and (3) valid GATE or GRE score for Informatics/Electrical/Mechanical non-EU Master's tracks where specified.",
      requiredSubjects: "Exact Bachelor-level Algorithms, Discrete Structures, Linear Algebra, or Mechanics ECTS equivalents.",
      requiredDocuments: [
        "APS India Certificate",
        "uni-assist VPD (for degrees obtained outside Germany/EU)",
        "TUMonline dossier (SOP, CV, module syllabus catalog, transcripts)",
        "GRE or GATE score (for eligible MSc Engineering/CS programmes) + IELTS/TOEFL",
      ],
      admissionsUrl: "https://www.tum.de/en/studies/application",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall for English-taught Master's & Bachelor's.",
      toefl: "TOEFL iBT 88+ overall (MyBest Scores are NOT accepted).",
      pte: "PTE Academic 65+ accepted in select programmes; verify degree chart.",
      duolingo: "Not accepted for regular TUM degree admissions.",
      acceptedAlternatives: "MOI letters from Indian universities are generally NOT sufficient — submit valid IELTS 6.5 or TOEFL 88 (unless your full Bachelor's was conducted in UK/US/AU/CA/IE/NZ or select German-defined exemptions).",
      englishUrl: "https://www.tum.de/en/studies/application/application-info-portal/language-certificates",
    },
    scholarships: {
      summary: "Since the introduction of non-EU tuition fees, TUM offers dedicated merit/need tuition-fee waivers alongside Deutschlandstipendium and DAAD.",
      awards: [
        {
          name: "TUM Tuition Fee Waivers (Merit & Financial Need)",
          eligibility: "International non-EU students demonstrating top academic ranking in Aptitude Assessment or documented financial hardship (confirm exact quota rules per intake).",
          awardAmount: "Full or partial semester tuition fee waiver (€2,000–€6,000/sem value)",
          deadline: "Intake-aligned application inside TUMonline",
          url: "https://www.tum.de/en/studies/fees/tuition/scholarships-and-waivers",
        },
        {
          name: "Deutschlandstipendium & TUM Stipend",
          eligibility: "High-achieving enrolled students; Deutschlandstipendium €300/mo, one-off TUM living grants €500–€1,800/sem.",
          awardAmount: "€300/month or one-time living bursary",
          deadline: "Annual Summer/Winter calls",
          url: "https://www.tum.de/en/studies/fees-and-financial-aid/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.tum.de/en/studies/fees/tuition/scholarships-and-waivers",
    },
    accommodationAndLiving: {
      housingSummary: "TUM does NOT own dormitories; Munich has Germany's tightest & costliest rental market — apply to Studierendenwerk München & private dorms up to 12+ months early.",
      onCampusOptions: "Studierendenwerk München Olympiadorf/Garching dorms (~€350–€500/mo, waiting lists 2–4+ semesters).",
      offCampusOptions: "Private student residences and shared WG rooms in Munich/Garching/Freising typically €650–€1,000+/month.",
      estimatedMonthlyLiving: "€1,200–€1,650/month in Munich (real expenses in Munich often exceed Germany's €992/mo visa minimum).",
      foodAndTransportNote: "U6 U-Bahn connects Munich city centre directly to Garching Forschungszentrum Campus (~25 min).",
      accommodationUrl: "https://www.tum.de/en/studies/during-your-studies/living-and-working/accommodations",
    },
    careerOpportunities: {
      careerServices: "TUM Career Service (IKOM fair — Germany's largest student-run career fair) + UnternehmerTUM startup incubator.",
      internshipsAndPlacements: "Werkstudent (working student) roles at Munich's dense tech & automotive corridor (BMW, Siemens, Infineon, Airbus, Google Munich, Apple Silicon, Celonis).",
      industryConnections: "Europe's leading entrepreneurship/patent transfer hub (UnternehmerTUM has spun out hundreds of deep-tech startups).",
      graduateEmploymentNote: "Strong hiring demand across Munich's STEM sector; 18-month German post-study job-seeker permit applies post-graduation.",
      careersUrl: "https://www.tum.de/en/studies/during-your-studies/career-service",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "#1 in Germany and EU; Top 25–30 globally (2025/2026 editions)" },
      ],
      accreditations: ["Bavarian State Ministry of Science and Arts", "TU9", "German Excellence University"],
      degreeRecognition: "Germany's highest-ranked public technical university degree globally.",
      rankingsUrl: "https://www.tum.de/en/about-tum/facts-and-figures/rankings",
    },
    campusAndStudentLife: {
      facilities: ["Garching Mathematics & Informatics 'Slides' Campus", "TUM University Library", "ZHS Munich Olympic Park Sports Center"],
      clubsAndCommunity: "TUfast racing, WARR Spaceflight, Enactus, and active TUM Indian Student Association.",
      internationalCommunity: "Over 40% international student share (>21,000 international students out of ~52,000 total).",
      campusLifeUrl: "https://www.tum.de/en/studies/during-your-studies/campus-life",
    },
    studentSupport: {
      internationalOffice: "TUM Global & Alumni Office offers Buddy Program, orientation weeks, and visa clinics.",
      academicSupport: "Student Advising, TUM Language Center (German A1–C2 classes), and Writing Center.",
      wellbeingAndCounselling: "Studierendenwerk München Psychotherapeutic & Social Advisory Center.",
      supportUrl: "https://www.tum.de/en/studies/support-and-advice",
    },
    visaAndWork: {
      universityVisaSupport: "Provides TUMonline admission notices needed for German Embassy visa applications alongside APS & uni-assist VPD.",
      universityComplianceUrl: "https://www.tum.de/en/studies/during-your-studies/living-and-working",
      visaNote: "APS India, €11,904 blocked account, working-student day caps, and 18-month job-seeker rules are country-level German regulations tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Secure APS India Certificate first.",
        "Request uni-assist VPD for TUM (takes ~4–6 weeks — apply well before deadline!).",
        "Submit TUMonline application + SOP/CV/GRE/GATE/IELTS before deadline; verify Tuition Waiver eligibility.",
      ],
      applicationFee: "TUMonline €0 · uni-assist VPD fee (~€75 first application)",
      intakes: ["Winter Semester (October — main)", "Summer Semester (April — select Master's)"],
      deadlines: "Winter Master's usually May 31 (some Apr 1 or Jul 15) · Summer Master's Jan 15 (or Nov 15–Jan 15).",
      applicationPortalUrl: "https://campus.tum.de",
    },
    advantagesAndConsiderations: {
      advantages: [
        "#1 ranked German university globally with extraordinary Munich engineering, AI & startup links (Google/Apple/BMW/Siemens).",
        "Dedicated non-EU tuition-fee waivers available for high-merit or financially needy admits.",
      ],
      considerations: [
        "Tuition is NO LONGER FREE for non-EU students: €4,000–€6,000/semester for Master's (€2k–€3k/sem Bachelor's) starting Winter 2024/25.",
        "Munich rent is Germany's highest (~€750–€1,100+/month private rooms) and waiting lists for public dorms exceed 1–2 years.",
        "Requires BOTH APS India certificate AND uni-assist VPD plus GRE/GATE for many non-EU MSc tracks.",
      ],
    },
    faqs: [
      {
        question: "Is TUM still tuition-free for Indian and non-EU students?",
        answer:
          "No. Starting with the Winter 2024/25 semester, TUM introduced tuition fees for students from non-EU/EEA countries: €2,000–€3,000 per semester for Bachelor's degrees and €4,000–€6,000 per semester for Master's degrees, though merit and need-based waivers are available.",
      },
      {
        question: "Does TUM accept Medium of Instruction (MOI) certificates from India instead of IELTS?",
        answer:
          "No. Indian applicants generally must submit an official IELTS Academic (min 6.5) or TOEFL iBT (min 88; MyBest scores are not accepted) certificate unless graduating from an English-speaking country institution.",
      },
    ],
    sources: [
      { label: "TUM Official Portal", url: "https://www.tum.de/en/", category: "Institution" },
      { label: "TUM Non-EU Tuition Fees & Waivers", url: "https://www.tum.de/en/studies/fees/tuition", category: "Fees" },
      { label: "TUM Language Certificates", url: "https://www.tum.de/en/studies/application/application-info-portal/language-certificates", category: "Admissions" },
      { label: "uni-assist VPD Portal", url: "https://www.uni-assist.de/en/", category: "Admissions" },
    ],
  },

  "hecf": {
    id: "hecf",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "HEC Paris (École des Hautes Études Commerciales de Paris)",
      foundedYear: "1881",
      locationSummary: "Jouy-en-Josas (340-acre wooded residential campus ~17 km southwest of Paris), France",
      campusLocations: ["Jouy-en-Josas Main Campus"],
      institutionType: "Private Grande École business school (CCI Paris Île-de-France)",
      historySummary:
        "Founded in 1881 by the Paris Chamber of Commerce, HEC Paris is consistently ranked among Europe's #1 business schools for its Master in Management (MiM), Specialized Masters in Finance/Sustainability, and MBA.",
      officialPortalUrl: "https://www.hec.edu",
    },
    coursesAndProgrammes: {
      summary: "Postgraduate & executive-focused Grande École specialising in Master in Management (MiM), Specialized MScs, MBA, Executive MBA, and PhD (no traditional standalone English 3-year Bachelor's, though offers BSc Data, Society & Organisations joint with Bocconi).",
      undergraduate: ["BSc Data, Society & Organisations (jointly offered with Bocconi University — confirm current track rules)"],
      postgraduate: [
        "Master in Management (MiM — Grande École, 2–3 yrs incl. optional gap year internships)",
        "MSc International Finance (MIF — #1 FT globally), MSc Sustainability & Social Innovation, MSc Marketing, MSc X-HEC Data Science for Business (with École Polytechnique)",
        "HEC Paris MBA (16 months full-time)",
      ],
      doctoral: ["PhD in Management (Finance, Strategy, Economics, Marketing — fully funded 5 years)"],
      specializations: ["Investment Banking & Private Equity", "Strategy Consulting (MBB)", "Luxury Brand Management & Tech", "Data Science with École Polytechnique"],
      durations: "MiM: 2 years academic (plus optional 1-yr Gap Year) · MSc: 10–18 months · MBA: 16 months · PhD: 5 years",
      languageOfInstruction: "English across all international MiM, MSc, MBA & PhD programmes",
      coursesUrl: "https://www.hec.edu/en/programs",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 intake fees",
      currency: "EUR",
      annualFeeSummary:
        "MiM ~€50,000–€55,000+ total 2-yr programme; Specialized MSc ~€30,000–€45,000+ total; MBA ~€98,000+ total; PhD students receive full tuition waiver + stipend.",
      undergraduateTuition: "Joint Bocconi–HEC BSc follows Bocconi/joint annual fee structure (~€16,500+/yr; verify directly).",
      postgraduateTuition: "MSc ~€30,000–€45,000 total; MiM ~€50,000–€55,000 total (across 2 yrs); MBA ~€98,000 total.",
      additionalCharges: "Compulsory French CVEC fee (~€103/yr), private/French social security registration (Ameli is free once enrolled, supplemental mutuelle optional), and €110–€200 app fee.",
      tuitionUrl: "https://www.hec.edu/en/master-s-programs/master-in-management/fees-and-funding",
    },
    admissionRequirements: {
      undergraduateEligibility: "Joint Bocconi-HEC degree follows joint admissions (high secondary percentile + SAT/ACT/Bocconi test).",
      postgraduateEligibility:
        "3-year or 4-year recognised Bachelor's degree (Indian 3-year BCom/BBA/BSc & 4-year BTech both eligible for MiM/MSc!); competitive GMAT / GRE / TAGE MAGE score, essays, 2 LORs, and Alumni/Jury interview.",
      indianStudentsGuidance:
        "Indian applicants apply either directly to HEC rounds OR via Join a School in France (SAI — single application covering HEC, ESSEC, ESCP, emlyon, SKEMA). Campus France Etudes en France procedure is mandatory prior to VLS-TS visa!",
      requiredSubjects: "Strong quantitative GMAT/GRE score and clear career coherence.",
      requiredDocuments: [
        "Academic transcripts & degree proof",
        "Official GMAT Focus / GRE score report (check waivers/targets)",
        "English test score (IELTS/TOEFL/TOEIC/Cambridge)",
        "Essays, CV & 2 professional/academic references",
      ],
      admissionsUrl: "https://www.hec.edu/en/master-s-programs/admissions",
    },
    englishRequirements: {
      ielts: "IELTS Academic 7.0+ recommended/standard benchmark.",
      toefl: "TOEFL iBT 100+ benchmark.",
      pte: "TOEIC (>850–900) and Cambridge C1/C2 accepted alongside IELTS/TOEFL; confirm PTE per round.",
      duolingo: "Generally not accepted as sole final proof — rely on IELTS, TOEFL, TOEIC, or Cambridge.",
      acceptedAlternatives: "Exemption possible if you completed an entire degree taught purely in English (check SAI vs direct HEC rules carefully; India varies by round).",
      englishUrl: "https://www.hec.edu/en/master-s-programs/admissions",
    },
    scholarships: {
      summary: "HEC Foundation awards significant merit & need-based scholarships automatically or via scholarship form upon admission alongside France's Eiffel Excellence Scholarship.",
      awards: [
        {
          name: "HEC Foundation Excellence & Diversity Scholarships",
          eligibility: "Admitted international MiM, MSc & MBA candidates assessed on GMAT/academics, interview & financial need.",
          awardAmount: "Typically €5,000–€25,000+ partial tuition reduction (MBA awards higher)",
          deadline: "Assessed during admission rounds 1–4",
          url: "https://www.hec.edu/en/master-s-programs/master-in-management/fees-and-funding",
        },
        {
          name: "France Excellence Eiffel & Charpak Scholarships",
          eligibility: "Eiffel (institution-nominated top international Master's/PhD admits) & Charpak (Indian citizens via Campus France India).",
          awardAmount: "Eiffel ~€1,181/mo + flights/health · Charpak €860/mo + tuition/visa waiver perks",
          deadline: "Eiffel (Autumn R1/R2); Charpak (Spring via Campus France India)",
          url: "https://www.inde.campusfrance.org/charpak-scholarships",
        },
      ],
      scholarshipsUrl: "https://www.hec.edu/en/mba-programs/mba/fees-funding/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "Unique for Paris-area schools: 340-acre wooded campus in Jouy-en-Josas housing 1,750+ residential units across 18 residence halls.",
      onCampusOptions: "Guaranteed priority campus rooms for international MiM/MSc/MBA first-years (~€600–€950/month; eligible for French CAF housing subsidy).",
      offCampusOptions: "Versailles, Jouy-en-Josas, or Paris RER C/Bus commuter apartments (€800–€1,400+/mo).",
      estimatedMonthlyLiving: "€1,100–€1,650/month (campus housing substantially reduces cost compared with living inside central Paris).",
      foodAndTransportNote: "RER C (Jouy-en-Josas) & frequent HEC shuttle buses connect to Paris (Porte d'Orléans / Châtelet ~35–45 min) and Versailles.",
      accommodationUrl: "https://www.hec.edu/en/campus-life/housing",
    },
    careerOpportunities: {
      careerServices: "HEC Career Center organizes dedicated investment banking, MBB consulting, luxury, and tech recruiting weeks + corporate treks in Paris & London.",
      internshipsAndPlacements: "MiM's signature optional Gap Year enables two 6-month full-time paid internships (often at Goldman Sachs, McKinsey, BCG, L'Oréal, LVMH).",
      industryConnections: "Top-3 European target campus for global bulge-bracket finance, strategy consulting, and European leadership programmes.",
      graduateEmploymentNote: "HEC publishes audited FT/institutional placement stats (~95–99% within 3 months across MBA/MiM); Indian graduates with Master's degrees qualify for France's 2-year RECE job-seeker permit!",
      careersUrl: "https://www.hec.edu/en/overview/career-prospects",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "Financial Times European Business Schools", rankOrStatus: "Consistently ranked #1 or #2 in Europe; #1 Global Master in Finance" },
      ],
      accreditations: ["Triple Crown Accredited (AACSB, EQUIS, AMBA)", "French Ministry of Higher Education (Grade de Master)"],
      degreeRecognition: "France's top Grande École business school credential recognized globally.",
      rankingsUrl: "https://www.hec.edu/en/overview/facts-and-figures/rankings",
    },
    campusAndStudentLife: {
      facilities: ["HEC Library & Digital Learning Hub", "18 On-Campus Residence Halls & Dining Commons", "Tennis courts, soccer pitches, fitness centre & forest trails"],
      clubsAndCommunity: "130+ student clubs including HEC Débats, HEC Finance, Entrepreneurship Club, and HEC India Society.",
      internationalCommunity: ">110 nationalities represented across the residential Jouy-en-Josas campus.",
      campusLifeUrl: "https://www.hec.edu/en/campus-life",
    },
    studentSupport: {
      internationalOffice: "International Student Office supports Campus France / VLS-TS visa validation, CAF housing allowance setup, and French social security.",
      academicSupport: "Career coaches, language labs (mandatory/optional French tracks), and faculty tutors.",
      wellbeingAndCounselling: "On-campus medical center, psychological counselling, and peer mentors.",
      supportUrl: "https://www.hec.edu/en/campus-life/student-services",
    },
    visaAndWork: {
      universityVisaSupport: "Provides official Admission Certificate & housing attestation needed for Campus France India (Etudes en France) & VLS-TS Student Visa.",
      universityComplianceUrl: "https://www.campusfrance.org/en",
      visaNote: "India's special bilateral 5-year / 2-year APS-France post-study visa (RECE for Master's graduates), 964 hrs/yr part-time limit, and VLS-TS funds thresholds are tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply in Rounds 1–4 either directly via HEC portal or through SAI (Join a School in France) for MiM.",
        "Submit GMAT/GRE, transcripts, essays, references & complete English/alumni interview.",
        "Complete Campus France India (Etudes en France) interview & apply for VLS-TS visa.",
      ],
      applicationFee: "MiM/MSc ~€110–€140 · MBA ~€200",
      intakes: ["September (main MiM, MSc & MBA intake)", "January (MBA Spring cohort)"],
      deadlines: "Rolling rounds Oct (Round 1 — best for Eiffel/scholarships), Jan (R2), Mar (R3), Apr (R4).",
      applicationPortalUrl: "https://www.hec.edu/en/master-s-programs/admissions",
    },
    advantagesAndConsiderations: {
      advantages: [
        "#1/#2 ranked European business school with world-leading London/Paris finance, consulting & luxury recruiting.",
        "Green 340-acre residential campus with housing + French CAF rent subsidy.",
        "Indian graduates with French Master's degrees benefit from generous French post-study work authorization.",
      ],
      considerations: [
        "High private Grande École tuition (€30k–€98k+ depending on programme) and competitive GMAT/GRE expectations.",
        "Learning French (B1–B2+) strongly accelerates permanent corporate roles in Paris compared with London/international tracks.",
      ],
    },
    faqs: [
      {
        question: "Can students with a 3-year Indian Bachelor's degree (BBA/BCom/BSc) apply for the HEC Paris MiM?",
        answer:
          "Yes. Both 3-year and 4-year Indian undergraduate degrees are eligible for HEC Paris's Master in Management (MiM) and MSc programmes alongside strong GMAT/GRE scores.",
      },
      {
        question: "Should Indian applicants apply directly to HEC or via SAI (Join a School in France)?",
        answer:
          "Indian applicants can apply through SAI if targeting multiple top French Grandes Écoles (HEC, ESSEC, ESCP, emlyon, SKEMA) with one dossier, or directly if applying solely to HEC Paris (note: only one channel per intake).",
      },
    ],
    sources: [
      { label: "HEC Paris Official Site", url: "https://www.hec.edu/en", category: "Institution" },
      { label: "HEC MiM Fees & Funding", url: "https://www.hec.edu/en/master-s-programs/master-in-management/fees-and-funding", category: "Fees" },
      { label: "HEC Campus Housing", url: "https://www.hec.edu/en/campus-life/housing", category: "Housing" },
      { label: "Campus France India", url: "https://www.inde.campusfrance.org", category: "Visa" },
    ],
  },

  "tudelft": {
    id: "tudelft",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Delft University of Technology (Technische Universiteit Delft — TU Delft)",
      foundedYear: "1842",
      locationSummary: "Delft (between Rotterdam and The Hague, Randstad corridor), Netherlands",
      campusLocations: ["TU Delft Campus (Mekelweg / Technopolis, Delft)"],
      institutionType: "Public research university (WO — 4TU Federation)",
      historySummary:
        "Founded in 1842, TU Delft is the Netherlands' oldest and largest technical university (~27,000 students), consistently ranked among Europe's top engineering, architecture, aerospace, and design institutions.",
      officialPortalUrl: "https://www.tudelft.nl/en",
    },
    coursesAndProgrammes: {
      summary: "All Master's programmes (~40+ MSc degrees) are taught 100% in English alongside select English-taught Bachelor's (Aerospace, Computer Science & Engineering, Applied Earth Sciences, Nanobiology).",
      undergraduate: [
        "BSc Aerospace Engineering (English — Numerus Fixus selective)",
        "BSc Computer Science & Engineering (English — Numerus Fixus selective)",
        "BSc Applied Earth Sciences / Nanobiology (joint with Erasmus MC)",
      ],
      postgraduate: [
        "MSc Computer Science, Data Science & AI Technology, Embedded Systems & Robotics",
        "MSc Aerospace Engineering, Civil Engineering, Mechanical Engineering & Sustainable Energy Technology",
        "MSc Architecture, Urbanism & Building Sciences / Design for Interaction / Industrial Design",
      ],
      doctoral: ["Salaried PhD positions (4-year paid employment contracts advertised on academictransfer.com)"],
      specializations: ["Aerospace & Space Systems", "Architecture & Urbanism (Top 3 globally QS)", "Quantum Technology (QuTech) & Hydraulic Engineering"],
      durations: "BSc (WO): 3 years (180 ECTS) · MSc: 2 years (120 ECTS) · PhD: 4 years",
      languageOfInstruction: "English for all MSc programmes and 4 international BSc programmes; Dutch for other BSc degrees",
      coursesUrl: "https://www.tudelft.nl/en/education/programmes",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 updated non-EEA schedule",
      currency: "EUR",
      annualFeeSummary:
        "UPDATED FEES: Non-EEA Master's (MSc) institutional tuition has risen to ~€22,000–€30,000+/year (2025/26 ~€22,290/yr rising ~€24k–€25k+ for 2026/27+ cohorts); Non-EEA BSc ~€17,000–€20,000+/yr. EU/EEA statutory fee ~€2,601–€2,695/yr.",
      undergraduateTuition: "Non-EEA BSc: ~€17,500–€20,000+/year (verify exact academic year cohort on tudelft.nl/tuition-fees).",
      postgraduateTuition: "Non-EEA MSc: ~€22,290/year (2025/26) up to ~€25,000+/year for recent cohorts (€44k–€50k+ total across 2-yr MSc).",
      additionalCharges: "Compulsory IND visa administration fee (~€243), mandatory Dutch health insurance (~€700/yr), and €100 Studielink/MSc application fee.",
      tuitionUrl: "https://www.tudelft.nl/en/education/practical-matters/tuition-fee-finances",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Dutch VWO equivalence — NOTE: Indian CBSE/ISC Class 12 alone is generally NOT equivalent to Dutch VWO! Indian students typically need 1 full year of recognised Indian Bachelor's (e.g., B.Tech/BSc Year 1) OR IB Diploma / A-Levels + TU Delft Numerus Fixus selection exam before Jan 15.",
      postgraduateEligibility:
        "4-year B.Tech / B.E. with minimum CGPA >=75%–80%+ (7.5–8.0+/10 from NAAC A/Tier-1/recognised Indian university), exact course match, GRE (mandatory for MSc Aerospace Engineering & select tracks), SOP & 2 LORs.",
      indianStudentsGuidance:
        "3-year Indian Bachelor's degrees generally do NOT satisfy Dutch WO MSc entry; apply with 4-year B.Tech/BE/BArch. For BSc Aerospace/CSE, register on Studielink before strict January 15 Numerus Fixus cutoff!",
      requiredSubjects: "Strict Calculus, Linear Algebra, Physics, and Programming credits audited per course.",
      requiredDocuments: [
        "Studielink + OSIRIS MSc/BSc dossier",
        "Official transcripts, grading scale & syllabus",
        "Verified English certificate + GRE (if required by track, e.g., Aerospace)",
        "SOP, CV, Portfolio (for Architecture/Industrial Design) & 2 LORs",
      ],
      admissionsUrl: "https://www.tudelft.nl/en/education/admission-and-application",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall with minimum 6.0 in each sub-score (BSc & MSc).",
      toefl: "TOEFL iBT 90 overall with minimum 21 in each section.",
      pte: "Not listed as standard direct substitute — submit IELTS Academic, TOEFL iBT, or Cambridge C1/C2.",
      duolingo: "Not accepted.",
      acceptedAlternatives: "Only prior full degrees completed inside Australia, Canada, Ireland, New Zealand, UK, or US qualify for English waiver — Indian applicants MUST submit IELTS/TOEFL/Cambridge.",
      englishUrl: "https://www.tudelft.nl/en/education/admission-and-application/msc-with-international-degree/admission-requirements/english-language-requirements",
    },
    scholarships: {
      summary: "Very selective full-ride scholarships with strict early December 1 deadlines.",
      awards: [
        {
          name: "Justus & Louise van Effen Excellence Scholarship",
          eligibility: "Admitted non-EU MSc applicants in the top 10% of their previous university cohort; must apply by December 1!",
          awardAmount: "Full tuition fee waiver per year + monthly living expense grant (~€11,500–€14,000+/yr)",
          deadline: "December 1 (strict — far earlier than April 1 general MSc deadline!)",
          url: "https://www.tudelft.nl/en/education/practical-matters/scholarships/justus-louise-van-effen-excellence-scholarships",
        },
        {
          name: "NL Scholarship (formerly Holland Scholarship) via TU Delft",
          eligibility: "Strong non-EEA MSc admits applying by Dec 1.",
          awardAmount: "€5,000 one-time first-year grant",
          deadline: "December 1",
          url: "https://www.tudelft.nl/en/education/practical-matters/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.tudelft.nl/en/education/practical-matters/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "Delft shares the Netherlands' severe student housing shortage; TU Delft Housing Service books DUWO rooms on a strict first-paid, first-served basis.",
      onCampusOptions: "DUWO / ROOM.nl furnished student studios & shared corridor flats (~€550–€950/month; pay full tuition/deposit early to unlock housing portal access).",
      offCampusOptions: "Delft, The Hague (~12 min train), or Rotterdam (~14 min train) private rooms (€700–€1,100+/month).",
      estimatedMonthlyLiving: "€1,250–€1,650/month living + TU Delft IND living proof-of-funds deposit.",
      foodAndTransportNote: "Compact biking town; Delft Station links The Hague (10 min), Rotterdam (15 min), and Schiphol Airport (~40 min).",
      accommodationUrl: "https://www.tudelft.nl/en/education/study-programme-orientation/preparing-your-stay/housing",
    },
    careerOpportunities: {
      careerServices: "TU Delft Career Centre + De Delftse Bedrijvendagen (Netherlands' largest technical career fair).",
      internshipsAndPlacements: "Mandatory/credit graduation thesis (6–9 months) frequently executed inside ASML, Airbus, Philips, Shell, TNO, or ESA ESTEC (Noordwijk).",
      industryConnections: "YES!Delft deep-tech incubator and Brainport / Randstad engineering industry.",
      graduateEmploymentNote: "Graduates obtain 12-month Dutch Orientation Year (Zoekjaar) permit; high English-speaking engineering hiring across ASML, Dutch semiconductors, offshore energy & robotics.",
      careersUrl: "https://www.tudelft.nl/en/student/career-centre",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings by Subject", rankOrStatus: "Top 3–15 globally in Architecture, Civil Engineering & Mechanical/Aerospace; Top 50 globally overall" },
      ],
      accreditations: ["NVAO accredited Dutch public research university", "4TU Federation & CESAER"],
      degreeRecognition: "World-leading European WO Engineering & Architecture qualification.",
      rankingsUrl: "https://www.tudelft.nl/en/about-tu-delft/facts-and-figures/rankings",
    },
    campusAndStudentLife: {
      facilities: ["Iconic grass-roofed TU Delft Library", "DREAM Hall (student solar car, hyperloop & rocket teams)", "X TU Delft sports & culture centre"],
      clubsAndCommunity: "Over 100 student clubs including Nuna Solar Team, Delft Hyperloop, and Indian Students Association Delft (ISAD).",
      internationalCommunity: ">30% international MSc cohort from 120+ countries.",
      campusLifeUrl: "https://www.tudelft.nl/en/student/life-in-delft",
    },
    studentSupport: {
      internationalOffice: "Central International Office handles IND MVV visa/residence permit filing and Introduction Week (OWEE).",
      academicSupport: "Academic Counsellors per faculty, Writing Centre, and disability accommodations.",
      wellbeingAndCounselling: "Student Psychologists & Career & Counselling Services.",
      supportUrl: "https://www.tudelft.nl/en/student/counselling",
    },
    visaAndWork: {
      universityVisaSupport: "TU Delft submits MVV/residence permit application to IND once you transfer first-year tuition + statutory IND living deposit (~June deadline).",
      universityComplianceUrl: "https://www.tudelft.nl/en/education/practical-matters/visa-residence-permit",
      visaNote: "Dutch IND deposit verification, 16 hr/wk work permit rules, and 1-year Zoekjaar permit follow Netherlands law summarized in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Register on Studielink and complete TU Delft OSIRIS application + €100 fee.",
        "For Scholarships: apply by December 1 · For Numerus Fixus BSc: Jan 15 · General non-EEA MSc: April 1.",
        "Pay first-year tuition + IND living deposit quickly once admitted to access Housing Portal.",
      ],
      applicationFee: "€100 non-refundable application fee",
      intakes: ["September (sole main intake for BSc & MSc)"],
      deadlines: "Scholarship MSc deadline: Dec 1 · BSc Numerus Fixus: Jan 15 · Non-EEA MSc final: April 1 (rolling review).",
      applicationPortalUrl: "https://www.tudelft.nl/en/education/admission-and-application",
    },
    advantagesAndConsiderations: {
      advantages: [
        "World top-15 STEM, Aerospace, Architecture & Civil Engineering reputation with high European tech placement (ASML, ESA, Airbus).",
        "100% English MSc instruction and straightforward 1-year Zoekjaar work permit.",
      ],
      considerations: [
        "Sharp tuition rise for non-EU MSc students (~€22k–€25k+/yr = ~€45k–€50k+ tuition alone for 2 yrs).",
        "Strict Dec 1 cutoff for van Effen scholarships and Indian Class 12 CBSE/ISC generally NOT eligible for direct WO BSc entry without 1 yr Indian university or IB/A-Levels.",
        "Severe Dutch housing crunch requires immediate payment/registration upon offer.",
      ],
    },
    faqs: [
      {
        question: "Can Indian CBSE/ISC Class 12 graduates enter TU Delft BSc Aerospace or CSE directly?",
        answer:
          "Typically no — CBSE and ISC Class 12 diplomas alone are not rated equivalent to Dutch VWO pre-university diplomas. Indian students generally need one completed year of a recognised Indian B.Tech/BSc (or IB/A-Levels) plus clearing the Numerus Fixus selection exam by January 15.",
      },
      {
        question: "When must non-EU applicants apply to TU Delft for scholarships?",
        answer:
          "December 1 is the strict scholarship deadline for Justus & Louise van Effen Excellence and NL Scholarships, even though regular non-EEA MSc admissions stay open until April 1.",
      },
    ],
    sources: [
      { label: "TU Delft Official English Portal", url: "https://www.tudelft.nl/en", category: "Institution" },
      { label: "TU Delft Tuition Fees & Scholarships", url: "https://www.tudelft.nl/en/education/practical-matters/tuition-fee-finances", category: "Fees" },
      { label: "TU Delft MSc English Requirements", url: "https://www.tudelft.nl/en/education/admission-and-application/msc-with-international-degree/admission-requirements/english-language-requirements", category: "Admissions" },
      { label: "TU Delft Housing Guide", url: "https://www.tudelft.nl/en/education/study-programme-orientation/preparing-your-stay/housing", category: "Housing" },
    ],
  },

  "polimi": {
    id: "polimi",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Politecnico di Milano",
      foundedYear: "1863",
      locationSummary: "Milan (Leonardo & Bovisa campuses), with regional campuses in Como, Lecco, Cremona, Mantova & Piacenza, Italy",
      campusLocations: ["Milano Leonardo (Engineering & Architecture)", "Milano Bovisa (Design, Aerospace, Mechanical/Energy)", "Lecco / Como / Cremona / Piacenza / Mantova"],
      institutionType: "Public technical university",
      historySummary:
        "Founded in 1863, Politecnico di Milano is Italy's largest and highest-ranked technical university (~47,000 students), world-renowned for Architecture, Industrial & Fashion Design, and Engineering with unusually affordable public non-EU tuition.",
      officialPortalUrl: "https://www.polimi.it/en",
    },
    coursesAndProgrammes: {
      summary: "Majority of Master's of Science (Laurea Magistrale — ~40+ programmes) and Doctoral tracks are taught in English; Bachelor's (Laurea) are mostly Italian except select Architecture/Engineering tracks (e.g., Architectural Design, Civil Engineering).",
      undergraduate: [
        "BSc Architectural Design (English or Italian tracks)",
        "BSc Civil Engineering & Engineering Science (select English/hybrid tracks; TOL / ARCHED admission exam required)",
        "BSc Design della Comunicazione / Fashion / Industrial Product (predominantly Italian)",
      ],
      postgraduate: [
        "MSc Computer Science & Engineering, AI & Data, Cybersecurity (English)",
        "MSc Aeronautical, Mechanical, Electrical, Energy & Mobility Engineering (English)",
        "MSc Architecture & Urban Design, Product-Service-System Design, Integrated Product Design (English)",
      ],
      doctoral: ["PhD fellowships across Engineering, Architecture, Design & Urban Planning"],
      specializations: ["Industrial, Interior & Fashion Design (Top 10 globally)", "Architecture & Structural Civil Engineering", "Aerospace & Automotive Engineering"],
      durations: "Laurea (BSc): 3 years (180 ECTS) · Laurea Magistrale (MSc): 2 years (120 ECTS) · PhD: 3–4 years",
      languageOfInstruction: "English for nearly all international MSc tracks & selected BSc Architecture/Civil; Italian for most BSc programmes",
      coursesUrl: "https://www.polimi.it/en/education",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 public Lombardy schedule",
      currency: "EUR",
      annualFeeSummary:
        "Exceptional European value: non-EU full annual tuition is capped around ~€3,898–€3,900/year (~10–12x cheaper than US/UK/NL peers), and merit waivers or DSU need-based brackets reduce it further to ~€156–€900/yr!",
      undergraduateTuition: "Non-EU BSc flat max bracket ~€3,898/year (or lower via DSU economic indicator/scholarships).",
      postgraduateTuition: "Non-EU MSc flat max bracket ~€3,898–€3,950/year (pay in two installments ~€895 enrollment + balance).",
      additionalCharges: "Application evaluation fee (~€50 MSc), regional Lombardy tax (~€140) + stamp duty (~€16), and mandatory Italian SSN/private health insurance (~€700/yr if SSN chosen).",
      tuitionUrl: "https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "12 years of schooling (CBSE/ISC Class 12 qualifying for Italian university entry) + Declaration of Value (DOV) or CIMEA + passing PoliMi's TOL / ARCHED entrance exam.",
      postgraduateEligibility:
        "Recognised 3- or 4-year Bachelor's degree in a closely matching field (usually minimum 70–75%+ Indian CGPA; check country minimums), SOP, CV, 1 LOR, Portfolio (compulsory for Architecture & Design MSc!).",
      indianStudentsGuidance:
        "Apply via Universitaly pre-enrollment portal AFTER admission for your Italian Type-D student visa, and obtain CIMEA Statement of Comparability or Consulate Declaration of Value (DOV) for Indian transcripts.",
      requiredSubjects: "Portfolio mandatory for Architecture, Urban Planning & Design MSc; exact science/math GPA prerequisites for Engineering.",
      requiredDocuments: [
        "PoliMi Online Services MSc dossier + €50 fee",
        "Official transcripts, grading scale & detailed course descriptions",
        "Portfolio (Design/Architecture) + SOP & Reference letter",
        "CIMEA / DOV + Universitaly pre-enrollment for Italian visa",
      ],
      admissionsUrl: "https://www.polimi.it/en/prospective-students/how-to-apply",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.0–6.5+ (official PoliMi MSc minimum is typically IELTS 6.0 overall; higher competitive score helps Early Bird).",
      toefl: "TOEFL iBT 78–88+ (minimum 78 accepted per PoliMi language chart).",
      pte: "PTE Academic accepted per current PoliMi table (~59+); confirm latest admission call.",
      duolingo: "Not accepted as official language certificate.",
      acceptedAlternatives: "Medium of Instruction (MOI) certificate is accepted for selected Indian universities if officially stated on university letterhead — verify per admission call!",
      englishUrl: "https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-magistrale/language-requirements",
    },
    scholarships: {
      summary: "Generous automatic merit waivers (Early Bird window) plus Lombardy Region DSU need-based grants providing free meals, housing/stipend, and full tuition exemption.",
      awards: [
        {
          name: "PoliMi Merit-Based Scholarships (Platinum / Gold / Silver)",
          eligibility: "Automatically evaluated for Early Bird / Round 1 non-EU MSc applicants with top CGPA & portfolios (no separate essay needed in most calls).",
          awardAmount: "Tuition waiver + €5,000–€10,000/yr living stipend (Gold/Platinum tiers; confirm current call)",
          deadline: "Apply in First/Early Bird call (~Oct–Nov/Dec for September intake!)",
          url: "https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/scholarships",
        },
        {
          name: "DSU Regional Scholarship (Diritto allo Studio Universitario)",
          eligibility: "Need-based family income assessment (ISEE Parificato via CAF) open to all admitted international students meeting credit thresholds.",
          awardAmount: "Full tuition waiver + €3,000–€7,500+ annual cash/housing/meal package",
          deadline: "Usually July–August before academic year",
          url: "https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/financial-aid",
        },
      ],
      scholarshipsUrl: "https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "PoliMi Residence Halls (allocations heavily prioritize DSU/scholarship recipients) plus Milan private rooms.",
      onCampusOptions: "PoliMi Residenze (e.g., Galileo, Newton, Einstein, Marie Curie) ~€350–€650/month (competitive allocation).",
      offCampusOptions: "Lambrate, Città Studi, Bovisa, and suburban Milan shared flats (€550–€950+/month).",
      estimatedMonthlyLiving: "€950–€1,450/month in Milan (Italy's highest-rent city, offset by ~€3,900/yr public tuition).",
      foodAndTransportNote: "ATM Milan Metro M2 (Piola station directly at Leonardo Campus) & Passante S-rail (Bovisa); discounted student transit card ~€22/month or €200/year.",
      accommodationUrl: "https://www.residenze.polimi.it/en/",
    },
    careerOpportunities: {
      careerServices: "PoliMi Career Service organizes Career Day (large corporate recruiting fair), company workshops, and Italian/EU CV coaching.",
      internshipsAndPlacements: "Strong corporate placement partnerships with Pirelli, Ferrari, Leonardo Aerospace, ABB, STMicroelectronics, Accenture, Prada, and Armani.",
      industryConnections: "Anchors Milan's design, manufacturing, aerospace, and fintech corridor in Lombardy (Italy's economic engine).",
      graduateEmploymentNote: "PoliMi reports strong 1-year post-graduation employment rates; non-EU graduates can apply for Italy's 12-month residence permit to seek employment (permesso per attesa occupazione).",
      careersUrl: "https://www.careerservice.polimi.it/en-GB",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings by Subject", rankOrStatus: "#1 in Italy; Global Top 10 in Art & Design and Architecture; Top 25 Engineering & Technology" },
      ],
      accreditations: ["Italian Ministry of University and Research (MUR)", "Bologna EU-wide Laurea/Laurea Magistrale"],
      degreeRecognition: "Italy's highest-ranked public technical university degree recognized across Europe and globally.",
      rankingsUrl: "https://www.polimi.it/en/about-the-university/rankings",
    },
    campusAndStudentLife: {
      facilities: ["Leonardo Historic Campus & Renzo Piano Buildings", "Bovisa Design & Wind Tunnel Labs", "PoliMi Libraries & Giuriati Sports Centre"],
      clubsAndCommunity: "PoliMI Motorcycle Factory, Skyward Experimental Rocketry, Design workshops & Indian Student Network Milan.",
      internationalCommunity: "Over 8,000 international students (highest share in Italy) from 100+ nations.",
      campusLifeUrl: "https://www.polimi.it/en/campus-life",
    },
    studentSupport: {
      internationalOffice: "International Student Office supports Codice Fiscale tax ID, Permesso di Soggiorno postal kit, and Welcome Week.",
      academicSupport: "Equal Opportunity Unit, Buddy system, and subsidised Italian language classes.",
      wellbeingAndCounselling: "PoliPsi student psychological support & health clinic links.",
      supportUrl: "https://www.polimi.it/en/students/welcome-and-student-life",
    },
    visaAndWork: {
      universityVisaSupport: "Validates Universitaly pre-enrollment files required by the Italian Embassy/VFS Global in India for Study Visa Type D.",
      universityComplianceUrl: "https://www.universitaly.it",
      visaNote: "Italian Type-D student visa funds proof, Permesso di Soggiorno permit, 20 hr/wk work limit, and 12-month post-study search permit follow Italian law summarized in the Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Apply early during First Call (Sept–Nov/Dec for September intake) on PoliMi Online Services (€50 fee) to catch Merit Scholarships.",
        "Pay Administrative Fee (€895 approx) upon admission to secure seat.",
        "Submit Universitaly pre-enrollment + CIMEA/DOV & apply for Italian Study Visa Type D.",
      ],
      applicationFee: "€50 non-refundable MSc evaluation fee",
      intakes: ["September (1st Semester — main)", "February (2nd Semester — limited Engineering MScs only; no Arch/Design)"],
      deadlines: "First Call (Merit Scholarship priority): Oct–Nov/Dec · Second Call: Jan–Mar (exact dates published each September).",
      applicationPortalUrl: "https://www.polimi.it/en/prospective-students/how-to-apply",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Global Top-10 Design/Architecture & Top-25 Engineering education for max ~€3,900/year tuition (or €0–€900 with DSU/merit grants).",
        "Two intakes for Engineering MSc (Sep/Feb) and potential MOI acceptance for English proficiency.",
      ],
      considerations: [
        "Milan rental housing costs have climbed sharply (~€600–€950+/mo shared room) and Italian bureaucracy (Permesso di Soggiorno, Codice Fiscale, DOV/CIMEA) requires patience.",
        "Almost all undergraduate BSc degrees require Italian B1/B2 proficiency or competitive TOL/ARCHED exams.",
      ],
    },
    faqs: [
      {
        question: "Why is Politecnico di Milano tuition so affordable compared with UK, US, or Dutch universities?",
        answer:
          "As an Italian state-funded public university, PoliMi caps non-EU annual tuition near €3,898–€3,950/year — and high-achieving Early Bird admits or DSU need-based recipients frequently pay €0–€200 plus receive living grants.",
      },
      {
        question: "When should I apply to qualify for PoliMi Merit Scholarships?",
        answer:
          "Always apply in the First Call (Early Bird window, typically October to November/early December for the following September intake). Merit scholarships are automatically evaluated primarily during that first window.",
      },
    ],
    sources: [
      { label: "Politecnico di Milano Official English Site", url: "https://www.polimi.it/en", category: "Institution" },
      { label: "PoliMi Tuition Fees & DSU/Merit Aid", url: "https://www.polimi.it/en/students/tuition-fees-scholarships-and-financial-aid/scholarships", category: "Scholarships" },
      { label: "PoliMi Language Requirements", url: "https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-magistrale/language-requirements", category: "Admissions" },
      { label: "Universitaly Official Portal", url: "https://www.universitaly.it", category: "Visa" },
    ],
  },

  "tcd": {
    id: "tcd",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Trinity College Dublin (The University of Dublin)",
      foundedYear: "1592",
      locationSummary: "Central Dublin (College Green), Republic of Ireland",
      campusLocations: ["College Green Main Campus (Dublin 2)", "Trinity Hall Residences (Dartry, Dublin 6)", "Trinity Technology & Enterprise Campus"],
      institutionType: "Public historic research university",
      historySummary:
        "Founded by Royal Charter in 1592, Trinity College Dublin is Ireland's oldest and highest-ranked university (~20,000 students), renowned globally for Computer Science, Business, Engineering, Literature, and Biomedical Sciences.",
      officialPortalUrl: "https://www.tcd.ie",
    },
    coursesAndProgrammes: {
      summary: "Offers 4-year Honours Bachelor's degrees, integrated 5-year MAI Engineering/Computer Science tracks, and 1-year taught Master's across 3 faculties (Arts/Humanities/SocSci, STEM, Health Sciences).",
      undergraduate: [
        "BA (Mod) Computer Science / Computer Science & Business",
        "BAI Civil, Electronic, Mechanical, Biomedical & Computer Engineering (4 or 5-yr MAI)",
        "BESS (Business, Economics & Social Studies) & Global Business",
      ],
      postgraduate: [
        "MSc Computer Science (Data Science, Intelligent Systems, AR/VR, Future Networked Systems — 1 yr)",
        "MSc Finance, Business Analytics, International Management & MBA (Trinity Business School)",
        "MSc Pharmaceutical Sciences, Immunology & Energy Science",
      ],
      doctoral: ["PhD & MPhil research programmes (3–4 years)"],
      specializations: ["Data Science & Intelligent Systems", "Trinity Business School (Triple Crown)", "Biomedical & Neuroscience (TBSI)"],
      durations: "Honours Bachelor's: 4 years (MAI Engineering: 5 yrs) · Taught Master's (PG): 1 year · PhD: 4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.tcd.ie/courses/",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 non-EU schedule",
      currency: "EUR",
      annualFeeSummary:
        "Non-EU UG tuition ranges ~€22,000–€31,500+/year (Medicine/Dentistry higher ~€50k+); 1-year Taught Master's ~€18,500–€38,000+ depending on school.",
      undergraduateTuition: "Arts/Humanities/Business ~€22,000–€25,500/yr; Engineering, CS & Sciences ~€27,500–€31,500+/yr.",
      postgraduateTuition: "Humanities ~€18,500–€22,000; Trinity Business School ~€22,500–€39,500 (MBA); Engineering & CS MSc ~€26,500–€28,500+ total for 1 year.",
      additionalCharges: "Compulsory non-EU Student Sports & Levy (~€200+/yr), Irish IRP registration fee (€300), and mandatory private medical insurance (~€150–€650/yr).",
      tuitionUrl: "https://www.tcd.ie/academicregistry/fees-and-payments/",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Recognised 12-year school qualification (Indian CBSE/ISC Class 12 typically ~80–90%+ overall + subject minimums in Maths/Science).",
      postgraduateEligibility:
        "Honours Bachelor's degree (equivalent to Irish 2:1 / ~60–65%+ Indian First Class depending on awarding university tier), SOP, CV, 2 LORs.",
      indianStudentsGuidance:
        "Trinity accepts CBSE, ISC & select State Boards for direct 4-year Honours UG entry and both 3-year and 4-year Indian Bachelor's degrees for 1-year Master's entry (First Class ~60%+ competitive; confirm per MSc).",
      requiredSubjects: "Higher/Grade 12 Mathematics (min ~75–85%+) essential for Engineering, CS, and Finance tracks.",
      requiredDocuments: [
        "Trinity direct online portal application (€55 fee per application)",
        "Certified school/university mark sheets & degree certificates",
        "SOP, CV & 2 Academic/Professional References",
        "IELTS/TOEFL/PTE/Duolingo score report",
      ],
      admissionsUrl: "https://www.tcd.ie/study/country/india/",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall with no individual band below 6.0 (some Law/Med programmes ask 7.0).",
      toefl: "TOEFL iBT 88–90 overall (min 20 in Writing).",
      pte: "PTE Academic 63 overall (no section below 59).",
      duolingo: "Duolingo English Test accepted at 120 overall (min 105 in each subscore — verify current academic cycle on tcd.ie!).",
      acceptedAlternatives: "Confirmed India-specific CBSE/ISC Class 12 English exemption (typically ~80%+) applies ONLY to select UG courses — confirm directly on tcd.ie/study/country/india.",
      englishUrl: "https://www.tcd.ie/study/apply/admission-requirements/english-language/",
    },
    scholarships: {
      summary: "Dedicated India merit scholarships alongside Trinity Global Excellence Awards and Ireland's Government International Education Scholarships (GOI-IES).",
      awards: [
        {
          name: "Trinity India Undergraduate & STEM Scholarships",
          eligibility: "Offer-holders domiciled in India demonstrating strong academic merit & leadership essay.",
          awardAmount: "UG ~€5,000/yr to €36,000 across 4 yrs (check current year allocation); PG Global Excellence €3,000–€5,000+",
          deadline: "Rolling rounds typically Feb–May",
          url: "https://www.tcd.ie/study/country/india/scholarships/",
        },
        {
          name: "Government of Ireland International Education Scholarship (GOI-IES)",
          eligibility: "Admitted non-EU Master's/PhD candidates demonstrating top academic/leadership impact.",
          awardAmount: "Full 1-year tuition waiver + €10,000 living stipend",
          deadline: "Usually March each year",
          url: "https://hea.ie/policy/internationalisation/goi-ies/",
        },
      ],
      scholarshipsUrl: "https://www.tcd.ie/study/international/scholarships/",
    },
    accommodationAndLiving: {
      housingSummary: "Historic on-campus Cobble rooms (primarily upperclass/scholars), Trinity Hall in Dartry (~4 km south), and severe Dublin private rental shortage.",
      onCampusOptions: "Trinity Hall (first-year UG priority, Luas tram connection) & campus rooms (~€7,500–€10,500/academic year).",
      offCampusOptions: "Private Dublin student accommodations (Yugo, ApartO, Kavanagh Court) and shared rentals ~€950–€1,550+/month.",
      estimatedMonthlyLiving: "€1,300–€1,950/month in Dublin (housing represents the largest expense).",
      foodAndTransportNote: "Central campus sits directly on Dublin's Luas Red & Green tram lines, DART commuter rail, and Dublin Bus network.",
      accommodationUrl: "https://www.tcd.ie/accommodation/",
    },
    careerOpportunities: {
      careerServices: "Trinity Careers Service hosts tech, consulting, and pharma fairs directly at Europe's Silicon Docks hub.",
      internshipsAndPlacements: "Many MAI/BSc degrees include credit-bearing industry placements; 1-year MSc graduates feed directly into Dublin multinationals.",
      industryConnections: "Dublin hosts European HQs for Google, Meta, Stripe, Microsoft, LinkedIn, Amazon, Accenture, and Pfizer.",
      graduateEmploymentNote: "Master's (NFQ Level 9) graduates qualify for Ireland's 2-year Stamp 1G Third Level Graduate Scheme (1-year for Level 8 Honours UG).",
      careersUrl: "https://www.tcd.ie/Careers/",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "#1 in Ireland; Top 80–90 globally" },
      ],
      accreditations: ["Quality and Qualifications Ireland (QQI)", "Engineers Ireland (Washington Accord)", "Triple Crown Business School (AACSB, EQUIS, AMBA)"],
      degreeRecognition: "Ireland's premier public university qualification recognized across EU, UK & global employers.",
      rankingsUrl: "https://www.tcd.ie/about/facts/",
    },
    campusAndStudentLife: {
      facilities: ["Long Room Old Library & Book of Kells + modern Hamilton/Ussher Libraries", "Trinity Business School & Biomedical Sciences Institute", "Trinity Sport Centre & Pearse Street pool"],
      clubsAndCommunity: "Over 170 societies and 50 sports clubs including Trinity Indian Society and Enactus.",
      internationalCommunity: ">28% international student population from 120+ countries.",
      campusLifeUrl: "https://www.tcd.ie/students/",
    },
    studentSupport: {
      internationalOffice: "Trinity Global Office & Global Room provide orientation, banking setup, IRP guidance, and peer mentors.",
      academicSupport: "Personal Tutor system (every UG assigned a faculty Tutor), Student Learning Development, and Disability Service.",
      wellbeingAndCounselling: "Student Counselling Service and College Health Service on campus.",
      supportUrl: "https://www.tcd.ie/students/supports-services/",
    },
    visaAndWork: {
      universityVisaSupport: "Issues official Visa Letter once offer is unconditional and minimum tuition deposit is cleared for Irish Immigration (ISD) visa filing.",
      universityComplianceUrl: "https://www.tcd.ie/study/international/immigration/",
      visaNote: "Irish Study Visa living funds proof (€10,000+ min), IRP card registration, 20/40 hr work permissions, and Stamp 1G (2 yrs Master's / 1 yr Bachelor's) are tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply directly on Trinity's portal (€55 fee) — rolling admissions open Oct/Nov.",
        "Upload transcripts, references, SOP & IELTS/TOEFL/Duolingo.",
        "Pay deposit to lock seat and apply for Trinity Hall housing + Irish Study Visa via VFS India.",
      ],
      applicationFee: "€55 direct online application fee",
      intakes: ["September (main UG & PG intake)"],
      deadlines: "Rolling from October; non-EU recommended by February–March (popular MSc CS/Business seats fill earlier; UG final ~May/June).",
      applicationPortalUrl: "https://www.tcd.ie/study/apply/",
    },
    advantagesAndConsiderations: {
      advantages: [
        "#1 Irish university right in downtown Dublin beside European HQs of Google, Meta, Stripe & Microsoft.",
        "1-year English-taught Master's + generous 2-year Stamp 1G post-study work permission in an English-speaking EU nation.",
        "Accepts Duolingo English Test (120) alongside IELTS/TOEFL/PTE.",
      ],
      considerations: [
        "Severe Dublin housing crunch and high student apartment prices (€1,000–€1,550+/mo).",
        "High 1-year international tuition and visa funding requirements; seats fill on rolling basis early in the cycle.",
      ],
    },
    faqs: [
      {
        question: "Does Trinity College Dublin accept Duolingo English Test for Indian students?",
        answer:
          "Yes — Trinity generally accepts Duolingo English Test (minimum score 120 with at least 105 in subscores) for standard UG/PG admissions alongside IELTS 6.5 and TOEFL 88–90. Always double-check your exact academic year chart.",
      },
      {
        question: "What post-study work permission do Trinity graduates receive in Ireland?",
        answer:
          "Graduates of an Irish NFQ Level 9 Master's degree qualify for a 24-month (2-year) Stamp 1G Third Level Graduate work visa; Honours Level 8 Bachelor's graduates qualify for 12 months.",
      },
    ],
    sources: [
      { label: "Trinity College Dublin Official Site", url: "https://www.tcd.ie", category: "Institution" },
      { label: "Trinity Study — India Entry & Scholarships", url: "https://www.tcd.ie/study/country/india/", category: "Admissions" },
      { label: "Trinity Tuition Fees", url: "https://www.tcd.ie/academicregistry/fees-and-payments/", category: "Fees" },
      { label: "Trinity Accommodation & Living", url: "https://www.tcd.ie/accommodation/", category: "Housing" },
    ],
  },

  "ku-leuven": {
    id: "ku-leuven",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "KU Leuven (Katholieke Universiteit Leuven)",
      foundedYear: "1425",
      locationSummary: "Leuven (plus Brussels, Antwerp & Ghent campuses across Flanders), Belgium",
      campusLocations: ["Leuven Historic & Arenberg Science/Engineering Campus", "Brussels Campus (Business/Arts)", "Antwerp / Ghent Technology Campuses"],
      institutionType: "Public-funded historic research university (Flemish Community)",
      historySummary:
        "Founded in 1425, KU Leuven is one of Europe's oldest and most innovative universities (frequently ranked Europe's #1 most innovative university by Reuters), tightly integrated with world-leading semiconductor institute imec.",
      officialPortalUrl: "https://www.kuleuven.be/english",
    },
    coursesAndProgrammes: {
      summary: "Offers ~100+ English-taught Master's degrees and 5+ full English-taught Bachelor's programmes alongside extensive Dutch tracks.",
      undergraduate: [
        "BSc Engineering Technology (Group T Leuven — English)",
        "BBA Business Administration (Brussels Campus — English)",
        "BSc Business Engineering (Brussels Campus — English)",
        "BA Philosophy (Leuven — English)",
      ],
      postgraduate: [
        "MSc Artificial Intelligence, Computer Science, Mathematical Engineering & Nanoscience",
        "MSc Mechanical, Electrical, Chemical, Biochemical & Civil Engineering",
        "Master of Business Administration (MBA) / MSc International Business & Economics / LLM International & European Law",
      ],
      doctoral: ["Funded PhD tracks across Science, Engineering & Technology (Arenberg Doctoral School)"],
      specializations: ["Semiconductors & Nanoelectronics (with imec)", "Biomedical Sciences & Biotechnology", "European Business, Law & Philosophy"],
      durations: "Bachelor's: 3 years (180 ECTS) · Master's: 1 or 2 years (60 or 120 ECTS) · PhD: 4 years",
      languageOfInstruction: "English for international Bachelor's & Master's tracks; Dutch for domestic tracks",
      coursesUrl: "https://www.kuleuven.be/english/education/programmes",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 Flemish Community schedule",
      currency: "EUR",
      annualFeeSummary:
        "Exceptionally affordable European research tuition: EEA students pay ~€1,157/yr; non-EEA students pay ~€1,157–€9,500+/year depending strictly on the faculty/degree (standard Master's often €3,500–€7,700+/yr, BBA/Engineering Tech ~€4k–€7k).",
      undergraduateTuition: "Non-EEA BSc Engineering Technology / BBA ~€4,100–€7,700+/year (verify exact degree fee in programme lookup).",
      postgraduateTuition: "Non-EEA MSc range widely from ~€1,157 (select social/arts) up to €3,500–€9,500+/year (Engineering, Computer Science & Business).",
      additionalCharges: "€90–€105 non-refundable application fee; Belgian municipal/visa admin & health mutuality insurance (~€150–€350/yr).",
      tuitionUrl: "https://www.kuleuven.be/english/education/student/fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Secondary school diploma + SAT or ACT (mandatory or strongly specified for BBA/Business Engineering & Engineering Technology for non-EEA CBSE applicants; plus OMPT-A/D math exam where listed).",
      postgraduateEligibility:
        "Recognised 4-year B.Tech/BE or strong 3-year Honours Bachelor's (depending on degree), high GPA (~75%+ Indian benchmark), GRE (mandatory for several non-EEA Engineering/CS Master's!), SOP & 2 LORs.",
      indianStudentsGuidance:
        "Indian CBSE/ISC Class 12 candidates for English BSc/BBA must usually submit SAT/ACT/OMPT math scores as specified. For MSc Engineering/AI, verify whether a GRE test is strictly mandatory before the March 1 non-EEA cutoff.",
      requiredSubjects: "Strong Mathematics/Calculus and Science credits; SAT/OMPT math where listed.",
      requiredDocuments: [
        "KU Leuven online admission dossier (€90 fee)",
        "Certified school/university transcripts & degree certificate",
        "GRE (PG Engineering/CS where listed) or SAT/OMPT (UG)",
        "IELTS/TOEFL report + SOP + 2 academic references",
      ],
      admissionsUrl: "https://www.kuleuven.be/english/admissions",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5–7.0 overall (typical MSc minimum 6.5 with no section below 6.0; some faculties ask 7.0).",
      toefl: "TOEFL iBT 79–94+ overall (verify exact faculty table; often 90–94 with section mins).",
      pte: "Not universally accepted; IELTS/TOEFL/Cambridge remain standard.",
      duolingo: "Explicitly NOT accepted by KU Leuven Admissions.",
      acceptedAlternatives: "Exemption applies ONLY to degrees awarded in Australia, Canada, Ireland, New Zealand, UK, or US — Indian degrees generally require IELTS/TOEFL.",
      englishUrl: "https://www.kuleuven.be/english/admissions/lang/lang-test",
    },
    scholarships: {
      summary: "Selective Flemish government & faculty excellence scholarships for high-GPA non-EEA Master's students.",
      awards: [
        {
          name: "Master Mind Scholarship (Flemish Ministry of Education)",
          eligibility: "Outstanding international Master's admits nominated via KU Leuven (min GPA ~3.5/4.0 equivalent).",
          awardAmount: "€10,000 living grant + tuition reduced to statutory EU level",
          deadline: "KU Leuven internal cutoff typically January 15 (very early!)",
          url: "https://www.studyinflanders.be/scholarships/master-mind-scholarships",
        },
        {
          name: "Science@Leuven & Inspiring the Outstanding Scholarships",
          eligibility: "Top-10% admitted international applicants to Faculty of Science or selected engineering/humanities MSc programmes.",
          awardAmount: "Up to €12,000/yr + tuition waiver perks (Science@Leuven)",
          deadline: "Mid-January / Mid-February",
          url: "https://www.kuleuven.be/english/admissions/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.kuleuven.be/english/admissions/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "University residence halls plus extensive Leuven private student rooms ('kots') regulated via the official Kotwijs quality label.",
      onCampusOptions: "KU Leuven subsidised & university residences (€420–€650/month; apply early via central housing portal).",
      offCampusOptions: "Private 'kot' student rooms across Leuven listed on Kotwijs.be (~€480–€750/month).",
      estimatedMonthlyLiving: "€1,000–€1,350/month in Leuven (plus Belgian Embassy blocked account / solvability ~€800+/month minimum).",
      foodAndTransportNote: "Leuven is Belgium's premier bicycle town (~20–25 min by fast train from Brussels Airport and Brussels Central); student bus pass ~€26/year.",
      accommodationUrl: "https://www.kuleuven.be/english/life-at-ku-leuven/housing",
    },
    careerOpportunities: {
      careerServices: "KU Leuven Career Zone & Student Career Center host job fairs, workshops, and alumni mentorship.",
      internshipsAndPlacements: "Deep semiconductor, biotech, and European research hiring via imec (headquartered in Leuven!), Johnson & Johnson, NXP, and Brussels EU institutions.",
      industryConnections: "Consistently top-ranked European university for patents, tech spin-offs, and imec nanotech collaboration.",
      graduateEmploymentNote: "Belgium offers a 12-month post-graduation 'search year' residence permit for non-EEA graduates to find employment or launch a business.",
      careersUrl: "https://www.kuleuven.be/english/life-at-ku-leuven/career",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "THE / QS World University Rankings", rankOrStatus: "#1 in Belgium; Top 45–65 globally" },
      ],
      accreditations: ["NVAO (Flemish-Dutch Accreditation Organisation)", "LERU (League of European Research Universities)"],
      degreeRecognition: "Flagship Belgian public-funded Bologna degree recognized worldwide.",
      rankingsUrl: "https://www.kuleuven.be/english/about-ku-leuven/facts-and-figures",
    },
    campusAndStudentLife: {
      facilities: ["Historic 15th-century University Hall & University Library", "Arenberg Castle Engineering Campus & imec labs", "University Sports Centre"],
      clubsAndCommunity: "Over 100 faculty student associations ('kringen'), Pangaea Intercultural Meeting Centre & Indian Student Association Leuven.",
      internationalCommunity: ">13,000 international students from 150+ nations in a vibrant student town.",
      campusLifeUrl: "https://www.kuleuven.be/english/life-at-ku-leuven",
    },
    studentSupport: {
      internationalOffice: "Pangaea & Admissions Office support municipal registration, blocked account confirmation, and Orientation Days.",
      academicSupport: "Study Advice Service (Studieadvies) and academic tutors.",
      wellbeingAndCounselling: "Student Health Centre & Psychological Support Services.",
      supportUrl: "https://www.kuleuven.be/english/studentservices",
    },
    visaAndWork: {
      universityVisaSupport: "Provides official Admission Letter + optional KU Leuven Blocked Account financial solvability service for Belgian D-visa filing.",
      universityComplianceUrl: "https://www.kuleuven.be/english/life-at-ku-leuven/immigration-residence",
      visaNote: "Belgian student D-visa APS/solvability, 20 hr/wk work cap, and 1-year Search Year permit follow Belgian federal/Flemish immigration rules tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Verify specific programme SAT/GRE/OMPT & English prerequisites.",
        "Apply online via KU Leuven Admissions Web App (€90 fee) — early Jan for scholarships, before March 1 for non-EEA.",
        "Arrange visa solvability (KU Leuven blocked account or Annex 32) and Belgian D-visa via VFS India.",
      ],
      applicationFee: "€90 non-refundable assessment fee",
      intakes: ["September (sole main intake)"],
      deadlines: "Scholarship deadline: mid-January · Non-EEA final deadline: March 1 · EEA: June 1.",
      applicationPortalUrl: "https://www.kuleuven.be/english/admissions/apply",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Top-65 global research university at moderate non-EEA tuition (€3,500–€9,500/yr) compared with NL/UK/US peers.",
        "Direct research link to world-leading semiconductor institute imec and proximity to Brussels.",
      ],
      considerations: [
        "Does NOT accept Duolingo English Test and enforces strict March 1 non-EEA cutoff.",
        "KU Leuven does not automatically guarantee housing; search early via Kotwijs.",
      ],
    },
    faqs: [
      {
        question: "Does KU Leuven accept Duolingo or MOI letters from Indian students?",
        answer:
          "No. KU Leuven explicitly does not accept the Duolingo English Test or Indian Medium of Instruction (MOI) certificates. Submit valid IELTS Academic (6.5–7.0), TOEFL iBT, or Cambridge C1/C2 scores.",
      },
      {
        question: "Why is Leuven popular for Electrical Engineering, AI, and Semiconductors?",
        answer:
          "Leuven hosts the global headquarters of imec, one of the world's foremost nanoelectronics and semiconductor R&D centers, collaborating tightly on KU Leuven MSc & PhD tracks.",
      },
    ],
    sources: [
      { label: "KU Leuven English Portal", url: "https://www.kuleuven.be/english", category: "Institution" },
      { label: "KU Leuven Tuition Fees", url: "https://www.kuleuven.be/english/education/student/fees", category: "Fees" },
      { label: "KU Leuven English Proficiency Rules", url: "https://www.kuleuven.be/english/admissions/lang/lang-test", category: "Admissions" },
      { label: "KU Leuven Scholarships", url: "https://www.kuleuven.be/english/admissions/scholarships", category: "Scholarships" },
    ],
  },

  "ub": {
    id: "ub",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "University of Barcelona (Universitat de Barcelona — UB)",
      foundedYear: "1450",
      locationSummary: "Barcelona (Catalonia), Spain",
      campusLocations: ["Historic Gran Via Humanities Campus", "Diagonal Portal del Coneixement (Science/Economics)", "Mundet / Bellvitge / Medicina"],
      institutionType: "Public comprehensive research university",
      historySummary:
        "Founded in 1450, the University of Barcelona is Spain's highest-ranked comprehensive public university (~63,000 students), distinguished across Economics, Life Sciences, Biomedicine, Physics, and Humanities.",
      officialPortalUrl: "https://web.ub.edu/en/",
    },
    coursesAndProgrammes: {
      summary: "Majority of undergraduate degrees are taught in Catalan and Spanish; offers selected full English-taught Master's degrees and English-track Business/Economics/Bioinformatics modules.",
      undergraduate: [
        "Grado in Business Administration & Management (English track available)",
        "Grado in Economics, International Business & Medicine / Biomedical Sciences (Spanish/Catalan core)",
      ],
      postgraduate: [
        "Master in Economics, International Business (IB), Data Science & Fundamental Principles of Data Science (English)",
        "Master in Biomedicine, Biotechnology, Artificial Intelligence (inter-university) & Marine Biodiversity (English)",
      ],
      doctoral: ["Doctoral School PhDs across 45+ programmes (affordable annual registration fees)"],
      specializations: ["Economics & Quantitative Finance", "Biomedicine & Hospital Clínic Research", "Data Science & AI (Barcelona Supercomputing ecosystem)"],
      durations: "Grado (UG): 4 years (240 ECTS) · Master Universitario: 1–2 years (60–120 ECTS) · PhD: 3–4 years",
      languageOfInstruction: "Spanish & Catalan across most UG degrees; English across designated Master's & select UG Business tracks",
      coursesUrl: "https://web.ub.edu/en/web/estudis",
    },
    tuitionFees: {
      academicYear: "2025–2026 Catalonia public decree",
      currency: "EUR",
      annualFeeSummary:
        "Affordable Catalan public tuition (note Catalonia updates non-EU credit fees): Public Grado ~€1,100–€2,000+/yr (EU/resident rates) up to ~€3,000–€5,000+/yr non-EU/Master's; UB-specific Master's (títols propis) charge ~€4,000–€9,000+.",
      undergraduateTuition: "Public Bachelor's typically ~€1,100–€2,500+/yr depending on experimental credit weight & EU/non-EU status.",
      postgraduateTuition: "Official Master Universitario ~€1,900–€5,200+/yr for 60 ECTS (higher for UB-specific private-fee titles).",
      additionalCharges: "Pre-enrollment fee (~€30.21), credential verification (homologación/UNEDasiss for UG), and mandatory private health insurance for visa.",
      tuitionUrl: "https://web.ub.edu/en/web/estudis/preus-beques",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Indian CBSE/ISC Class 12 must undergo Spanish Credential Evaluation (UNEDasiss PCE / homologación del título de bachiller) + PCE/EBAU subject exams before Spanish university admission.",
      postgraduateEligibility:
        "Recognised 3- or 4-year Bachelor's degree in an aligned field (official apostilled/legalised transcripts + Bachelor's diploma required for Spanish public Master's), SOP, CV & academic recommendations.",
      indianStudentsGuidance:
        "Crucial for Spain: official Indian Bachelor's degree & transcripts MUST be Hague Apostilled (MEA India) and formally translated into Spanish if required! Check whether your target UB Master's is an 'Official Master' (valid for PhD/visas) vs 'Títol propi'.",
      requiredSubjects: "Math/Statistics prerequisites for Economics & Data Science Master's.",
      requiredDocuments: [
        "Apostilled Degree & Transcripts (Hague Apostille)",
        "Statement of previous official degree eligibility for postgraduate study",
        "UNEDasiss credential (for UG) + English/Spanish proficiency",
      ],
      admissionsUrl: "https://web.ub.edu/en/web/estudis/acces-i-admissio",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.0–6.5+ (B2/C1 level) for English-taught Master's & Business UG track.",
      toefl: "TOEFL iBT 80–90+.",
      pte: "PTE / Cambridge B2 First or C1 Advanced accepted.",
      duolingo: "Not standard for official Spanish public university admissions.",
      acceptedAlternatives: "Spanish DELE/SIELE (B2+) required for Spanish-taught degrees; Catalan support offered free upon arrival.",
      englishUrl: "https://web.ub.edu/en/web/estudis",
    },
    scholarships: {
      summary: "Limited institutional scholarships; funding relies mostly on national Spanish/MAEC-AECID grants and modest Master's fee reductions.",
      awards: [
        {
          name: "MAEC-AECID & Catalan AGAUR Fellowships",
          eligibility: "Competitive national/regional fellowships (check current country eligibility & PhD FI-AGAUR grants).",
          awardAmount: "Tuition + living stipend (PhD FI grants salaried)",
          deadline: "Varies annually (Autumn/Spring)",
          url: "https://web.ub.edu/en/web/estudis/beques-ajuts",
        },
      ],
      scholarshipsUrl: "https://web.ub.edu/en/web/estudis/beques-ajuts",
    },
    accommodationAndLiving: {
      housingSummary: "BCRU (Barcelona Centre Universitari) network & affiliated Colegio Mayors/Residences (e.g., Penyafort-Montserrat) plus shared Barcelona flats.",
      onCampusOptions: "UB Affiliated Residence Halls (~€700–€1,200/month depending on meals).",
      offCampusOptions: "Eixample, Sants, Gràcia, and Les Corts shared rooms (~€550–€950+/month).",
      estimatedMonthlyLiving: "€1,100–€1,550/month in Barcelona.",
      foodAndTransportNote: "TMB Barcelona Metro & T-Jove youth transport pass (~€44/quarter unlimited!) connects all UB campuses affordably.",
      accommodationUrl: "https://www.resahousing.com/en/barcelona/",
    },
    careerOpportunities: {
      careerServices: "Servei d'Atenció a l'Estudiant (SAE) & UB Feina UB portal connect students with internships (prácticas en empresas).",
      internshipsAndPlacements: "Strong corporate links across Barcelona's pharma/biotech hub, banking, tourism tech, and Barcelona Supercomputing ecosystem.",
      industryConnections: "Key European startup & mobile tech hub (22@ Innovation District & Mobile World Congress city).",
      graduateEmploymentNote: "Spain's residence permit for job-seeking/entrepreneurship offers up to 12–24 months post-Master's (confirm current Spanish Ley de Extranjería rule); Spanish proficiency is vital for local hiring.",
      careersUrl: "https://www.ub.edu/sae/orientacio/",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS / Shanghai (ARWU) / US News", rankOrStatus: "Consistently #1 in Spain across comprehensive global rankings; Top 160–180 globally QS" },
      ],
      accreditations: ["AQU Catalunya", "Ministerio de Universidades (Spain)", "LERU member"],
      degreeRecognition: "Spain's premier public Bologna degree recognized across Europe.",
      rankingsUrl: "https://web.ub.edu/en/web/ub/xifres",
    },
    campusAndStudentLife: {
      facilities: ["19th-century Historic Building Cloisters", "16 CRAI Faculty Libraries", "UB Esports Athletic Complex (100,000+ sqm on Diagonal)"],
      clubsAndCommunity: "ESN Barcelona UB, Castellers, choir/theatre groups & international student associations.",
      internationalCommunity: "Large international Master's & Erasmus destination welcoming 12,000+ foreign students.",
      campusLifeUrl: "https://web.ub.edu/en/web/ub/vida-al-campus",
    },
    studentSupport: {
      internationalOffice: "Oficina de Mobilitat i Programes Internacionals (OMPI) handles TIE residence registration tips and Welcome orientations.",
      academicSupport: "CRAI Research Support, Language Services (Spanish & Catalan courses), and Inclusion Unit.",
      wellbeingAndCounselling: "UB Psychological Support Unit & Student Assistance Office.",
      supportUrl: "https://web.ub.edu/en/web/sae",
    },
    visaAndWork: {
      universityVisaSupport: "Provides official Carta de Admisión required for Spanish Student Visa (Type D) at Consulate General in Mumbai / Embassy in New Delhi.",
      universityComplianceUrl: "https://www.exteriores.gob.es",
      visaNote: "Spanish Student Visa IPREM funds proof (~€600+/mo), medical certificate, apostilled police clearance, 30 hr/wk work rights, and Spanish job-seeker permit are country policies tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Verify whether your target programme is an official 60/120 ECTS Master Universitario.",
        "Apostille & translate Indian documents; apply online via UB Master's Pre-enrollment portal (€30.21).",
        "Submit Spanish Type D visa dossier once final admission & private health insurance are ready.",
      ],
      applicationFee: "~€30.21 pre-enrollment fee (official Master's)",
      intakes: ["September / October (main intake)"],
      deadlines: "Master's pre-enrollment periods run Jan–Jun in rolling waves; UG UNEDasiss spring/summer.",
      applicationPortalUrl: "https://web.ub.edu/en/web/estudis/preinscripcio",
    },
    advantagesAndConsiderations: {
      advantages: [
        "#1 comprehensive Spanish university in vibrant Mediterranean Barcelona with low public Master's fees (~€2k–€5k/yr).",
        "Extremely low student public transit costs and strong Economics, Data Science & Biomedicine faculties.",
      ],
      considerations: [
        "Most undergraduate programmes require Spanish/Catalan proficiency and UNEDasiss PCE entrance validation.",
        "Spanish bureaucracy (Hague Apostille, TIE appointment, Consulate delays) requires planning 4–5 months early.",
      ],
    },
    faqs: [
      {
        question: "Are degrees at the University of Barcelona taught in English?",
        answer:
          "Many Master Universitario programmes (such as Economics, International Business, Data Science, and Biomedicine) and select Business UG tracks are taught in English, though most general undergraduate degrees require Spanish and/or Catalan.",
      },
      {
        question: "What document steps are mandatory for Indian students applying to Spain?",
        answer:
          "Indian university diplomas, mark sheets, and police clearance certificates generally require a Hague Apostille from India's Ministry of External Affairs (MEA) plus sworn Spanish translations before visa stamping.",
      },
    ],
    sources: [
      { label: "University of Barcelona Official English Site", url: "https://web.ub.edu/en/", category: "Institution" },
      { label: "UB Studies & Tuition Fees", url: "https://web.ub.edu/en/web/estudis/preus-beques", category: "Fees" },
      { label: "Barcelona Centre Universitari Housing", url: "https://www.resahousing.com/en/barcelona/", category: "Housing" },
      { label: "UNEDasiss Spain Credential Portal", url: "https://unedasiss.uned.es/home", category: "Admissions" },
    ],
  },
};
