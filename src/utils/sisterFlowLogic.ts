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

export const SISTER_FLOW_GREETING =
  'Haiii, aku Kakak Flow, Sister Flow kamu! Aku lagi mengawasi kamu nih supaya kamu belajar dengan baik. Aku bakal terus mengingatkan kamu untuk tetap belajar dan jangan sampai terdistraksi, ya! Ayo kita fokus bareng hari ini, semangat!';

export const SISTER_FLOW_QUICK_PROMPTS = [
  'Belajar apa hari ini?',
  'Semua menu situs',
  'Bedanya CBT & OSCE',
  'Aku terdistraksi!',
];

export const SISTER_FLOW_REMINDER_MESSAGES = {
  tabReturn: (awaySeconds: number, cbtDays: number | null) => {
    const mins = Math.max(1, Math.round(awaySeconds / 60));
    const cdText = cbtDays !== null && cbtDays >= 0 ? ` Ujian CBT tinggal H-${cbtDays} lho!` : '';
    return awaySeconds >= 90
      ? `Eh, ketahuan ya baru keluar tab sekitar ${mins} menit. Nggak apa-apa kok sayang, yuk tarik napas dulu terus balik fokus belajar bareng Kakak Flow.${cdText}`
      : `Hei, barusan pindah tab ya? Kakak Flow selalu jagain kamu lho. Yuk jangan sampai terdistraksi, balik fokus ke target hari ini ya!${cdText}`;
  },
  idle: (activeTabLabel: string) =>
    `Halo, masih di sana kan? Kamu agak lama diam di halaman ${activeTabLabel}. Kalau lagi baca materi, pintar banget! Kalau mulai melamun atau cek HP, yuk balik fokus pelan-pelan bareng Kakak Flow.`,
  periodic: (focusMinutesToday: number, redCount: number) =>
    focusMinutesToday > 0
      ? `Pengingat manis dari Kakak Flow: kamu sudah fokus ${focusMinutesToday} menit hari ini, keren banget! Jangan lupa minum air, regangkan bahu sebentar, lalu lanjut tuntaskan ${redCount > 0 ? `${redCount} topik Merah` : 'target berikutnya'} ya.`
      : `Pengingat manis dari Kakak Flow: hari ini belum ada sesi fokus yang tercatat nih. Yuk mulai dari 1 blok kecil 25 menit saja di Timer Fokus atau 5 soal Latihan CBT, Kakak temani dari sini ya!`,
};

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
