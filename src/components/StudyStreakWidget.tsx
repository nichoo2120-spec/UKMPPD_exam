import { useEffect, useRef, useState } from 'react';
import { Award, Check, Flame, PartyPopper, Sparkles } from 'lucide-react';
import type { Language, StreakState } from '../types/study';
import {
  STREAK_MILESTONES,
  computeStreakMetrics,
  createDefaultStreakState,
} from '../utils/streakLogic';
import { getTodayIsoDate } from '../utils/studyLogic';
import { ConfettiBurst } from './ConfettiBurst';

interface StudyStreakWidgetProps {
  lang: Language;
  streak?: StreakState;
  pendingCelebrationKey: number;
  pendingCelebrationMilestone: number | null;
  onCheckInToday: () => { currentStreak: number; hitMilestone: number | null; isFirstToday: boolean };
  onClearPendingCelebration: () => void;
}

const WEEKDAY_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const WEEKDAY_SHORT_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const COPY = {
  id: {
    eyebrow: 'Konsistensi Harian',
    title: 'Streak Belajar',
    dayUnit: 'hari berturut-turut',
    daySingular: 'hari berturut-turut',
    bestLabel: 'Rekor terbaik',
    nextLabel: 'Target',
    activeDaysLabel: 'Total hari aktif',
    checkInCta: 'Tandai Belajar Hari Ini',
    checkedInBadge: 'Tercatat hari ini',
    celebrateCta: 'Rayakan!',
    keepAliveHint: 'Yuk tandai belajar hari ini supaya streak kemarin tetap lanjut!',
    emptyHint: 'Mulai hari ke-1 hari ini — satu langkah kecil tetap berarti.',
    milestoneToast: (days: number) =>
      days === 1
        ? 'Langkah pertama luar biasa! Hari ke-1 tercatat, teruskan semangatmu.'
        : `Selamat! Kamu mencapai streak ${days} hari berturut-turut!`,
    dailyToast: (days: number) =>
      `Mantap! Hari ke-${days} tercatat. Konsistensi kecil mengalahkan belajar mendadak.`,
    replayToast: (days: number) =>
      days > 0
        ? `Yeay! Tetap jaga streak ${days} harimu hari ini ya.`
        : 'Semangat mulai hari ke-1! Klik "Tandai Belajar Hari Ini" kapan pun siap.',
    milestoneLabel: (m: number) => `${m}h`,
    daysSuffix: 'hr',
  },
  en: {
    eyebrow: 'Daily Consistency',
    title: 'Study Streak',
    dayUnit: 'days in a row',
    daySingular: 'day in a row',
    bestLabel: 'Best streak',
    nextLabel: 'Next goal',
    activeDaysLabel: 'Total active days',
    checkInCta: 'Check In Today',
    checkedInBadge: 'Logged today',
    celebrateCta: 'Celebrate!',
    keepAliveHint: "Check in today to keep yesterday's streak alive!",
    emptyHint: 'Start Day 1 today — even one focused block counts.',
    milestoneToast: (days: number) =>
      days === 1
        ? 'Great first step! Day 1 is logged — keep this calm momentum going.'
        : `Amazing! You reached a ${days}-day study streak!`,
    dailyToast: (days: number) =>
      `Nice work! Day ${days} logged. Steady habits beat last-minute cramming.`,
    replayToast: (days: number) =>
      days > 0
        ? `Cheers to your ${days}-day streak! Keep showing up gently.`
        : 'Ready for Day 1? Tap "Check In Today" whenever you study.',
    milestoneLabel: (m: number) => `${m}d`,
    daysSuffix: 'd',
  },
} as const;

