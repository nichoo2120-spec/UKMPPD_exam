import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type {
  ConfidenceStatus,
  CustomNote,
  DailyPlanState,
  EncouragementQuote,
  ErrorLogEntry,
  ExamCountdownItem,
  FlashcardMastery,
  Language,
  PomodoroState,
  StreakState,
  TabId,
  TryoutScoreEntry,
} from '../types/study';
import { StudyStreakWidget } from './StudyStreakWidget';
import { StudyComfortCard, type StudyPreset } from './StudyComfortCard';
import { TodayPlanCard } from './TodayPlanCard';
import type { TranslationDict } from '../data/translations';
import { ALL_CHAPTERS, SYLLABUS_SYSTEMS } from '../data/syllabus';
import { ENCOURAGEMENT_QUOTES } from '../data/seedData';
import { HIGH_YIELD_FLASHCARDS } from '../data/flashcards';
import {
  calculateCountdown,
  computeProgressStats,
  computeTryoutStats,
  findQuickResumeTarget,
  formatReadableDate,
  getGreetingKey,
} from '../utils/studyLogic';

interface DashboardViewProps {
  lang: Language;
  t: TranslationDict;
  learnerName: string;
  customNotes: CustomNote[];
  cbtDate: string;
  osceDate: string;
  extraExams?: ExamCountdownItem[];
  chapterStatuses: Record<string, ConfidenceStatus>;
  flashcardStatuses: Record<string, FlashcardMastery>;
  tryoutLogs: TryoutScoreEntry[];
  errorLogs: ErrorLogEntry[];
  pomodoro: PomodoroState;
  dailyPlan?: DailyPlanState;
  streak?: StreakState;
  pendingCelebrationKey: number;
  pendingCelebrationMilestone: number | null;
  onStartComfort: (preset: StudyPreset) => void;
  onToggleDailyPlanItem: (chapterId: string, activeTopicIds: string[]) => void;
  onShuffleDailyPlan: (currentTopicIds: string[]) => void;
  onCheckInToday: () => { currentStreak: number; hitMilestone: number | null; isFirstToday: boolean };
  onClearPendingCelebration: () => void;
  onUpdateDates: (cbt: string, osce: string) => void;
  onUpdateExtraExams: (exams: ExamCountdownItem[]) => void;
  onNavigateTab: (tab: TabId, systemId?: string) => void;
}

