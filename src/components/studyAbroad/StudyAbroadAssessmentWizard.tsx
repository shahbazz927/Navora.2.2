import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Globe, HelpCircle, Sparkles } from "lucide-react";
import { Badge, Button } from "../ui";
import { evaluateStudyAbroadAssessment, type StudyAbroadAnswers, type StudyAbroadAssessmentResult } from "../../services/studyAbroadAssessmentEngine";
import { COUNTRIES } from "../../data/studyAbroad.js";

interface Props {
  onComplete: (result: StudyAbroadAssessmentResult) => void;
  onCancel: () => void;
}

export function StudyAbroadAssessmentWizard({ onComplete, onCancel }: Props) {
  const [step, setStep] = useState(1);
  const totalSteps = 10;

  const [answers, setAnswers] = useState<StudyAbroadAnswers>({
    currentStatus: "Bachelor’s Degree (Currently Studying)",
    intendedDegree: "Master’s Degree",
    courseOrSpecialization: "Computer Science and IT",
    customCourse: "",
    preferredCountry: "USA",
    academicPerformance: "70–79%",
    gradingSystem: "Percentage",
    actualScore: "",
    backlogs: "None",
    studyGaps: "None",
    annualBudgetINR: 2500000,
    englishStatus: "IELTS completed",
    englishScore: "7.5",
    englishTestDate: "2026-10",
    intendedIntake: "Fall 2027",
    primaryGoal: "Work in the destination country",
    fundingPlan: "Combination of scholarship and education loan",
  });

  const update = (key: keyof StudyAbroadAnswers, val: any) => {
    setAnswers((prev) => ({ ...prev, [key]: val }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep((s) => s + 1);
    } else {
      const res = evaluateStudyAbroadAssessment(answers);
      onComplete(res);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep((s) => s - 1);
    } else {
      onCancel();
    }
  };

  return (
    <div className="max-w-3xl mx-auto rounded-3xl border border-[var(--color-border-subtle,#DCE6F5)] bg-white p-6 sm:p-10 shadow-lg">
      <div className="flex items-center justify-between border-b border-[var(--color-border-subtle,#DCE6F5)] pb-5">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-primary,#2D67A5)]">
            NAVORA Study Abroad Assessment
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-[var(--color-text-primary,#10243A)]">
            Step {step} of {totalSteps}
          </h2>
        </div>
        <button
          onClick={onCancel}
          className="text-xs font-semibold text-[var(--color-text-secondary,#526882)] hover:text-[var(--color-text-primary,#10243A)]"
        >
          Cancel
        </button>
      </div>

      <div className="mt-3 w-full bg-[var(--color-bg-subtle,#EAF2F8)] h-2 rounded-full overflow-hidden">
        <div
          className="bg-[var(--color-accent-primary,#2D67A5)] h-full transition-all duration-300"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>

      <div className="mt-8 space-y-6">
        {step === 1 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              1. What is your current educational status?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              This helps us determine eligibility and entrance pathways.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "Class 10",
                "Class 11",
                "Class 12",
                "Diploma",
                "Bachelor’s Degree (Currently Studying)",
                "Bachelor’s Degree (Completed)",
                "Master’s Degree (Currently Studying)",
                "Master’s Degree (Completed)",
                "Working Professional",
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("currentStatus", opt)}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                    answers.currentStatus === opt
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              2. What degree do you want to pursue abroad?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              Select your target qualification level.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "Bachelor’s Degree",
                "Master’s Degree",
                "MBA",
                "PhD / Doctorate",
                "Diploma / Postgraduate Diploma",
                "Certificate Programme",
                "Not Sure",
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("intendedDegree", opt)}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                    answers.intendedDegree === opt
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              3. Which course or specialization do you want to study?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              Select your primary field or enter a specific specialization.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "Computer Science and IT",
                "Engineering and Technology",
                "Business and Management",
                "Finance and Accounting",
                "Medicine and Healthcare",
                "Science and Research",
                "Arts and Humanities",
                "Law",
                "Design and Architecture",
                "Data Science and Artificial Intelligence",
                "Hospitality and Tourism",
                "Other",
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("courseOrSpecialization", opt)}
                  className={`p-3.5 rounded-xl border text-left text-sm font-medium transition-all ${
                    answers.courseOrSpecialization === opt
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div className="mt-4">
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary,#526882)]">
                Specific Specialization (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Robotics, Fintech, Cyber Security, Biostatistics"
                value={answers.customCourse ?? ""}
                onChange={(e) => update("customCourse", e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--color-border-subtle,#DCE6F5)] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-primary,#2D67A5)]"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              4. Which country would you prefer to study in?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              Choose your preferred study destination.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {[
                "USA",
                "UK",
                "Canada",
                "Australia",
                "Germany",
                "Ireland",
                "France",
                "New Zealand",
                "Singapore",
                "Open to recommendations",
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("preferredCountry", opt)}
                  className={`p-3.5 rounded-xl border text-center text-sm font-medium transition-all ${
                    answers.preferredCountry === opt
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              5. What is your latest academic performance?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              Select your approximate grade range or CGPA tier.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "Below 50%",
                "50–59%",
                "60–69%",
                "70–79%",
                "80–89%",
                "90% and above",
                "CGPA (7.5+)",
                "Results Awaited",
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("academicPerformance", opt)}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                    answers.academicPerformance === opt
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 6 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              6. What is your total annual budget for tuition fees and living expenses?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              Expressed in Indian Rupees (INR) per year.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                { label: "Below ₹10 lakh", val: 800000 },
                { label: "₹10–15 lakh", val: 1200000 },
                { label: "₹15–20 lakh", val: 1800000 },
                { label: "₹20–30 lakh", val: 2500000 },
                { label: "₹30–40 lakh", val: 3500000 },
                { label: "₹40–50 lakh", val: 4500000 },
                { label: "Above ₹50 lakh", val: 6000000 },
                { label: "Not Sure / Need Scholarship", val: 2000000 },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => update("annualBudgetINR", item.val)}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                    answers.annualBudgetINR === item.val
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 7 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              7. What is your English language test status?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              Select your completed test or preparation status.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "IELTS completed",
                "TOEFL completed",
                "PTE completed",
                "Duolingo completed",
                "Planning to take a test",
                "Not yet taken",
                "Interested in universities that waive English tests",
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("englishStatus", opt)}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                    answers.englishStatus === opt
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 8 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              8. When do you plan to begin your studies abroad?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              Select your intended intake period.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "Spring 2027 (January / February)",
                "Fall 2027 (August / September)",
                "Spring 2028 (January / February)",
                "Fall 2028 (August / September)",
                "Flexible / Exploring",
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("intendedIntake", opt)}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                    answers.intendedIntake === opt
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 9 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              9. What is your primary goal after completing your studies?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              Helps us match post-study work and visa pathways.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "Return to India",
                "Work in the destination country",
                "Explore permanent residency opportunities",
                "Pursue further education (PhD / Postdoc)",
                "Start my own business / startup",
                "Not decided",
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("primaryGoal", opt)}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                    answers.primaryGoal === opt
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 10 && (
          <div>
            <label className="text-lg font-semibold text-[var(--color-text-primary,#10243A)]">
              10. How do you plan to finance your education?
            </label>
            <p className="mt-1 text-sm text-[var(--color-text-secondary,#526882)]">
              Select your preferred funding structure.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "Family-funded",
                "Personal savings",
                "Education loan",
                "Full scholarship required",
                "Partial scholarship required",
                "Combination of scholarship and education loan",
                "Self-funded without scholarship",
                "Need guidance on funding options",
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("fundingPlan", opt)}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${
                    answers.fundingPlan === opt
                      ? "border-[var(--color-accent-primary,#2D67A5)] bg-[var(--color-bg-subtle,#EAF2F8)] text-[var(--color-text-primary,#10243A)] ring-1 ring-[var(--color-accent-primary,#2D67A5)]"
                      : "border-[var(--color-border-subtle,#DCE6F5)] bg-white text-[var(--color-text-secondary,#526882)] hover:border-[var(--color-accent-primary,#2D67A5)]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-10 flex items-center justify-between pt-5 border-t border-[var(--color-border-subtle,#DCE6F5)]">
        <Button variant="ghost" onClick={handlePrev}>
          <ArrowLeft className="h-4 w-4 mr-2" /> {step === 1 ? "Cancel" : "Back"}
        </Button>
        <Button variant="primary" onClick={handleNext}>
          {step === totalSteps ? "Generate Study Abroad Report" : "Continue"} <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
