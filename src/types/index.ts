export type BankCode = "S" | "I" | "K" | "E" | "G" | "X";

export type QuestionType = "single" | "multi" | "multi_max3" | "compound";

export interface QuestionPart {
  id: string;
  label: string;
  options?: string[];
  bank?: BankCode;
  type: "single" | "multi" | "multi_max3";
  extra_options?: string[];
}

export interface Question {
  id: string;
  text: string;
  options?: string[];
  bank?: BankCode;
  type: QuestionType;
  extra_options?: string[];
  parts?: QuestionPart[];
  category?: string;
  optional?: boolean;
  priority?: number;
  dependsOn?: string[];
}

export interface Course {
  name: string;
  duration_years: number;
  duration_note?: string;
}

export interface Degree {
  id: string;
  name: string;
  courses: Course[];
  banks: Record<BankCode, string[]>;
}

export interface Stream {
  id: string;
  label: string;
  eleventh_questions: Question[];
  twelfth_questions: Question[];
}

export interface StageTemplate {
  id: string;
  label: string;
  questions: Question[];
}

export interface ParentSection {
  id: string;
  label: string;
  focus: string;
  questions: Question[];
}

export interface Job {
  id: string;
  role: string;
  degree_id: string;
  spec_tags: string[];
  goal_tags: string[];
  min_year: string;
  salary_lpa: string;
  sector: string;
}

export interface ScoringLogic {
  weights: {
    goal_match: number;
    specialization_match: number;
    interest_match: number;
    skill_match: number;
    stage_fit?: number;
    experience_bonus: number;
    exam_match?: number;
  };
  max_score: number;
  year_filter: { rule: string; year_order: string[] };
  notes: string[];
}

export interface QuestionBank {
  stages: { id: string; label: string; flow: string }[];
  tenthQuestions?: Question[];
  twelfthCoreQuestions?: Question[];
  twelfthConditionalQuestions?: Question[];
  streams: Stream[];
  degrees: Degree[];
  stageTemplates: StageTemplate[];
  yearsByDuration: Record<string, string[]>;
  parentSections: ParentSection[];
  jobLibrary: Job[];
  scoringLogic: ScoringLogic;
}

export type StageId = "tenth" | "eleventh" | "twelfth" | "graduation" | "recent_graduate" | "parent";
export type YearStageId = "first_year" | "second_year" | "third_year" | "fourth_year" | "final_year" | "recent_graduate";

export type AnswerValue = string | string[] | Record<string, string | string[]>;
export type AssessmentAnswers = Record<string, AnswerValue>;

export type SignalBucketName = "goal" | "specialization" | "interest" | "skill" | "experience" | "exam";

export interface AssessmentProfile {
  stage: StageId;
  stageLabel: string;
  streamId?: string;
  streamLabel?: string;
  degreeId?: string;
  degreeName?: string;
  course?: string;
  durationYears?: number;
  yearStage?: YearStageId;
  parentSectionId?: string;
  parentSectionLabel?: string;
  specialization: string[];
  goals: string[];
  interests: string[];
  skills: string[];
  experience: string[];
  exams: string[];
  hoursPerWeek?: string;
  device?: string;
  timeline?: string;
  certainty?: string;
  target?: string;
  preparation?: string;
  strongestSubject?: string;
  boardStatus?: string;
  worry?: string;
  hasMaths?: boolean;
  mathsLevel?: "core" | "applied" | "none";
  marksStatus?: "declared" | "expected" | "awaited";
  academicBand?: "85_plus" | "70_84" | "55_69" | "below_55" | "unknown";
  difficultSubject?: string;
  careerClarity?: "very_clear" | "comparing" | "broad_interest" | "undecided";
  studyDestination?: "india_govt" | "india_flexible" | "abroad" | "open_both" | "local";
  annualBudgetTier?: "under_2l" | "2_to_5l" | "5_to_12l" | "above_12l" | "unsure";
  targetCourses?: string[];
  vocationalDomain?: string;
  electiveSubjects?: string[];
  abilitySignals?: string[];
  mathsPreference?: string;
  learningStyle?: string;
  shownQuestionIds?: string[];
  confirmedEmptyBuckets?: Partial<Record<SignalBucketName, boolean>>;
  unansweredBuckets?: Partial<Record<SignalBucketName, boolean>>;
  uncertainBuckets?: Partial<Record<SignalBucketName, boolean>>;
  raw: AssessmentAnswers;
}