export function DashboardView({
  lang,
  t,
  learnerName,
  customNotes,
  cbtDate,
  osceDate,
  extraExams = [],
  chapterStatuses,
  flashcardStatuses,
  tryoutLogs,
  errorLogs,
  pomodoro,
  dailyPlan,
  streak,
  pendingCelebrationKey,
  pendingCelebrationMilestone,
  onStartComfort,
  onToggleDailyPlanItem,
  onShuffleDailyPlan,
  onCheckInToday,
  onClearPendingCelebration,
  onUpdateDates,
  onUpdateExtraExams,
  onNavigateTab,
}: DashboardViewProps) {
  const [editingDates, setEditingDates] = useState(false);
  const [newExamLabel, setNewExamLabel] = useState('');
  const [newExamDate, setNewExamDate] = useState('');
  const [quoteIdx, setQuoteIdx] = useState(0);

  const stats = computeProgressStats(ALL_CHAPTERS, chapterStatuses);
  const tryoutStats = computeTryoutStats(tryoutLogs);
  const flashcardsMastered = HIGH_YIELD_FLASHCARDS.filter(
    (c) => flashcardStatuses[c.id] === 'mastered',
  ).length;
  const resumeTarget = findQuickResumeTarget(SYLLABUS_SYSTEMS, chapterStatuses);
  const cbtCountdown = calculateCountdown(cbtDate);
  const osceCountdown = calculateCountdown(osceDate);

  const combinedQuotes: EncouragementQuote[] = [
    ...customNotes.map((note) => ({
      id: note.id,
      text: { id: note.text, en: note.text },
      subtext: {
        id: note.author ? `${t.customNoteBy} ${note.author}` : '',
        en: note.author ? `${t.customNoteBy} ${note.author}` : '',
      },
      isCustom: true,
    })),
    ...ENCOURAGEMENT_QUOTES,
  ];
  const quote = combinedQuotes[quoteIdx % combinedQuotes.length];
  const baseGreeting = t[getGreetingKey(new Date().getHours())];
  const greeting = learnerName.trim() ? `${baseGreeting}, ${learnerName.trim()}` : baseGreeting;

  const ringRadius = 56;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - stats.readinessPercent / 100);

  const formatCountdownValue = (result: ReturnType<typeof calculateCountdown>) => {
    if (!result.valid) return { value: '—', unit: t.dateNotSet };
    if (result.daysDiff > 0) return { value: String(result.daysDiff), unit: t.daysLeft };
    if (result.daysDiff === 0) return { value: '0', unit: t.todayLabel };
    return { value: String(Math.abs(result.daysDiff)), unit: t.daysAgo };
  };

  const cbtDisplay = formatCountdownValue(cbtCountdown);
  const osceDisplay = formatCountdownValue(osceCountdown);

  const sortedExtraExams = [...extraExams].sort((a, b) => a.date.localeCompare(b.date));

  const getExamDisplayLabel = (exam: ExamCountdownItem) =>
    exam.id === 'exam-may' && exam.label === 'Ujian Mei' ? t.defaultMayExamLabel : exam.label;

  const handleAddExtraExam = () => {
    const trimmed = newExamLabel.trim();
    if (!trimmed || !newExamDate) return;
    onUpdateExtraExams([
      ...extraExams,
      {
        id: `exam-${Date.now()}`,
        label: trimmed.slice(0, 60),
        date: newExamDate,
      },
    ]);
    setNewExamLabel('');
    setNewExamDate('');
  };

  const handleUpdateExtraExam = (id: string, patch: Partial<ExamCountdownItem>) => {
    onUpdateExtraExams(extraExams.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const handleRemoveExtraExam = (id: string) => {
    onUpdateExtraExams(extraExams.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Editorial Hero Greeting + Single Primary CTA */}
      <section className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between border-b border-border-hairline pb-8">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-sm font-medium text-teal-primary">{greeting}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink leading-[1.15]">
            {t.dashboardHeading}
          </h1>
          <p className="text-[15px] leading-relaxed text-ink-secondary max-w-xl">
            {t.dashboardLead}
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateTab('syllabus', resumeTarget?.system.id)}
            className="inline-flex items-center gap-2.5 rounded-lg bg-teal-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-hover whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.quickResume}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          {resumeTarget && (
            <p className="text-xs text-ink-muted max-w-[260px] truncate lg:text-right">
              {t.quickResumePrefix}: {resumeTarget.chapter.title[lang]}
            </p>
          )}
        </div>
      </section>

      <StudyComfortCard tryoutLogs={tryoutLogs} errorLogs={errorLogs} onStart={onStartComfort} onNavigate={onNavigateTab} />

      {/* Auto Daily Plan (Rencana Hari Ini) */}
      <TodayPlanCard
        lang={lang}
        cbtDate={cbtDate}
        chapterStatuses={chapterStatuses}
        dailyPlan={dailyPlan}
        onToggleItem={onToggleDailyPlanItem}
        onShufflePlan={onShuffleDailyPlan}
        onNavigateTab={onNavigateTab}
      />

      {/* Primary Row: Overall Progress Ring + Exam Countdowns */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Progress Ring Card */}
        <div className="lg:col-span-5 bg-surface border border-border-hairline rounded-xl p-6 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-medium text-ink">
                {t.overallProgress}
              </h2>
              <p className="text-xs text-ink-muted mt-1 tabular-nums">
                {stats.reviewed} / {stats.total} {t.chaptersReviewed}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('syllabus')}
              className="text-xs font-semibold text-teal-primary hover:text-teal-hover whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.openSyllabus}
            </button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-6">
            <div className="relative w-44 h-44 shrink-0">
              <svg
                viewBox="0 0 132 132"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label={`${t.overallProgress}: ${stats.readinessPercent}%`}
              >
                <circle
                  cx="66"
                  cy="66"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--color-surface-muted)"
                  strokeWidth="10"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--color-teal-primary)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-3xl font-semibold text-ink tabular-nums" data-testid="readiness-percent">
                  {stats.readinessPercent}%
                </span>
              </div>
            </div>

            <dl className="w-full space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-2 text-status-green font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.statusGreen}</span>
                </dt>
                <dd className="font-mono font-semibold text-ink tabular-nums" data-testid="stat-green">
                  {stats.green}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-2 text-status-amber font-medium">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.statusAmber}</span>
                </dt>
                <dd className="font-mono font-semibold text-ink tabular-nums" data-testid="stat-amber">
                  {stats.amber}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-2 text-status-red font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.statusRed}</span>
                </dt>
                <dd className="font-mono font-semibold text-ink tabular-nums" data-testid="stat-red">
                  {stats.red}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-border-hairline">
                <dt className="inline-flex items-center gap-2 text-ink-muted">
                  <Circle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.statusUnrated}</span>
                </dt>
                <dd className="font-mono text-ink-muted tabular-nums">
                  {stats.unrated}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Countdown Card */}
        <div className="lg:col-span-7 bg-surface border border-border-hairline rounded-xl p-6 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <Calendar className="w-4 h-4 text-teal-primary shrink-0" aria-hidden="true" />
              <h2 className="font-display text-lg sm:text-xl font-medium text-ink leading-tight">
                {t.countdownTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setEditingDates((prev) => !prev)}
              className="rounded-md border border-border-hairline px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {editingDates ? t.doneEditing : t.editDates}
            </button>
          </div>

          <p className="text-xs text-ink-muted">{lang === 'id' ? 'Tanggal target pribadi (bukan jadwal resmi). Perbarui setelah pengumuman panitia atau kampus.' : 'Personal target dates (not official exam dates). Update after the official announcement.'} <a href="https://manajemenpdpd.kemdiktisaintek.go.id/" className="text-teal-primary underline" target="_blank" rel="noopener noreferrer">{lang === 'id' ? 'Portal resmi' : 'Official portal'}</a></p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="pt-2 border-t border-border-hairline space-y-2">
              <p className="text-xs font-semibold text-ink-muted">{t.cbtLabel}</p>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-4xl font-semibold text-ink tabular-nums" data-testid="cbt-days">
                  {cbtDisplay.value}
                </span>
                <span className="text-sm text-ink-secondary">{cbtDisplay.unit}</span>
              </div>
              {editingDates ? (
                <label className="block pt-1">
                  <span className="sr-only">{t.cbtLabel}</span>
                  <input
                    type="date"
                    value={cbtDate}
                    onChange={(e) => onUpdateDates(e.target.value, osceDate)}
                    className="w-full rounded-md border border-border-strong bg-canvas px-3 py-2 text-sm text-ink"
                  />
                </label>
              ) : (
                <p className="text-xs text-ink-muted tabular-nums">
                  {formatReadableDate(cbtDate, lang) || t.dateNotSet}
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-border-hairline space-y-2">
              <p className="text-xs font-semibold text-ink-muted">{t.osceLabel}</p>
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-4xl font-semibold text-ink tabular-nums" data-testid="osce-days">
                  {osceDisplay.value}
                </span>
                <span className="text-sm text-ink-secondary">{osceDisplay.unit}</span>
              </div>
              {editingDates ? (
                <label className="block pt-1">
                  <span className="sr-only">{t.osceLabel}</span>
                  <input
                    type="date"
                    value={osceDate}
                    onChange={(e) => onUpdateDates(cbtDate, e.target.value)}
                    className="w-full rounded-md border border-border-strong bg-canvas px-3 py-2 text-sm text-ink"
                  />
                </label>
              ) : (
                <p className="text-xs text-ink-muted tabular-nums">
                  {formatReadableDate(osceDate, lang) || t.dateNotSet}
                </p>
              )}
            </div>
          </div>

          {/* Upcoming Exams (May & additional user-added exam countdowns) */}
          <div className="pt-4 border-t border-border-hairline space-y-3" data-testid="upcoming-exams-section">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold text-ink-muted">{t.nextExamsLabel}</p>
              {!editingDates && (
                <button
                  type="button"
                  data-testid="add-exam-shortcut-btn"
                  onClick={() => setEditingDates(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-primary hover:text-teal-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.addExamLabel}</span>
                </button>
              )}
            </div>

            {sortedExtraExams.length > 0 && (
              <div className="space-y-2">
                {sortedExtraExams.map((exam) => {
                  const cd = formatCountdownValue(calculateCountdown(exam.date));
                  return editingDates ? (
                    <div
                      key={exam.id}
                      className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-lg border border-border-hairline bg-canvas/60 p-2.5"
                    >
                      <input
                        type="text"
                        aria-label={t.examNamePlaceholder}
                        value={exam.label}
                        onChange={(e) => handleUpdateExtraExam(exam.id, { label: e.target.value })}
                        className="flex-1 min-w-0 rounded-md border border-border-strong bg-surface px-2.5 py-1.5 text-xs sm:text-sm text-ink"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="date"
                          aria-label={exam.label}
                          value={exam.date}
                          onChange={(e) => handleUpdateExtraExam(exam.id, { date: e.target.value })}
                          className="rounded-md border border-border-strong bg-surface px-2.5 py-1.5 text-xs sm:text-sm text-ink"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveExtraExam(exam.id)}
                          aria-label={`${t.removeExamAria}: ${getExamDisplayLabel(exam)}`}
                          className="p-1.5 rounded-md text-ink-muted hover:text-status-red hover:bg-status-red-soft transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={exam.id}
                      data-testid="extra-exam-row"
                      className="flex items-center justify-between gap-4 rounded-lg border border-border-hairline bg-canvas/50 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink truncate">
                          {getExamDisplayLabel(exam)}
                        </p>
                        <p className="text-[11px] text-ink-muted tabular-nums">
                          {formatReadableDate(exam.date, lang) || t.dateNotSet}
                        </p>
                      </div>
                      <div className="flex items-baseline gap-1.5 shrink-0">
                        <span className="font-mono text-xl font-semibold text-ink tabular-nums">
                          {cd.value}
                        </span>
                        <span className="text-xs text-ink-secondary">{cd.unit}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {editingDates && (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                <input
                  type="text"
                  data-testid="new-exam-label-input"
                  value={newExamLabel}
                  onChange={(e) => setNewExamLabel(e.target.value)}
                  placeholder={t.examNamePlaceholder}
                  className="flex-1 min-w-0 rounded-md border border-border-hairline bg-canvas px-3 py-2 text-xs sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-teal-primary"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    data-testid="new-exam-date-input"
                    aria-label={t.addExamLabel}
                    value={newExamDate}
                    onChange={(e) => setNewExamDate(e.target.value)}
                    className="rounded-md border border-border-hairline bg-canvas px-2.5 py-2 text-xs sm:text-sm text-ink focus:outline-none focus:border-teal-primary"
                  />
                  <button
                    type="button"
                    data-testid="add-exam-submit-btn"
                    onClick={handleAddExtraExam}
                    disabled={!newExamLabel.trim() || !newExamDate}
                    className="inline-flex items-center gap-1 rounded-md bg-teal-primary hover:bg-teal-hover text-white px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.addButton}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quiet Snapshot Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-4 border-t border-border-hairline text-xs text-ink-secondary">
            <span>
              <strong className="font-mono text-ink tabular-nums">{pomodoro.completedSessionsToday}</strong>{' '}
              {t.focusToday} ({pomodoro.totalMinutesToday} {t.minutesLabel})
            </span>
            <button
              type="button"
              onClick={() => onNavigateTab('flashcards')}
              className="text-left hover:text-teal-primary transition-colors cursor-pointer"
            >
              <strong className="font-mono text-ink tabular-nums">
                {flashcardsMastered}/{HIGH_YIELD_FLASHCARDS.length}
              </strong>{' '}
              {t.flashcardsMasteredLabel}
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('tryoutLog')}
              className="text-left hover:text-teal-primary transition-colors cursor-pointer"
            >
              <strong className="font-mono text-ink tabular-nums">
                {tryoutStats.latest !== null ? `${tryoutStats.latest}%` : '—'}
              </strong>{' '}
              {t.latestTryoutLabel}
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('errorLog')}
              className="text-left hover:text-teal-primary transition-colors cursor-pointer"
            >
              <strong className="font-mono text-ink tabular-nums">{errorLogs.length}</strong>{' '}
              {t.recentMistakes}
            </button>
          </div>
        </div>
      </section>

      {/* Daily Study Streak & Confetti Celebration Widget */}
      <StudyStreakWidget
        lang={lang}
        streak={streak}
        pendingCelebrationKey={pendingCelebrationKey}
        pendingCelebrationMilestone={pendingCelebrationMilestone}
        onCheckInToday={onCheckInToday}
        onClearPendingCelebration={onClearPendingCelebration}
      />

      {/* Secondary Row: Rotating Encouragement Note */}
      <section className="bg-teal-soft/70 border border-border-hairline rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-teal-primary">
            {t.encouragementTitle}
          </p>
          <blockquote className="font-display text-lg sm:text-xl font-normal text-ink leading-relaxed">
            “{quote.text[lang]}”
          </blockquote>
          {quote.subtext[lang] && (
            <p className="text-xs sm:text-sm text-ink-secondary">
              {quote.subtext[lang]}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setQuoteIdx((prev) => (prev + 1) % combinedQuotes.length)}
          className="inline-flex items-center gap-2 self-start sm:self-center rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-teal-primary hover:text-teal-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.nextNote}</span>
        </button>
      </section>

      {/* 13 Organ Systems Overview Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-medium text-ink">
            {t.systemsOverview}
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('syllabus')}
            className="text-xs font-semibold text-teal-primary hover:text-teal-hover whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.openSyllabus}
          </button>
        </div>

        <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
          {SYLLABUS_SYSTEMS.map((sys) => {
            const sysStats = computeProgressStats(sys.chapters, chapterStatuses);
            const greenPct = (sysStats.green / sysStats.total) * 100;
            const amberPct = (sysStats.amber / sysStats.total) * 100;
            const redPct = (sysStats.red / sysStats.total) * 100;

            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => onNavigateTab('syllabus', sys.id)}
                className="w-full px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 text-left hover:bg-canvas/70 transition-colors cursor-pointer"
              >
                <div className="flex items-baseline gap-3 sm:w-80 shrink-0 min-w-0">
                  <span className="font-mono text-xs text-ink-muted tabular-nums w-6 shrink-0">
                    {String(sys.number).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium text-ink truncate">
                    {sys.title[lang]}
                  </span>
                </div>

                <div className="flex-1 flex items-center gap-4 min-w-0">
                  <div
                    className="flex-1 h-2 rounded-full bg-surface-muted overflow-hidden flex"
                    aria-hidden="true"
                  >
                    {greenPct > 0 && (
                      <div
                        className="h-full bg-status-green"
                        style={{ width: `${greenPct}%` }}
                      />
                    )}
                    {amberPct > 0 && (
                      <div
                        className="h-full bg-status-amber"
                        style={{ width: `${amberPct}%` }}
                      />
                    )}
                    {redPct > 0 && (
                      <div
                        className="h-full bg-status-red"
                        style={{ width: `${redPct}%` }}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono text-ink-muted tabular-nums shrink-0 w-24 justify-end">
                    <span>
                      {sysStats.green}/{sysStats.total}
                    </span>
                    <span className="text-ink font-medium w-9 text-right">
                      {sysStats.readinessPercent}%
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
