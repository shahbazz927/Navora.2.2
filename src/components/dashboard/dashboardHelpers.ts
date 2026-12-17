import { questionBank } from "../../services/questionBank";
import type { Job } from "../../types";

export const DASHBOARD_BANNER_IMAGE = "/src/assets/images/dashboard_campus_banner_1795677868841.jpg";
const financeThumb = "/src/assets/images/career_finance_thumb_1795677869196.jpg";
const managementThumb = "/src/assets/images/career_management_thumb_1795677869344.jpg";
const techThumb = "/src/assets/images/career_tech_thumb_1795677870116.jpg";

export interface VerifiedPlatformStats {
  stagesCount: number;
  degreesCount: number;
  coursesCount: number;
  careerRolesCount: number;
  effectiveQuestionsCount: number;
  storedTemplatesCount: number;
}

export function getVerifiedPlatformStats(): VerifiedPlatformStats {
  const stagesCount = questionBank.stages.length;
  const degreesCount = questionBank.degrees.length;
  const coursesCount = questionBank.degrees.reduce(
    (sum, degree) => sum + degree.courses.length,
    0,
  );
  const careerRolesCount = questionBank.jobLibrary.length;

  const tenthQs = questionBank.tenthQuestions?.length ?? 0;
  const twelfthCoreQs = questionBank.twelfthCoreQuestions?.length ?? 0;
  const twelfthCondQs = questionBank.twelfthConditionalQuestions?.length ?? 0;
  const streamQs = questionBank.streams.reduce(
    (sum, s) => sum + s.eleventh_questions.length + s.twelfth_questions.length,
    0,
  );
  const parentQs = questionBank.parentSections.reduce(
    (sum, p) => sum + p.questions.length,
    0,
  );
  const graduationTemplateQs = questionBank.stageTemplates.reduce(
    (sum, t) => sum + t.questions.length,
    0,
  );

  const effectiveQuestionsCount =
    degreesCount * graduationTemplateQs + tenthQs + twelfthCoreQs + twelfthCondQs + streamQs + parentQs;
  const storedTemplatesCount =
    graduationTemplateQs + tenthQs + twelfthCoreQs + twelfthCondQs + streamQs + parentQs;

  return {
    stagesCount,
    degreesCount,
    coursesCount,
    careerRolesCount,
    effectiveQuestionsCount,
    storedTemplatesCount,
  };
}

export function getCareerThumbnail(jobOrSector: Pick<Job, "degree_id" | "role" | "sector">): string {
  const hay = `${jobOrSector.degree_id} ${jobOrSector.role} ${jobOrSector.sector}`.toLowerCase();
  if (
    /commerce_finance|financial|equity|cfa|ca\b|cma|bank|tax|stock|actuary|investment|accounting/.test(
      hay,
    )
  ) {
    return financeThumb;
  }
  if (
    /engineering|computer_applications|software|developer|data|machine learning|cloud|cyber|qa|web|mobile|devops/.test(
      hay,
    )
  ) {
    return techThumb;
  }
  return managementThumb;
}

export function getUserInitials(name: string, isGuest?: boolean): string {
  if (isGuest || !name.trim()) return "GU";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getFirstName(name: string): string {
  return name.trim().split(/\s+/)[0] || name;
}
