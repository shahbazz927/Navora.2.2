import questionBankRaw from "../data/questionBank.json";
import { SKILL_PROFILES } from "../data/skillTaxonomy";
import { canonicalSkillIds } from "../services/skillIntelligence";
import type { Degree, Job, QuestionBank } from "../types";

const questionBank = questionBankRaw as unknown as QuestionBank;

export const DEGREE_SLUGS_BY_ID: Record<string, string> = {
  engineering: "engineering",
  medicine_healthcare: "medicine-healthcare",
  computer_applications: "computer-applications",
  commerce_finance: "commerce-finance",
  business_management: "business-management",
  science: "science",
  arts_humanities: "arts-humanities",
  law: "law",
  design_craft: "design-craft",
  agriculture_environment: "agriculture-environment",
  education: "education",
  other_professional: "other-professional-programs",
};

const SKILL_NAME_BY_ID = new Map(SKILL_PROFILES.map((skill) => [skill.id, skill.name]));

export interface DegreeLinkedSkill {
  id: string;
  name: string;
}

export interface DegreeCatalogEntry {
  id: string;
  slug: string;
  path: string;
  name: string;
  courses: Degree["courses"];
  specializations: string[];
  interests: string[];
  coreSkillLabels: string[];
  linkedSkills: DegreeLinkedSkill[];
  goalSignals: string[];
  jobs: Job[];
  salaryMinLpa: number | null;
  salaryMaxLpa: number | null;
}

function parseSalaryBounds(value: string | [number, number]): [number, number] | null {
  if (Array.isArray(value)) return [value[0], value[1]];
  const match = value.match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2])];
}

export function degreeSlugForId(degreeId: string): string {
  return DEGREE_SLUGS_BY_ID[degreeId] ?? degreeId.replace(/_/g, "-");
}

export function degreePathForId(degreeId: string): string {
  return `/courses/${degreeSlugForId(degreeId)}`;
}

const CATALOG: DegreeCatalogEntry[] = questionBank.degrees.map((degree) => {
  const slug = degreeSlugForId(degree.id);
  const jobs = questionBank.jobLibrary
    .filter((job) => job.degree_id === degree.id)
    .sort((a, b) => a.role.localeCompare(b.role));

  const seenSkillIds = new Set<string>();
  const linkedSkills: DegreeLinkedSkill[] = [];
  for (const label of degree.banks.K ?? []) {
    for (const skillId of canonicalSkillIds(label)) {
      if (seenSkillIds.has(skillId)) continue;
      const skillName = SKILL_NAME_BY_ID.get(skillId);
      if (!skillName) continue;
      seenSkillIds.add(skillId);
      linkedSkills.push({ id: skillId, name: skillName });
    }
  }

  let salaryMinLpa: number | null = null;
  let salaryMaxLpa: number | null = null;
  for (const job of jobs) {
    const bounds = parseSalaryBounds(job.salary_lpa);
    if (!bounds) continue;
    salaryMinLpa = salaryMinLpa === null ? bounds[0] : Math.min(salaryMinLpa, bounds[0]);
    salaryMaxLpa = salaryMaxLpa === null ? bounds[1] : Math.max(salaryMaxLpa, bounds[1]);
  }

  return {
    id: degree.id,
    slug,
    path: `/courses/${slug}`,
    name: degree.name,
    courses: degree.courses,
    specializations: degree.banks.S ?? [],
    interests: degree.banks.I ?? [],
    coreSkillLabels: degree.banks.K ?? [],
    linkedSkills,
    goalSignals: degree.banks.G ?? [],
    jobs,
    salaryMinLpa,
    salaryMaxLpa,
  };
});

export const DEGREE_CATALOG = CATALOG;

const CATALOG_BY_SLUG = new Map(CATALOG.map((entry) => [entry.slug, entry]));
const CATALOG_BY_ID = new Map(CATALOG.map((entry) => [entry.id, entry]));

export function getDegreeCatalogBySlug(slug: string | undefined): DegreeCatalogEntry | undefined {
  return slug ? CATALOG_BY_SLUG.get(slug) : undefined;
}

export function getDegreeCatalogById(id: string | undefined): DegreeCatalogEntry | undefined {
  return id ? CATALOG_BY_ID.get(id) : undefined;
}
