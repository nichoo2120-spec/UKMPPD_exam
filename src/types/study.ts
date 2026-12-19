export type Language = 'id' | 'en';

export type ThemeMode = 'light' | 'dark';

export type TabId =
  | 'dashboard'
  | 'planner'
  | 'syllabus'
  | 'cheatSheets'
  | 'flashcards'
  | 'cbtDrill'
  | 'osce'
  | 'videos'
  | 'calculators'
  | 'tryoutLog'
  | 'errorLog'
  | 'focusTimer'
  | 'resources';

export type ConfidenceStatus = 'unrated' | 'red' | 'amber' | 'green';

export type SkdiLevel = '4A' | '3B' | '3A' | '2' | '1';

export interface BilingualText {
  id: string;
  en: string;
}

export interface SyllabusChapter {
  id: string;
  systemId: string;
  title: BilingualText;
  highYieldNote: BilingualText;
  skdiLevel?: SkdiLevel;
}

export interface SyllabusSystem {
  id: string;
  number: number;
  title: BilingualText;
  subtitle: string;
  chapters: SyllabusChapter[];
}

export type OsceCategory =
  | 'anamnesis'
  | 'physical_exam'
  | 'counseling'
  | 'procedure';

export type OsceChecklistSection =
  | 'history'
  | 'exam'
  | 'workup'
  | 'diagnosis'
  | 'management'
  | 'communication';

export interface OsceChecklistItem {
  id: string;
  section: OsceChecklistSection;
  label: BilingualText;
}

export interface OsceStation {
  id: string;
  code: string;
  systemId: string;
  category: OsceCategory;
  recommendedMinutes: number;
  title: BilingualText;
  scenario: BilingualText;
  task: BilingualText;
  samplePhrasing: BilingualText;
  source?: { label: string; url: string };
  checklist: OsceChecklistItem[];
}

export interface OsceRubricScores {
  anamnesis: number;
  physicalExam: number;
  diagnosis: number;
  management: number;
  communication: number;
  professionalism: number;
  globalRating: 'fail' | 'borderline' | 'pass' | 'superior';
}

export interface OsceAttempt {
  id: string;
  stationId: string;
  date: string;
  durationSeconds: number;
  checklistDone: number;
  checklistTotal: number;
  totalScore: number;
  maxScore: number;
  scores: OsceRubricScores;
  note: string;
}

export type MistakeType =
  | 'concept'
  | 'careless'
  | 'misread'
  | 'management'
  | 'pharmacology';

export interface SpacedReviewMeta {
  intervalDays: number;
  dueDate: string;
  reps: number;
}

export interface ErrorLogEntry {
  id: string;
  topic: string;
  systemId: string;
  mistakeType: MistakeType;
  takeaway: string;
  sourceNote: string;
  createdAt: string;
  review?: SpacedReviewMeta;
}

export interface TryoutScoreEntry {
  id: string;
  name: string;
  date: string;
  scorePercent: number;
  totalQuestions: number;
  weakSystemId: string;
  note: string;
}

export type FlashcardMastery = 'unseen' | 'review' | 'mastered';

export interface FlashcardItem {
  id: string;
  systemId: string;
  title: BilingualText;
  prompt: BilingualText;
  answer: BilingualText;
  memoryTip: BilingualText;
  isCustom?: boolean;
}

export type VideoExamSection =
  | 'exam_strategy'
  | 'osce_guide'
  | 'physical_exam'
  | 'diagnostics'
  | 'high_yield';

export interface StudyVideo {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  language: Language;
  systemId: string | 'general';
  examSection: VideoExamSection;
  description: BilingualText;
  isCustom?: boolean;
}

export interface CbtQuestion {
  id: string;
  systemId: string;
  skdiLevel?: SkdiLevel;
  source?: { label: string; url: string };
  vignette: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: number;
  rationale: BilingualText;
  mistakeHint: MistakeType;
}

export interface PlannerConfig {
  hoursPerDay: number;
  restDayOfWeek: number; // 0 = Sun, 6 = Sat
  examWeekChecklist: Record<string, boolean>;
}

export type ResourceCategory =
  | 'official'
  | 'guideline'
  | 'tryout'
  | 'personal';

export interface ResourceItem {
  id: string;
  title: string;
  description: BilingualText;
  url: string;
  category: ResourceCategory;
  sourceType: 'official' | 'community' | 'personal';
  systemId?: string;
  isCustom?: boolean;
}

export interface EncouragementQuote {
  id: string;
  text: BilingualText;
  subtext: BilingualText;
  isCustom?: boolean;
}

export interface CustomNote {
  id: string;
  text: string;
  author?: string;
}

export interface BreakReminder {
  id: string;
  title: BilingualText;
  detail: BilingualText;
}

export interface PomodoroState {
  completedSessionsToday: number;
  lastSessionDate: string;
  totalMinutesToday: number;
  dailyLog?: Record<string, number>;
}

export interface DailyPlanState {
  date: string;
  topicIds: string[];
  completedIds: Record<string, boolean>;
  rotationOffset: number;
}

export interface Skdi4aCheatSheet {
  id: string;
  systemId: string;
  title: BilingualText;
  subtitle?: BilingualText;
  keywords: BilingualText;
  goldStandard: BilingualText;
  firstLineTherapy: BilingualText;
  redFlags: BilingualText;
}

export interface StreakState {
  activeDates: string[];
  longestStreak: number;
  lastCelebratedMilestone: number;
  lastCelebratedDate: string;
}

export interface ExamCountdownItem {
  id: string;
  label: string;
  date: string;
}

export interface StudyState {
  language: Language;
  theme: ThemeMode;
  learnerName: string;
  customNotes: CustomNote[];
  cbtDate: string;
  osceDate: string;
  extraExams?: ExamCountdownItem[];
  chapterStatuses: Record<string, ConfidenceStatus>;
  flashcardStatuses: Record<string, FlashcardMastery>;
  flashcardReviews: Record<string, SpacedReviewMeta>;
  customFlashcards: FlashcardItem[];
  osceChecks: Record<string, boolean>;
  osceWarningBell: boolean;
  osceAttempts: OsceAttempt[];
  tryoutLogs: TryoutScoreEntry[];
  errorLogs: ErrorLogEntry[];
  customResources: ResourceItem[];
  customVideos: StudyVideo[];
  watchedVideoIds: Record<string, boolean>;
  planner: PlannerConfig;
  lastVisitedSystemId: string;
  pomodoro: PomodoroState;
  dailyPlan?: DailyPlanState;
  streak?: StreakState;
  soundEnabled: boolean;
}
