export type Language = 'id' | 'en';

export type ThemeMode = 'light' | 'dark';

export type TabId =
  | 'dashboard'
  | 'syllabus'
  | 'flashcards'
  | 'osce'
  | 'tryoutLog'
  | 'errorLog'
  | 'focusTimer'
  | 'resources';

export type ConfidenceStatus = 'unrated' | 'red' | 'amber' | 'green';

export interface BilingualText {
  id: string;
  en: string;
}

export interface SyllabusChapter {
  id: string;
  systemId: string;
  title: BilingualText;
  highYieldNote: BilingualText;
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

export interface OsceChecklistItem {
  id: string;
  section: 'history' | 'exam' | 'management' | 'communication';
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
  checklist: OsceChecklistItem[];
}

export type MistakeType =
  | 'concept'
  | 'careless'
  | 'misread'
  | 'management'
  | 'pharmacology';

export interface ErrorLogEntry {
  id: string;
  topic: string;
  systemId: string;
  mistakeType: MistakeType;
  takeaway: string;
  sourceNote: string;
  createdAt: string;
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
}

export interface StudyState {
  language: Language;
  theme: ThemeMode;
  learnerName: string;
  customNotes: CustomNote[];
  cbtDate: string;
  osceDate: string;
  chapterStatuses: Record<string, ConfidenceStatus>;
  flashcardStatuses: Record<string, FlashcardMastery>;
  osceChecks: Record<string, boolean>;
  osceWarningBell: boolean;
  tryoutLogs: TryoutScoreEntry[];
  errorLogs: ErrorLogEntry[];
  customResources: ResourceItem[];
  lastVisitedSystemId: string;
  pomodoro: PomodoroState;
  soundEnabled: boolean;
}
