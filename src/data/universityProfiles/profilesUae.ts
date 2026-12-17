import type { UniversityDetailedProfile } from "../studyAbroad";

export const PROFILES_UAE: Record<string, UniversityDetailedProfile> = {
  "aus": {
    id: "aus",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "American University of Sharjah (AUS)",
      foundedYear: "1997",
      locationSummary: "University City, Sharjah (UAE — ~25 min from Dubai Airport)",
      campusLocations: ["University City Sharjah Campus (grand 300-acre residential campus)"],
      institutionType: "Private independent not-for-profit American-model university",
      historySummary:
        "Founded in 1997 by His Highness Sheikh Dr. Sultan bin Muhammad AlQasimi, AUS is the UAE's premier American-accredited residential university (~6,000 students), combining US liberal-arts/ABET engineering education with Middle East corporate reach.",
      officialPortalUrl: "https://www.aus.edu",
    },
    coursesAndProgrammes: {
      summary: "US-accredited 4-year Bachelor's degrees (30+ majors) and Master's/PhDs across Engineering, Business Administration, Architecture/Art & Design, and Arts & Sciences.",
      undergraduate: [
        "BS Chemical, Civil, Computer, Electrical, Industrial & Mechanical Engineering + BS Computer Science",
        "BS Business Administration (Finance, Accounting, Marketing, MIS — AACSB accredited)",
        "BArch Architecture (NAAB Substantially Equivalent 5-year) & BS Design Management",
      ],
      postgraduate: [
        "MS Computer Engineering, Mechatronics, Biomedical, Civil, Electrical & Mechanical Engineering",
        "MBA / MS Finance / MS Accounting / MA Urban Planning",
      ],
      doctoral: ["PhD in Engineering Systems Management, Biosciences & Bioengineering, Materials Science"],
      specializations: ["ABET-Accredited Engineering", "NAAB-Equivalent 5-yr Architecture", "US Credit-Hour Liberal Arts"],
      durations: "Bachelor's: 4 years (Architecture: 5 years) · Master's: 1.5–2 years · PhD: 4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.aus.edu/academics",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 official AUS fee schedule",
      currency: "AED",
      annualFeeSummary:
        "Full-time international UG tuition is ~AED 55,438/semester (~AED 110,876/year for 12–16 credits); PG Engineering/MBA credit fees vary (~AED 5,200–5,600/credit = ~AED 156k–190k total). Note substantial merit grants reduce net fees significantly!",
      undergraduateTuition: "AED 55,438 per regular semester (~AED 110,876/yr; BArch/lab supplements ~AED 2,000–3,000).",
      postgraduateTuition: "Typically ~AED 5,200–5,600 per credit hour (~30–36 credits = ~AED 156,000–200,000 total programme before GTA/GRA waivers).",
      additionalCharges: "Application fee (~AED 400–500), UAE student residence visa sponsorship fee (~AED 2,500–3,500), mandatory student health insurance (~AED 2,500+/yr), and lab/activity fees.",
      tuitionUrl: "https://www.aus.edu/admissions/tuition-and-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Completion of 12-year schooling (CBSE/ISC Class 12 minimum ~80%+ competitive; UAE Ministry of Education Equivalency Certificate required for all international school curricula!) + Math/Physics placement tests or SAT/ACT.",
      postgraduateEligibility: "Recognised 4-year Bachelor's degree (CGPA >=3.0/4.0 typical), GRE/GMAT (where specified), SOP & 2 LORs.",
      indianStudentsGuidance:
        "Indian CBSE/ISC applicants MUST obtain UAE Ministry of Education Certificate of Equivalency (ensure verified/attested Class 10 & 12 mark sheets via UAE Embassy/MOFA India!) before finalizing enrollment.",
      requiredSubjects: "Mathematics & Physics/Chemistry for College of Engineering (EmSAT/Placement/SAT Math).",
      requiredDocuments: [
        "AUS Online Application + official attested transcripts",
        "UAE Ministry of Education Equivalency Certificate",
        "Passport, photo & English test score",
      ],
      admissionsUrl: "https://www.aus.edu/admissions/bachelors-degrees",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.5 overall minimum (7.0+ for President's Scholarship / select Master's).",
      toefl: "TOEFL iBT 80+ (79–80 min for UG/PG).",
      pte: "Confirm current active equivalency — IELTS/TOEFL remain primary.",
      duolingo: "Not accepted as primary degree clearance — verify Achievement Academy bridge if scores slightly below 6.5.",
      acceptedAlternatives: "AUS Achievement Academy English Bridge Program or qualifying SAT/EmSAT benchmarks where applicable.",
      englishUrl: "https://www.aus.edu/admissions/english-language-requirements",
    },
    scholarships: {
      summary: "AUS provides exceptionally generous merit scholarships and family financial grants — many qualifying CBSE/IB/A-Level students pay substantially below sticker tuition.",
      awards: [
        {
          name: "Chancellor's / President's Scholarship & Merit Grants",
          eligibility: "Top-achieving incoming freshmen (e.g., 95%–98%+ CBSE/IB + IELTS 7.0 + leadership).",
          awardAmount: "Merit: 10%–50% tuition reduction · Top Chancellor's/President's awards: up to 100% tuition + housing/stipend perks",
          deadline: "Simultaneous with Early Admission (~Feb–Apr)",
          url: "https://www.aus.edu/admissions/scholarships-and-grants",
        },
        {
          name: "Graduate Assistantships (GRA / GTA)",
          eligibility: "Full-time MS and PhD students appointed as teaching/research assistants.",
          awardAmount: "33%–100% tuition waiver + monthly stipend",
          deadline: "Simultaneous with Graduate application",
          url: "https://www.aus.edu/admissions/masters-degrees/graduate-assistantships",
        },
      ],
      scholarshipsUrl: "https://www.aus.edu/admissions/scholarships-and-grants",
    },
    accommodationAndLiving: {
      housingSummary: "True enclosed residential University City campus with segregated Men's & Women's Residential Halls (single/double/deluxe rooms).",
      onCampusOptions: "AUS Residential Halls (~AED 4,200–8,500+/semester depending on room sharing).",
      offCampusOptions: "Aljada / Muwaileh / Dubai Silicon Oasis furnished studio apartments (~AED 2,800–5,500/month).",
      estimatedMonthlyLiving: "AED 3,500–5,500/month (on-campus living keeps Sharjah markedly cheaper than Downtown Dubai).",
      foodAndTransportNote: "Campus shuttles connect University City Sharjah dorms/classes and Dubai Metro stations; Sharjah buses link Dubai DXB Airport (~20–25 min).",
      accommodationUrl: "https://www.aus.edu/life-at-aus/student-life/residential-life",
    },
    careerOpportunities: {
      careerServices: "Career Services hosts annual AUS Career Fair drawing 100+ UAE & Gulf MNCs (Adnoc, Emirates, Deloitte, Microsoft Gulf, P&G, Atkins).",
      internshipsAndPlacements: "Compulsory undergraduate engineering internship + strong GCC alumni network.",
      industryConnections: "Adjacent to Sharjah Research, Technology and Innovation Park (SRTIP) and Dubai industrial hubs.",
      graduateEmploymentNote: "UAE residence depends on employer work visa sponsorship, UAE Golden Visa (top high-GPA graduates qualify!), or UAE Jobseeker Visa options.",
      careersUrl: "https://www.aus.edu/life-at-aus/career-services",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World / Arab Region Rankings", rankOrStatus: "Consistently Top 3 in UAE & Top 10 Arab Region; Top 350 globally QS" },
      ],
      accreditations: ["US Middle States Commission on Higher Education (MSCHE)", "UAE CAA (Ministry of Education)", "ABET (Engineering) & AACSB (Business)"],
      degreeRecognition: "Dual US-accredited and UAE CAA-accredited degree recognized globally & across Gulf ministries.",
      rankingsUrl: "https://www.aus.edu/about/facts-and-figures",
    },
    campusAndStudentLife: {
      facilities: ["Iconic Classical Campus & Library", "Sports Complex (Olympic indoor pool, cricket/football fields, gym)", "Student Center & Arts Performing Hall"],
      clubsAndCommunity: "Over 90 cultural & technical clubs including Indian Cultural Club, IEEE, ASME & Entrepreneurship.",
      internationalCommunity: "Hosts students from 90+ nationalities (large Indian & diaspora student share).",
      campusLifeUrl: "https://www.aus.edu/life-at-aus",
    },
    studentSupport: {
      internationalOffice: "International Exchange Office & Visa Services coordinate UAE Student Residence Visas, Emirates ID & Arrival Welcome.",
      academicSupport: "Academic Support Center (ASC), Writing Center & Disability Support.",
      wellbeingAndCounselling: "AUS University Health Services & Counselling Center.",
      supportUrl: "https://www.aus.edu/life-at-aus/student-services",
    },
    visaAndWork: {
      universityVisaSupport: "Sponsors annual renewable UAE Student Residence Visa & Emirates ID medical test steps upon tuition payment & equivalency.",
      universityComplianceUrl: "https://www.aus.edu/life-at-aus/student-services/visa-services",
      visaNote: "UAE Student Visa rules, Golden Visa academic eligibility, and tax-free Gulf employment sponsorship rules follow federal UAE policy shown in the Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Apply via apply.aus.edu with transcripts & English score; submit Financial Grant/Scholarship form concurrently.",
        "Submit UAE Ministry of Education Equivalency paperwork (verified CBSE/ISC docs).",
        "Complete UAE Visa sponsorship form & pay first semester fees.",
      ],
      applicationFee: "~AED 400–500 non-refundable application fee",
      intakes: ["Fall (late August/September — main)", "Spring (January)"],
      deadlines: "Fall early scholarships ~Feb/Mar (final June/July) · Spring ~November.",
      applicationPortalUrl: "https://apply.aus.edu",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Dual US (MSCHE/ABET/AACSB) AND UAE CAA accreditation inside a classic 300-acre campus just 25 minutes from Dubai.",
        "Generous 10%–50%+ merit grants & financial aid substantially offset sticker tuition for top Indian students.",
      ],
      considerations: [
        "Headline UG tuition (~AED 110k/yr) is high without scholarships.",
        "Mandatory UAE Ministry Equivalency & attestation formalities require early planning.",
      ],
    },
    faqs: [
      {
        question: "Why do AUS degrees carry both US and UAE accreditation?",
        answer:
          "AUS is accredited in the United States by the Middle States Commission on Higher Education (with ABET engineering and AACSB business) AND licensed locally by the UAE Ministry of Education CAA — making degrees seamlessly usable across UAE government roles, the US, and India.",
      },
      {
        question: "Do Indian CBSE students need a UAE Equivalency Certificate for AUS?",
        answer:
          "Yes, the UAE Ministry of Education requires international high-school curricula (including CBSE/ISC) to obtain a Certificate of Equivalency using attested transcripts.",
      },
    ],
    sources: [
      { label: "American University of Sharjah Official Site", url: "https://www.aus.edu", category: "Institution" },
      { label: "AUS Tuition & Scholarships", url: "https://www.aus.edu/admissions/tuition-and-fees", category: "Fees" },
      { label: "AUS Residential Halls", url: "https://www.aus.edu/life-at-aus/student-life/residential-life", category: "Housing" },
      { label: "AUS Visa Services", url: "https://www.aus.edu/life-at-aus/student-services/visa-services", category: "Visa" },
    ],
  },

  "hw-dubai": {
    id: "hw-dubai",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Heriot-Watt University Dubai",
      foundedYear: "2005 Dubai campus (parent University Edinburgh est. 1821)",
      locationSummary: "Dubai Knowledge Park (Al Sufouh, near Dubai Internet City & Palm Jumeirah), Dubai, UAE",
      campusLocations: ["Dubai Knowledge Park Campus (purpose-built 218,000 sq ft campus opened 2021)"],
      institutionType: "International branch campus (UK Scottish Public University)",
      historySummary:
        "Established in 2005 as Dubai International Academic City's first UK campus and relocated in 2021 to a flagship campus in Dubai Knowledge Park (~4,000+ students), awarding identical Heriot-Watt University (Edinburgh, UK) degrees with inter-campus UK transfer pathways.",
      officialPortalUrl: "https://www.hw.ac.uk/dubai/",
    },
    coursesAndProgrammes: {
      summary: "Offers Foundation (Degree Entry Programme), 3–4 year UK Honours Bachelor's, 1-year Master's/MBA, and PhDs across Engineering, CS & AI, Business & Finance, Psychology, and Built Environment.",
      undergraduate: [
        "BSc (Hons) Computer Science (AI / Data Science / Software Engineering) & Actuarial Science",
        "BEng (Hons) Mechanical, Electrical & Electronic, Chemical & Civil Engineering",
        "BBA / MA (Hons) Accountancy & Finance / International Business Management / Psychology",
        "BA (Hons) Architecture / Interior Design & Fashion Design",
      ],
      postgraduate: [
        "MSc Data Science, Artificial Intelligence, Network Security & Software Engineering (1 yr)",
        "Edinburgh Business School MBA / MSc International Business / MSc Finance / MSc Construction Project Management",
        "MSc Renewable & Sustainable Energy Engineering",
      ],
      doctoral: ["PhD across Engineering, Computer Science, Built Environment & Management"],
      specializations: ["Go Global Inter-Campus Transfer to Edinburgh (UK) or Malaysia", "Actuarial Science & Quantity Surveying", "Construction & Renewable Energy"],
      durations: "Foundation (DEP): 1 year · Bachelor's: 3–4 years · Master's: 1 year full-time · PhD: 3–4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.hw.ac.uk/dubai/study/programmes.htm",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 Dubai schedule",
      currency: "AED",
      annualFeeSummary:
        "UG tuition ~AED 55,000–76,000/yr (excl. 5% UAE VAT if applicable — verify yearly VAT exemption status for KHDA licensed higher ed); 1-year Master's ~AED 65,000–92,000 total (MBA ~AED 98k–115k+).",
      undergraduateTuition: "Business/Psychology/Computing ~AED 55,000–68,000/yr; Engineering/Architecture ~AED 65,000–76,000/yr (installment plans available).",
      postgraduateTuition: "1-year MSc ~AED 65,000–92,000 total tuition.",
      additionalCharges: "Confirmation fee / UAE student residence visa sponsorship (~AED 3,500–4,500 incl. Emirates ID/medical/insurance) + KHDA fee.",
      tuitionUrl: "https://www.hw.ac.uk/dubai/study/fees-scholarships.htm",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Direct 4-year Honours (Year 1) OR Advanced Entry (Year 2) depending on high school grades (CBSE/ISC Class 12 >=65–75%+ enters Year 1 directly; A-Levels/IB high scores can enter Year 2 of 4-yr Scottish honours!).",
      postgraduateEligibility: "Recognised 3- or 4-year Indian Bachelor's degree (typically >=55–60%+ First/Upper Second Division equivalent depending on degree).",
      indianStudentsGuidance:
        "Indian CBSE/ISC Class 12 >=65–75%+ gets direct entry into Year 1 (no separate foundation needed if grades meet threshold; Class 10/11 or lower scores join 1-yr Degree Entry Programme).",
      requiredSubjects: "Mathematics & Physics/Chemistry for Engineering/Actuarial Science; Math for Computer Science.",
      requiredDocuments: [
        "Online application (free / direct admissions team support)",
        "Class 10 & 12 or Bachelor's mark sheets & degree certificates",
        "IELTS/TOEFL/PTE (or CBSE Class 12 English exemption where eligible)",
        "Passport & digital photo for UAE Visa sponsorship",
      ],
      admissionsUrl: "https://www.hw.ac.uk/dubai/study/apply/entry-requirements.htm",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.0 overall (no band below 5.5) for UG; 6.5 overall for Postgraduate Master's.",
      toefl: "TOEFL iBT 79 (UG) / 90 (PG).",
      pte: "PTE Academic 58–62.",
      duolingo: "Confirm active cycle — Heriot-Watt Dubai accepts select CBSE/ISC Class 12 English waivers!",
      acceptedAlternatives: "CBSE/ISC Class 12 English >=70%–75%+ often waives IELTS for Dubai campus (confirm exact course threshold — note Go Global transfer to Edinburgh UK requires UKVI compliant rules if transferring!).",
      englishUrl: "https://www.hw.ac.uk/dubai/study/apply/english-language-requirements.htm",
    },
    scholarships: {
      summary: "Transparent merit discounts automatically assessed or granted via Early Bird + India Excellence awards.",
      awards: [
        {
          name: "Heriot-Watt Dubai Merit & Academic Excellence Scholarships",
          eligibility: "High-achieving UG & PG applicants (CBSE/ISC/A-Level/IB/Bachelor's top percentages).",
          awardAmount: "UG merit up to 30%–50% Year 1 (plus continuing merit); PG merit ~15%–30% + Early Bird fee reductions",
          deadline: "Intake-aligned (September / January)",
          url: "https://www.hw.ac.uk/dubai/study/fees-scholarships.htm",
        },
      ],
      scholarshipsUrl: "https://www.hw.ac.uk/dubai/study/fees-scholarships.htm",
    },
    accommodationAndLiving: {
      housingSummary: "Located in Dubai Knowledge Park with partner furnished student residences (The Myriad Dubai in DIAC, Uninest Dubailand, DSO) connected via shuttle.",
      onCampusOptions: "No dormitories inside Knowledge Park building itself; university partners with dedicated managed residences (e.g., The Myriad Dubai ~AED 2,500–4,500+/month).",
      offCampusOptions: "Al Barsha, Tecom/Barsha Heights, Dubai Marina & Discovery Gardens shared flats (~AED 2,500–4,800+/month).",
      estimatedMonthlyLiving: "AED 3,800–6,000/month in Dubai.",
      foodAndTransportNote: "Near Dubai Internet City Metro (Red Line) + Knowledge Park trams and university housing shuttles.",
      accommodationUrl: "https://www.hw.ac.uk/dubai/campus/accommodation.htm",
    },
    careerOpportunities: {
      careerServices: "Careers & Employability Service connects students with Dubai Internet City, Media City & DIFC multinationals right across the road.",
      internshipsAndPlacements: "Strong corporate links in construction/real estate (RICS quantity surveying), Big 4 accounting, data science & energy across the GCC.",
      industryConnections: "Adjacent to Microsoft Gulf, Oracle, Meta, LinkedIn & Schlumberger inside Dubai Internet/Knowledge Park.",
      graduateEmploymentNote: "UAE employment post-graduation requires employer work-visa sponsorship, self-sponsored Freelance/Green/Golden visa (high GPA threshold), or Go Global transfer to Edinburgh.",
      careersUrl: "https://www.hw.ac.uk/dubai/campus/careers-service.htm",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS / KHDA Rating", rankOrStatus: "5-Star KHDA Dubai rating; Parent Heriot-Watt University Top 250–290 globally QS" },
      ],
      accreditations: ["UK Quality Assurance Agency (QAA)", "KHDA Dubai licensed", "RICS, IChemE, IET, IMechE & British Computer Society professional accreditations"],
      degreeRecognition: "Identical UK Royal Charter Heriot-Watt degree parchment (verified KHDA attested inside Dubai private zones — verify UAE MoE Federal equivalency if targeting UAE federal government jobs).",
      rankingsUrl: "https://www.hw.ac.uk/dubai/about/rankings-accreditation.htm",
    },
    campusAndStudentLife: {
      facilities: ["2021 Knowledge Park Campus (AI/Robotics Labs, Bloomberg Trading Suite, Architecture Studios & Library)"],
      clubsAndCommunity: "Heriot-Watt Dubai Student Union clubs including Indian Society, Tech & Sports leagues.",
      internationalCommunity: ">100 nationalities (substantial Indian expatriate and international student presence).",
      campusLifeUrl: "https://www.hw.ac.uk/dubai/campus/student-life.htm",
    },
    studentSupport: {
      internationalOffice: "Student Services & Visa Team manages 1-year renewable Dubai TECOM/DDA Student Residence Visas & arrival onboarding.",
      academicSupport: "Effective Learning Service, Maths Gym & Go Global Coordinator.",
      wellbeingAndCounselling: "Student Wellbeing & Counselling Hub.",
      supportUrl: "https://www.hw.ac.uk/dubai/campus/student-support.htm",
    },
    visaAndWork: {
      universityVisaSupport: "Sponsors renewable 1-year UAE Student Residence Visas under Dubai Development Authority (Knowledge Park) upon fee installment & deposit.",
      universityComplianceUrl: "https://www.hw.ac.uk/dubai/study/apply/visas.htm",
      visaNote: "UAE student visa rules, KHDA-vs-federal CAA recognition distinctions, and UAE work visa rules are covered in the Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Submit free direct online application on hw.ac.uk/dubai with transcripts & English proof.",
        "Pay confirmation deposit & initiate UAE Student Visa sponsorship upon Offer acceptance.",
        "Complete entry permit travel & Dubai medical/Emirates ID onboarding.",
      ],
      applicationFee: "AED 0 online application fee (deposit applies upon acceptance)",
      intakes: ["September (Main intake)", "January (Select UG & PG programmes)"],
      deadlines: "Rolling intakes — apply 6–10 weeks before September or January start.",
      applicationPortalUrl: "https://www.hw.ac.uk/dubai/study/apply/how-to-apply.htm",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Earn an identical UK Heriot-Watt Royal Charter degree right inside Dubai Knowledge Park (tech/corporate hub) with up to 30–50% merit awards.",
        "Easy 'Go Global' inter-campus transfer to Edinburgh (Scotland) or Putrajaya (Malaysia) for a semester or remainder of degree.",
      ],
      considerations: [
        "Licensed by KHDA (Dubai free zone) rather than federal CAA — confirm federal UAE Ministry equivalency if applying for UAE government ministry jobs later.",
        "Living/partner housing costs in Al Sufouh / Dubai are higher than Sharjah or DIAC.",
      ],
    },
    faqs: [
      {
        question: "Can students transfer from Heriot-Watt Dubai to the Edinburgh UK campus?",
        answer:
          "Yes, Heriot-Watt's Go Global programme lets eligible students in good academic standing transfer seamlessly to the Edinburgh (Scotland) or Malaysia campuses for one semester, a full year, or permanent transfer.",
      },
      {
        question: "Do Indian CBSE/ISC students need IELTS for Heriot-Watt Dubai?",
        answer:
          "Applicants with strong Class 12 CBSE/ISC English scores (typically 70%–75%+) often satisfy Dubai campus language requirements without sitting IELTS — though transferring to Edinburgh UK later has UKVI rules.",
      },
    ],
    sources: [
      { label: "Heriot-Watt University Dubai Official Site", url: "https://www.hw.ac.uk/dubai/", category: "Institution" },
      { label: "Heriot-Watt Dubai Tuition & Scholarships", url: "https://www.hw.ac.uk/dubai/study/fees-scholarships.htm", category: "Fees" },
      { label: "Heriot-Watt Dubai Visas & Accommodation", url: "https://www.hw.ac.uk/dubai/study/apply/visas.htm", category: "Visa" },
      { label: "Heriot-Watt Dubai Programmes", url: "https://www.hw.ac.uk/dubai/study/programmes.htm", category: "Courses" },
    ],
  },

  "khalifa": {
    id: "khalifa",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "Khalifa University of Science and Technology",
      foundedYear: "2007 (merged 2017 with Masdar Institute & Petroleum Institute)",
      locationSummary: "Abu Dhabi (Main Campus on Al Saada Street + Sas Al Nakhl & Masdar City labs), UAE",
      campusLocations: ["Abu Dhabi Main Campus", "Sas Al Nakhl Campus (Energy & Petroleum)", "Masdar City Sustainable Labs"],
      institutionType: "Public research-intensive flagship STEM university",
      historySummary:
        "Ranked #1 university in the UAE (#177–200 globally QS), Khalifa University is Abu Dhabi's premier public STEM research institution, uniting Khalifa University, Masdar Institute, and the Petroleum Institute with elite fully funded Tier I–II graduate fellowships!",
      officialPortalUrl: "https://www.ku.ac.ae",
    },
    coursesAndProgrammes: {
      summary: "Strictly STEM, Robotics, Clean Energy, Aerospace & Medicine focused: offers ABET-style BSc Engineering/CS, MSc/MEng, MD, and funded PhD degrees.",
      undergraduate: [
        "BSc Computer Science, Computer Engineering, Robotics & AI, Cybersecurity",
        "BSc Aerospace, Biomedical, Chemical, Civil, Electrical, Mechanical, Nuclear & Petroleum Engineering",
        "BSc Applied Mathematics & Statistics / Petroleum Geosciences / Cell & Molecular Biology",
      ],
      postgraduate: [
        "MSc Computer Science, Cyber Security, Robotics & Autonomous Systems, Sustainable Critical Infrastructure",
        "MSc Aerospace, Chemical, Electrical Power, Nuclear Engineering & Petroleum Engineering",
      ],
      doctoral: ["PhD in Engineering, Computer Science, Sciences & Biomedical Engineering (heavily funded with stipends!)"],
      specializations: ["Clean Energy & Sustainability (Masdar legacy)", "Autonomous Robotics & Space/Aerospace (UAE Space Agency link)", "Nuclear & Petroleum Engineering"],
      durations: "Bachelor's: 4 years · Master's: 2 years · PhD: 3–4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.ku.ac.ae/academics",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 official credit-hour schedule",
      currency: "AED",
      annualFeeSummary:
        "UG full-pay ~AED 2,500–3,333/credit (~AED 80,000–106,000+/yr); PG ~AED 5,000/credit (~AED 120,000 total 2-yr MSc) — HOWEVER Tier I & Tier II Merit Scholarships cover 50%–100% of tuition + stipends for qualifying international Master's & PhD admits!",
      undergraduateTuition: "Typically ~AED 2,500–3,333/credit (~32 credits/yr = ~AED 80,000–105,000+/yr before merit waiver).",
      postgraduateTuition: "AED 5,000/credit (~24–30 credits) unless covered by KU Graduate Research/Teaching Scholarship (GRTS Tier I/II).",
      additionalCharges: "UAE Student Visa & Emirates ID fees (waived/covered inside Tier I scholarships) & textbook/lab fees.",
      tuitionUrl: "https://www.ku.ac.ae/admissions/tuition-and-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Very competitive STEM criteria (min ~80–85%+ high school STEM aggregate; UAE MoE Equivalency mandatory for CBSE/ISC) + KU Math/Science admission evaluation.",
      postgraduateEligibility:
        "Recognised 4-year B.Tech / B.E. / BS with CGPA >=3.0/4.0 (~3.3+/4.0 or ~75%+ competitive for Tier I scholarships!), GRE General quantitative >=150+ (strongly recommended/required for international MSc/PhD!), SOP & 2 LORs.",
      indianStudentsGuidance:
        "Indian B.Tech/M.Tech students with strong GPA + high GRE Quantitative scores are prime candidates for Khalifa University's fully funded Master's/PhD Tier I–II research scholarships! Note UG CBSE requires UAE Equivalency attestation.",
      requiredSubjects: "Calculus/Math, Physics & Chemistry mandatory across all Engineering/CS programmes.",
      requiredDocuments: [
        "KU Online Portal application (transcripts, degree, SOP, 2 Referees)",
        "GRE Score Report (check active PG cycle requirement)",
        "IELTS Academic / TOEFL iBT + UAE MoE Equivalency (UG)",
      ],
      admissionsUrl: "https://www.ku.ac.ae/admissions",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.0 overall for UG; 6.5 overall for MSc and PhD.",
      toefl: "TOEFL iBT 79 (UG) / 91 (PG).",
      pte: "EmSAT Achieve English accepted inside UAE; international students submit IELTS 6.0–6.5 or TOEFL 79–91.",
      duolingo: "Not accepted — use IELTS or TOEFL.",
      acceptedAlternatives: "Exemption limited strictly to graduates from universities in native English-speaking countries (US/UK/CA/AU/NZ/IE) — Indian students submit IELTS/TOEFL.",
      englishUrl: "https://www.ku.ac.ae/admissions/graduate-admissions",
    },
    scholarships: {
      summary: "One of the Middle East's strongest graduate STEM scholarship ecosystems (Graduate Research/Teaching Assistantship GRTS Tiers).",
      awards: [
        {
          name: "Khalifa University Graduate Scholarship (GRTS — Tier I / II / III)",
          eligibility: "Admitted full-time international & resident MSc and PhD students (evaluated directly with application).",
          awardAmount: "Tier I (PhD/top MSc): 100% tuition + monthly stipend (AED 8,000–10,000+ PhD / partial-to-full MSc stipend depending on active tier) + housing/medical/flights",
          deadline: "Intake-aligned (Fall usually Feb–Apr · Spring Sep–Oct)",
          url: "https://www.ku.ac.ae/admissions/graduate-admissions#scholarships",
        },
        {
          name: "Khalifa University Undergraduate Merit Scholarships",
          eligibility: "High-achieving non-UAE resident & international freshmen (~95%+ HS average).",
          awardAmount: "Tiered 50%–100% tuition fee waiver (confirm exact active international UG tiers per cycle!)",
          deadline: "Aligned with UG admission rounds",
          url: "https://www.ku.ac.ae/admissions/undergraduate-admissions",
        },
      ],
      scholarshipsUrl: "https://www.ku.ac.ae/admissions/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "Segregated dedicated KU Student Housing buildings in Abu Dhabi (frequently included free/subsidised for full Tier I graduate scholarship recipients).",
      onCampusOptions: "KU Residence Halls (dedicated apartments/studios with shuttle buses ~AED 2,000–3,500/month if self-paying; covered inside top scholarships).",
      offCampusOptions: "Al Nahyan, Al Mushrif & Reem Island Abu Dhabi shared apartments (~AED 3,000–5,000+/month).",
      estimatedMonthlyLiving: "AED 3,500–5,500/month in Abu Dhabi (substantially subsidized if on GRTS stipend/housing).",
      foodAndTransportNote: "Dedicated KU buses link residences, Sas Al Nakhl & Masdar City campuses; Abu Dhabi Hafilat public bus passes.",
      accommodationUrl: "https://www.ku.ac.ae/campus-life/student-housing",
    },
    careerOpportunities: {
      careerServices: "KU Career & Placement Office links STEM graduates directly with UAE sovereign energy, aerospace, AI & semiconductor hubs.",
      internshipsAndPlacements: "Research & industry pipelines into ADNOC, Masdar, Mubadala, G42 (AI), EDGE, UAE Nuclear (ENEC) & UAE Space Agency.",
      industryConnections: "Massive Abu Dhabi government R&D investment across Hydrogen, Robotics, AI & Healthcare.",
      graduateEmploymentNote: "Top graduates qualify for UAE's 10-year Golden Visa alongside strong Abu Dhabi R&D hiring.",
      careersUrl: "https://www.ku.ac.ae/campus-life/career-services",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "#1 in UAE; Ranked #177–#202 globally QS (Top 100 Engineering & Petroleum)" },
      ],
      accreditations: ["UAE Ministry of Education CAA (Federal)", "ABET Engineering accreditation"],
      degreeRecognition: "Flagship UAE federal public research qualification recognized globally.",
      rankingsUrl: "https://www.ku.ac.ae/about/rankings",
    },
    campusAndStudentLife: {
      facilities: ["Masdar Renewable Labs & KU Robotics Institute", "Nuclear & Aerospace Simulation Labs", "Modern Sports Complexes & Libraries"],
      clubsAndCommunity: "Technical chapters (IEEE, AIAA, ASME), Robotics competitions & international cultural societies.",
      internationalCommunity: "Very strong international PhD & MSc cohort (significant Indian & Asian STEM researcher community).",
      campusLifeUrl: "https://www.ku.ac.ae/campus-life",
    },
    studentSupport: {
      internationalOffice: "International Student Services & Visa Unit handles Abu Dhabi residence visa sponsorship, health insurance & relocation flights (for Tier I).",
      academicSupport: "Centre for Teaching & Learning, Writing Support & Faculty Advisors.",
      wellbeingAndCounselling: "Student Health Services & Confidential Counselling.",
      supportUrl: "https://www.ku.ac.ae/campus-life/student-services",
    },
    visaAndWork: {
      universityVisaSupport: "Sponsors Abu Dhabi ICP Student Residence Visas & health insurance for full-time enrolled international students.",
      universityComplianceUrl: "https://www.ku.ac.ae/admissions",
      visaNote: "UAE federal student visas, Golden Visa merit paths, and GCC employment rules follow federal policy shown in the Country Benchmark card.",
    },
    applicationProcess: {
      steps: [
        "Apply online via ku.ac.ae/admissions (no/low portal barrier) selecting degree + scholarship tier consideration.",
        "Upload transcripts, GRE (PG), IELTS 6.0/6.5, SOP & referees; attend technical interview if shortlisted.",
        "Complete Abu Dhabi Visa onboarding & UAE MoE Equivalency.",
      ],
      applicationFee: "Confirm current portal status (historically AED 0 for postgraduate admissions!)",
      intakes: ["Fall (late August/September — main)", "Spring (January — PG & select tracks)"],
      deadlines: "Fall PG/PhD priority usually February–April · Spring usually September–October.",
      applicationPortalUrl: "https://www.ku.ac.ae/admissions",
    },
    advantagesAndConsiderations: {
      advantages: [
        "#1 university in UAE (QS Top ~200 globally) offering rare fully funded MSc/PhD scholarships with housing, medical, and monthly stipends in Abu Dhabi.",
        "Direct research pipelines into ADNOC, Masdar Clean Energy, G42 AI & UAE Space Agency.",
      ],
      considerations: [
        "Very competitive graduate admission/scholarship cutoffs + strictly STEM/Medicine scope (no humanities/commerce degrees).",
        "Self-funded undergraduate tuition (~AED 80k–106k/yr) is expensive unless winning top merit tiers.",
      ],
    },
    faqs: [
      {
        question: "Does Khalifa University offer fully funded scholarships for Indian MSc and PhD students?",
        answer:
          "Yes — Khalifa University's Graduate Research/Teaching Scholarships (GRTS) evaluate all admitted international MSc and PhD students, providing up to 100% tuition waivers, housing support, health insurance, and monthly stipends for top-ranked PhD/research applicants (confirm active MSc stipend vs waiver terms each cycle).",
      },
      {
        question: "Does Khalifa University require GRE for international graduate students?",
        answer:
          "GRE General quantitative scores are traditionally required or strongly weighted for international Master's and PhD applicants from outside UAE partner institutions — check your exact intake call.",
      },
    ],
    sources: [
      { label: "Khalifa University Official Site", url: "https://www.ku.ac.ae", category: "Institution" },
      { label: "Khalifa University Tuition & Scholarships", url: "https://www.ku.ac.ae/admissions/graduate-admissions", category: "Scholarships" },
      { label: "Khalifa University Housing", url: "https://www.ku.ac.ae/campus-life/student-housing", category: "Housing" },
      { label: "UAE Ministry of Education Equivalency", url: "https://www.moe.gov.ae/en", category: "Visa" },
    ],
  },

  "uaeu": {
    id: "uaeu",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "United Arab Emirates University (UAEU)",
      foundedYear: "1976",
      locationSummary: "Al Ain (Abu Dhabi Emirate — Oasis Garden City ~90 min from Abu Dhabi & Dubai), UAE",
      campusLocations: ["Al Ain Main Residential Campus (Maqam / Crescent Building)"],
      institutionType: "Public federal flagship comprehensive university",
      historySummary:
        "Founded in 1976 by the UAE's founding father Sheikh Zayed bin Sultan Al Nahyan, UAEU is the country's oldest federal comprehensive research university (~15,000+ students), offering generous international merit scholarships & Al Ain campus living.",
      officialPortalUrl: "https://www.uaeu.ac.ae/en/",
    },
    coursesAndProgrammes: {
      summary: "Broad comprehensive public portfolio across Engineering, IT/Computer Science, Business & Economics, Science, Humanities, Food & Agriculture, Law, and Medicine.",
      undergraduate: [
        "BSc Computer Science, Information Security, Data Science & AI",
        "BSc Architectural, Chemical, Civil, Electrical & Mechanical Engineering",
        "BBA / BSc Finance, Economics, Accounting & Supply Chain Management",
      ],
      postgraduate: [
        "MSc Computer Science, Information Security, Data Science & Space Science",
        "MSc Electrical, Mechanical, Civil, Water Resources & Renewable Energy Engineering",
        "MBA / Master of Governance & Public Policy",
      ],
      doctoral: ["PhD across Engineering, IT, Science, Business & Humanities (funded fellowships available)"],
      specializations: ["Arid Agriculture & Water Resources", "Space Science & Remote Sensing (National Space Science & Tech Center)", "Federal Research & Engineering"],
      durations: "Bachelor's: 4 years (Arch 5 yrs) · Master's: 2 years · PhD: 4 years",
      languageOfInstruction: "English across Engineering, IT, Business, Medicine & Sciences (Arabic for Shari'a/Law tracks)",
      coursesUrl: "https://www.uaeu.ac.ae/en/admissions/programs/",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 international credit-hour schedule",
      currency: "AED",
      annualFeeSummary:
        "International UG tuition averages ~AED 2,400–2,661/credit (~AED 75,000–85,000/yr full load); PG Master's ~AED 2,400–3,200/credit. Substantial 50%–100% Chancellor's & Merit tuition reductions apply for high-achievers!",
      undergraduateTuition: "International non-national UG ~AED 2,661/credit (~30 credits/yr = ~AED 79,830/yr; verified 2025/26 policy offers 50%–100% waivers for top HS grades).",
      postgraduateTuition: "Master's ~AED 2,400–3,200+/credit (~30 credits = ~AED 72,000–96,000 total before GRA/PhD fellowships).",
      additionalCharges: "Campus hostel/meal plan fees (if not waived), health insurance & Emirates ID visa fees.",
      tuitionUrl: "https://www.uaeu.ac.ae/en/admissions/tuition/",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Competitive high-school grades (e.g., 85%+–95%+ for international tracks/scholarships + UAE MoE Equivalency Certificate) and faculty math/science readiness.",
      postgraduateEligibility: "Recognised 4-year Bachelor's degree (CGPA >=3.0/4.0), SOP, CV & 2 LORs.",
      indianStudentsGuidance: "CBSE/ISC Class 12 applicants with >=95%–98% may qualify for Chancellor's Elite 50%–100% UG scholarships; UAE MoE Equivalency attestation required.",
      requiredSubjects: "Math & Physics/Chemistry for Engineering & CS.",
      requiredDocuments: [
        "UAEU Online Admission Application",
        "Official attested transcripts & UAE MoE Equivalency Certificate",
        "English test score + Passport",
      ],
      admissionsUrl: "https://www.uaeu.ac.ae/en/admissions/",
    },
    englishRequirements: {
      ielts: "IELTS Academic 5.5–6.5+ (standard UG min 5.5–6.0; competitive Elite tracks & Postgraduate require 6.0–7.5 depending on scholarship tier!).",
      toefl: "TOEFL iBT 61–79+ (higher for PG/Elite).",
      pte: "EmSAT English accepted locally; international applicants submit IELTS or TOEFL.",
      duolingo: "Not standard — use IELTS Academic or TOEFL iBT.",
      acceptedAlternatives: "Exemption limited to prior full degrees from native English nations.",
      englishUrl: "https://www.uaeu.ac.ae/en/admissions/",
    },
    scholarships: {
      summary: "Generous federal international tuition discounts (50%–100%) and fully funded PhD assistantships.",
      awards: [
        {
          name: "UAEU Chancellor's Elite & International Merit Scholarships (UG)",
          eligibility: "Admitted international undergraduates meeting high-school thresholds (98%+ for 100% tier; 95%+ for 50% tier under recent 2025/26 policy).",
          awardAmount: "50% to 100% tuition waiver (confirm English & GPA renewal conditions)",
          deadline: "Simultaneous with Fall admission window",
          url: "https://www.uaeu.ac.ae/en/admissions/financial_aid_and_scholarships/",
        },
        {
          name: "UAEU PhD Fellowship & Graduate Research Assistantships",
          eligibility: "Admitted full-time international PhD & Master's students.",
          awardAmount: "Full tuition waiver + monthly stipend (up to ~AED 4,000–8,000+ PhD)",
          deadline: "Intake-aligned (Feb/Mar Fall · Sep/Oct Spring)",
          url: "https://www.uaeu.ac.ae/en/cgs/fellowships.shtml",
        },
      ],
      scholarshipsUrl: "https://www.uaeu.ac.ae/en/admissions/financial_aid_and_scholarships/",
    },
    accommodationAndLiving: {
      housingSummary: "Large segregated on-campus Residential Colleges in Al Ain, with much lower rent & living costs than Dubai or Abu Dhabi island.",
      onCampusOptions: "UAEU Student Residences (separate Men's/Women's gated hostels with dining/recreation; subsidized rates).",
      offCampusOptions: "Al Ain Al Maqam / Tawam apartments (~AED 1,800–3,200/month).",
      estimatedMonthlyLiving: "AED 2,500–4,200/month in Al Ain (considerably cheaper than Dubai!).",
      foodAndTransportNote: "Quiet green oasis city; buses connect campus to Abu Dhabi & Dubai (~90 mins).",
      accommodationUrl: "https://www.uaeu.ac.ae/en/student_life/housing/",
    },
    careerOpportunities: {
      careerServices: "UAEU Career Center & National Space Science & Technology Center partner across UAE federal agencies and multinationals.",
      internshipsAndPlacements: "Compulsory undergraduate graduation internships across UAE public/private enterprises.",
      industryConnections: "Strong research ties in Desert Agriculture, Space Technology, Water & Energy across Abu Dhabi Emirate.",
      graduateEmploymentNote: "Follows federal UAE Employment Visa or 10-year Golden Visa (top GPA graduates) pathways.",
      careersUrl: "https://www.uaeu.ac.ae/en/student_life/career_services/",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings", rankOrStatus: "Top 3 in UAE; Ranked #250–#270 globally QS" },
      ],
      accreditations: ["UAE Ministry of Education CAA", "ABET (Engineering)", "AACSB (Business & Economics)"],
      degreeRecognition: "UAE's flagship federal comprehensive public university qualification.",
      rankingsUrl: "https://www.uaeu.ac.ae/en/about/rankings.shtml",
    },
    campusAndStudentLife: {
      facilities: ["Crescent Building & Zayed Central Library", "Olympic Swimming Pools & Sports Complex", "National Space Science & Technology Center"],
      clubsAndCommunity: "Over 50 cultural, robotics & academic clubs across gender-segregated & mixed campus halls.",
      internationalCommunity: "International students represent ~20% across 60+ countries.",
      campusLifeUrl: "https://www.uaeu.ac.ae/en/student_life/",
    },
    studentSupport: {
      internationalOffice: "International Student Office coordinates UAE Residence Visas, Emirates ID & Arrival Welcome.",
      academicSupport: "Student Success Unit, Writing Center & Math Support.",
      wellbeingAndCounselling: "University Health Clinic & Counselling Services.",
      supportUrl: "https://www.uaeu.ac.ae/en/student_life/",
    },
    visaAndWork: {
      universityVisaSupport: "Sponsors Abu Dhabi ICP Student Residence Visas for eligible international enrollees.",
      universityComplianceUrl: "https://www.uaeu.ac.ae/en/admissions/",
      visaNote: "UAE federal student visas and Golden Visa merit criteria are tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply online via UAEU portal before Fall/Spring deadline.",
        "Upload attested CBSE/Bachelor's credentials, UAE Equivalency & IELTS/TOEFL.",
        "Confirm scholarship tier & UAE Student Visa sponsorship.",
      ],
      applicationFee: "Confirm current portal status on uaeu.ac.ae/en/admissions",
      intakes: ["Fall (August/September — main)", "Spring (January)"],
      deadlines: "Fall international usually closes April–May (March for PG) · Spring ~October.",
      applicationPortalUrl: "https://www.uaeu.ac.ae/en/admissions/",
    },
    advantagesAndConsiderations: {
      advantages: [
        "QS Top-270 federal comprehensive university with 50%–100% UG merit waivers and funded PhD stipends.",
        "Significantly more affordable peaceful student city in Al Ain compared with Dubai costs.",
      ],
      considerations: [
        "Al Ain is a quiet residential oasis city ~90 minutes from Dubai's corporate district.",
        "Gender-segregated residential colleges and federal campus regulations differ from cosmopolitan Dubai branch campuses.",
      ],
    },
    faqs: [
      {
        question: "Can high-achieving Indian Class 12 students get 100% tuition waivers at UAEU?",
        answer:
          "Yes — under recent UAEU international merit policies, incoming international freshmen meeting 98%+ high school aggregates and strong English scores may qualify for up to 100% tuition remission (95%+ for 50% tiers; verify active yearly cutoffs).",
      },
      {
        question: "Is Al Ain expensive for international students?",
        answer:
          "No, Al Ain is noticeably cheaper and quieter than Dubai or central Abu Dhabi, with affordable campus housing and lower everyday dining costs.",
      },
    ],
    sources: [
      { label: "UAEU Official English Portal", url: "https://www.uaeu.ac.ae/en/", category: "Institution" },
      { label: "UAEU Tuition & International Scholarships", url: "https://www.uaeu.ac.ae/en/admissions/financial_aid_and_scholarships/", category: "Scholarships" },
      { label: "UAEU College of Graduate Studies", url: "https://www.uaeu.ac.ae/en/cgs/", category: "Admissions" },
      { label: "UAEU Residential Life", url: "https://www.uaeu.ac.ae/en/student_life/housing/", category: "Housing" },
    ],
  },

  "birmingham-dubai": {
    id: "birmingham-dubai",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "University of Birmingham Dubai",
      foundedYear: "2018 Dubai branch (parent Russell Group university est. 1900)",
      locationSummary: "Dubai International Academic City (DIAC), Dubai, UAE",
      campusLocations: ["DIAC Iconic Custom Campus (opened 2021–2022, capacity ~3,000+ students)"],
      institutionType: "International branch campus (UK Russell Group Public University)",
      historySummary:
        "The first global Top-100 and UK Russell Group university to open a full-scale purpose-built smart campus in Dubai International Academic City, awarding identical University of Birmingham (UK) degrees with options to study an exchange year in Edgbaston (Birmingham, UK).",
      officialPortalUrl: "https://www.birmingham.ac.uk/dubai",
    },
    coursesAndProgrammes: {
      summary: "Offers 1-year Integrated Foundation, 3–4 year UK Honours Bachelor's, 1-year Russell Group Master's/MBA, and PhDs across Business, Computer Science/AI, Mechanical/Civil Engineering, Law, Psychology & Education.",
      undergraduate: [
        "BSc (Hons) Computer Science / Artificial Intelligence & Computer Science (3 yrs)",
        "BEng / MEng Mechanical, Civil & Electrical Engineering (3–4 yrs)",
        "BSc Accounting & Finance / Business Management / Economics / Money, Banking & Finance",
        "LLB Law (Qualifying UK Law Degree — 3 yrs) & BSc Psychology",
      ],
      postgraduate: [
        "MSc Artificial Intelligence & Computer Science / Data Science (1 yr)",
        "MBA / MSc International Business / Financial Management / Investments",
        "LLM International Commercial Law / MSc Construction Project Management / Urban Planning",
      ],
      doctoral: ["PhD across Engineering, Computer Science, Law, Business & Education"],
      specializations: ["Russell Group UK Degree in Dubai", "AI & Robotics (Smart DIAC Campus)", "Year-Abroad Transfer to UK Edgbaston Campus"],
      durations: "Foundation: 1 year · Honours Bachelor's: 3 years (MEng: 4 yrs) · Taught Master's: 1 year",
      languageOfInstruction: "English",
      coursesUrl: "https://www.birmingham.ac.uk/dubai/study/courses/index.aspx",
    },
    tuitionFees: {
      academicYear: "2025–2026 & 2026–2027 Dubai schedule",
      currency: "AED",
      annualFeeSummary:
        "International UG tuition ranges AED 99,500–AED 162,203/year depending on faculty (Foundation/Arts/Law/Business ~AED 99k–130k; Lab/Engineering/CS ~AED 128k–162k before scholarships). 1-year Master's ~AED 110,000–160,000+ total.",
      undergraduateTuition: "AED 99,500–162,203/yr across Business, Law, CS & Engineering (scholarships automatically reduce Yr 1–3 tuition!).",
      postgraduateTuition: "1-year Taught Master's typically ~AED 112,000–155,000+ total.",
      additionalCharges: "Tuition deposit (AED 5,000–7,500 upon offer acceptance), UAE Student Residence Visa (~AED 3,500–4,500/yr incl. medical/Emirates ID) & insurance.",
      tuitionUrl: "https://www.birmingham.ac.uk/dubai/study/fees-and-funding/tuition-fees.aspx",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Russell Group academic rigor: CBSE/ISC Class 12 generally >=75%–85%+ across 5 academic subjects (A-Level AAB–ABB / IB 32–34 equivalents); students with ~65%–70%+ can join 1-yr Integrated Foundation!",
      postgraduateEligibility: "Recognised 3- or 4-year Indian Bachelor's degree (>=55–65%+ First Class/Upper Second equivalent depending on Indian institution tier & course).",
      indianStudentsGuidance:
        "3-year Indian Bachelor's degrees (BCom, BSc, BBA, BA) ARE accepted directly into Birmingham Dubai's 1-year MSc/MBA; CBSE/ISC Class 12 enters 3-year Honours directly without Foundation if grades meet cutoff!",
      requiredSubjects: "Mathematics (often CBSE >=80%) mandatory for Computer Science, Engineering, and Finance/Economics.",
      requiredDocuments: [
        "Online Application via Birmingham Dubai portal (no application fee!)",
        "Class 10 & 12 or Bachelor's mark sheets & transcripts",
        "Personal Statement & English test / CBSE English result",
        "Passport bio-data page",
      ],
      admissionsUrl: "https://www.birmingham.ac.uk/dubai/study/apply/entry-requirements.aspx",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.0–6.5 overall (min 5.5–6.0 per band; Law/Business/PG typically 6.5–7.0).",
      toefl: "TOEFL iBT 80–95+.",
      pte: "PTE Academic 64–67+.",
      duolingo: "Confirm active cycle — Birmingham offers strong CBSE/ISC English waivers.",
      acceptedAlternatives: "CBSE & ISC Class 12 English (>=75%–80%+ depending on course!) waives IELTS for many UG & PG applications (within validity period).",
      englishUrl: "https://www.birmingham.ac.uk/dubai/study/apply/english-language-requirements.aspx",
    },
    scholarships: {
      summary: "Generous automatic Chancellor's Academic Merit Scholarships (assessed right from your admission offer — no separate essay needed for baseline merit tiers!).",
      awards: [
        {
          name: "Chancellor's Academic Merit & India Scholarships",
          eligibility: "Automatically evaluated at offer stage for strong high school or undergraduate academic grades.",
          awardAmount: "Typically 20%–40% Year 1 tuition fee discount (continuing high-merit tiers available across UG)",
          deadline: "Automatic upon rolling admission",
          url: "https://www.birmingham.ac.uk/dubai/study/fees-and-funding/scholarships.aspx",
        },
      ],
      scholarshipsUrl: "https://www.birmingham.ac.uk/dubai/study/fees-and-funding/scholarships.aspx",
    },
    accommodationAndLiving: {
      housingSummary: "Located in DIAC beside The Myriad Dubai & Uninest Student Residences — purpose-built resort-style student dorms!",
      onCampusOptions: "Partner DIAC residences (The Myriad Dubai & Uninest ~AED 2,400–4,500+/month with pools, gyms, study pods & shuttles).",
      offCampusOptions: "Dubai Silicon Oasis (DSO — 5 min drive) & International City shared flats (~AED 2,200–4,000/month).",
      estimatedMonthlyLiving: "AED 3,500–5,200/month in DIAC/Silicon Oasis (cheaper than coastal Dubai!).",
      foodAndTransportNote: "Dedicated free shuttle buses link DIAC campus, student residences & Dubai Metro (Centrepoint / Rashidiya stations).",
      accommodationUrl: "https://www.birmingham.ac.uk/dubai/campus/accommodation/index.aspx",
    },
    careerOpportunities: {
      careerServices: "Careers Network Dubai provides 1-on-1 UK-standard coaching, DIFC/DMCC employer fairs, and global Birmingham alumni mentorship.",
      internshipsAndPlacements: "Summer internships & final-year consulting projects across Dubai tech, banking, Big 4, and construction giants.",
      industryConnections: "Deep DIFC, Dubai Silicon Oasis & UK-UAE Chamber of Commerce corporate links + exchange year option at Edgbaston UK.",
      graduateEmploymentNote: "Earn identical UK Russell Group parchment; UAE stay requires employer sponsorship, Golden Visa (3.75+ GPA), or UAE Jobseeker Visa.",
      careersUrl: "https://www.birmingham.ac.uk/dubai/campus/careers/index.aspx",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings (Parent Institution)", rankOrStatus: "UK Russell Group; Ranked Top 80–85 globally QS (#80–#84 recent editions)" },
      ],
      accreditations: ["UK Office for Students / QAA", "KHDA Dubai (5-Star Rating) & UAE CAA Federal licensing active/aligned (verify programme-level CAA badge!)", "AACSB/AMBA/EQUIS Business & UK Bar Qualifying Law"],
      degreeRecognition: "Identical University of Birmingham (UK) degree parchment recognized globally.",
      rankingsUrl: "https://www.birmingham.ac.uk/dubai/about/rankings.aspx",
    },
    campusAndStudentLife: {
      facilities: ["Smart Biometric DIAC Campus (15+ engineering/AI/psychology labs, simulated Law Moot Court, Modern Library)", "Green Crescent Gardens"],
      clubsAndCommunity: "Birmingham Dubai Student Association, Law Society, Robotics, Cricket & Indian Cultural clubs.",
      internationalCommunity: "100+ nationalities (large Indian & GCC student share).",
      campusLifeUrl: "https://www.birmingham.ac.uk/dubai/campus/student-life.aspx",
    },
    studentSupport: {
      internationalOffice: "Student Experience & Visa Compliance Team handles 1-year UAE TECOM/DIAC Student Residence Visas & arrival week.",
      academicSupport: "Personal Academic Tutors, Maths Support & Academic Skills.",
      wellbeingAndCounselling: "Confidential Student Wellbeing & Mental Health Advisors.",
      supportUrl: "https://www.birmingham.ac.uk/dubai/campus/support/index.aspx",
    },
    visaAndWork: {
      universityVisaSupport: "Coordinates UAE Student Residence Visa sponsorship inside Dubai International Academic City.",
      universityComplianceUrl: "https://www.birmingham.ac.uk/dubai/study/apply/visas.aspx",
      visaNote: "UAE student visa rules, 1-yr residency renewals, and UAE post-study employer/Golden Visa paths are summarized in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply directly online via birmingham.ac.uk/dubai (no application fee) with transcripts & personal statement.",
        "Receive offer + automatic Chancellor's Scholarship assessment; pay AED 5,000–7,500 tuition deposit.",
        "Submit passport & medical details for Dubai Student Residence Visa.",
      ],
      applicationFee: "AED 0 direct application fee",
      intakes: ["September (Main UG & PG intake)"],
      deadlines: "Rolling admissions from October through July/August (apply early for best merit scholarships).",
      applicationPortalUrl: "https://www.birmingham.ac.uk/dubai/study/apply/index.aspx",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Earn a genuine QS Top-85 UK Russell Group degree inside Dubai with 3-year Honours UG & 1-year MSc structure + up to 30–40% automatic merit discounts.",
        "Modern DIAC campus next to Dubai Silicon Oasis & The Myriad dorms, plus UK exchange option.",
      ],
      considerations: [
        "High headline tuition (AED 99k–162k/yr) prior to scholarships and suburban DIAC location (~25–30 min from Downtown Dubai).",
        "Confirm UK vs UAE CAA ministerial attestation if seeking UAE federal public-sector work.",
      ],
    },
    faqs: [
      {
        question: "Is a University of Birmingham Dubai degree the same as studying in Birmingham UK?",
        answer:
          "Yes — graduates receive the identical University of Birmingham (UK Russell Group) degree parchment under the same UK QAA academic standards, with options to transfer or spend an academic year at the UK Edgbaston campus.",
      },
      {
        question: "Are Indian CBSE/ISC students eligible for automatic merit scholarships at Birmingham Dubai?",
        answer:
          "Yes, Birmingham Dubai automatically assesses incoming CBSE, ISC, IB, and A-Level applicants at offer stage for Chancellor's Academic Merit Awards typically offering up to 20%–40% off Year 1 tuition.",
      },
    ],
    sources: [
      { label: "University of Birmingham Dubai Official Site", url: "https://www.birmingham.ac.uk/dubai", category: "Institution" },
      { label: "Birmingham Dubai Tuition & Scholarships", url: "https://www.birmingham.ac.uk/dubai/study/fees-and-funding/scholarships.aspx", category: "Scholarships" },
      { label: "Birmingham Dubai Accommodation", url: "https://www.birmingham.ac.uk/dubai/campus/accommodation/index.aspx", category: "Housing" },
      { label: "Birmingham Dubai Visa Guidance", url: "https://www.birmingham.ac.uk/dubai/study/apply/visas.aspx", category: "Visa" },
    ],
  },

  "uowd": {
    id: "uowd",
    lastVerified: "2026-12-11",
    verificationState: "verified-complete",
    overview: {
      fullName: "University of Wollongong in Dubai (UOWD)",
      foundedYear: "1993 (UAE's oldest private international university; parent UOW Australia)",
      locationSummary: "Dubai Knowledge Park (purpose-built 200,000 sq ft Campus of the Future), Dubai, UAE",
      campusLocations: ["Dubai Knowledge Park Campus (Al Sufouh, Dubai)"],
      institutionType: "International branch campus (Australian Public University)",
      historySummary:
        "Established in 1993, UOWD is the UAE's first and oldest international university, awarding degrees accredited BOTH by Australia's TEQSA and federally by the UAE Ministry of Education CAA from its modern Knowledge Park campus.",
      officialPortalUrl: "https://www.uowdubai.ac.ae",
    },
    coursesAndProgrammes: {
      summary: "3-trimester academic calendar (Autumn/Winter/Spring) offering Foundation, 3–4 year Bachelor's, Master's/MBA, and Doctorate degrees across Business, CS/AI, Engineering & Media.",
      undergraduate: [
        "Bachelor of Computer Science (Big Data, Cyber Security, Game & Mobile Development)",
        "Bachelor of Engineering (Hons) Civil, Computer, Electrical, Mechanical & Mechatronic Engineering",
        "Bachelor of Business Administration / Bachelor of Commerce (Finance, Accountancy, Marketing, Supply Chain)",
        "Bachelor of Communication & Media / Psychological Science",
      ],
      postgraduate: [
        "Master of Business Administration (MBA) / Master of Applied Finance / Supply Chain Management",
        "Master of Information Technology Management / Engineering Management / Computer Science",
      ],
      doctoral: ["PhD in Business & Engineering Systems"],
      specializations: ["Dual UAE CAA & Australian TEQSA Accreditation", "Cybersecurity & Big Data", "3-Trimester Flexible Accelerated Calendar"],
      durations: "Bachelor's: 3–4 years (Engineering 4 yrs) · Master's: 1.5–2 years · PhD: 3–4 years",
      languageOfInstruction: "English",
      coursesUrl: "https://www.uowdubai.ac.ae/degrees",
    },
    tuitionFees: {
      academicYear: "2025–2026 international credit/subject schedule",
      currency: "AED",
      annualFeeSummary:
        "Moderate Dubai international tuition: UG ~AED 55,000–72,000/yr (excl. 5% UAE VAT if applicable on private tuition; Engineering slightly higher); PG Master's ~AED 60,000–90,000+ total programme before merit grants.",
      undergraduateTuition: "~AED 55,000–72,000/yr across Business, Commerce, Computer Science & Engineering (~AED 170k–240k total depending on degree).",
      postgraduateTuition: "Typically ~AED 60,000–92,000 total Master's programme.",
      additionalCharges: "Subject/registration fees, UAE Student Residence Visa (~AED 3,500–4,200/yr incl. medical/Emirates ID) + 5% VAT where applicable.",
      tuitionUrl: "https://www.uowdubai.ac.ae/admissions/tuition-fees",
    },
    admissionRequirements: {
      undergraduateEligibility:
        "Recognised 12-year school completion (CBSE/ISC Class 12 minimum ~60%–65%+ across best academic subjects) + UAE MoE Equivalency Certificate (because UOWD is UAE federal CAA-accredited!).",
      postgraduateEligibility: "Recognised Bachelor's degree (CGPA >=2.5–3.0/4.0 or ~55–60%+; 2+ years work experience for MBA).",
      indianStudentsGuidance:
        "CBSE/ISC Class 12 enters Year 1 directly (ensure attested Class 10 & 12 records for mandatory UAE MoE Equivalency Certificate!). Seamless transfer option to University of Wollongong Australia.",
      requiredSubjects: "Mathematics & Physics/Chemistry for Engineering; Math for Computer Science & Finance.",
      requiredDocuments: [
        "Online Application via apply.uowdubai.ac.ae",
        "Certified transcripts + UAE MoE Equivalency requirements",
        "IELTS/TOEFL/PTE/EmSAT (or qualifying English schooling waiver)",
        "Passport & digital visa photo",
      ],
      admissionsUrl: "https://www.uowdubai.ac.ae/admissions/entry-requirements",
    },
    englishRequirements: {
      ielts: "IELTS Academic 6.0 overall (min 6.0 Reading & Writing for many degrees; Engineering/UG 6.0; PG 6.0–6.5).",
      toefl: "TOEFL iBT 79–86+.",
      pte: "PTE Academic 54–58+.",
      duolingo: "Confirm active cycle — UOWD runs its own English placement test/bridge if needed.",
      acceptedAlternatives: "CBSE/ISC Class 12 high English score or UAE EmSAT English accepted for UAE campus entry (verify current chart).",
      englishUrl: "https://www.uowdubai.ac.ae/admissions/entry-requirements",
    },
    scholarships: {
      summary: "Generous Academic Merit Scholarships (15%–50%) alongside Sports & Alumni grants.",
      awards: [
        {
          name: "UOWD Academic Merit & Postgraduate Excellence Scholarships",
          eligibility: "Incoming CBSE/ISC/IB/Bachelor's students meeting percentile bands (75%+ to 95%+ ranges).",
          awardAmount: "15%, 25%, or 50% tuition fee reduction (continuing across semesters subject to GPA maintenance)",
          deadline: "Intake-aligned (Autumn, Winter, Spring trimesters)",
          url: "https://www.uowdubai.ac.ae/admissions/scholarships",
        },
      ],
      scholarshipsUrl: "https://www.uowdubai.ac.ae/admissions/scholarships",
    },
    accommodationAndLiving: {
      housingSummary: "Knowledge Park commuter campus linked with partner student residences (The Myriad Dubai, KSK Homes, JLT/Al Barsha furnished student apartments).",
      onCampusOptions: "Partner managed residences (e.g., The Myriad / Dubai Silicon Oasis / Al Barsha ~AED 2,400–4,200+/month).",
      offCampusOptions: "Dubai Internet City / Al Barsha / Discovery Gardens shared flats (~AED 2,500–4,500/month).",
      estimatedMonthlyLiving: "AED 3,800–5,800/month in Dubai.",
      foodAndTransportNote: "Near Dubai Internet City Metro (Red Line), Tram & Knowledge Park shuttles.",
      accommodationUrl: "https://www.uowdubai.ac.ae/student-life/accommodation",
    },
    careerOpportunities: {
      careerServices: "UOWD Career Development Centre hosts corporate networking nights with Dubai Media/Internet City, JAFZA & DIFC employers.",
      internshipsAndPlacements: "Built-in engineering/IT work experience and strong alumni presence across Emirates, Etisalat, PwC, EY & Microsoft Gulf.",
      industryConnections: "30+ years of UAE alumni (~13,000+ alumni working across GCC!).",
      graduateEmploymentNote: "UAE CAA accreditation makes degrees valid for both UAE private AND federal/public sector employment visas.",
      careersUrl: "https://www.uowdubai.ac.ae/student-life/career-services",
    },
    rankingsAndRecognition: {
      rankings: [
        { body: "QS World University Rankings (Parent UOW Australia)", rankOrStatus: "Parent University of Wollongong ranked Top 170–185 globally QS; UOWD rated 5 Stars QS/KHDA" },
      ],
      accreditations: ["UAE Ministry of Education CAA (Federal Accreditation)", "TEQSA Australia", "Engineers Australia & ACCA/CPA/CIM"],
      degreeRecognition: "Dual UAE CAA Federal AND Australian TEQSA accreditation — rare among Dubai foreign branches.",
      rankingsUrl: "https://www.uowdubai.ac.ae/about/accreditation",
    },
    campusAndStudentLife: {
      facilities: ["200,000 sq ft Campus of the Future (Knowledge Park)", "Bloomberg Finance Lab, Robotics/Civil Engineering Labs & Library", "Student Lounge"],
      clubsAndCommunity: "Indian Cultural Club, Debate, Toastmasters, Tech Society & Dubai collegiate sports.",
      internationalCommunity: ">100 nationalities across ~3,500+ students.",
      campusLifeUrl: "https://www.uowdubai.ac.ae/student-life",
    },
    studentSupport: {
      internationalOffice: "Student Services & Visa Team manages annual 1-year UAE Residence Visas, Emirates ID & Orientation.",
      academicSupport: "Peer Assisted Study Sessions (PASS), Writing Support & Counselling.",
      wellbeingAndCounselling: "Student Wellbeing & Accessibility Services.",
      supportUrl: "https://www.uowdubai.ac.ae/student-life/student-support",
    },
    visaAndWork: {
      universityVisaSupport: "Sponsors renewable UAE Student Residence Visas & health insurance for full-time international students.",
      universityComplianceUrl: "https://www.uowdubai.ac.ae/admissions/visa-information",
      visaNote: "UAE residence visa terms, federal CAA equivalency, and UAE employment sponsorship follow federal law tracked in the Country Benchmark panel.",
    },
    applicationProcess: {
      steps: [
        "Apply online via UOWD portal across Autumn (Sep), Winter (Jan), or Spring (Apr/May) trimester intakes.",
        "Upload transcripts, English proof & apply for Academic Merit Scholarship.",
        "Submit deposit, UAE MoE Equivalency docs & Student Visa paperwork.",
      ],
      applicationFee: "AED 0–250 range (frequently waived during admission drives — confirm active portal)",
      intakes: ["Autumn (September)", "Winter (January)", "Spring (April / May)"],
      deadlines: "Rolling trimester intakes — apply 6–8 weeks before start date.",
      applicationPortalUrl: "https://www.uowdubai.ac.ae/admissions/how-to-apply",
    },
    advantagesAndConsiderations: {
      advantages: [
        "Over 30 years in Dubai with BOTH UAE CAA federal accreditation AND Australian TEQSA recognition (smooth transfer to UOW Australia).",
        "Three intakes/year (Sep/Jan/May), up to 50% merit scholarships, and prime Knowledge Park location.",
      ],
      considerations: [
        "No university-owned dorms directly inside Knowledge Park (uses partner housing).",
        "UAE CAA accreditation requires formal MoE Equivalency Certificate for attested high-school diplomas.",
      ],
    },
    faqs: [
      {
        question: "Why does UOWD's dual UAE CAA + Australian TEQSA accreditation matter?",
        answer:
          "Unlike some free-zone branch campuses accredited solely by their home country, UOWD holds full federal UAE Ministry of Education (CAA) accreditation alongside Australia's TEQSA — ensuring seamless recognition for both private multinationals and UAE federal government/semi-government roles.",
      },
      {
        question: "Can UOWD students transfer to Australia mid-degree?",
        answer:
          "Yes — students in good academic standing can apply to transfer credits seamlessly to the parent University of Wollongong campus in New South Wales, Australia.",
      },
    ],
    sources: [
      { label: "UOWD Dubai Official Site", url: "https://www.uowdubai.ac.ae", category: "Institution" },
      { label: "UOWD Tuition Fees & Scholarships", url: "https://www.uowdubai.ac.ae/admissions/scholarships", category: "Scholarships" },
      { label: "UOWD Dual Accreditation (CAA & TEQSA)", url: "https://www.uowdubai.ac.ae/about/accreditation", category: "Rankings" },
      { label: "UOWD Visa Information", url: "https://www.uowdubai.ac.ae/admissions/visa-information", category: "Visa" },
    ],
  },
};