export interface AssessmentInput {
  stage: StageId;
  streamId?: string;
  degreeId?: string;
  course?: string;
  durationYears?: number;
  yearStage?: YearStageId;
  parentSectionId?: string;
  answers: AssessmentAnswers;
}

export type ScoreContributionKey =
  | "goal"
  | "specialization"
  | "goal_specialization"
  | "interest"
  | "skill"
  | "experience"
  | "stage"
  | "exam";

export interface ScoreContribution {
  key: ScoreContributionKey;
  label: string;
  points: number;
  max: number;
  matched: string[];
  detail?: string;
}

export type MatchCategory = "Strong Match" | "Skills to Develop" | "Good Match" | "Worth Exploring";

export type ConfidenceLevel = "High Confidence" | "Medium Confidence" | "Exploratory";

export interface ConfidenceAssessment {
  level: ConfidenceLevel;
  reasons: string[];
  improvementTips: string[];
}

export type SkillGapPriority = "High Priority" | "Medium Priority" | "Low Priority";

export type EducationEligibilityStatus = "Eligible Now" | "Future Target";

export type ImmediateReadinessStatus =
  | "Job-Ready Match"
  | "Eligible — Build Missing Skills"
  | "Future Target — Complete Required Stage";

export interface SkillGapItem {
  skill: string;
  priority: SkillGapPriority;
  currentGap: string;
  whyMatters: string;
  recommendedAction: string;
  relatedRoles: string[];
}

export interface CareerRecommendation {
  job: Job;
  score: number;
  matchCategory: MatchCategory;
  contributions: ScoreContribution[];
  matchingSkills: string[];
  missingSkills: string[];
  skillsToDevelop: SkillGapItem[];
  whyMatches: string;
  relevantInterests: string[];
  relevantSkills: string[];
  stageSuitability: string;
  strengths: string[];
  eligible: boolean;
  eligibilityNote: string;
  educationEligibilityStatus: EducationEligibilityStatus;
  readinessStatus: ImmediateReadinessStatus;
  readinessSummary: string;
  futurePotentialNote: string;
  missingQualifications: string[];
  nextSteps: string[];
  coreSkillCoverage?: {
    matched: number;
    total: number;
    ratio: number;
  };
  goalPoints?: number;
  specializationPoints?: number;
  interestPoints?: number;
  skillPoints?: number;
  stagePoints?: number;
  experiencePoints?: number;
  examPoints?: number;
  activeMax?: number;
  rawPoints?: number;
  confidence?: ConfidenceLevel;
  categoryReason?: string;
}

export interface RecommendationResult {
  degreeId: string;
  degreeName: string;
  ranked: CareerRecommendation[];
  futureRoles: CareerRecommendation[];
  totalEligible: number;
  totalRoles: number;
  skillGaps: string[];
  prioritySkillGaps: SkillGapItem[];
  keySkills: string[];
  confidence?: ConfidenceAssessment;
  activeMax?: number;
  normalizationNote?: string;
}

export interface RoadmapMilestone {
  month: number;
  title: string;
  focus: string;
  actions: string[];
  evidence: string;
}

export type RoadmapStageKey =
  | "complete_assessment"
  | "build_core_skills"
  | "explore_top_careers"
  | "plan_next_step";

