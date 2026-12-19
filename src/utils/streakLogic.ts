export const STREAK_MILESTONES = [1, 3, 7, 14, 21, 30, 60, 100] as const;

export interface StreakState {
  activeDates: string[];
  longestStreak: number;
  lastCelebratedMilestone: number;
  lastCelebratedDate: string;
}

export interface StreakDayEntry {
  date: string;
  dayOfWeek: number; // 0 = Sun ... 6 = Sat
  active: boolean;
  isToday: boolean;
}

export interface StreakMetrics {
  currentStreak: number;
  longestStreak: number;
  studiedToday: boolean;
  streakAtRisk: boolean; // true when yesterday was active but today is not yet
  totalActiveDays: number;
  nextMilestone: number;
  prevMilestone: number;
  progressPercent: number;
  activeMilestone: number | null;
  achievedMilestones: number[];
  last7Days: StreakDayEntry[];
}

export interface RecordStudyResult {
  nextStreak: StreakState;
  isFirstToday: boolean;
  hitMilestone: number | null;
  currentStreak: number;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_STORED_DATES = 180;

export function isValidIsoDate(dateStr: string): boolean {
  if (!ISO_DATE_RE.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

function shiftIsoDate(isoDate: string, deltaDays: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function getDayOfWeek(isoDate: string): number {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d).getDay();
}

export function normalizeActiveDates(dates: unknown): string[] {
  if (!Array.isArray(dates)) return [];
  const unique = new Set<string>();
  for (const item of dates) {
    if (typeof item === 'string' && isValidIsoDate(item)) {
      unique.add(item);
    }
  }
  const sorted = Array.from(unique).sort((a, b) => a.localeCompare(b));
  return sorted.slice(-MAX_STORED_DATES);
}

export function createDefaultStreakState(): StreakState {
  return {
    activeDates: [],
    longestStreak: 0,
    lastCelebratedMilestone: 0,
    lastCelebratedDate: '',
  };
}

export function computeHistoricalLongest(sortedDates: string[]): number {
  if (sortedDates.length === 0) return 0;
  let longest = 1;
  let run = 1;
  for (let i = 1; i < sortedDates.length; i += 1) {
    if (sortedDates[i] === shiftIsoDate(sortedDates[i - 1], 1)) {
      run += 1;
      if (run > longest) longest = run;
    } else if (sortedDates[i] !== sortedDates[i - 1]) {
      run = 1;
    }
  }
  return longest;
}

export function computeStreakMetrics(
  rawDates: string[],
  todayIso: string,
  storedLongest = 0,
): StreakMetrics {
  const sorted = normalizeActiveDates(rawDates);
  const dateSet = new Set(sorted);
  const safeToday = isValidIsoDate(todayIso) ? todayIso : sorted[sorted.length - 1] ?? '2026-01-01';
  const yesterdayIso = shiftIsoDate(safeToday, -1);

  const studiedToday = dateSet.has(safeToday);
  const studiedYesterday = dateSet.has(yesterdayIso);

  let currentStreak = 0;
  if (studiedToday || studiedYesterday) {
    let cursor = studiedToday ? safeToday : yesterdayIso;
    while (dateSet.has(cursor)) {
      currentStreak += 1;
      cursor = shiftIsoDate(cursor, -1);
    }
  }

  const historicalLongest = computeHistoricalLongest(sorted);
  const longestStreak = Math.max(0, Math.floor(storedLongest) || 0, historicalLongest, currentStreak);

  let nextMilestone: number = STREAK_MILESTONES[STREAK_MILESTONES.length - 1];
  let prevMilestone = 0;
  for (const m of STREAK_MILESTONES) {
    if (currentStreak < m) {
      nextMilestone = m;
      break;
    }
    prevMilestone = m;
  }

  const progressPercent =
    currentStreak >= STREAK_MILESTONES[STREAK_MILESTONES.length - 1]
      ? 100
      : Math.max(
          0,
          Math.min(
            100,
            Math.round(((currentStreak - prevMilestone) / Math.max(1, nextMilestone - prevMilestone)) * 100),
          ),
        );

  const achievedMilestones = STREAK_MILESTONES.filter((m) => longestStreak >= m);
  const reachedCurrent = STREAK_MILESTONES.filter((m) => currentStreak >= m);
  const activeMilestone = reachedCurrent.length > 0 ? reachedCurrent[reachedCurrent.length - 1] : null;

  const last7Days: StreakDayEntry[] = [];
  for (let offset = -6; offset <= 0; offset += 1) {
    const dt = shiftIsoDate(safeToday, offset);
    last7Days.push({
      date: dt,
      dayOfWeek: getDayOfWeek(dt),
      active: dateSet.has(dt),
      isToday: offset === 0,
    });
  }

  return {
    currentStreak,
    longestStreak,
    studiedToday,
    streakAtRisk: !studiedToday && studiedYesterday,
    totalActiveDays: sorted.length,
    nextMilestone,
    prevMilestone,
    progressPercent,
    activeMilestone,
    achievedMilestones,
    last7Days,
  };
}

export function recordStudyDate(streak: StreakState, todayIso: string): RecordStudyResult {
  if (!isValidIsoDate(todayIso)) {
    const metrics = computeStreakMetrics(streak.activeDates, todayIso, streak.longestStreak);
    return {
      nextStreak: streak,
      isFirstToday: false,
      hitMilestone: null,
      currentStreak: metrics.currentStreak,
    };
  }

  const existing = normalizeActiveDates(streak.activeDates);
  const isFirstToday = !existing.includes(todayIso);
  const updatedDates = isFirstToday ? normalizeActiveDates([...existing, todayIso]) : existing;
  const metrics = computeStreakMetrics(updatedDates, todayIso, streak.longestStreak);

  let hitMilestone: number | null = null;
  if (isFirstToday) {
    const matched = STREAK_MILESTONES.find((m) => m === metrics.currentStreak);
    if (matched && matched > streak.lastCelebratedMilestone) {
      hitMilestone = matched;
    } else if (metrics.currentStreak === 1 && streak.lastCelebratedDate !== todayIso) {
      hitMilestone = 1;
    }
  }

  return {
    nextStreak: {
      activeDates: updatedDates,
      longestStreak: metrics.longestStreak,
      lastCelebratedMilestone:
        hitMilestone !== null && hitMilestone > streak.lastCelebratedMilestone
          ? hitMilestone
          : streak.lastCelebratedMilestone,
      lastCelebratedDate: isFirstToday ? todayIso : streak.lastCelebratedDate,
    },
    isFirstToday,
    hitMilestone,
    currentStreak: metrics.currentStreak,
  };
}

export function mergePomodoroDailyDates(
  existingDates: unknown,
  dailyLog?: Record<string, number>,
): string[] {
  const combined: string[] = Array.isArray(existingDates)
    ? existingDates.filter((d): d is string => typeof d === 'string')
    : [];
  if (dailyLog && typeof dailyLog === 'object') {
    for (const [dateStr, minutes] of Object.entries(dailyLog)) {
      if (Number(minutes) > 0 && isValidIsoDate(dateStr)) {
        combined.push(dateStr);
      }
    }
  }
  return normalizeActiveDates(combined);
}
