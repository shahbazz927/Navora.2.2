import type { UniversityDetailedProfile } from "../studyAbroad";

export const PROFILES_VALIDATION: Record<string, UniversityDetailedProfile> = {
  "malaysia-ucsi-university": {
    id: "malaysia-ucsi-university",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "UCSI University",
      foundedYear: "1986 (granted full university status in 2008; roots as Sedaya College)",
      locationSummary: "Cheras, Kuala Lumpur (main campus), with branch campuses in Sarawak and Springhill",
      campusLocations: [
        "Kuala Lumpur Campus (Cheras — main campus)",
        "Kuching Campus (Sarawak — hospitality & tourism)",
        "Springhill Campus (Negeri Sembilan — medicine & health sciences)",
      ],
      institutionType: "Private university (UCSI Education Group)",
      historySummary:
        "Established in 1986 as a computer training institute before earning college-university status in 2003 and full university status in 2008. Known for industry-integrated co-op education and performing arts alongside engineering, business, and health sciences.",
      officialPortalUrl: "https://www.ucsiuniversity.edu.my",
    },
    coursesAndProgrammes: {
      summary:
        "Offers Foundation, Diploma, Undergraduate (Bachelor's), Postgraduate (Master's/MBA), and Doctoral programmes across 10 faculties including Computing, Engineering, Business, Medicine, Pharmacy, Architecture, and Performing Arts.",
      undergraduate: [
        "BEng (Hons) Chemical, Civil, Electrical & Electronic, Mechanical, and Mechatronics Engineering",
        "BSc (Hons) Computer Science, Software Engineering, and Data Science",
        "BA (Hons) Accounting & Finance, Business Administration, and Logistics Management",
        "MBBS / BPharm (Hons) / BSc (Hons) Biotechnology & Nutrition",
        "BSc (Hons) Architecture and BMus (Hons) Classical / Contemporary Music",
      ],
      postgraduate: [
        "Master of Business Administration (MBA) & MSc Logistics",
        "MSc Computer Science, Artificial Intelligence & Engineering tracks",
        "MSc Biotechnology, Pharmaceutical Chemistry & Clinical Pharmacy",
      ],
      doctoral: [
        "PhD in Engineering, Computer Science, Business & Management, Pharmaceutical Sciences, and Social Sciences",
      ],
      specializations: [
        "Co-Operative Education (mandatory industry placements)",
        "Institute of Music & Performing Arts",
        "Applied Sciences & Biotechnology",
        "Digital Technology & AI",
      ],
      durations: "Foundation: 1 year · Bachelor's: 3–4 years (MBBS: 5 years) · Master's: 1–2 years · PhD: 3+ years",
      languageOfInstruction: "English across international degree tracks",
      coursesUrl: "https://www.ucsiuniversity.edu.my/programmes",
    },
    tuitionFees: {
      academicYear: "2025–2026 indicative international schedule",
      currency: "MYR",
      annualFeeSummary:
        "Undergraduate tuition typically ranges from RM 22,000–35,000+/year (~RM 75,000–130,000+ total for 3–4 yr non-medical degrees); Medicine (MBBS) is significantly higher.",
      undergraduateTuition:
        "Computing & IT ~RM 22,000–26,000/yr; Business & Social Sciences ~RM 24,000–32,000/yr; Engineering & Sciences ~RM 25,000–35,000+/yr (subject to programme).",
      postgraduateTuition:
        "Master's programmes generally range ~RM 12,500–50,000 total tuition depending on coursework vs research faculty.",
      additionalCharges:
        "6% Malaysian Sales and Service Tax (SST) applies to non-Malaysian private higher-education fees (from July 2025); one-time international registration/EMGS visa processing & admin fees (~RM 5,446 EMGS/admin + international admin charges) and refundable facility deposit apply.",
      tuitionUrl: "https://www.ucsiuniversity.edu.my/international-students",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Recognised 12-year high-school completion (A-Levels, IB Diploma, STPM, UEC, or equivalent) or Foundation completion with minimum subject credits.",
      postgraduateEligibility:
        "Recognised Bachelor's degree in a related field with minimum CGPA ~2.50–2.75/4.00 (or equivalent; work experience considered for MBA/lower CGPA per MQA rules).",
      indianStudentsGuidance:
        "CBSE / ISC Class 12 certificates are accepted for direct Bachelor's entry (typically 60%+ overall with required Math/Science prerequisites for Engineering, Computing, and Health Sciences); Class 10/11 pathways may enter via UCSI Foundation.",
      requiredSubjects:
        "Mathematics & Physics/Chemistry for Engineering; Mathematics for Computing; Biology, Chemistry & Physics/Math for Medicine/Pharmacy.",
      requiredDocuments: [
        "Certified academic transcripts and completion certificates (Class 10 & 12 / Bachelor's)",
        "Passport bio-data & full-page copy (valid at least 18 months for EMGS)",
        "Verified English proficiency score report",
        "Health declaration form and EMGS medical screening post-arrival",
      ],
      admissionsUrl: "https://www.ucsiuniversity.edu.my/admissions",
    },
    englishRequirements: {
      ielts: "IELTS Academic 5.5–6.0 overall for most UG & PG degrees (6.5+ for specific Health Sciences/Law tracks).",
      toefl: "TOEFL iBT equivalent accepted per programme entry table (typically ~46–79+ depending on faculty).",
      pte: "PTE Academic accepted at programme-specific MQA equivalents; confirm exact band per degree.",
      duolingo: "Not listed as a universal MQA direct substitute; check individual offer conditions.",
      acceptedAlternatives:
        "MUET Band 3.0–4.0+, Cambridge IGCSE First/Second Language English credit, or UCSI English Enrichment Programme (EEP) placement if academic criteria are met.",
      englishUrl: "https://www.ucsiuniversity.edu.my/admissions",
    },
    scholarships: {
      summary:
        "Scholarships are coordinated through the UCSI University Trust (merit tuition waivers & bursaries for high-achieving new students; interview required for top tiers).",
      awards: [
        {
          name: "UCSI University Trust Scholarship (Academic Merit)",
          eligibility: "Strong pre-university results (e.g., A-Levels ABB+, IB 36+, or IGCSE 6A* equivalents); shortlisting and Trust interview required.",
          awardAmount: "Partial to full tuition fee waiver depending on academic band",
          deadline: "Intake-aligned (apply before Jan / May / Sep intake cutoff)",
          url: "https://www.ucsiuniversity.edu.my/scholarships",
        },
        {
          name: "UCSI Sports, Leadership & Talent Bursaries",
          eligibility: "State/national-level athletes or co-curricular excellence applicants meeting programme admission minima.",
          awardAmount: "Partial tuition discount",
          deadline: "Reviewed per intake",
          url: "https://www.ucsiuniversity.edu.my/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.ucsiuniversity.edu.my/scholarships",
    },
    accommodationAndLiving: {
      housingSummary:
        "On-campus Residential Hall (Blocks D & E in Cheras) plus nearby partner condominiums (e.g., Angkasa Residence) within walking distance.",
      onCampusOptions:
        "First-semester international students typically stay in on-campus Block D/E rooms (~RM 750–950/month twin sharing; ~RM 950–1,600+/month single AC; refundable booking/security deposit RM 1,000–2,000).",
      offCampusOptions:
        "Nearby student condos in Cheras (Angkasa / Connaught area) typically range RM 950–1,800+/month depending on room type and utilities.",
      estimatedMonthlyLiving: "RM 1,800–2,800/month total living budget in Kuala Lumpur (housing, food, MRT/bus transit, personal costs).",
      foodAndTransportNote:
        "Campus sits near Taman Connaught / Taman Mutiara MRT connectivity on the Kajang Line, with affordable local hawker and Indian dining nearby.",
      accommodationUrl: "https://www.ucsiuniversity.edu.my/student-life/accommodation",
    },
    careerOpportunities: {
      careerServices:
        "Office of Co-Operative Education & Career Services coordinates CV clinics, campus career fairs, and annual placement drives.",
      internshipsAndPlacements:
        "UCSI runs one of Malaysia's largest mandatory Co-Op placement networks (students complete 2+ months of industry internships per academic year across partner firms).",
      industryConnections:
        "Over 4,000 corporate partners across IT, banking, hospitality, pharmaceuticals, engineering, and creative industries.",
      graduateEmploymentNote:
        "Individual graduate salary or placement rates vary by faculty and immigration eligibility; confirm audited graduate tracer reports on official channels.",
      careersUrl: "https://www.ucsiuniversity.edu.my/co-op",
    },
    rankingsAndRecognition: {
      rankings: [
        {
          body: "QS World University Rankings",
          rankOrStatus: "Ranked #282 globally (2025/2026 cycle; verify exact edition year on QS)",
          year: "2026",
        },
        {
          body: "Malaysian Ministry of Higher Education SETARA",
          rankOrStatus: "Tier 5 (Competitive / Emerging University rating)",
        },
      ],
      accreditations: [
        "Malaysian Qualifications Agency (MQA)",
        "Engineering Accreditation Council (EAC) / Washington Accord for eligible BEng honours tracks",
        "ACCA, CPA Australia & ICAEW professional exemptions in Accounting/Finance",
      ],
      degreeRecognition:
        "Recognised by MOHE Malaysia and MQA; verify specific Indian Council (NMC/PCI/COA) equivalency if returning for regulated Indian licensure.",
      rankingsUrl: "https://www.ucsiuniversity.edu.my/about-us/rankings",
    },
    campusAndStudentLife: {
      facilities: [
        "Kuala Lumpur campus library, engineering/pharmaceutical labs, and recording/recital studios",
        "Sports complex (indoor basketball/badminton courts, swimming pool, gym)",
        "Campus convenience & dining outlets across Cheras blocks",
      ],
      clubsAndCommunity:
        "Student clubs covering robotics, entrepreneurship, Indian/international cultural societies, music ensembles, and volunteer chapters.",
      internationalCommunity:
        "Hosts students from 110+ countries with dedicated orientation and cultural week programming.",
      campusLifeUrl: "https://www.ucsiuniversity.edu.my/student-life",
    },
    studentSupport: {
      internationalOffice:
        "International Student Services & Engagement assists with airport pick-up scheduling, buddy pairing, and arrival briefings.",
      academicSupport:
        "Faculty academic advisors, Peer Assisted Learning (PAL), and English enrichment support centres.",
      wellbeingAndCounselling:
        "Confidential student counselling, wellness workshops, and medical insurance support tied to Student Pass rules.",
      supportUrl: "https://www.ucsiuniversity.edu.my/international-students",
    },
    visaAndWork: {
      universityVisaSupport:
        "Dedicated UCSI International Visa Unit submits Student Pass / VAL applications through Education Malaysia Global Services (EMGS) on behalf of enrolled students.",
      universityComplianceUrl: "https://visa.educationmalaysia.gov.my",
      visaNote:
        "Student visa processing (EMGS), post-arrival medical screening, part-time work limits (semester break only under strict immigration rules), and post-study visas are governed by national Malaysian immigration law — review the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Select programme and verify academic + English prerequisites.",
        "Submit online application with certified transcripts, passport copy, and registration fee.",
        "Receive Conditional or Full Offer Letter and pay initial tuition/EMGS deposit.",
        "UCSI files EMGS Visa Approval Letter (VAL); apply for Single Entry Visa (eVisa) before travel.",
      ],
      applicationFee: "Initial international registration/EMGS & visa package applies (~RM 5,446+ combined visa/admin components upon acceptance; verify current invoice).",
      intakes: ["January", "May / June", "September (main intakes; Foundation/Music may vary)"],
      deadlines: "International applicants should apply 8–12 weeks before intake start to allow EMGS VAL processing.",
      applicationPortalUrl: "https://iisv2.ucsiuniversity.edu.my",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Strong practical industry Co-Op integration across undergraduate degrees.",
        "Relatively affordable tuition and KL living costs compared with UK, US, or Australian campuses.",
        "Multiple intakes (Jan, May, Sep) give Indian Class 12 & graduate cohorts flexible timelines.",
      ],
      considerations: [
        "Mandatory 6% Malaysian SST tax applies to international private-university tuition from July 2025.",
        "Malaysia does not offer an automatic multi-year open post-study work visa equivalent to UK/Australia for general graduates.",
        "On-campus accommodation is mandatory or strongly expected in Semester 1 for many international arrivals.",
      ],
    },
    faqs: [
      {
        question: "Are CBSE and ISC Class 12 students eligible for direct Bachelor's admission at UCSI?",
        answer:
          "Yes. Recognised CBSE and ISC Class 12 certificates qualify for direct Year 1 undergraduate entry when you meet programme percentage thresholds and required Math or Science prerequisites.",
      },
      {
        question: "Does international tuition at UCSI include the 6% Malaysian Service Tax?",
        answer:
          "Non-Malaysian students at private institutions became subject to Malaysia's 6% Service Tax on education fees starting July 2025. Always check your official fee quote for tax, EMGS visa charges, and deposits.",
      },
      {
        question: "How long before classes should Indian students apply for an EMGS Student Pass?",
        answer:
          "Apply at least 8 to 12 weeks before your target intake (January, May, or September) so UCSI's Visa Unit can complete EMGS approval and Single Entry Visa clearance in time.",
      },
    ],
    sources: [
      { label: "UCSI University Official Website", url: "https://www.ucsiuniversity.edu.my", category: "Institution" },
      { label: "UCSI Academic Programmes & Faculties", url: "https://www.ucsiuniversity.edu.my/programmes", category: "Courses" },
      { label: "UCSI International Admissions & Scholarships", url: "https://www.ucsiuniversity.edu.my/scholarships", category: "Scholarships" },
      { label: "Education Malaysia Global Services (EMGS Visa Portal)", url: "https://visa.educationmalaysia.gov.my", category: "Visa" },
    ],
  },

  "sweden-lund-university": {
    id: "sweden-lund-university",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Lund University",
      foundedYear: "1666",
      locationSummary: "Lund, Skåne (with campuses in Malmö and Helsingborg), southern Sweden",
      campusLocations: [
        "Lund Main Campus (historic city campus)",
        "Malmö Campus (music, theatre, art & medical research)",
        "Helsingborg Campus (service management, engineering & strategic communication)",
      ],
      institutionType: "Public research university",
      historySummary:
        "Founded in 1666, Lund University is one of Northern Europe's oldest and highest-ranked comprehensive research universities, hosting roughly 47,000 students across nine faculties including LTH Engineering and LUSEM Business.",
      officialPortalUrl: "https://www.lunduniversity.lu.se",
    },
    coursesAndProgrammes: {
      summary:
        "Offers over 100 Master's degree programmes and a growing portfolio of full English-taught Bachelor's programmes, plus PhD research positions across 9 faculties.",
      undergraduate: [
        "BSc in International Business",
        "BSc in Economy and Society",
        "BSc in Development Studies",
        "BSc in Biomedicine / Physics / Mathematics (English-taught tracks)",
      ],
      postgraduate: [
        "MSc in Machine Learning, Systems & Control / Wireless Communications / Embedded Electronics",
        "MSc in Data Analytics & Business Economics / Finance / International Marketing",
        "MSc in Biotechnology, Sustainable Urban Design, Architecture & Environmental Management",
        "Master of Laws (LLM) in European Business Law & International Human Rights",
      ],
      doctoral: [
        "Salaried PhD (Doktorand) positions advertised as employment contracts across all faculties",
      ],
      specializations: [
        "Engineering & Technology (LTH)",
        "Economics & Management (LUSEM — Triple Crown accredited)",
        "Life Sciences, Medicine & MAX IV / ESS Research Facilities",
        "Sustainability & Clean Energy",
      ],
      durations: "Bachelor's: 3 years (180 ECTS) · Master's: 1 or 2 years (60 or 120 ECTS) · PhD: 4 years",
      languageOfInstruction: "English for international degree programmes; Swedish for most domestic undergraduate degrees",
      coursesUrl: "https://www.lunduniversity.lu.se/lubas/programs",
    },
    tuitionFees: {
      academicYear: "2026–2027 non-EU/EEA schedule",
      currency: "SEK",
      annualFeeSummary:
        "Non-EU/EEA tuition generally ranges SEK 125,000–295,000/year depending on faculty; EU/EEA & Swiss citizens pay SEK 0 tuition.",
      undergraduateTuition:
        "Typically SEK 125,000–170,000/year for English-taught Bachelor's programmes (Social Sciences/Business ~SEK 125,000–130,000/yr; Sciences higher).",
      postgraduateTuition:
        "Humanities/Social Sciences/Business ~SEK 125,000–150,000/yr; Natural Sciences ~SEK 185,000/yr; Engineering, Architecture & Medicine ~SEK 205,000–295,000+/yr.",
      additionalCharges:
        "Central Swedish application fee SEK 900 via UniversityAdmissions.se (one fee covers multiple applications); Student Nation/Union membership ~SEK 250–400/semester; personal health insurance/living costs.",
      tuitionUrl: "https://www.lunduniversity.lu.se/admissions/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Upper secondary qualification equivalent to Swedish gymnasieskola plus documented Mathematics/course prerequisites specific to each degree.",
      postgraduateEligibility:
        "Completed Bachelor's degree (180 ECTS / 3- or 4-year degree) in a closely aligned discipline; some LUSEM/LTH programmes require specific ECTS credits in math, stats, or CS.",
      indianStudentsGuidance:
        "Indian CBSE/ISC Class 12 certificates (typically ~60–65%+ plus required Mathematics level) qualify for Bachelor's entry; 3-year or 4-year Indian Bachelor's degrees from recognised NAAC/UGC universities (First Division / ~60%+ typical competitiveness) qualify for Master's entry. Upload official transcripts directly via UniversityAdmissions.se.",
      requiredSubjects:
        "Specific upper-secondary Mathematics levels (e.g., Mathematics 3b/3c/4 equivalents) for Business, Economy, Physics, and Engineering prerequisites.",
      requiredDocuments: [
        "Official mark sheets and degree/provisional certificates in original language + English translation if needed",
        "Passport copy",
        "English proficiency report (sent directly by test agency or verified code)",
        "Programme-specific Statement of Purpose / CV / Summary Sheet where requested",
      ],
      admissionsUrl: "https://www.lunduniversity.lu.se/admissions",
    },
    englishRequirements: {
      ielts: "English 6 equivalence: IELTS Academic 6.5 overall with no section below 5.5 (some degrees ask 7.0).",
      toefl: "TOEFL iBT 90 overall with at least 20 in Written Test.",
      pte: "Pearson PTE Academic 62 overall (minimum 61 writing).",
      duolingo: "Not accepted by UniversityAdmissions.se for Swedish university admissions.",
      acceptedAlternatives:
        "Indian applicants holding a 4-year Engineering/Tech Bachelor's taught entirely in English (or specific Senior Secondary combinations per UniversityAdmissions.se India rules) may verify exemption eligibility directly on UniversityAdmissions.se.",
      englishUrl: "https://www.universityadmissions.se/en/apply-to-bachelors/provide-application-documents-bachelors/country-instructions/india/",
    },
    scholarships: {
      summary:
        "Competitive merit scholarships target fee-paying non-EU/EEA applicants alongside Sweden's national SI programme.",
      awards: [
        {
          name: "Lund University Global Scholarship",
          eligibility: "Top-performing non-EU/EEA fee-paying students admitted to Lund Bachelor's or Master's programmes who applied on time.",
          awardAmount: "25%, 50%, 75%, or 100% tuition fee waiver (does not cover living costs)",
          deadline: "Typically opens early February for Autumn intake (after Jan 15 admission deadline)",
          url: "https://www.lunduniversity.lu.se/admissions/bachelors-masters-studies/scholarships-awards/lund-university-global-scholarship",
        },
        {
          name: "Swedish Institute (SI) Scholarships for Global Professionals",
          eligibility: "Master's applicants from eligible countries (confirm current India country eligibility yearly) with demonstrated leadership & work experience.",
          awardAmount: "Full tuition + SEK 12,000/month living stipend + travel grant (confirm annual cycle)",
          deadline: "Usually February each year",
          url: "https://si.se/en/apply/scholarships/",
        },
      ],
      scholarshipsUrl: "https://www.lunduniversity.lu.se/admissions/scholarships-awards",
    },
    accommodationAndLiving: {
      housingSummary:
        "Student-friendly cycling town with housing via LU Accommodation, AF Bostäder (AFB) lottery/queue, and Lund's historic Student Nations.",
      onCampusOptions:
        "LU Accommodation provides furnished corridor rooms, studio flats, and shared apartments with a housing guarantee for fee-paying non-EU/EEA students who apply before the May deadline (typical rent ~SEK 4,200–7,000+/month).",
      offCampusOptions:
        "AF Bostäder (join the novisch/new-student lottery upon admission), BoPoolen private listings, and Student Nation housing.",
      estimatedMonthlyLiving:
        "SEK 10,500–12,500/month recommended living budget (aligned with Swedish Migration Agency proof-of-funds thresholds).",
      foodAndTransportNote:
        "Lund is compact and predominantly navigated by bicycle or Skånetrafiken bus/train (Malmö is ~12 minutes by train, Copenhagen ~40 minutes across the Øresund bridge).",
      accommodationUrl: "https://www.luaccommodation.lu.se",
    },
    careerOpportunities: {
      careerServices:
        "Lund University Career Services + LUSEM/LTH career centres host ARKAD (one of Scandinavia's largest engineering career fairs), eee Days, CV checks, and alumni mentoring.",
      internshipsAndPlacements:
        "Degree projects and Master's theses are frequently completed directly inside Skåne & Greater Copenhagen companies (e.g., Axis Communications, Ericsson, Alfa Laval, Tetra Pak, AstraZeneca, IKEA).",
      industryConnections:
        "Anchors Sweden's Ideon Science Park (over 400 tech/life-science companies) and neighbours MAX IV & European Spallation Source (ESS).",
      graduateEmploymentNote:
        "Non-EU graduates may apply for Sweden's 12-month residence permit to seek work or start a business; verified employment rates vary by faculty and Swedish language proficiency.",
      careersUrl: "https://www.lunduniversity.lu.se/student-life/career-services",
    },
    rankingsAndRecognition: {
      rankings: [
        {
          body: "QS World University Rankings",
          rankOrStatus: "#71 globally (2025/2026 edition; verify exact current release)",
          year: "2026",
        },
        {
          body: "QS World University Rankings: Sustainability",
          rankOrStatus: "#1 globally in Sustainability",
        },
      ],
      accreditations: [
        "Swedish Higher Education Authority (UKÄ)",
        "LUSEM Business School holds Triple Crown accreditation (EQUIS, AACSB, AMBA)",
      ],
      degreeRecognition:
        "EU Bologna-aligned public university degrees recognised internationally and eligible for doctoral progression worldwide.",
      rankingsUrl: "https://www.lunduniversity.lu.se/about-lund-university/university-world-rankings",
    },
    campusAndStudentLife: {
      facilities: [
        "Extensive faculty libraries (Universitetsbiblioteket / UB), Ideon labs, LTH engineering workshops",
        "Gerdahallen student sports & fitness complex",
        "13 historic Student Nations offering dining, choirs, pubs, clubs, and housing",
      ],
      clubsAndCommunity:
        "Student Unions (LUS, Teknologkåren, LundaEkonomerna), Mentors & Buddy groups, and over 100 clubs/associations.",
      internationalCommunity:
        "More than 130 nationalities represented, with dedicated Orientation Weeks every August and January.",
      campusLifeUrl: "https://www.lunduniversity.lu.se/student-life",
    },
    studentSupport: {
      internationalOffice:
        "International Desk provides Arrival Day pick-up at Copenhagen Airport, orientation support, and resident registration guidance.",
      academicSupport:
        "Academic Support Centre (Academic Writing & Study Skills), disability support services, and programme coordinators.",
      wellbeingAndCounselling:
        "Student Health Centre (Studenthälsan) offering free confidential psychological counselling and health nurses.",
      supportUrl: "https://www.lunduniversity.lu.se/student-life/student-support",
    },
    visaAndWork: {
      universityVisaSupport:
        "Issues official Notification of Selection Results and tuition invoice letters required for Swedish Migration Agency (Migrationsverket) residence permit applications.",
      universityComplianceUrl: "https://www.migrationsverket.se/English/Private-individuals/Studying-and-researching-in-Sweden.html",
      visaNote:
        "Residence permit rules, bank balance proof per month, unlimited part-time work rights during study, and post-study 12-month job-seeker permits are set by Sweden's Migration Agency — check the separated Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Choose up to 4 Master's (or 8 Bachelor's) programmes nationwide on UniversityAdmissions.se.",
        "Pay the SEK 900 application fee and upload verified academic + English documents before the documentation deadline.",
        "Check selection results (late March/early April for Autumn); pay 1st tuition instalment if fee-paying.",
        "Apply for LU Accommodation and Swedish residence permit immediately after admission.",
      ],
      applicationFee: "SEK 900 (covers your entire UniversityAdmissions.se application round)",
      intakes: ["Autumn (late August — main intake, widest English catalogue)", "Spring (January — limited Master's/courses)"],
      deadlines: "Autumn main round closes January 15 (supporting documents due early February; apply Oct–Jan). Spring closes August 15.",
      applicationPortalUrl: "https://www.universityadmissions.se",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Top-100 global research reputation (#1 QS Sustainability) with strong industry research hubs at Ideon Science Park.",
        "Housing guarantee through LU Accommodation for timely fee-paying non-EU students.",
        "Transparent centralised application via UniversityAdmissions.se and merit waivers via Lund Global Scholarship.",
      ],
      considerations: [
        "Early January deadline (Jan 15) for Autumn admission leaves no room for late spring applications.",
        "High non-EU tuition and proof-of-funds living requirement; Lund Global Scholarship does not cover living costs.",
        "Learning Swedish significantly boosts post-graduation hiring outside multinational tech/engineering firms.",
      ],
    },
    faqs: [
      {
        question: "Do Indian students need IELTS if they completed a Bachelor's degree in English?",
        answer:
          "Under Sweden's country-specific rules on UniversityAdmissions.se, a 4-year Engineering/Technology Bachelor's taught entirely in English may meet English 6 automatically, whereas many 3-year degrees still require IELTS 6.5 (no band below 5.5) or TOEFL 90. Always verify your exact degree rule before the February document deadline.",
      },
      {
        question: "Does Lund University guarantee student housing for international students?",
        answer:
          "Fee-paying non-EU/EEA students who accept their offer and submit a housing application through LU Accommodation before the May deadline receive a housing guarantee for their first study period.",
      },
      {
        question: "Can I apply for Lund's scholarships separately before getting an admission result?",
        answer:
          "You first submit your programme application by January 15 on UniversityAdmissions.se, then apply for the Lund University Global Scholarship when its portal opens in February (selection is made after admissions ranking).",
      },
    ],
    sources: [
      { label: "Lund University International Portal", url: "https://www.lunduniversity.lu.se", category: "Institution" },
      { label: "Lund Tuition Fees & Global Scholarship", url: "https://www.lunduniversity.lu.se/admissions/tuition-fees", category: "Fees" },
      { label: "LU Accommodation Housing", url: "https://www.luaccommodation.lu.se", category: "Housing" },
      { label: "UniversityAdmissions.se (India Country Instructions)", url: "https://www.universityadmissions.se/en/apply-to-bachelors/provide-application-documents-bachelors/country-instructions/india/", category: "Admissions" },
    ],
  },

  "netherlands-utrecht-university-of-applied-sciences": {
    id: "netherlands-utrecht-university-of-applied-sciences",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "HU University of Applied Sciences Utrecht (Hogeschool Utrecht)",
      foundedYear: "1995 (formed through merger of regional colleges)",
      locationSummary: "Utrecht Science Park (De Uithof), Utrecht — central Netherlands (plus Amersfoort campus)",
      campusLocations: [
        "Utrecht Science Park (Heidelberglaan & Padualaan — main campus)",
        "Amersfoort Campus (select Dutch-taught programmes)",
      ],
      institutionType: "Public University of Applied Sciences (HBO — Hogeschool)",
      historySummary:
        "One of the Netherlands' largest universities of applied sciences (~38,000 students), focused strictly on career-oriented professional education (HBO), mandatory workplace internships, and applied practice-led research rather than pure theoretical research.",
      officialPortalUrl: "https://www.internationalhu.com",
    },
    coursesAndProgrammes: {
      summary:
        "Focuses on applied professional education (HBO). Offers select full English-taught Bachelor's, Master's, and Associate/Exchange programmes alongside a large Dutch portfolio.",
      undergraduate: [
        "BSc International Business (4 years)",
        "BA Creative Business (4 years)",
        "BSc ICT / Open-ICT & Software Development (international tracks — verify yearly English availability)",
        "BEd Teacher Education in English (for qualified language tracks)",
      ],
      postgraduate: [
        "Master in Data-Driven Design (full-time English, 1 year)",
        "Master of Public Management / Next Level Engineering (check current annual English intake status)",
      ],
      doctoral: [
        "As a Dutch HBO University of Applied Sciences, HU does not independently award PhDs (offers Professional Doctorate pilots & applied research Centres of Expertise).",
      ],
      specializations: [
        "Applied Business & Marketing",
        "Media, Communication & Creative Business",
        "Data-Driven Design & Applied Digital Technology",
        "Mandatory Industry Internships & Client Projects",
      ],
      durations: "HBO Bachelor's: 4 years (240 ECTS, incl. internships & study abroad) · Master's: 1–2 years (60–120 ECTS)",
      languageOfInstruction: "English for international Bachelor's & select Master's; Dutch across most healthcare/social/education tracks",
      coursesUrl: "https://www.internationalhu.com/programmes",
    },
    tuitionFees: {
      academicYear: "2026–2027 official tuition schedule",
      currency: "EUR",
      annualFeeSummary:
        "Non-EEA Institutional tuition is ~€10,747/year (verify exact Bachelor vs Master schedule); EU/EEA statutory fee is €2,694/year (2026–2027).",
      undergraduateTuition: "Non-EEA Bachelor's: ~€10,747/year (~€9,200–€11,000 range depending on entry cohort); EU/EEA: €2,694/yr.",
      postgraduateTuition: "Non-EEA Master's: ~€10,747+/year (verify exact degree fee on internationalhu.com).",
      additionalCharges:
        "Books and study materials ~€500–€800/year; mandatory IND visa & residence permit fee (~€243); compulsory Dutch health/liability insurance for non-EEA students.",
      tuitionUrl: "https://www.internationalhu.com/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Secondary diploma equivalent to Dutch HAVO/VWO (e.g., CBSE/ISC Class 12) + Mathematics proficiency where specified; note that HBO Bachelor's accept HAVO-level equivalence (less rigid than Dutch WO research universities).",
      postgraduateEligibility:
        "Recognised Bachelor's degree in a related field, motivation statement, portfolio (for Creative/Design tracks), and admissions interview where applicable.",
      indianStudentsGuidance:
        "CBSE / ISC Class 12 (five academic subjects including English; minimum marks generally ~60%+ depending on board) is typically evaluated for HBO direct Bachelor's entry without an extra university year (unlike WO research universities).",
      requiredSubjects:
        "Mathematics recommended for International Business; portfolio/assignment for Data-Driven Design or Creative Business.",
      requiredDocuments: [
        "Certified school/university diplomas and official transcripts",
        "Valid passport",
        "Proof of English proficiency (IELTS/TOEFL/Cambridge)",
        "CV / Portfolio / Nuffic credential verification via Studielink & OSIRIS",
      ],
      admissionsUrl: "https://www.internationalhu.com/application-and-admission",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.0 overall (often min 5.5–6.0 subscores) for Bachelor's; 6.5 overall for Master's.",
      toefl: "TOEFL iBT 80+ for Bachelor's; 90+ for Master's.",
      pte: "PTE Academic accepted in select cases per HU Code of Conduct; confirm exact score on OSIRIS checklist.",
      duolingo: "Not listed as standard direct Code-of-Conduct proof — rely on IELTS, TOEFL, or Cambridge.",
      acceptedAlternatives:
        "Cambridge B2 First / C1 Advanced (typically 169–176+), or prior full high school / degree completed in an exempt English-speaking country (India generally requires IELTS/TOEFL for Dutch visas).",
      englishUrl: "https://www.internationalhu.com/application-and-admission/entry-requirements",
    },
    scholarships: {
      summary:
        "Dutch Universities of Applied Sciences have limited institutional scholarships; funding primarily relies on the NL Scholarship (non-EEA) and second-year HU Talent Scholarship.",
      awards: [
        {
          name: "NL Scholarship (formerly Holland Scholarship)",
          eligibility: "Non-EEA students starting a full-time English Bachelor's or Master's at HU who have not previously studied in the Netherlands.",
          awardAmount: "€5,000 one-time grant in the first year of study",
          deadline: "Usually May 1 / June 1 (verify current year's deadline on internationalhu.com)",
          url: "https://www.internationalhu.com/scholarships",
        },
        {
          name: "HU Talent Scholarship (HTS)",
          eligibility: "Enrolled non-EEA students at HU who complete required first-year ECTS credits cleanly (applied to subsequent years).",
          awardAmount: "Partial tuition grant toward years 2–4 (~€3,500 range; confirm current amount)",
          deadline: "Assessed after Year 1 academic progress",
          url: "https://www.internationalhu.com/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.internationalhu.com/scholarships",
    },
    accommodationAndLiving: {
      housingSummary:
        "Utrecht faces a well-documented, severe student housing shortage; HU does NOT own large university dormitories and advises starting accommodation searches immediately upon application.",
      onCampusOptions:
        "No HU-owned dorms; HU reserves a limited annual quota of short-stay furnished rooms via partner SSH Short Stay (first-come, first-served for first-year international students only).",
      offCampusOptions:
        "Private rooms and shared apartments via SSH, Kamernet, HousingAnywhere, and surrounding towns (Zeist, Amersfoort, Nieuwegein) typically €650–€1,000+/month.",
      estimatedMonthlyLiving:
        "€1,200–€1,550/month total living budget in Utrecht (rent, groceries, health insurance, NS rail/OV-chipkaart).",
      foodAndTransportNote:
        "Utrecht Science Park is linked by Tram 22 and frequent buses (~12 minutes to Utrecht Centraal, the Netherlands' primary rail hub).",
      accommodationUrl: "https://www.internationalhu.com/student-life/housing",
    },
    careerOpportunities: {
      careerServices:
        "HU Career Services, Start-up UtrechtInc links, and programme internship offices provide interview coaching and Dutch workplace guidance.",
      internshipsAndPlacements:
        "Every HBO Bachelor's incorporates two substantial mandatory internships (often 6 months each in Year 3 and graduation project in Year 4), giving graduates practical European CV experience before finishing.",
      industryConnections:
        "Shares Utrecht Science Park with major hospitals (UMC Utrecht), R&D hubs, and corporate employers across Utrecht, Amsterdam (~25 min by train), and Rotterdam.",
      graduateEmploymentNote:
        "Graduates qualify for the Dutch Orientation Year (Zoekjaar) 12-month residence permit to work or seek employment without employer sponsorship barriers in year one.",
      careersUrl: "https://www.internationalhu.com/why-hu/applied-education",
    },
    rankingsAndRecognition: {
      rankings: [
        {
          body: "NVAO & Keuzegids HBO",
          rankOrStatus: "State-funded public Hogeschool; note HBO institutions are generally outside research-only rankings like QS/THE World Rankings",
        },
      ],
      accreditations: [
        "Accreditation Organisation of the Netherlands and Flanders (NVAO)",
        "Signatory to the Dutch Code of Conduct for International Students in Higher Education",
      ],
      degreeRecognition:
        "Publicly funded Dutch Bachelor of Science/Arts (HBO) & Master degrees recognised across the EU Bologna framework.",
      rankingsUrl: "https://www.internationalhu.com/about-hu",
    },
    campusAndStudentLife: {
      facilities: [
        "Modern Padualaan 101 & Heidelberglaan buildings with design studios, media labs, and shared HU Library",
        "Olympos Sports Centre at Utrecht Science Park (shared with Utrecht University)",
        "Padualaan student cafes, co-working lounges, and green courtyard spaces",
      ],
      clubsAndCommunity:
        "ESN Utrecht (Erasmus Student Network), study associations (e.g., SV Genius), and creative/cultural meetups.",
      internationalCommunity:
        "International students cluster inside Utrecht Science Park alongside Utrecht University's large student population (>70,000 combined students in Utrecht).",
      campusLifeUrl: "https://www.internationalhu.com/student-life",
    },
    studentSupport: {
      internationalOffice:
        "HU International Office assists with IND visa filing, BSN municipal registration guidance, and orientation.",
      academicSupport:
        "Mandatory first-year Binding Study Advice (BSA) mentoring, study coaches, and dyslexia/accessibility accommodations.",
      wellbeingAndCounselling:
        "Confidential student psychologists (Studentenpsychologen), student deans, and peer buddy schemes.",
      supportUrl: "https://www.internationalhu.com/practical-information",
    },
    visaAndWork: {
      universityVisaSupport:
        "As an IND-recognised sponsor, HU files MVV / entry visa and residence permit applications once admission, tuition, and IND living-funds deposit are settled.",
      universityComplianceUrl: "https://ind.nl/en/residence-permits/study/study-at-a-university-or-university-of-applied-sciences",
      visaNote:
        "Dutch IND living-funds deposit verification, 16 hr/week (or summer full-time) work-permit rules, and the 1-year Orientation Year (Zoekjaar) are national Netherlands policies shown in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Create a Studielink account and select your HU programme.",
        "Complete HU's OSIRIS Online Application (upload transcripts, passport, IELTS/TOEFL).",
        "Complete mandatory Matching / Selection Check (or portfolio for Design).",
        "Submit tuition & IND proof-of-funds package before the visa deadline (non-EEA typically May 31 / June 15).",
      ],
      applicationFee: "No HU application fee for standard Studielink Bachelor's applications (IND visa fee applies post-offer).",
      intakes: ["September (main intake for virtually all English programmes)"],
      deadlines:
        "Non-EEA visa-requiring applicants: typically May 1 (complete Studielink) and May 31 / June 15 for full visa dossier; EU/no-MVV applicants July 15 / August 15.",
      applicationPortalUrl: "https://www.internationalhu.com/application-and-admission/how-to-apply",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Direct CBSE/ISC Class 12 eligibility into 4-year applied Bachelor's degrees without needing a pre-university bridge year.",
        "Two built-in industry internships prepare students directly for employment and Dutch Zoekjaar post-study job search.",
        "Central location in Utrecht (~25 min by train from Amsterdam & Schiphol Airport) with non-EEA tuition lower than many UK/US colleges.",
      ],
      considerations: [
        "Critical student housing shortage in Utrecht; secure housing early and beware late-summer travel without confirmed rooms.",
        "Applied HBO degrees differ from research-university (WO) degrees: some WO Master's later require a 1-year pre-Master's bridge.",
        "Small English-taught catalogue compared with research universities — verify your specific programme's language of instruction.",
      ],
    },
    faqs: [
      {
        question: "What is the difference between Utrecht University of Applied Sciences (HU) and Utrecht University (UU)?",
        answer:
          "HU is a public HBO (University of Applied Sciences) focused on 4-year career-oriented degrees with mandatory internships and direct Class 12 eligibility. Utrecht University (UU) is a separate research university (WO) focused on academic research.",
      },
      {
        question: "Does HU Utrecht provide guaranteed dormitories for international students?",
        answer:
          "No. HU does not own dorms and Utrecht has a severe housing shortage. Only a limited quota of short-stay SSH rooms is available on a first-come basis, so apply early.",
      },
      {
        question: "What are the non-EEA tuition fees at HU for 2026–2027?",
        answer:
          "Non-EEA institutional tuition is approximately €10,747 per year, while EU/EEA students pay the statutory €2,694 rate (2026–2027). Scholarships such as the €5,000 NL Scholarship are competitive.",
      },
    ],
    sources: [
      { label: "HU University of Applied Sciences International Portal", url: "https://www.internationalhu.com", category: "Institution" },
      { label: "HU Tuition Fees & Scholarships", url: "https://www.internationalhu.com/tuition-fees", category: "Fees" },
      { label: "HU Student Housing Information", url: "https://www.internationalhu.com/student-life/housing", category: "Housing" },
      { label: "Dutch IND Study Residence Permit Rules", url: "https://ind.nl/en/residence-permits/study", category: "Visa" },
    ],
  },

  "usa-dartmouth-college": {
    id: "usa-dartmouth-college",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Dartmouth College",
      foundedYear: "1769 (Ivy League member)",
      locationSummary: "Hanover, New Hampshire (Upper Valley region, New England), United States",
      campusLocations: [
        "Hanover Main Campus (undergraduate liberal arts + Thayer Engineering + Tuck MBA + Geisel Medicine + Guarini Graduate)",
      ],
      institutionType: "Private Ivy League research university",
      historySummary:
        "Chartered in 1769, Dartmouth is the smallest member of the Ivy League (~4,400 undergraduates and ~2,300 graduate/professional students), renowned for tight-knit faculty mentorship, its flexible D-Plan quarter calendar, and need-blind financial aid for international undergraduates.",
      officialPortalUrl: "https://home.dartmouth.edu",
    },
    coursesAndProgrammes: {
      summary:
        "Offers 40+ undergraduate departments/majors under the liberal arts and ABET-accredited engineering curriculum, plus graduate degrees via Guarini School of Graduate & Advanced Studies, Thayer School of Engineering, Tuck School of Business (MBA), and Geisel School of Medicine.",
      undergraduate: [
        "BA in Economics, Government, Computer Science, Quantitative Social Science & Psychological/Brain Sciences",
        "BA / BE (Accredited 5-year or 4+1) Engineering Sciences via Thayer School of Engineering",
        "BA in Mathematics, Biology, Chemistry, Physics & Earth Sciences",
      ],
      postgraduate: [
        "Master of Business Administration (MBA — Tuck School of Business)",
        "Master of Engineering Management (MEM) & MS Engineering (Thayer)",
        "MS in Computer Science, Quantitative Biomedical Sciences & Guarini Graduate programmes",
      ],
      doctoral: [
        "Fully funded PhDs in Engineering Sciences, Computer Science, Quantitative Biomedical Sciences, Ecology/Evolution & Molecular Biology",
      ],
      specializations: [
        "The D-Plan (4 quarter terms/year allowing off-cycle internships)",
        "Tuck School of Business (General Management MBA)",
        "Thayer Integrated Engineering",
        "Undergraduate Research & Study Away (FSP/LSA)",
      ],
      durations: "Bachelor's: 4 years (12 terms; BE engineering optional 5th year) · MBA/MS: 1–2 years · PhD: 5 years typical",
      languageOfInstruction: "English",
      coursesUrl: "https://admissions.dartmouth.edu/academics",
    },
    tuitionFees: {
      academicYear: "2025–2026 official Cost of Attendance",
      currency: "USD",
      annualFeeSummary:
        "Undergraduate tuition & mandatory fees ~$73,854/year (~$98,427 total COA incl. room, board & estimates before aid); need-based grants drastically lower net cost for qualifying families.",
      undergraduateTuition:
        "2025–2026 Tuition: $71,697 + Mandatory Fees: $2,157 ($73,854 direct tuition/fees; excl. ~$21,528 room & board and health insurance).",
      postgraduateTuition:
        "Guarini PhD students generally receive full tuition remission + annual stipend (~$40k+); Thayer MEM/MS ~$$71,697+/yr; Tuck MBA tuition exceeds $80,000/yr.",
      additionalCharges:
        "Compulsory Dartmouth Student Group Health Plan (if no compliant US coverage; covered inside need-based aid packages), books, and personal/travel allowance.",
      tuitionUrl: "https://admissions.dartmouth.edu/afford/tuition-and-costs",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Holistic Ivy League admissions (very selective): rigorous high school curriculum, transcripts, school report, counselor + 2 teacher recommendations, peer recommendation, and SAT/ACT scores (Dartmouth reinstated standardized testing requirement).",
      postgraduateEligibility:
        "4-year Bachelor's degree (or recognised 3-year degree evaluated for graduate readiness; confirm with Tuck/Thayer/Guarini), GRE/GMAT (Tuck MBA requires GMAT/GRE; Guarini varies by department), SOP, CV, and 2–3 LORs.",
      indianStudentsGuidance:
        "CBSE / ISC / IB / A-Levels accepted with Class 9–12 transcripts + board predictions/finals. SAT or ACT is required for undergraduate entry (Dartmouth tests context against your school peer group). Note the unique Peer Recommendation is strongly encouraged for UG.",
      requiredSubjects:
        "4 years of English, 3–4 years Mathematics (Calculus for Engineering/CS), 3+ years laboratory science, history/social sciences, and foreign language.",
      requiredDocuments: [
        "Common Application + Dartmouth Writing Supplement",
        "Official secondary/university transcripts & counselor/teacher recommendations (+ Peer Recommendation UG)",
        "Official SAT or ACT score report (UG); GRE/GMAT where required (PG)",
        "CSS Profile (School Code 3351) or ISFAA for international undergraduate financial aid",
      ],
      admissionsUrl: "https://admissions.dartmouth.edu/apply",
    },
    englishRequirements: {
      ielts: "IELTS 7.0+ strongly recommended when English is not primary home/instruction language.",
      toefl: "TOEFL iBT 100+ strongly recommended.",
      pte: "PTE Academic accepted in select graduate programmes; confirm per school.",
      duolingo: "Duolingo English Test 135+ competitive benchmark if submitted for UG.",
      acceptedAlternatives:
        "Waived if English is your primary language of instruction across all secondary/postsecondary schooling (or per Tuck/Thayer/Guarini departmental waiver).",
      englishUrl: "https://admissions.dartmouth.edu/apply/international-applicants",
    },
    scholarships: {
      summary:
        "Dartmouth is one of the very few US universities that is NEED-BLIND for ALL international undergraduate applicants and meets 100% of demonstrated financial need with ZERO-LOAN grants.",
      awards: [
        {
          name: "Dartmouth Need-Blind International Financial Aid",
          eligibility: "All admitted international undergraduates (demonstrated family need assessed via CSS Profile / ISFAA); admission decisions do not consider ability to pay.",
          awardAmount: "Meets 100% of demonstrated need (tuition, housing, food, books & travel) with zero loans",
          deadline: "Nov 1 (Early Decision) / Jan 1 (Regular Decision) CSS Profile filing",
          url: "https://admissions.dartmouth.edu/afford/how-aid-works/international-financial-aid",
        },
        {
          name: "Tuck MBA Merit Scholarships & Guarini PhD Fellowships",
          eligibility: "Tuck MBA admits assessed automatically on merit/leadership; Guarini PhDs carry full tuition + stipend.",
          awardAmount: "Tuck awards vary ($10k–full tuition); Guarini PhD includes full tuition + living stipend",
          deadline: "Aligned with MBA Round 1–3 or December PhD deadlines",
          url: "https://home.dartmouth.edu/education",
        },
      ],
      scholarshipsUrl: "https://admissions.dartmouth.edu/afford",
    },
    accommodationAndLiving: {
      housingSummary:
        "Collegiate residential campus divided into six House Communities (Allen, East Wheelock, North Park, School, South, West); first-year students are guaranteed and required to live on campus.",
      onCampusOptions:
        "On-campus residence halls & House Communities (~$21,528 combined room + dining board benchmark for 2025–2026); ~85%+ of undergraduates live in college housing across all 4 years.",
      offCampusOptions:
        "Sachem Village graduate family housing and limited private apartments in Hanover/Lebanon (~$1,100–$1,800+/month).",
      estimatedMonthlyLiving:
        "Included in UG COA (~$2,100–$2,400/month combined housing/dining/books over 9-month academic cycle; graduate living ~$1,800–$2,500+/month).",
      foodAndTransportNote:
        "Campus is compact and walkable; free Advance Transit local buses connect Hanover, Lebanon, and West Lebanon shopping; Dartmouth Coach links Boston (~2.5 hrs) and NYC (~4.5 hrs).",
      accommodationUrl: "https://students.dartmouth.edu/residential-life",
    },
    careerOpportunities: {
      careerServices:
        "Center for Career Design (UG) and Tuck Career Services (MBA) offer dedicated employer recruiting, alumni coffee chats, and interview bootcamps.",
      internshipsAndPlacements:
        "Dartmouth's unique D-Plan quarter calendar allows undergraduates to take off-terms in fall/winter/spring for low-competition internships at Wall Street banks, MBB consulting, tech, and research labs.",
      industryConnections:
        "Exceptionally active global alumni network across finance, consulting (McKinsey/BCG/Bain), software engineering, healthcare, and clean energy.",
      graduateEmploymentNote:
        "Official placement and salary outcomes vary by programme (Tuck MBA publishes annual audited employment reports); international F-1 work authorization relies on CPT/OPT rules.",
      careersUrl: "https://sites.dartmouth.edu/ccd",
    },
    rankingsAndRecognition: {
      rankings: [
        {
          body: "U.S. News & World Report National Universities",
          rankOrStatus: "Consistently ranked among Top 15–20 US National Universities & Top 10 Undergraduate Teaching",
        },
        {
          body: "Ivy League Member",
          rankOrStatus: "Charter member of the eight Ivy League institutions",
        },
      ],
      accreditations: [
        "New England Commission of Higher Education (NECHE)",
        "ABET accreditation for Thayer Engineering (BE), AACSB for Tuck MBA",
      ],
      degreeRecognition:
        "Federally recognised US private research university degree accepted worldwide for employment and graduate study.",
      rankingsUrl: "https://home.dartmouth.edu/facts",
    },
    campusAndStudentLife: {
      facilities: [
        "Baker-Berry Library & 8 specialized libraries, Hood Museum of Art, Hopkins Center for the Arts",
        "Dartmouth Outing Club (America's oldest collegiate outdoor club), White Mountains cabins & Connecticut River boathouse",
        "Leverone Field House, Thompson Arena & Berry Sports Center",
      ],
      clubsAndCommunity:
        "Over 200 student clubs, Dartmouth Outing Club trips (famous First-Year Trips), cultural unions including Milan (South Asian student organization), and NCAA Division I athletics.",
      internationalCommunity:
        "International Student Association (ISA) and ~15% international undergraduate share supported from pre-orientation onward.",
      campusLifeUrl: "https://home.dartmouth.edu/campus-life",
    },
    studentSupport: {
      internationalOffice:
        "Office of Visa and Immigration Services (OVIS) handles I-20 / DS-2019 issuance, International Pre-Orientation, and CPT/OPT immigration advising.",
      academicSupport:
        "Undergraduate Deans Office, Academic Skills Center, and Dartmouth Writing Center (RWIT).",
      wellbeingAndCounselling:
        "Dick's House Health Service, Counseling Center, and 24/7 confidential mental health support.",
      supportUrl: "https://ovis-intl.dartmouth.edu",
    },
    visaAndWork: {
      universityVisaSupport:
        "OVIS issues Form I-20 (F-1) or DS-2019 (J-1), manages SEVIS compliance, and runs annual OPT/STEM-OPT workshops for international graduates.",
      universityComplianceUrl: "https://ovis-intl.dartmouth.edu",
      visaNote:
        "F-1 visa approval, SEVIS I-901 fee, 20 hr/week on-campus work limit, and 12-month OPT (+24-month STEM extension) are governed by US federal immigration law — check the separated Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Submit Common Application + Dartmouth Supplement & application fee (or fee waiver).",
        "Submit official transcripts, SAT/ACT, teacher/counselor + Peer Recommendation, and English score if applicable.",
        "File CSS Profile (or ISFAA) by financial aid deadline if seeking need-based aid.",
        "Complete optional alumni interview if offered; submit I-20 financial/passport verification upon admission.",
      ],
      applicationFee: "UG: $85 ($80/$85 Common App; fee waivers accepted) · Guarini Grad: ~$40 · Thayer: ~$50 · Tuck MBA: ~$250",
      intakes: ["Fall (September — sole undergraduate entry)"],
      deadlines:
        "UG Early Decision: Nov 1 · UG Regular Decision: Jan 1 · Graduate/MBA deadlines run Oct–Mar by school.",
      applicationPortalUrl: "https://admissions.dartmouth.edu/apply",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Need-blind admissions for ALL international undergraduates, meeting 100% demonstrated need with zero loans.",
        "Undergraduate-centric Ivy League focus with small seminars, close faculty research access, and flexible D-Plan off-term internships.",
        "Extremely tight-knit alumni network delivering strong Tuck/Thayer/liberal-arts career outcomes.",
      ],
      considerations: [
        "Extremely selective admission rate (single-digit acceptance; requires SAT/ACT submission).",
        "Very high headline sticker price (~$98,427 COA/year) for families who do not qualify for need-based aid.",
        "Rural small-town location in New Hampshire (Hanover) with snowy New England winters — requires bus/travel to major cities.",
      ],
    },
    faqs: [
      {
        question: "Is Dartmouth truly need-blind for Indian and international undergraduate applicants?",
        answer:
          "Yes. Dartmouth maintains a need-blind admissions policy for all international first-year undergraduate applicants and commits to meeting 100% of demonstrated financial need without loans through CSS Profile or ISFAA assessment.",
      },
      {
        question: "Does Dartmouth require SAT or ACT scores for international admissions?",
        answer:
          "Yes. Dartmouth reinstated its standardized testing requirement; international applicants must submit SAT or ACT scores (evaluated in the context of their school and region).",
      },
      {
        question: "What makes Dartmouth's D-Plan quarter calendar useful for internships?",
        answer:
          "Because Dartmouth runs four 10-week terms per year, students can swap summer break for an autumn, winter, or spring off-term — securing prestigious internships when fewer peers from semester schools are competing.",
      },
    ],
    sources: [
      { label: "Dartmouth College Official Site", url: "https://home.dartmouth.edu", category: "Institution" },
      { label: "Dartmouth Admissions — Tuition & International Aid", url: "https://admissions.dartmouth.edu/afford/tuition-and-costs", category: "Fees" },
      { label: "Dartmouth Office of Visa & Immigration Services (OVIS)", url: "https://ovis-intl.dartmouth.edu", category: "Visa" },
      { label: "Dartmouth Undergraduate Academics", url: "https://admissions.dartmouth.edu/academics", category: "Courses" },
    ],
  },
};
