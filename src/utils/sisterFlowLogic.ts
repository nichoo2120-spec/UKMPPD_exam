import type { StudyState, TabId } from '../types/study';
import { ALL_CHAPTERS, SYLLABUS_SYSTEMS } from '../data/syllabus';
import { HIGH_YIELD_FLASHCARDS } from '../data/flashcards';
import {
  calculateCountdown,
  computeProgressStats,
  computeTryoutStats,
  findQuickResumeTarget,
  getTodayIsoDate,
} from './studyLogic';
import { isDueTodayOrOverdue } from './clinicalLogic';

export const SISTER_FLOW_QUICK_PROMPTS = [
  'Belajar apa hari ini?',
  'Semua menu situs',
  'Bedanya CBT & OSCE',
  'Cara belajar lebih fokus?',
];

// Remove only old unsolicited chatbot messages; keep all user-initiated chats.
export function filterSisterFlowHistory<T extends { id: string; role: 'user' | 'assistant'; isReminder?: boolean }>(
  messages: T[],
): T[] {
  return messages.filter((message) =>
    message.role === 'user' ||
    (message.id !== 'sf-greeting' && !message.id.startsWith('sf-rem-') && !message.isReminder),
  );
}

export const TAB_LABELS_ID: Record<TabId, string> = {
  dashboard: 'Beranda',
  planner: 'Rencana Belajar',
  syllabus: 'Silabus SKDI',
  cheatSheets: 'Ringkasan 4A',
  flashcards: 'Kartu Cepat',
  cbtDrill: 'Latihan CBT',
  osce: 'Latihan OSCE',
  videos: 'Video Belajar',
  calculators: 'Kalkulator & Lab',
  tryoutLog: 'Skor Tryout',
  errorLog: 'Salah Kaprah',
  focusTimer: 'Timer Fokus',
  resources: 'Sumber Belajar',
};

export interface SisterFlowStudyContext {
  learnerName: string;
  activeTabLabel: string;
  cbtDaysLeft: number | null;
  osceDaysLeft: number | null;
  readinessPercent: number;
  reviewedCount: number;
  totalChapters: number;
  redCount: number;
  nextRecommendedTopic: string;
  dueFlashcardsCount: number;
  masteredFlashcardsCount: number;
  totalFlashcardsCount: number;
  latestTryoutPercent: number | null;
  weakTryoutSystem: string;
  errorLogCount: number;
  dueErrorReviewCount: number;
  focusSessionsToday: number;
  focusMinutesToday: number;
  watchedVideosCount: number;
}

export function buildSisterFlowContext(
  state: StudyState,
  activeTab: TabId,
): SisterFlowStudyContext {
  const today = getTodayIsoDate();
  const stats = computeProgressStats(ALL_CHAPTERS, state.chapterStatuses);
  const cbtCd = calculateCountdown(state.cbtDate);
  const osceCd = calculateCountdown(state.osceDate);
  const resume = findQuickResumeTarget(SYLLABUS_SYSTEMS, state.chapterStatuses);
  const allCards = [...HIGH_YIELD_FLASHCARDS, ...(state.customFlashcards ?? [])];
  const dueCards = allCards.filter((c) => isDueTodayOrOverdue(state.flashcardReviews?.[c.id], today)).length;
  const masteredCards = allCards.filter((c) => state.flashcardStatuses?.[c.id] === 'mastered').length;
  const tryoutStats = computeTryoutStats(state.tryoutLogs ?? []);
  const sortedTryouts = [...(state.tryoutLogs ?? [])].sort((a, b) => a.date.localeCompare(b.date));
  const latestTryoutEntry = sortedTryouts.length > 0 ? sortedTryouts[sortedTryouts.length - 1] : null;
  const weakSysObj = latestTryoutEntry
    ? SYLLABUS_SYSTEMS.find((s) => s.id === latestTryoutEntry.weakSystemId)
    : undefined;
  const dueErrors = (state.errorLogs ?? []).filter((e) => isDueTodayOrOverdue(e.review, today)).length;
  const sameDay = state.pomodoro.lastSessionDate === today;

  return {
    learnerName: state.learnerName || '',
    activeTabLabel: TAB_LABELS_ID[activeTab] ?? 'Beranda',
    cbtDaysLeft: cbtCd.valid ? cbtCd.daysDiff : null,
    osceDaysLeft: osceCd.valid ? osceCd.daysDiff : null,
    readinessPercent: stats.readinessPercent,
    reviewedCount: stats.reviewed,
    totalChapters: ALL_CHAPTERS.length,
    redCount: stats.red,
    nextRecommendedTopic: resume ? resume.chapter.title.id : '',
    dueFlashcardsCount: dueCards,
    masteredFlashcardsCount: masteredCards,
    totalFlashcardsCount: allCards.length,
    latestTryoutPercent: tryoutStats.latest,
    weakTryoutSystem: weakSysObj ? weakSysObj.title.id : '',
    errorLogCount: state.errorLogs?.length ?? 0,
    dueErrorReviewCount: dueErrors,
    focusSessionsToday: sameDay ? state.pomodoro.completedSessionsToday : 0,
    focusMinutesToday: sameDay ? state.pomodoro.totalMinutesToday : 0,
    watchedVideosCount: Object.values(state.watchedVideoIds ?? {}).filter(Boolean).length,
  };
}

export interface SimpleTextSegment {
  text: string;
  bold: boolean;
}

export function parseSimpleBold(line: string): SimpleTextSegment[] {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts
    .filter((p) => p.length > 0)
    .map((p) => {
      if (p.startsWith('**') && p.endsWith('**') && p.length > 4) {
        return { text: p.slice(2, -2), bold: true };
      }
      return { text: p, bold: false };
    });
}
