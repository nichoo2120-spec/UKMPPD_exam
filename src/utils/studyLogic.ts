import type {
  ConfidenceStatus,
  CustomNote,
  ErrorLogEntry,
  ExamCountdownItem,
  FlashcardItem,
  FlashcardMastery,
  Language,
  MistakeType,
  OsceAttempt,
  PlannerConfig,
  ResourceCategory,
  ResourceItem,
  SpacedReviewMeta,
  StudyState,
  StudyVideo,
  SyllabusChapter,
  SyllabusSystem,
  ThemeMode,
  TryoutScoreEntry,
} from '../types/study';
import { INITIAL_ERROR_LOGS } from '../data/seedData';
import {
  computeStreakMetrics,
  createDefaultStreakState,
  mergePomodoroDailyDates,
} from './streakLogic';
import { createDefaultDailyPlanState, hydrateDailyPlanState } from './dailyPlanLogic';

export const STORAGE_KEY = 'ukmppd_study_hub_v1';

export interface CountdownResult {
  valid: boolean;
  daysDiff: number;
}

export interface ProgressStats {
  total: number;
  green: number;
  amber: number;
  red: number;
  unrated: number;
  reviewed: number;
  readinessPercent: number;
  coveragePercent: number;
}

export interface TryoutStats {
  count: number;
  average: number;
  best: number;
  latest: number | null;
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysIsoDate(base: Date, days: number): string {
  const copy = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
  return getTodayIsoDate(copy);
}

export function getDefaultExtraExams(now: Date = new Date()): ExamCountdownItem[] {
  const year =
    now.getMonth() < 4 || (now.getMonth() === 4 && now.getDate() < 15)
      ? now.getFullYear()
      : now.getFullYear() + 1;
  return [
    {
      id: 'exam-may',
      label: 'Ujian Mei',
      date: `${year}-05-15`,
    },
  ];
}

export function createDefaultState(now: Date = new Date()): StudyState {
  return {
    language: 'id',
    theme: 'light',
    learnerName: '',
    customNotes: [],
    cbtDate: addDaysIsoDate(now, 45),
    osceDate: addDaysIsoDate(now, 66),
    extraExams: getDefaultExtraExams(now),
    chapterStatuses: {},
    flashcardStatuses: {},
    flashcardReviews: {},
    customFlashcards: [],
    osceChecks: {},
    osceWarningBell: true,
    osceAttempts: [],
    tryoutLogs: [],
    errorLogs: INITIAL_ERROR_LOGS,
    customResources: [],
    customVideos: [],
    watchedVideoIds: {},
    planner: {
      hoursPerDay: 4,
      restDayOfWeek: 0,
      examWeekChecklist: {},
    },
    lastVisitedSystemId: 'cardiovascular',
    pomodoro: {
      completedSessionsToday: 0,
      lastSessionDate: getTodayIsoDate(now),
      totalMinutesToday: 0,
      dailyLog: {},
    },
    dailyPlan: createDefaultDailyPlanState(getTodayIsoDate(now)),
    streak: createDefaultStreakState(),
    soundEnabled: true,
  };
}

export function calculateCountdown(dateStr: string, now: Date = new Date()): CountdownResult {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return { valid: false, daysDiff: 0 };
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  if (
    target.getFullYear() !== y ||
    target.getMonth() !== m - 1 ||
    target.getDate() !== d
  ) {
    return { valid: false, daysDiff: 0 };
  }
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = target.getTime() - todayMidnight.getTime();
  return { valid: true, daysDiff: Math.round(diffMs / 86_400_000) };
}

export function computeProgressStats(
  chapters: SyllabusChapter[],
  statuses: Record<string, ConfidenceStatus>,
): ProgressStats {
  const total = chapters.length;
  let green = 0;
  let amber = 0;
  let red = 0;
  let unrated = 0;

  for (const ch of chapters) {
    const status = statuses[ch.id] ?? 'unrated';
    if (status === 'green') green += 1;
    else if (status === 'amber') amber += 1;
    else if (status === 'red') red += 1;
    else unrated += 1;
  }

  const reviewed = green + amber + red;
  const weighted = green * 1 + amber * 0.55 + red * 0.2;
  const readinessPercent = total === 0 ? 0 : Math.round((weighted / total) * 100);
  const coveragePercent = total === 0 ? 0 : Math.round((reviewed / total) * 100);

  return {
    total,
    green,
    amber,
    red,
    unrated,
    reviewed,
    readinessPercent,
    coveragePercent,
  };
}

export function computeTryoutStats(logs: TryoutScoreEntry[]): TryoutStats {
  if (logs.length === 0) {
    return { count: 0, average: 0, best: 0, latest: null };
  }
  const sorted = [...logs].sort((a, b) => a.date.localeCompare(b.date));
  const sum = sorted.reduce((acc, item) => acc + item.scorePercent, 0);
  const best = sorted.reduce((acc, item) => Math.max(acc, item.scorePercent), 0);
  return {
    count: sorted.length,
    average: Math.round((sum / sorted.length) * 10) / 10,
    best,
    latest: sorted[sorted.length - 1].scorePercent,
  };
}

export function findQuickResumeTarget(
  systems: SyllabusSystem[],
  statuses: Record<string, ConfidenceStatus>,
): { system: SyllabusSystem; chapter: SyllabusChapter } | null {
  if (systems.length === 0) return null;

  for (const sys of systems) {
    const red = sys.chapters.find((ch) => (statuses[ch.id] ?? 'unrated') === 'red');
    if (red) return { system: sys, chapter: red };
  }

  for (const sys of systems) {
    const unrated = sys.chapters.find((ch) => (statuses[ch.id] ?? 'unrated') === 'unrated');
    if (unrated) return { system: sys, chapter: unrated };
  }

  for (const sys of systems) {
    const amber = sys.chapters.find((ch) => (statuses[ch.id] ?? 'unrated') === 'amber');
    if (amber) return { system: sys, chapter: amber };
  }

  return systems[0].chapters[0]
    ? { system: systems[0], chapter: systems[0].chapters[0] }
    : null;
}

export function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function filterChapters(
  systems: SyllabusSystem[],
  statuses: Record<string, ConfidenceStatus>,
  opts: {
    query: string;
    systemId: string;
    statusFilter: 'all' | ConfidenceStatus;
  },
): SyllabusSystem[] {
  const q = opts.query.trim().toLowerCase();

  return systems
    .filter((sys) => opts.systemId === 'all' || sys.id === opts.systemId)
    .map((sys) => {
      const chapters = sys.chapters.filter((ch) => {
        const status = statuses[ch.id] ?? 'unrated';
        if (opts.statusFilter !== 'all' && status !== opts.statusFilter) return false;
        if (!q) return true;
        return (
          ch.title.id.toLowerCase().includes(q) ||
          ch.title.en.toLowerCase().includes(q) ||
          ch.highYieldNote.id.toLowerCase().includes(q) ||
          ch.highYieldNote.en.toLowerCase().includes(q) ||
          sys.title.id.toLowerCase().includes(q) ||
          sys.title.en.toLowerCase().includes(q)
        );
      });
      return { ...sys, chapters };
    })
    .filter((sys) => sys.chapters.length > 0);
}

export function filterFlashcards(
  cards: FlashcardItem[],
  masteryMap: Record<string, FlashcardMastery>,
  opts: {
    query: string;
    filter: 'all' | 'review' | 'mastered';
  },
): FlashcardItem[] {
  const q = opts.query.trim().toLowerCase();
  return cards.filter((card) => {
    const status = masteryMap[card.id] ?? 'unseen';
    if (opts.filter === 'review' && status !== 'review') return false;
    if (opts.filter === 'mastered' && status !== 'mastered') return false;
    if (!q) return true;
    return (
      card.title.id.toLowerCase().includes(q) ||
      card.title.en.toLowerCase().includes(q) ||
      card.prompt.id.toLowerCase().includes(q) ||
      card.prompt.en.toLowerCase().includes(q) ||
      card.answer.id.toLowerCase().includes(q) ||
      card.answer.en.toLowerCase().includes(q)
    );
  });
}

export function filterErrorLogs(
  logs: ErrorLogEntry[],
  opts: {
    query: string;
    systemId: string;
    mistakeType: 'all' | MistakeType;
  },
): ErrorLogEntry[] {
  const q = opts.query.trim().toLowerCase();
  return logs.filter((entry) => {
    if (opts.systemId !== 'all' && entry.systemId !== opts.systemId) return false;
    if (opts.mistakeType !== 'all' && entry.mistakeType !== opts.mistakeType) return false;
    if (!q) return true;
    return (
      entry.topic.toLowerCase().includes(q) ||
      entry.takeaway.toLowerCase().includes(q) ||
      entry.sourceNote.toLowerCase().includes(q)
    );
  });
}

export function filterResources(
  items: ResourceItem[],
  category: 'all' | ResourceCategory,
): ResourceItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function hydrateStudyState(rawJson: string | null, now: Date = new Date()): StudyState {
  const fallback = createDefaultState(now);
  if (!rawJson) return fallback;

  try {
    const parsed = JSON.parse(rawJson) as Partial<StudyState>;
    const language: Language = parsed.language === 'en' ? 'en' : 'id';
    const theme: ThemeMode = parsed.theme === 'dark' ? 'dark' : 'light';
    const today = getTodayIsoDate(now);
    const sameDay = parsed.pomodoro?.lastSessionDate === today;

    const customNotes: CustomNote[] = Array.isArray(parsed.customNotes)
      ? parsed.customNotes.filter(
          (n): n is CustomNote => Boolean(n && typeof n.id === 'string' && typeof n.text === 'string' && n.text.trim()),
        )
      : [];

    const tryoutLogs: TryoutScoreEntry[] = Array.isArray(parsed.tryoutLogs)
      ? parsed.tryoutLogs.filter(
          (t): t is TryoutScoreEntry =>
            Boolean(
              t &&
                typeof t.id === 'string' &&
                typeof t.name === 'string' &&
                typeof t.scorePercent === 'number' &&
                t.scorePercent >= 0 &&
                t.scorePercent <= 100,
            ),
        )
      : [];

    return {
      language,
      theme,
      learnerName: typeof parsed.learnerName === 'string' ? parsed.learnerName.slice(0, 60) : '',
      customNotes,
      cbtDate: typeof parsed.cbtDate === 'string' ? parsed.cbtDate : fallback.cbtDate,
      osceDate: typeof parsed.osceDate === 'string' ? parsed.osceDate : fallback.osceDate,
      extraExams: Array.isArray(parsed.extraExams)
        ? parsed.extraExams
            .filter(
              (item): item is ExamCountdownItem =>
                Boolean(
                  item &&
                    typeof item.id === 'string' &&
                    typeof item.label === 'string' &&
                    item.label.trim().length > 0 &&
                    typeof item.date === 'string',
                ),
            )
            .map((item) => ({
              id: item.id,
              label: item.label.trim().slice(0, 60),
              date: item.date,
            }))
        : fallback.extraExams,
      chapterStatuses:
        parsed.chapterStatuses && typeof parsed.chapterStatuses === 'object'
          ? parsed.chapterStatuses
          : fallback.chapterStatuses,
      flashcardStatuses:
        parsed.flashcardStatuses && typeof parsed.flashcardStatuses === 'object'
          ? parsed.flashcardStatuses
          : {},
      flashcardReviews:
        parsed.flashcardReviews && typeof parsed.flashcardReviews === 'object'
          ? (parsed.flashcardReviews as Record<string, SpacedReviewMeta>)
          : {},
      customFlashcards: Array.isArray(parsed.customFlashcards)
        ? (parsed.customFlashcards as FlashcardItem[]).filter(
            (c) => Boolean(c && typeof c.id === 'string' && c.title?.id && c.answer?.id),
          )
        : [],
      osceChecks:
        parsed.osceChecks && typeof parsed.osceChecks === 'object'
          ? parsed.osceChecks
          : {},
      osceWarningBell:
        typeof parsed.osceWarningBell === 'boolean' ? parsed.osceWarningBell : true,
      osceAttempts: Array.isArray(parsed.osceAttempts)
        ? (parsed.osceAttempts as OsceAttempt[]).filter(
            (a) => Boolean(a && typeof a.id === 'string' && typeof a.stationId === 'string'),
          )
        : [],
      tryoutLogs,
      errorLogs: Array.isArray(parsed.errorLogs) ? parsed.errorLogs : fallback.errorLogs,
      customResources: Array.isArray(parsed.customResources)
        ? parsed.customResources.filter((r) => r && isSafeHttpUrl(r.url))
        : [],
      customVideos: Array.isArray(parsed.customVideos)
        ? (parsed.customVideos as StudyVideo[]).filter(
            (v) => Boolean(v && typeof v.id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(v.youtubeId)),
          )
        : [],
      watchedVideoIds:
        parsed.watchedVideoIds && typeof parsed.watchedVideoIds === 'object'
          ? parsed.watchedVideoIds
          : {},
      planner:
        parsed.planner && typeof parsed.planner === 'object'
          ? {
              hoursPerDay: Math.max(0.5, Math.min(12, Number((parsed.planner as PlannerConfig).hoursPerDay) || 4)),
              restDayOfWeek: Math.max(0, Math.min(6, Number((parsed.planner as PlannerConfig).restDayOfWeek) || 0)),
              examWeekChecklist:
                (parsed.planner as PlannerConfig).examWeekChecklist &&
                typeof (parsed.planner as PlannerConfig).examWeekChecklist === 'object'
                  ? (parsed.planner as PlannerConfig).examWeekChecklist
                  : {},
            }
          : fallback.planner,
      lastVisitedSystemId:
        typeof parsed.lastVisitedSystemId === 'string'
          ? parsed.lastVisitedSystemId
          : fallback.lastVisitedSystemId,
      pomodoro: {
        completedSessionsToday: sameDay ? Math.max(0, Number(parsed.pomodoro?.completedSessionsToday) || 0) : 0,
        lastSessionDate: today,
        totalMinutesToday: sameDay ? Math.max(0, Number(parsed.pomodoro?.totalMinutesToday) || 0) : 0,
        dailyLog:
          parsed.pomodoro?.dailyLog && typeof parsed.pomodoro.dailyLog === 'object'
            ? parsed.pomodoro.dailyLog
            : {},
      },
      dailyPlan: hydrateDailyPlanState(parsed.dailyPlan, today),
      streak: (() => {
        const mergedDates = mergePomodoroDailyDates(
          parsed.streak?.activeDates,
          parsed.pomodoro?.dailyLog,
        );
        const storedLongest = Math.max(0, Math.floor(Number(parsed.streak?.longestStreak) || 0));
        const metrics = computeStreakMetrics(mergedDates, today, storedLongest);
        return {
          activeDates: mergedDates,
          longestStreak: metrics.longestStreak,
          lastCelebratedMilestone: Math.max(0, Math.floor(Number(parsed.streak?.lastCelebratedMilestone) || 0)),
          lastCelebratedDate:
            typeof parsed.streak?.lastCelebratedDate === 'string'
              ? parsed.streak.lastCelebratedDate
              : '',
        };
      })(),
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
  } catch {
    return fallback;
  }
}

export function validateBackupJson(rawJson: string): StudyState | null {
  try {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    if (!('chapterStatuses' in parsed) && !('errorLogs' in parsed) && !('language' in parsed)) {
      return null;
    }
    return hydrateStudyState(rawJson);
  } catch {
    return null;
  }
}

export function loadStudyState(): StudyState {
  try {
    return hydrateStudyState(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return createDefaultState();
  }
}

export function saveStudyState(state: StudyState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function formatReadableDate(isoDate: string, lang: Language): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(dt);
}

export function getGreetingKey(hour: number): 'greetingMorning' | 'greetingAfternoon' | 'greetingEvening' {
  if (hour < 11) return 'greetingMorning';
  if (hour < 18) return 'greetingAfternoon';
  return 'greetingEvening';
}
