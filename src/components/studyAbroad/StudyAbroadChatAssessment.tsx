import { useState, useEffect, useRef } from "react";
import { Sparkles, ArrowUp, Check, CheckCheck, X, User } from "lucide-react";
import {
  evaluateStudyAbroadAssessment,
  type StudyAbroadAnswers,
  type StudyAbroadAssessmentResult,
} from "../../services/studyAbroadAssessmentEngine";
import {
  validateStudyAbroadAnswer,
  type StepKey,
} from "../../services/studyAbroadValidation";

interface Props {
  onComplete: (result: StudyAbroadAssessmentResult) => void;
  onCancel: () => void;
}

interface ChatMessage {
  id: string;
  sender: "advisor" | "user";
  text: string;
  time: string;
  status?: "sent" | "delivered" | "read";
  options?: string[];
  stepKey?: StepKey;
}

function getCurrentTime(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function WhatsAppTicks({ status }: { status?: "sent" | "delivered" | "read" }) {
  if (status === "sent") {
    return <Check className="h-3.5 w-3.5 text-slate-400 stroke-[2.2]" aria-label="Sent" />;
  }
  if (status === "delivered") {
    return <CheckCheck className="h-3.5 w-3.5 text-slate-400 stroke-[2.2]" aria-label="Delivered" />;
  }
  if (status === "read") {
    return <CheckCheck className="h-3.5 w-3.5 text-[#0284C7] stroke-[2.5]" aria-label="Read" />;
  }
  return null;
}

export function StudyAbroadChatAssessment({ onComplete, onCancel }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentStepKey, setCurrentStepKey] = useState<StepKey>("currentStatus");
  const [stepCount, setStepCount] = useState(1);
  const [answers, setAnswers] = useState<StudyAbroadAnswers>({
    currentStatus: "",
    intendedDegree: "",
    courseOrSpecialization: "",
    preferredCountry: "",
    academicPerformance: "",
    annualBudgetINR: 2500000,
    englishStatus: "",
    intendedIntake: "",
    primaryGoal: "",
    fundingPlan: "",
  });
  const [customInput, setCustomInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Dynamic question & option branching generator
  const getStepConfig = (step: StepKey, currentAnswers: StudyAbroadAnswers) => {
    switch (step) {
      case "currentStatus":
        return {
          question:
            "Hello! I am your NAVORA Study Abroad Advisor. Let's find your best-matching global universities. What is your current educational status?",
          options: [
            "Class 10",
            "Class 11",
            "Class 12",
            "Diploma / Polytechnic",
            "Bachelor’s Degree (Currently Studying)",
            "Bachelor’s Degree (Completed)",
            "Master’s Degree (Currently Studying)",
            "Master’s Degree (Completed)",
            "Working Professional",
          ],
        };

      case "intendedDegree": {
        const isHighSchool =
          currentAnswers.currentStatus.includes("Class 10") ||
          currentAnswers.currentStatus.includes("Class 11") ||
          currentAnswers.currentStatus.includes("Class 12");
        const isDiploma = currentAnswers.currentStatus.includes("Diploma");
        const isGraduate =
          currentAnswers.currentStatus.includes("Bachelor") ||
          currentAnswers.currentStatus.includes("Master") ||
          currentAnswers.currentStatus.includes("Working");

        if (isHighSchool) {
          return {
            question:
              `Since you are in ${currentAnswers.currentStatus}, what undergraduate qualification do you plan to pursue abroad?`,
            options: [
              "Bachelor’s Degree (3 or 4 Years)",
              "Integrated Master’s Degree (4 or 5 Years)",
              "Undergraduate Diploma / Associate Degree",
              "Foundation / Pathway Programme",
              "Not Sure Yet",
            ],
          };
        }

        if (isDiploma) {
          return {
            question:
              "With your diploma background, what qualification do you want to pursue abroad?",
            options: [
              "Bachelor’s Degree (Direct / Lateral Entry)",
              "Bachelor of Technology / Engineering",
              "Advanced Diploma",
              "Not Sure",
            ],
          };
        }

        if (isGraduate) {
          return {
            question:
              `With your background in ${currentAnswers.currentStatus.split("(")[0].trim()}, what postgraduate qualification are you targeting?`,
            options: [
              "Master’s Degree (MS / MSc / MA)",
              "MBA (Master of Business Administration)",
              "Postgraduate Diploma (PG Diploma)",
              "PhD / Doctorate",
              "Not Sure",
            ],
          };
        }

        return {
          question: "What degree do you want to pursue abroad?",
          options: [
            "Bachelor’s Degree",
            "Master’s Degree",
            "MBA",
            "PhD / Doctorate",
            "Diploma / Postgraduate Diploma",
            "Not Sure",
          ],
        };
      }

      case "courseOrSpecialization": {
        const isMBA = currentAnswers.intendedDegree.toLowerCase().includes("mba");
        const isPhD = currentAnswers.intendedDegree.toLowerCase().includes("phd");

        if (isMBA) {
          return {
            question:
              "Which business discipline or MBA specialization aligns with your career goals?",
            options: [
              "General Management & Strategy",
              "Finance & Investment Banking",
              "Technology Management & Product",
              "Marketing & Brand Management",
              "Supply Chain & Operations",
              "Business Analytics & Consulting",
              "Healthcare Management",
              "Other Specialization",
            ],
          };
        }

        if (isPhD) {
          return {
            question:
              "Which research field or doctoral discipline are you planning to pursue?",
            options: [
              "Computer Science & Artificial Intelligence",
              "Biomedical & Life Sciences",
              "Engineering & Applied Sciences",
              "Economics & Quantitative Finance",
              "Physical Sciences & Materials",
              "Social Sciences & Humanities",
              "Other Research Field",
            ],
          };
        }

        return {
          question: "Which course or academic specialization do you want to study?",
          options: [
            "Computer Science and IT",
            "Data Science and Artificial Intelligence",
            "Engineering and Technology",
            "Business and Management",
            "Finance and Accounting",
            "Medicine, Healthcare & Biotech",
            "Science and Research",
            "Arts, Design & Architecture",
            "Law and International Relations",
            "Hospitality and Tourism",
          ],
        };
      }

      case "preferredCountry":
        return {
          question:
            "Which destination country do you prefer for your education and post-study work rights?",
          options: [
            "USA (STEM 36-Month OPT)",
            "UK (Graduate Route 2 Years)",
            "Canada (Post-Grad Work Permit)",
            "Germany (€0 / Low Public Tuition)",
            "Australia (Post-Study Work Visa)",
            "Ireland (2-Year Stay-Back Option)",
            "France (2-Year Post-Study Visa)",
            "Singapore (Asian Tech & Finance Hub)",
            "Open to recommendations",
          ],
        };

      case "academicPerformance":
        return {
          question:
            "What is your latest academic performance in your current/completed studies?",
          options: [
            "90% and above (Outstanding)",
            "80–89% (First Class with Distinction)",
            "70–79% (First Class)",
            "60–69% (Second Class)",
            "50–59%",
            "CGPA (Grading Scale)",
            "Results Awaited",
          ],
        };

      case "cgpaFollowUp":
        return {
          question:
            "What is your cumulative CGPA score and grading scale?",
          options: [
            "9.0 to 10.0 (Scale of 10)",
            "8.0 to 8.9 (Scale of 10)",
            "7.0 to 7.9 (Scale of 10)",
            "6.0 to 6.9 (Scale of 10)",
            "3.5 to 4.0 (Scale of 4.0)",
            "3.0 to 3.4 (Scale of 4.0)",
          ],
        };

      case "annualBudgetINR": {
        const isGermany = currentAnswers.preferredCountry.toLowerCase().includes("germany");
        if (isGermany) {
          return {
            question:
              "In Germany, public universities charge virtually €0 tuition fees. Your main expense is living costs (~€11,208/yr blocked account ≈ ₹10–12L). What is your annual budget?",
            options: [
              "Below ₹10 lakh (Public University Target)",
              "₹10–15 lakh (Standard German Living Budget)",
              "₹15–20 lakh (Living + Private Tuition)",
              "Above ₹20 lakh",
              "Need Scholarship / Part-Time Work Guidance",
            ],
          };
        }

        return {
          question:
            "What is your total annual budget for tuition fees and living expenses?",
          options: [
            "Below ₹10 lakh (Full Scholarship Required)",
            "₹10–15 lakh",
            "₹15–20 lakh",
            "₹20–30 lakh",
            "₹30–40 lakh",
            "₹40–50 lakh",
            "Above ₹50 lakh",
            "Not Sure / Need Guidance",
          ],
        };
      }

      case "englishStatus":
        return {
          question: "What is your English language test status?",
          options: [
            "IELTS completed",
            "TOEFL completed",
            "PTE completed",
            "Duolingo completed",
            "Planning to take a test",
            "Not yet taken",
            "Interested in universities that waive English tests",
          ],
        };

      case "englishScoreFollowUp": {
        const status = currentAnswers.englishStatus.toLowerCase();
        if (status.includes("ielts")) {
          return {
            question: "What is your overall IELTS band score?",
            options: ["Band 8.0 or higher", "Band 7.5", "Band 7.0", "Band 6.5", "Band 6.0"],
          };
        }
        if (status.includes("toefl")) {
          return {
            question: "What was your total TOEFL iBT score?",
            options: ["105 or higher", "95–104", "85–94", "75–84"],
          };
        }
        if (status.includes("pte")) {
          return {
            question: "What was your PTE Academic score?",
            options: ["76+ (Superior)", "66–75 (Proficient)", "58–65 (Competent)", "Below 58"],
          };
        }
        return {
          question: "What was your test score?",
          options: ["Above 120", "100–120", "Below 100"],
        };
      }

      case "intendedIntake":
        return {
          question: "When do you plan to begin your international studies?",
          options: [
            "Spring 2027 (January / February)",
            "Fall 2027 (August / September)",
            "Spring 2028 (January / February)",
            "Fall 2028 (August / September)",
            "Flexible / Exploring",
          ],
        };

      case "primaryGoal":
        return {
          question: "What is your primary career goal after completing your studies abroad?",
          options: [
            "Work in destination country (Post-Study Work Visa)",
            "Explore permanent residency (PR) opportunities",
            "Return to India with international degree",
            "Pursue PhD / Research career",
            "Start my own business / startup",
            "Not decided yet",
          ],
        };

      case "fundingPlan": {
        const isLowBudget =
          (currentAnswers.annualBudgetINR && currentAnswers.annualBudgetINR <= 1200000) ||
          currentAnswers.fundingPlan.includes("scholarship");

        if (isLowBudget) {
          return {
            question:
              "Given your budget and scholarship focus, which funding options are you considering?",
            options: [
              "Full scholarship required (100% Tuition + Living)",
              "Combination of scholarship and education loan",
              "Partial scholarship + on-campus part-time work",
              "External government scholarship (DAAD, Chevening, Fulbright)",
              "Need guidance on all funding options",
            ],
          };
        }

        return {
          question: "How do you plan to finance your education abroad?",
          options: [
            "Family-funded",
            "Personal savings",
            "Education loan",
            "Combination of scholarship and education loan",
            "Full scholarship required",
            "Partial scholarship required",
            "Self-funded without scholarship",
            "Need guidance on funding options",
          ],
        };
      }

      default:
        return null;
    }
  };

  // Determine the next step key based on the current answer
  const getNextStepKey = (current: StepKey, value: string, currentAnswers: StudyAbroadAnswers): StepKey => {
    switch (current) {
      case "currentStatus":
        return "intendedDegree";
      case "intendedDegree":
        return "courseOrSpecialization";
      case "courseOrSpecialization":
        return "preferredCountry";
      case "preferredCountry":
        return "academicPerformance";
      case "academicPerformance":
        if (value.includes("CGPA")) {
          return "cgpaFollowUp";
        }
        return "annualBudgetINR";
      case "cgpaFollowUp":
        return "annualBudgetINR";
      case "annualBudgetINR":
        return "englishStatus";
      case "englishStatus":
        if (
          value.toLowerCase().includes("ielts completed") ||
          value.toLowerCase().includes("toefl completed") ||
          value.toLowerCase().includes("pte completed") ||
          value.toLowerCase().includes("duolingo completed")
        ) {
          return "englishScoreFollowUp";
        }
        return "intendedIntake";
      case "englishScoreFollowUp":
        return "intendedIntake";
      case "intendedIntake":
        return "primaryGoal";
      case "primaryGoal":
        return "fundingPlan";
      case "fundingPlan":
        return "complete";
      default:
        return "complete";
    }
  };

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        const config = getStepConfig("currentStatus", answers);
        if (config) {
          setMessages([
            {
              id: "msg_init",
              sender: "advisor",
              text: config.question,
              time: getCurrentTime(),
              options: config.options,
              stepKey: "currentStatus",
            },
          ]);
        }
        setIsTyping(false);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, []);

  // Natural top-to-bottom scroll progression
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  const handleSelectOption = (value: string) => {
    const userMsgId = `msg_user_${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: "user",
      text: value,
      time: getCurrentTime(),
      status: "sent",
    };

    // 1. Display user's message immediately with single tick and clear previous options
    setMessages((prev) => [...prev.map((m) => ({ ...m, options: undefined })), userMsg]);

    // 2. WhatsApp progression: Delivered (double grey tick)
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsgId ? { ...m, status: "delivered" } : m))
      );
    }, 200);

    // 3. WhatsApp progression: Read (double blue tick)
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsgId ? { ...m, status: "read" } : m))
      );
    }, 450);

    // 4. Validate answer against the current question requirements
    const validation = validateStudyAbroadAnswer(currentStepKey, value, answers);

    // 5. Typing indicator appears
    setTimeout(() => {
      setIsTyping(true);
    }, 550);

    // 6. If answer is NOT valid: Do NOT advance! Show clarification and restore options
    if (!validation.isValid) {
      setTimeout(() => {
        setIsTyping(false);
        const currentConfig = getStepConfig(currentStepKey, answers);
        setMessages((prev) => [
          ...prev,
          {
            id: `msg_advisor_invalid_${Date.now()}`,
            sender: "advisor",
            text:
              validation.feedbackMessage ||
              "I didn't quite catch that. Please select one of the valid options below or enter a valid answer to continue.",
            time: getCurrentTime(),
            options: currentConfig?.options,
            stepKey: currentStepKey,
          },
        ]);
      }, 1050);
      return;
    }

    // 7. If answer IS valid: Use normalized canonical value and proceed
    const canonicalValue = validation.normalizedValue;
    const updatedAnswers = { ...answers };

    // Update answers based on the current step
    switch (currentStepKey) {
      case "currentStatus":
        updatedAnswers.currentStatus = canonicalValue;
        break;
      case "intendedDegree":
        updatedAnswers.intendedDegree = canonicalValue.split("(")[0].trim();
        break;
      case "courseOrSpecialization":
        updatedAnswers.courseOrSpecialization = canonicalValue;
        break;
      case "preferredCountry": {
        const cleanedCountry = canonicalValue.split("(")[0].trim();
        updatedAnswers.preferredCountry = cleanedCountry;
        break;
      }
      case "academicPerformance":
        updatedAnswers.academicPerformance = canonicalValue.split("(")[0].trim();
        break;
      case "cgpaFollowUp":
        updatedAnswers.actualScore = canonicalValue;
        updatedAnswers.gradingSystem = canonicalValue.includes("Scale of 10") ? "10-point scale" : "4-point scale";
        break;
      case "annualBudgetINR": {
        let valToStore = 2500000;
        if (canonicalValue.includes("Below ₹10")) valToStore = 800000;
        else if (canonicalValue.includes("10–15")) valToStore = 1200000;
        else if (canonicalValue.includes("15–20")) valToStore = 1800000;
        else if (canonicalValue.includes("20–30")) valToStore = 2500000;
        else if (canonicalValue.includes("30–40")) valToStore = 3500000;
        else if (canonicalValue.includes("40–50")) valToStore = 4500000;
        else if (canonicalValue.includes("Above ₹50") || canonicalValue.includes("Above ₹20")) valToStore = 5000000;
        updatedAnswers.annualBudgetINR = valToStore;
        break;
      }
      case "englishStatus":
        updatedAnswers.englishStatus = canonicalValue;
        break;
      case "englishScoreFollowUp":
        updatedAnswers.englishScore = canonicalValue;
        break;
      case "intendedIntake":
        updatedAnswers.intendedIntake = canonicalValue.split("(")[0].trim();
        break;
      case "primaryGoal":
        updatedAnswers.primaryGoal = canonicalValue.split("(")[0].trim();
        break;
      case "fundingPlan":
        updatedAnswers.fundingPlan = canonicalValue;
        break;
    }

    setAnswers(updatedAnswers);

    const nextKey = getNextStepKey(currentStepKey, canonicalValue, updatedAnswers);

    // 8. Next question arrives with dynamic contextual branching
    if (nextKey !== "complete") {
      setTimeout(() => {
        const nextConfig = getStepConfig(nextKey, updatedAnswers);
        if (nextConfig) {
          setCurrentStepKey(nextKey);
          setStepCount((prev) => prev + 1);
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              id: `msg_advisor_${Date.now()}`,
              sender: "advisor",
              text: nextConfig.question,
              time: getCurrentTime(),
              options: nextConfig.options,
              stepKey: nextKey,
            },
          ]);
        }
      }, 1050);
    } else {
      // Completed all questions
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `msg_advisor_done_${Date.now()}`,
            sender: "advisor",
            text: "Excellent! I have recorded your detailed qualifications and preferences. Cross-referencing against 598 accredited global universities...",
            time: getCurrentTime(),
          },
        ]);
        setTimeout(() => {
          const result = evaluateStudyAbroadAssessment(updatedAnswers);
          onComplete(result);
        }, 1100);
      }, 1050);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim() || isTyping) return;
    const text = customInput;
    setCustomInput("");
    handleSelectOption(text);
  };

  const progressPercent = Math.min(Math.round((stepCount / 10) * 100), 100);

  return (
    <div className="max-w-3xl mx-auto rounded-3xl border border-slate-200/90 bg-white shadow-xl flex flex-col h-[600px] sm:h-[640px] overflow-hidden transition-all">
      {/* CHATGPT-STYLE CLEAN HEADER */}
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5 bg-white">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10243A] text-white shadow-xs">
            <Sparkles className="h-4.5 w-4.5 text-sky-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-slate-900 leading-tight">
                NAVORA Advisor
              </h2>
              <span className="text-[11px] font-medium text-sky-700 bg-sky-50 border border-sky-100 px-2 py-0.5 rounded-md">
                Adaptive Consultation
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Question {stepCount} • {progressPercent}% Completed
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
        >
          <X className="h-3.5 w-3.5" />
          <span>Exit</span>
        </button>
      </div>

      {/* CHATGPT-STYLE MESSAGE STREAM (NATURAL TOP-TO-BOTTOM PROGRESSION) */}
      <div
        ref={chatScrollRef}
        className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 bg-slate-50/50"
      >
        {messages.map((msg) => (
          <div key={msg.id} className="w-full">
            {msg.sender === "advisor" ? (
              /* ADVISOR MESSAGE (CHATGPT FORMAT) */
              <div className="flex items-start gap-3.5 max-w-2xl">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#10243A] text-white text-xs shadow-xs mt-0.5">
                  <Sparkles className="h-4 w-4 text-sky-400" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="text-sm text-slate-800 leading-relaxed font-normal bg-white border border-slate-200/70 rounded-2xl rounded-tl-sm p-4 shadow-2xs">
                    <p>{msg.text}</p>
                    <span className="text-[10px] text-slate-400 mt-2 block">{msg.time}</span>
                  </div>

                  {/* DYNAMIC QUICK-REPLY OPTION CHIPS */}
                  {msg.options && msg.options.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {msg.options.map((option) => (
                        <button
                          key={option}
                          type="button"
                          disabled={isTyping}
                          onClick={() => handleSelectOption(option)}
                          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-2xs hover:border-sky-500 hover:bg-sky-50 hover:text-sky-900 transition-all text-left active:scale-[0.98] disabled:opacity-50"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* USER MESSAGE (CHATGPT USER ROW + WHATSAPP TICKS) */
              <div className="flex items-start justify-end gap-3 max-w-2xl ml-auto">
                <div className="flex flex-col items-end">
                  <div className="rounded-2xl rounded-tr-sm bg-[#2D67A5] text-white px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-xs max-w-md">
                    <p>{msg.text}</p>
                    <div className="flex items-center justify-end gap-1 text-[10px] text-blue-100/90 mt-1 select-none">
                      <span>{msg.time}</span>
                      <WhatsAppTicks status={msg.status} />
                    </div>
                  </div>
                </div>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-[#2D67A5] text-xs font-semibold shadow-xs mt-0.5">
                  <User className="h-4 w-4" />
                </div>
              </div>
            )}
          </div>
        ))}

        {/* ADVISOR TYPING INDICATOR (CHATGPT + WHATSAPP DOTS) */}
        {isTyping && (
          <div className="flex items-start gap-3.5 max-w-2xl">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#10243A] text-white text-xs shadow-xs mt-0.5">
              <Sparkles className="h-4 w-4 text-sky-400" />
            </div>
            <div className="rounded-2xl rounded-tl-sm bg-white border border-slate-200/70 px-4 py-3 shadow-2xs flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-bounce" />
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-bounce [animation-delay:0.2s]" />
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-bounce [animation-delay:0.4s]" />
              <span className="text-xs text-slate-400 ml-1.5 font-medium">
                Advisor is evaluating your response...
              </span>
            </div>
          </div>
        )}
      </div>

      {/* CHATGPT-STYLE ROUNDED PROMPT INPUT BAR */}
      <div className="p-4 bg-white border-t border-slate-100">
        <form
          onSubmit={handleCustomSubmit}
          className="relative flex items-center w-full rounded-2xl border border-slate-200/90 bg-slate-50/80 px-4 py-2 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100 focus-within:bg-white transition-all shadow-2xs"
        >
          <input
            type="text"
            placeholder="Message NAVORA Advisor or type specific score/details..."
            disabled={isTyping}
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            className="flex-1 bg-transparent text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none disabled:opacity-60 pr-10"
          />
          <button
            type="submit"
            disabled={isTyping || !customInput.trim()}
            className="absolute right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#10243A] text-white shadow-xs hover:bg-[#1E5085] transition-colors active:scale-95 disabled:opacity-30 disabled:hover:bg-[#10243A]"
            aria-label="Send message"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </form>
        <p className="text-[11px] text-center text-slate-400 mt-2">
          Questions adapt dynamically based on your background and target degree.
        </p>
      </div>
    </div>
  );
}