export interface RoadmapStageNode {
  key: RoadmapStageKey;
  title: string;
  subtitle: string;
  stageGuidance: string;
  actionLabel: string;
  recommendedActions: string[];
}

export interface CareerRoadmap {
  headline: string;
  summary: string;
  stageBadge?: string;
  months: RoadmapMilestone[];
  stageNodes: RoadmapStageNode[];
  exams: string[];
  skills: string[];
  projects: string[];
  progression: string[];
}

export interface AssessmentResult {
  id: string;
  createdAt: string;
  profile: AssessmentProfile;
  recommendations: RecommendationResult;
  roadmap: CareerRoadmap;
  version: number;
}

export interface StreamOptionRecommendation {
  streamId: string;
  streamName: string;
  fitLabel: string;
  reason: string;
  mathsTrack: string;
}

export type Class12EligibilityStatus =
  | "Eligible"
  | "Conditionally Eligible"
  | "Prerequisite Missing"
  | "Provisional (Results Awaited)";

export interface Class12EligibilityEntry {
  degreeId: string;
  degreeName: string;
  status: Class12EligibilityStatus;
  prerequisiteSummary: string;
  note: string;
}

export interface Class12CourseRecommendation {
  id: string;
  degreeId: string;
  degreeName: string;
  courseName: string;
  tier: "Primary Fit" | "Parallel Option" | "Backup Path";
  fitScore: number;
  eligibilityStatus: Class12EligibilityStatus;
  breakdown: {
    interest: number;
    ability: number;
    skills: number;
    practical: number;
    feasibility: number;
  };
  whyFits: string;
  cautionNote?: string;
  requiredExams: string[];
  sampleCareers: { role: string; salaryLpa: string }[];
}

export interface Class12AssessmentReport {
  questionBankVersion: string;
  profileSummary: {
    streamLabel: string;
    mathsStatus: string;
    marksSummary: string;
    strongestAbility: string;
    difficultArea: string;
    interests: string[];
    skills: string[];
    clarityLabel: string;
    destinationLabel: string;
    budgetLabel: string;
  };
  confidence: ConfidenceAssessment;
  interestVsAbilityNote: string;
  eligibilityMatrix: Class12EligibilityEntry[];
  courseRecommendations: Class12CourseRecommendation[];
  entranceChecklist: {
    exam: string;
    status: string;
    relevanceNote: string;
  }[];
  abroadBridge?: {
    enabled: boolean;
    headline: string;
    note: string;
  };
}

export interface FamilyAlignmentTopic {
  topic: string;
  studentView: string;
  parentView: string;
  status: "Aligned" | "Discuss Together" | "Mismatch Flag";
  guidance: string;
}

export interface FamilyAlignmentReport {
  overallAlignment: "Aligned" | "Partial Alignment" | "Conversation Needed";
  alignmentScore: number;
  studentScoresOverridden: false;
  summary: string;
  sharedStrengths: string[];
  discussionTopics: FamilyAlignmentTopic[];
  conversationPrompts: string[];
}

export interface StreamGuidance {
  headline: string;
  summary: string;
  isClass10StreamDiscovery?: boolean;
  streamDirections?: StreamOptionRecommendation[];
  mathsGuidance?: string;
  class12Report?: Class12AssessmentReport;
  degreeDirections: {
    degreeId: string;
    degreeName: string;
    reason: string;
  }[];
  exams: string[];
  nextSteps: string[];
}

export interface ParentGuidance {
  headline: string;
  summary: string;
  focus: string[];
  warningSigns: string[];
  nextSteps: string[];
}

export interface StreamAssessmentResult {
  id: string;
  createdAt: string;
  profile: AssessmentProfile;
  guidance: StreamGuidance;
  roadmap?: CareerRoadmap;
  prioritySkillGaps?: SkillGapItem[];
  version: number;
}

export interface ParentAssessmentResult {
  id: string;
  createdAt: string;
  profile: AssessmentProfile;
  guidance: ParentGuidance;
  roadmap?: CareerRoadmap;
  version: number;
}

