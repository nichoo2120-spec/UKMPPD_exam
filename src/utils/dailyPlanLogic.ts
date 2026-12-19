import type {
  ConfidenceStatus,
  DailyPlanState,
  SyllabusChapter,
  SyllabusSystem,
} from '../types/study';
import { computeProgressStats } from './studyLogic';

export interface DailyPlanCandidate {
  chapter: SyllabusChapter;
  system: SyllabusSystem;
  status: ConfidenceStatus;
  systemReadiness: number;
  reasonTag: 'red' | 'weak_system' | 'unrated' | 'review';
}

export function createDefaultDailyPlanState(todayIso: string): DailyPlanState {
  return {
    date: todayIso,
    topicIds: [],
    completedIds: {},
    rotationOffset: 0,
  };
}

export function hydrateDailyPlanState(
  raw: Partial<DailyPlanState> | undefined,
  todayIso: string,
): DailyPlanState {
  if (!raw || typeof raw !== 'object' || raw.date !== todayIso) {
    return createDefaultDailyPlanState(todayIso);
  }
  const topicIds = Array.isArray(raw.topicIds)
    ? raw.topicIds.filter((id): id is string => typeof id === 'string')
    : [];
  const completedIds: Record<string, boolean> = {};
  if (raw.completedIds && typeof raw.completedIds === 'object') {
    for (const [key, val] of Object.entries(raw.completedIds)) {
      if (val === true) completedIds[key] = true;
    }
  }
  const rotationOffset = Math.max(0, Math.floor(Number(raw.rotationOffset) || 0));
  return {
    date: todayIso,
    topicIds,
    completedIds,
    rotationOffset,
  };
}

/**
 * Determine how many daily topics to suggest based on CBT countdown urgency.
 * Closer to CBT => 3 focused topics; calmer runway (>60 days) => 2 topics.
 */
export function getRecommendedPlanCount(cbtDaysLeft: number | null): number {
  if (cbtDaysLeft !== null && cbtDaysLeft >= 0 && cbtDaysLeft <= 60) {
    return 3;
  }
  return 2;
}

/**
 * Rank all syllabus chapters to prioritize:
 * 1) Chapters marked 'red' ("Baca Ulang") — sorted by weakest parent system first
 * 2) Chapters inside the weakest SKDI systems that are 'unrated' or 'amber'
 * 3) Remaining 'unrated' chapters
 * 4) Remaining 'amber' chapters
 * 5) 'green' chapters (maintenance) only if everything else is exhausted
 */
export function rankDailyPlanCandidates(
  systems: SyllabusSystem[],
  chapterStatuses: Record<string, ConfidenceStatus>,
): DailyPlanCandidate[] {
  const sysReadinessMap = new Map<string, number>();
  for (const sys of systems) {
    const st = computeProgressStats(sys.chapters, chapterStatuses);
    sysReadinessMap.set(sys.id, st.readinessPercent);
  }

  const all: DailyPlanCandidate[] = [];
  for (const sys of systems) {
    const readiness = sysReadinessMap.get(sys.id) ?? 0;
    for (const ch of sys.chapters) {
      const status: ConfidenceStatus = chapterStatuses[ch.id] ?? 'unrated';
      let reasonTag: DailyPlanCandidate['reasonTag'] = 'review';
      if (status === 'red') reasonTag = 'red';
      else if (readiness <= 45 && status !== 'green') reasonTag = 'weak_system';
      else if (status === 'unrated') reasonTag = 'unrated';
      else reasonTag = 'review';

      all.push({
        chapter: ch,
        system: sys,
        status,
        systemReadiness: readiness,
        reasonTag,
      });
    }
  }

  const priorityRank = (item: DailyPlanCandidate): number => {
    if (item.status === 'red') return 0;
    if (item.status === 'amber' && item.systemReadiness < 50) return 1;
    if (item.status === 'unrated' && item.systemReadiness < 50) return 2;
    if (item.status === 'unrated') return 3;
    if (item.status === 'amber') return 4;
    return 5;
  };

  all.sort((a, b) => {
    const rankDiff = priorityRank(a) - priorityRank(b);
    if (rankDiff !== 0) return rankDiff;
    if (a.systemReadiness !== b.systemReadiness) {
      return a.systemReadiness - b.systemReadiness;
    }
    const skdiA = a.chapter.skdiLevel === '4A' ? 0 : 1;
    const skdiB = b.chapter.skdiLevel === '4A' ? 0 : 1;
    if (skdiA !== skdiB) return skdiA - skdiB;
    return a.system.number - b.system.number;
  });

  return all;
}

/**
 * Pick 2-3 daily plan items using rotationOffset so "Ganti rekomendasi"
 * cycles deterministically through alternative topics without repeating
 * the exact same set immediately.
 */
export function pickDailyPlanTopics(
  systems: SyllabusSystem[],
  chapterStatuses: Record<string, ConfidenceStatus>,
  cbtDaysLeft: number | null,
  rotationOffset = 0,
): DailyPlanCandidate[] {
  const ranked = rankDailyPlanCandidates(systems, chapterStatuses);
  if (ranked.length === 0) return [];

  const desiredCount = Math.min(getRecommendedPlanCount(cbtDaysLeft), ranked.length);
  // Build a pool that prefers distinct systems first so today's plan feels balanced
  const poolSize = Math.min(ranked.length, Math.max(desiredCount * 4, 12));
  const pool = ranked.slice(0, poolSize);

  const safeOffset = Math.max(0, Math.floor(rotationOffset));
  const startIdx = (safeOffset * desiredCount) % pool.length;

  const picked: DailyPlanCandidate[] = [];
  const usedSystems = new Set<string>();
  const usedIds = new Set<string>();

  // Pass 1: try to keep topics across distinct systems
  for (let i = 0; i < pool.length && picked.length < desiredCount; i += 1) {
    const cand = pool[(startIdx + i) % pool.length];
    if (!usedIds.has(cand.chapter.id) && !usedSystems.has(cand.system.id)) {
      picked.push(cand);
      usedIds.add(cand.chapter.id);
      usedSystems.add(cand.system.id);
    }
  }

  // Pass 2: fill remaining slots if fewer distinct systems exist
  for (let i = 0; i < pool.length && picked.length < desiredCount; i += 1) {
    const cand = pool[(startIdx + i) % pool.length];
    if (!usedIds.has(cand.chapter.id)) {
      picked.push(cand);
      usedIds.add(cand.chapter.id);
    }
  }

  return picked;
}

export function resolveDailyPlanCandidates(
  systems: SyllabusSystem[],
  chapterStatuses: Record<string, ConfidenceStatus>,
  dailyPlan: DailyPlanState | undefined,
  cbtDaysLeft: number | null,
): DailyPlanCandidate[] {
  const fallback = pickDailyPlanTopics(
    systems,
    chapterStatuses,
    cbtDaysLeft,
    dailyPlan?.rotationOffset ?? 0,
  );
  if (!dailyPlan || dailyPlan.topicIds.length === 0) {
    return fallback;
  }

  const map = new Map<string, DailyPlanCandidate>();
  for (const cand of rankDailyPlanCandidates(systems, chapterStatuses)) {
    map.set(cand.chapter.id, cand);
  }

  const resolved: DailyPlanCandidate[] = [];
  for (const id of dailyPlan.topicIds) {
    const match = map.get(id);
    if (match) resolved.push(match);
  }

  return resolved.length > 0 ? resolved : fallback;
}