export function StudyStreakWidget({
  lang,
  streak,
  pendingCelebrationKey,
  pendingCelebrationMilestone,
  onCheckInToday,
  onClearPendingCelebration,
}: StudyStreakWidgetProps) {
  const c = COPY[lang];
  const dayNames = lang === 'id' ? WEEKDAY_SHORT_ID : WEEKDAY_SHORT_EN;
  const effectiveStreak = streak ?? createDefaultStreakState();
  const todayIso = getTodayIsoDate();
  const metrics = computeStreakMetrics(
    effectiveStreak.activeDates,
    todayIso,
    effectiveStreak.longestStreak,
  );

  const [burstKey, setBurstKey] = useState(0);
  const [burstOrigin, setBurstOrigin] = useState<{ x: number; y: number } | null>(null);
  const [celebrationMsg, setCelebrationMsg] = useState<string | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setCelebrationMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCelebrationMsg(null);
      toastTimerRef.current = null;
    }, 5200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Celebrate automatically when a study action on another tab recorded today's first session or a milestone
  useEffect(() => {
    if (pendingCelebrationKey <= 0) return;
    const rect = buttonRef.current?.getBoundingClientRect();
    setBurstOrigin(
      rect
        ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        : null,
    );
    setBurstKey((prev) => prev + 1);
    const msg =
      pendingCelebrationMilestone !== null
        ? c.milestoneToast(pendingCelebrationMilestone)
        : c.dailyToast(metrics.currentStreak || 1);
    showToast(msg);
    onClearPendingCelebration();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingCelebrationKey]);

  const fireFromElement = (el: HTMLElement | null) => {
    const rect = el?.getBoundingClientRect();
    setBurstOrigin(
      rect
        ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        : null,
    );
    setBurstKey((prev) => prev + 1);
  };

  const handleCheckInClick = () => {
    const result = onCheckInToday();
    fireFromElement(buttonRef.current);
    if (result.hitMilestone !== null) {
      showToast(c.milestoneToast(result.hitMilestone));
    } else if (result.isFirstToday) {
      showToast(c.dailyToast(result.currentStreak));
    } else {
      showToast(c.replayToast(result.currentStreak));
    }
  };

  const handleReplayCelebrate = () => {
    fireFromElement(buttonRef.current);
    showToast(c.replayToast(metrics.currentStreak));
  };

  const milestoneChips = STREAK_MILESTONES.slice(0, 5); // 1, 3, 7, 14, 21

  return (
    <>
      <ConfettiBurst triggerKey={burstKey} origin={burstOrigin} />

      <section
        data-testid="study-streak-widget"
        aria-label={c.title}
        className="bg-surface border border-border-hairline rounded-xl p-6 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Streak Counter Core */}
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                metrics.currentStreak > 0
                  ? 'bg-status-amber-soft text-status-amber border border-status-amber/25'
                  : 'bg-surface-muted text-ink-muted border border-border-hairline'
              }`}
              aria-hidden="true"
            >
              <Flame className={`w-7 h-7 ${metrics.currentStreak > 0 ? 'fill-current/20' : ''}`} />
            </div>

            <div className="min-w-0 space-y-1">
              <p className="text-xs font-semibold text-teal-primary">{c.eyebrow}</p>
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span
                  data-testid="streak-count"
                  className="font-mono text-3xl sm:text-4xl font-semibold text-ink tabular-nums leading-none"
                >
                  {metrics.currentStreak}
                </span>
                <span className="text-sm text-ink-secondary font-medium">
                  {metrics.currentStreak === 1 ? c.daySingular : c.dayUnit}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-status-amber" aria-hidden="true" />
                  <span>
                    {c.bestLabel}: <strong className="font-mono text-ink">{metrics.longestStreak}</strong> {c.daysSuffix}
                  </span>
                </span>
                <span>
                  {c.activeDaysLabel}: <strong className="font-mono text-ink">{metrics.totalActiveDays}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* 7-Day Consistency Strip */}
          <div className="flex flex-col gap-2 shrink-0">
            <div className="flex items-center justify-between gap-2 text-[11px] text-ink-muted">
              <span>{lang === 'id' ? '7 hari terakhir' : 'Last 7 days'}</span>
              <span className="font-mono tabular-nums">
                {metrics.last7Days.filter((d) => d.active).length}/7
              </span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {metrics.last7Days.map((day) => (
                <div key={day.date} className="flex flex-col items-center gap-1">
                  <div
                    title={day.date}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-colors ${
                      day.active
                        ? 'bg-teal-primary text-white'
                        : day.isToday
                          ? 'border border-dashed border-teal-primary/60 bg-teal-soft/50 text-teal-primary'
                          : 'bg-surface-muted text-ink-muted'
                    }`}
                  >
                    {day.active ? (
                      <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40" />
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-medium ${
                      day.isToday ? 'text-teal-primary font-semibold' : 'text-ink-muted'
                    }`}
                  >
                    {dayNames[day.dayOfWeek]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Check-in / Celebrate CTA */}
          <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
            {metrics.studiedToday ? (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-status-green-soft text-status-green px-3 py-2 text-xs font-semibold">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{c.checkedInBadge}</span>
                </span>
                <button
                  ref={buttonRef}
                  type="button"
                  data-testid="celebrate-button"
                  onClick={handleReplayCelebrate}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-status-amber/40 bg-status-amber-soft hover:border-status-amber text-status-amber px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <PartyPopper className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{c.celebrateCta}</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  ref={buttonRef}
                  type="button"
                  data-testid="streak-checkin-button"
                  onClick={handleCheckInClick}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-primary hover:bg-teal-hover text-white px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{c.checkInCta}</span>
                </button>
              </div>
            )}
            {!metrics.studiedToday && (
              <p className="text-[11px] text-ink-muted max-w-[260px] lg:text-right">
                {metrics.streakAtRisk ? c.keepAliveHint : c.emptyHint}
              </p>
            )}
          </div>
        </div>

        {/* Milestone Progress Bar */}
        <div className="pt-4 border-t border-border-hairline space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-ink-secondary font-medium tabular-nums">
              {c.nextLabel}: <strong className="text-ink font-mono">{metrics.nextMilestone} {c.daysSuffix}</strong>
              {' '}({metrics.progressPercent}%)
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {milestoneChips.map((m) => {
                const earned = metrics.longestStreak >= m;
                return (
                  <span
                    key={m}
                    className={`rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold tabular-nums border ${
                      earned
                        ? 'bg-status-amber-soft border-status-amber/30 text-status-amber'
                        : 'bg-canvas border-border-hairline text-ink-muted'
                    }`}
                  >
                    {c.milestoneLabel(m)}
                  </span>
                );
              })}
            </div>
          </div>
          <div className="h-2 w-full rounded-full bg-surface-muted overflow-hidden" aria-hidden="true">
            <div
              className="h-full rounded-full bg-teal-primary transition-all duration-500"
              style={{ width: `${metrics.progressPercent}%` }}
            />
          </div>
        </div>

        {/* Subtle Celebration Feedback Banner */}
        {celebrationMsg && (
          <div
            role="status"
            data-testid="streak-celebration-banner"
            className="flex items-center gap-2.5 rounded-lg border border-status-amber/35 bg-status-amber-soft px-4 py-2.5 text-xs sm:text-sm font-medium text-ink"
          >
            <PartyPopper className="w-4 h-4 text-status-amber shrink-0" aria-hidden="true" />
            <span>{celebrationMsg}</span>
          </div>
        )}
      </section>
    </>
  );
}