export type AssessmentOutcome =
  | { kind: "degree"; result: AssessmentResult }
  | { kind: "stream"; result: StreamAssessmentResult }
  | { kind: "parent"; result: ParentAssessmentResult };

export interface SavedCareer {
  jobId: string;
  role: string;
  savedAt: string;
}

export interface SavedReport {
  id: string;
  title: string;
  subtitle: string;
  stageLabel: string;
  savedAt: string;
  outcome: AssessmentOutcome;
}

export interface MentorSessionRequest {
  id: string;
  type: "call" | "question";
  name: string;
  contact: string;
  stage: string;
  topic: string;
  slot?: string;
  question?: string;
  mentorName?: string;
  status: "Requested" | "Scheduled" | "Submitted";
  createdAt: string;
}

export interface DashboardNotification {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  href?: string;
}

export interface SavedCollege {
  id: string;
  name: string;
  savedAt: string;
}

export interface SavedJob {
  id: string;
  title: string;
  savedAt: string;
}

export type Role =
  | "super_admin"
  | "admin"
  | "content_manager"
  | "career_data_manager"
  | "support_staff"
  | "analyst"
  | "student"
  | "parent";

export interface AppUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  isGuest?: boolean;
  stagePreference?: StageId;
}

export interface ParentResult {
  id: string;
  createdAt: string;
  sectionId: string;
  sectionLabel: string;
  answers: AssessmentAnswers;
  guidance: ParentGuidance;
}

export type SkillCategory =
  | "Technical Skills"
  | "Business Skills"
  | "Analytical Skills"
  | "Communication Skills"
  | "Creative Skills"
  | "Professional Skills"
  | "Domain Practice";

export type SkillLearningStage = "Foundation" | "Intermediate" | "Advanced";

export interface SkillProfile {
  id: string;
  name: string;
  category: SkillCategory;
  learningStage: SkillLearningStage;
  definition: string;
  detailedExplanation: string;
  whyItMatters: string;
  whereUsed: string[];
  realWorldApplications: string[];
  expectedProficiency: {
    beginner: string;
    intermediate: string;
    advanced: string;
  };
  howToDevelop: string[];
  practicalExercises: string[];
  tools: string[];
  learningOutcome: string;
  evaluation: string;
  careerGrowth: string;
  aliases: string[];
}

export interface SkillDetail extends SkillProfile {
  relatedRoles: { id: string; role: string; requirement: "core" | "supporting" }[];
  relatedCourses: string[];
  relatedDegrees: string[];
}

export type SkillEvidenceKind = "interest" | "self-reported-skill" | "self-reported-experience";

export interface SkillEvidence {
  skillId: string;
  kind: SkillEvidenceKind;
  sourceQuestionId: string;
  answer: string;
}

export type SkillEvidenceStatus =
  | "Evidenced by self-report"
  | "Active learning"
  | "Interest only"
  | "No evidence";

export interface CareerSkillRequirement {
  roleId: string;
  role: string;
  skillId: string;
  requirement: "core" | "supporting";
  expectedLevel: "Beginner" | "Intermediate" | "Advanced";
  levelBasis: string;
}

export interface CareerSkillGap {
  roleId: string;
  role: string;
  skillId: string;
  skillName: string;
  requirement: "core" | "supporting";
  expectedLevel: "Beginner" | "Intermediate" | "Advanced";
  status: SkillEvidenceStatus;
  priority: SkillGapPriority;
  explanation: string;
  nextAction: string;
}

export type SkillProgressStatus = "not-started" | "exploring" | "learning" | "practising" | "applied";

export interface SkillProgressEntry {
  status: SkillProgressStatus;
  saved: boolean;
  note?: string;
  updatedAt: string;
}

export type SkillProgressMap = Record<string, SkillProgressEntry>;

