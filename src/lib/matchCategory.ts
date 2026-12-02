import type { ConfidenceLevel, MatchCategory } from "../types";

export function matchCategoryBadgeTone(category: MatchCategory): "positive" | "accent" | "caution" | "neutral" {
  switch (category) {
    case "Strong Match":
      return "positive";
    case "Good Match":
      return "accent";
    case "Skills to Develop":
      return "caution";
    case "Worth Exploring":
    default:
      return "neutral";
  }
}

export function matchCategoryPillClass(category: MatchCategory): string {
  switch (category) {
    case "Strong Match":
      return "bg-[#ECFDF5] text-[#15803D] border-[#BBF7D0]";
    case "Good Match":
      return "bg-[#EAF2FE] text-[#1466E8] border-[#BFDBFE]";
    case "Skills to Develop":
      return "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]";
    case "Worth Exploring":
    default:
      return "bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]";
  }
}

export function confidenceBadgeTone(level?: ConfidenceLevel): "positive" | "accent" | "caution" {
  switch (level) {
    case "High Confidence":
      return "positive";
    case "Medium Confidence":
      return "accent";
    case "Exploratory":
    default:
      return "caution";
  }
}
