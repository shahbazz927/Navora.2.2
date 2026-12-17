import type { StudyAbroadAnswers } from "./studyAbroadAssessmentEngine";

export type StepKey =
  | "currentStatus"
  | "intendedDegree"
  | "courseOrSpecialization"
  | "preferredCountry"
  | "academicPerformance"
  | "cgpaFollowUp"
  | "annualBudgetINR"
  | "englishStatus"
  | "englishScoreFollowUp"
  | "intendedIntake"
  | "primaryGoal"
  | "fundingPlan"
  | "complete";

export interface ValidationResult {
  isValid: boolean;
  normalizedValue: string;
  feedbackMessage?: string;
}

/**
 * Validates and normalizes user answers in the Study Abroad Consultation chat.
 * Prevents invalid, off-topic, or gibberish inputs from advancing the consultation.
 */
export function validateStudyAbroadAnswer(
  stepKey: StepKey,
  rawInput: string,
  currentAnswers: StudyAbroadAnswers,
): ValidationResult {
  const trimmed = rawInput.trim();
  const lower = trimmed.toLowerCase();

  if (!trimmed || trimmed.length < 1) {
    return {
      isValid: false,
      normalizedValue: "",
      feedbackMessage: "Please provide an answer or choose one of the options below to continue.",
    };
  }

  switch (stepKey) {
    case "currentStatus": {
      // 1. Direct standard option match
      if (/^class\s*10$/i.test(trimmed) || /^(10|10th|10th\s*class|ssc|matric|metric|tenth)$/i.test(trimmed)) {
        return { isValid: true, normalizedValue: "Class 10" };
      }
      if (/^class\s*11$/i.test(trimmed) || /^(11|11th|11th\s*class|first\s*year\s*inter|eleventh)$/i.test(trimmed)) {
        return { isValid: true, normalizedValue: "Class 11" };
      }
      if (
        /^class\s*12$/i.test(trimmed) ||
        /^(12|12th|12th\s*class|hsc|intermediate|inter|plus\s*two|\+2|twelfth)$/i.test(trimmed)
      ) {
        return { isValid: true, normalizedValue: "Class 12" };
      }
      if (/^(diploma|polytechnic|poly|iti|vocational)$/i.test(trimmed)) {
        return { isValid: true, normalizedValue: "Diploma / Polytechnic" };
      }
      if (
        /bachelor.*studying|pursuing\s*bachelor|b\.?tech\s*studying|undergraduate\s*studying|college\s*student|currently\s*studying\s*bachelor/i.test(
          trimmed,
        )
      ) {
        return { isValid: true, normalizedValue: "Bachelor’s Degree (Currently Studying)" };
      }
      if (
        /bachelor.*completed|graduated|b\.?tech\s*completed|b\.?tech|b\.?e\.?|b\.?sc|b\.?com|bba|bca|completed\s*graduation/i.test(
          trimmed,
        ) ||
        /^(bachelor'?s?\s*degree|bachelor'?s|graduate)$/i.test(trimmed)
      ) {
        return { isValid: true, normalizedValue: "Bachelor’s Degree (Completed)" };
      }
      if (/master.*studying|pursuing\s*master|m\.?tech\s*studying|postgraduate\s*studying/i.test(trimmed)) {
        return { isValid: true, normalizedValue: "Master’s Degree (Currently Studying)" };
      }
      if (
        /master.*completed|post\s*graduate|completed\s*master|m\.?tech|m\.?sc|m\.?com|mba\s*completed/i.test(
          trimmed,
        ) ||
        /^(master'?s?\s*degree|master'?s|postgraduate)$/i.test(trimmed)
      ) {
        return { isValid: true, normalizedValue: "Master’s Degree (Completed)" };
      }
      if (/working|employed|job|professional|working\s*professional|software\s*engineer|developer/i.test(trimmed)) {
        return { isValid: true, normalizedValue: "Working Professional" };
      }

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "I didn't recognize that educational status. Please select from the options below (e.g., Class 10, Class 12, Bachelor’s Degree) or enter a valid qualification.",
      };
    }

    case "intendedDegree": {
      const isHighSchool =
        currentAnswers.currentStatus.includes("Class 10") ||
        currentAnswers.currentStatus.includes("Class 11") ||
        currentAnswers.currentStatus.includes("Class 12");

      // Check academic level compatibility
      if (isHighSchool && (/\bmba\b/i.test(lower) || /\b(phd|doctorate)\b/i.test(lower) || /\bmaster/i.test(lower))) {
        if (!/integrated/i.test(lower)) {
          return {
            isValid: false,
            normalizedValue: trimmed,
            feedbackMessage:
              "Since you are currently in high school, international universities require completing an undergraduate degree first. Please choose an undergraduate qualification (such as Bachelor’s Degree or Foundation Programme) below.",
          };
        }
      }

      if (/bachelor|undergraduate|ug|b\.?tech|b\.?sc|b\.?com|bba/i.test(lower)) {
        return { isValid: true, normalizedValue: "Bachelor’s Degree" };
      }
      if (/integrated/i.test(lower)) {
        return { isValid: true, normalizedValue: "Integrated Master’s Degree" };
      }
      if (/diploma|associate/i.test(lower)) {
        return { isValid: true, normalizedValue: "Undergraduate Diploma / Associate Degree" };
      }
      if (/foundation|pathway/i.test(lower)) {
        return { isValid: true, normalizedValue: "Foundation / Pathway Programme" };
      }
      if (/\bmba\b/i.test(lower)) {
        return { isValid: true, normalizedValue: "MBA" };
      }
      if (/master|ms\b|msc\b|ma\b|postgraduate|pg/i.test(lower)) {
        return { isValid: true, normalizedValue: "Master’s Degree" };
      }
      if (/phd|doctorate|doctoral/i.test(lower)) {
        return { isValid: true, normalizedValue: "PhD / Doctorate" };
      }
      if (/not\s*sure|undecided|exploring/i.test(lower)) {
        return { isValid: true, normalizedValue: "Not Sure Yet" };
      }

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "I couldn't match that with a recognized degree program. Please select your target qualification (e.g., Bachelor’s Degree, Master’s Degree, or MBA) from the buttons below.",
      };
    }

    case "courseOrSpecialization": {
      // Must be a recognized academic discipline or major
      const academicKeywords = [
        "computer",
        "software",
        "tech",
        "cs",
        "it",
        "data",
        "ai",
        "machine learning",
        "cyber",
        "robotics",
        "cloud",
        "engineer",
        "mechanical",
        "civil",
        "electrical",
        "electronics",
        "aerospace",
        "chemical",
        "automobile",
        "biomedical",
        "business",
        "management",
        "mba",
        "finance",
        "accounting",
        "marketing",
        "economics",
        "fintech",
        "supply chain",
        "operations",
        "human resource",
        "hr",
        "consulting",
        "analytics",
        "medicine",
        "mbbs",
        "healthcare",
        "health",
        "nursing",
        "pharmacy",
        "biotech",
        "biology",
        "genetics",
        "psychology",
        "neuroscience",
        "art",
        "design",
        "architecture",
        "interior",
        "graphic",
        "animation",
        "fashion",
        "film",
        "media",
        "journalism",
        "law",
        "llm",
        "llb",
        "international relation",
        "politic",
        "sociology",
        "science",
        "physics",
        "chemistry",
        "math",
        "hospitality",
        "tourism",
        "hotel",
      ];

      const matches = academicKeywords.some((kw) => lower.includes(kw));
      if (!matches && trimmed.length < 3) {
        return {
          isValid: false,
          normalizedValue: trimmed,
          feedbackMessage:
            "Please specify a valid academic field or major (e.g., Computer Science, Mechanical Engineering, Finance, Business Management, or Medicine), or select one of the tracks below.",
        };
      }

      // Check for gibberish like random consonants or non-alphabetic strings
      if (/^[0-9]+$/.test(trimmed) || /^(wrong|xyz|asdf|qwerty|none|nothing|no|pizza|car|apple)$/i.test(trimmed)) {
        return {
          isValid: false,
          normalizedValue: trimmed,
          feedbackMessage:
            "That doesn't look like an academic discipline. Please choose a specialization from the buttons below or type your field of study (e.g., Data Science, Finance, Aerospace).",
        };
      }

      return { isValid: true, normalizedValue: trimmed };
    }

    case "preferredCountry": {
      const countryMap: Record<string, string> = {
        usa: "United States",
        us: "United States",
        "united states": "United States",
        america: "United States",
        uk: "United Kingdom",
        "united kingdom": "United Kingdom",
        britain: "United Kingdom",
        england: "United Kingdom",
        scotland: "United Kingdom",
        canada: "Canada",
        can: "Canada",
        germany: "Germany",
        deutschland: "Germany",
        australia: "Australia",
        aus: "Australia",
        ireland: "Ireland",
        singapore: "Singapore",
        "new zealand": "New Zealand",
        nz: "New Zealand",
        france: "France",
        netherlands: "Netherlands",
        holland: "Netherlands",
        switzerland: "Switzerland",
        sweden: "Sweden",
        italy: "Italy",
        spain: "Spain",
        uae: "United Arab Emirates",
        dubai: "United Arab Emirates",
        "united arab emirates": "United Arab Emirates",
        malaysia: "Malaysia",
        japan: "Japan",
        korea: "South Korea",
        "south korea": "South Korea",
        finland: "Finland",
        norway: "Norway",
        denmark: "Denmark",
        poland: "Poland",
        austria: "Austria",
        any: "Any Country",
        "any country": "Any Country",
        europe: "Europe",
        flexible: "Any Country",
        global: "Any Country",
      };

      for (const [alias, canonical] of Object.entries(countryMap)) {
        if (lower === alias || lower.startsWith(alias) || lower.includes(alias)) {
          return { isValid: true, normalizedValue: canonical };
        }
      }

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "I couldn't recognize that destination. Please name a country you are targeting (e.g., Germany, USA, UK, Canada, Australia) or select 'Any Country' from the options below.",
      };
    }

    case "academicPerformance": {
      // Check for standard percentages or GPA
      if (
        /90%|80%|70%|60%|50%|below 50%|distinction|first\s*class|second\s*class/i.test(
          lower,
        )
      ) {
        return { isValid: true, normalizedValue: trimmed };
      }

      const numMatch = trimmed.match(/(\d+(\.\d+)?)/);
      if (numMatch) {
        const val = parseFloat(numMatch[1]);
        if (val >= 40 && val <= 100) {
          if (val >= 90) return { isValid: true, normalizedValue: "90% and above" };
          if (val >= 80) return { isValid: true, normalizedValue: "80% to 89%" };
          if (val >= 70) return { isValid: true, normalizedValue: "70% to 79%" };
          if (val >= 60) return { isValid: true, normalizedValue: "60% to 69%" };
          if (val >= 50) return { isValid: true, normalizedValue: "50% to 59%" };
          return { isValid: true, normalizedValue: "Below 50%" };
        }
        if (val >= 4.0 && val <= 10.0) {
          return { isValid: true, normalizedValue: `${val} CGPA` };
        }
      }

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "Please enter a valid percentage score (e.g., 75% or 88%) or CGPA (e.g., 8.2), or select your academic bracket from the options below.",
      };
    }

    case "cgpaFollowUp": {
      const match = trimmed.match(/(\d+(\.\d+)?)/);
      if (match) {
        const val = parseFloat(match[1]);
        if (val >= 2.0 && val <= 10.0) {
          return { isValid: true, normalizedValue: trimmed };
        }
      }

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "Please enter a valid CGPA between 4.0 and 10.0 (for a 10-point scale) or 2.0 and 4.0 (for a 4-point scale), or tap one of the brackets below.",
      };
    }

    case "annualBudgetINR": {
      if (/scholarship|loan|financial aid|free|zero/i.test(lower)) {
        return { isValid: true, normalizedValue: "Below ₹10 lakh (Full Scholarship Required)" };
      }

      const match = trimmed.match(/(\d+(\.\d+)?)/);
      if (match) {
        const num = parseFloat(match[1]);
        if (num >= 5 && num <= 100) {
          if (num < 10) return { isValid: true, normalizedValue: "Below ₹10 lakh" };
          if (num <= 15) return { isValid: true, normalizedValue: "₹10–15 lakh" };
          if (num <= 20) return { isValid: true, normalizedValue: "₹15–20 lakh" };
          if (num <= 30) return { isValid: true, normalizedValue: "₹20–30 lakh" };
          if (num <= 40) return { isValid: true, normalizedValue: "₹30–40 lakh" };
          if (num <= 50) return { isValid: true, normalizedValue: "₹40–50 lakh" };
          return { isValid: true, normalizedValue: "Above ₹50 lakh" };
        }
        // If entered in full currency like 2500000
        if (num >= 500000 && num <= 10000000) {
          const inLakhs = num / 100000;
          return { isValid: true, normalizedValue: `₹${inLakhs} lakh` };
        }
      }

      if (/below|above|10|15|20|30|40|50|not sure|guidance/i.test(lower)) {
        return { isValid: true, normalizedValue: trimmed };
      }

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "Please enter an annual budget in Lakhs (e.g., '15–20 Lakhs' or '₹25L'), or select 'Below ₹10 lakh / Need Scholarship' from the buttons below.",
      };
    }

    case "englishStatus": {
      if (/ielts/i.test(lower)) return { isValid: true, normalizedValue: "IELTS completed" };
      if (/toefl/i.test(lower)) return { isValid: true, normalizedValue: "TOEFL completed" };
      if (/pte/i.test(lower)) return { isValid: true, normalizedValue: "PTE completed" };
      if (/duolingo/i.test(lower)) return { isValid: true, normalizedValue: "Duolingo completed" };
      if (/planning|plan|taking|will take/i.test(lower)) return { isValid: true, normalizedValue: "Planning to take a test" };
      if (/not|haven't|none/i.test(lower)) return { isValid: true, normalizedValue: "Not yet taken" };
      if (/waiv|exempt|without/i.test(lower))
        return { isValid: true, normalizedValue: "Interested in universities that waive English tests" };

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "Please select an English test (IELTS, TOEFL, PTE, Duolingo), or choose 'Planning to take a test' or 'Waive test' from the options below.",
      };
    }

    case "englishScoreFollowUp": {
      const match = trimmed.match(/(\d+(\.\d+)?)/);
      if (match) {
        const score = parseFloat(match[1]);
        if (score >= 4.0 && score <= 9.0) {
          return { isValid: true, normalizedValue: `Band ${score}` };
        }
        if (score >= 40 && score <= 120) {
          return { isValid: true, normalizedValue: `${score}` };
        }
      }

      if (/band|score|above|below/i.test(lower)) {
        return { isValid: true, normalizedValue: trimmed };
      }

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "Please enter a valid test score (e.g. IELTS 6.5–8.5, TOEFL 80–115, or PTE 58–76), or pick from the score brackets below.",
      };
    }

    case "intendedIntake": {
      // Flag expired terms
      if (/202[0-6]|2[0-6]\b/i.test(lower) && !/202[7-9]/i.test(lower)) {
        return {
          isValid: false,
          normalizedValue: trimmed,
          feedbackMessage:
            "Admissions for 2026 and earlier have already closed. Please choose an upcoming active intake (such as Spring 2027 or Fall 2027), or select 'Flexible / Exploring' from the buttons below.",
        };
      }

      if (/spring\s*2027/i.test(lower)) return { isValid: true, normalizedValue: "Spring 2027 (January / February)" };
      if (/fall\s*2027/i.test(lower)) return { isValid: true, normalizedValue: "Fall 2027 (August / September)" };
      if (/spring\s*2028/i.test(lower)) return { isValid: true, normalizedValue: "Spring 2028 (January / February)" };
      if (/fall\s*2028/i.test(lower)) return { isValid: true, normalizedValue: "Fall 2028 (August / September)" };
      if (/2027/i.test(lower)) return { isValid: true, normalizedValue: "Fall 2027 (August / September)" };
      if (/2028/i.test(lower)) return { isValid: true, normalizedValue: "Fall 2028 (August / September)" };
      if (/spring/i.test(lower)) return { isValid: true, normalizedValue: "Spring 2027 (January / February)" };
      if (/fall/i.test(lower)) return { isValid: true, normalizedValue: "Fall 2027 (August / September)" };
      if (/flexible|exploring|undecided|any/i.test(lower)) return { isValid: true, normalizedValue: "Flexible / Exploring" };

      if (/summer|winter/i.test(lower)) {
        return { isValid: true, normalizedValue: trimmed };
      }

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "Please specify an upcoming intake term (such as Spring 2027 or Fall 2027), or select 'Flexible / Exploring' from the options below.",
      };
    }

    case "primaryGoal": {
      if (/work|post.?study|psw|visa|employment|job/i.test(lower)) {
        return { isValid: true, normalizedValue: "Work in destination country (Post-Study Work Visa)" };
      }
      if (/pr\b|permanent|resident|settle|immigrat/i.test(lower)) {
        return { isValid: true, normalizedValue: "Explore permanent residency (PR) opportunities" };
      }
      if (/return|india|home/i.test(lower)) {
        return { isValid: true, normalizedValue: "Return to India with international degree" };
      }
      if (/phd|research|doctor/i.test(lower)) {
        return { isValid: true, normalizedValue: "Pursue PhD / Research career" };
      }
      if (/business|startup|entrepreneur|company/i.test(lower)) {
        return { isValid: true, normalizedValue: "Start my own business / startup" };
      }
      if (/undecided|not decided|exploring/i.test(lower)) {
        return { isValid: true, normalizedValue: "Not decided yet" };
      }

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "Please choose your primary career goal (e.g., Post-Study Work Visa, Permanent Residency, Returning to India, or Research) from the buttons below.",
      };
    }

    case "fundingPlan": {
      if (/family/i.test(lower)) return { isValid: true, normalizedValue: "Family-funded" };
      if (/saving/i.test(lower)) return { isValid: true, normalizedValue: "Personal savings" };
      if (/loan/i.test(lower)) {
        if (/scholarship/i.test(lower)) {
          return { isValid: true, normalizedValue: "Combination of scholarship and education loan" };
        }
        return { isValid: true, normalizedValue: "Education loan" };
      }
      if (/scholarship/i.test(lower)) {
        return { isValid: true, normalizedValue: "Full scholarship required" };
      }
      if (/self/i.test(lower)) return { isValid: true, normalizedValue: "Self-funded without scholarship" };
      if (/guidance|need help|options/i.test(lower)) return { isValid: true, normalizedValue: "Need guidance on funding options" };

      return {
        isValid: false,
        normalizedValue: trimmed,
        feedbackMessage:
          "Please choose how you plan to finance your studies (e.g., Education Loan, Family-Funded, or Scholarship) from the options below.",
      };
    }

    default:
      return { isValid: true, normalizedValue: trimmed };
  }
}
