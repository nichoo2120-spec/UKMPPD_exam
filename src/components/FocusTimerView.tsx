import { useEffect, useState } from 'react';
import {
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Language, PomodoroState } from '../types/study';
import type { TranslationDict } from '../data/translations';
import { BREAK_REMINDERS } from '../data/seedData';
import { formatTimerSeconds } from '../utils/studyLogic';
import { playGentleChime } from '../utils/sound';

interface FocusTimerViewProps {
  lang: Language;
  t: TranslationDict;
  pomodoro: PomodoroState;
  soundEnabled: boolean;
  onCompleteFocusBlock: (minutes: number) => void;
  onToggleSound: () => void;
}

type TimerPreset = '25-5' | '50-10';
type TimerPhase = 'focus' | 'break';

const PRESETS: Record<TimerPreset, { focus: number; break: number }> = {
  '25-5': { focus: 25, break: 5 },
  '50-10': { focus: 50, break: 10 },
};

export function FocusTimerView({
  lang,
  t,
  pomodoro,
  soundEnabled,
  onCompleteFocusBlock,
  onToggleSound,
}: FocusTimerViewProps) {
  const [preset, setPreset] = useState<TimerPreset>('25-5');
  const [phase, setPhase] = useState<TimerPhase>('focus');
  const [secondsLeft, setSecondsLeft] = useState<number>(PRESETS['25-5'].focus * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [completedMessage, setCompletedMessage] = useState<string>('');
  const [reminderIdx, setReminderIdx] = useState<number>(0);

  const totalSeconds = PRESETS[preset][phase] * 60;
  const progress = (totalSeconds - secondsLeft) / totalSeconds;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (soundEnabled) playGentleChime();
          if (phase === 'focus') {
            onCompleteFocusBlock(PRESETS[preset].focus);
            setCompletedMessage(t.focusCompleteMsg);
          } else {
            setCompletedMessage(t.breakCompleteMsg);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase, preset, soundEnabled, onCompleteFocusBlock, t.focusCompleteMsg, t.breakCompleteMsg]);

  const handleSelectPreset = (nextPreset: TimerPreset) => {
    setRunning(false);
    setCompletedMessage('');
    setPreset(nextPreset);
    setSecondsLeft(PRESETS[nextPreset][phase] * 60);
  };

  const handleSwitchPhase = (nextPhase: TimerPhase) => {
    setRunning(false);
    setCompletedMessage('');
    setPhase(nextPhase);
    setSecondsLeft(PRESETS[preset][nextPhase] * 60);
  };

  const handleReset = () => {
    setRunning(false);
    setCompletedMessage('');
    setSecondsLeft(PRESETS[preset][phase] * 60);
  };

  const reminder = BREAK_REMINDERS[reminderIdx % BREAK_REMINDERS.length];

  const ringRadius = 112;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - Math.min(1, Math.max(0, progress)));

  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
          {t.focusHeading}
        </h1>
        <p className="text-[15px] text-ink-secondary max-w-2xl">
          {t.focusLead}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Distraction-Free Timer Surface */}
        <section className="lg:col-span-8 bg-surface border border-border-hairline rounded-xl p-6 sm:p-10 flex flex-col items-center gap-7">
          {/* Phase & Preset Segmented Controls */}
          <div className="w-full flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-lg bg-surface-muted p-1" role="group" aria-label={t.phaseFocus}>
              <button
                type="button"
                onClick={() => handleSwitchPhase('focus')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  phase === 'focus' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {t.phaseFocus}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchPhase('break')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  phase === 'break' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {t.phaseBreak}
              </button>
            </div>

            <div className="inline-flex rounded-lg bg-surface-muted p-1" role="group" aria-label="Timer preset">
              <button
                type="button"
                onClick={() => handleSelectPreset('25-5')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  preset === '25-5' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {t.preset25_5}
              </button>
              <button
                type="button"
                onClick={() => handleSelectPreset('50-10')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  preset === '50-10' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {t.preset50_10}
              </button>
            </div>
          </div>

          {/* Circular Timer Dial */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            <svg viewBox="0 0 260 260" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle
                cx="130"
                cy="130"
                r={ringRadius}
                fill="none"
                stroke="var(--color-surface-muted)"
                strokeWidth="10"
              />
              <circle
                cx="130"
                cy="130"
                r={ringRadius}
                fill="none"
                stroke={phase === 'focus' ? 'var(--color-teal-primary)' : 'var(--color-status-green)'}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
              <span className="text-xs font-medium text-ink-muted">
                {phase === 'focus' ? t.phaseFocus : t.phaseBreak}
              </span>
              <span
                className="font-mono text-5xl font-semibold text-ink tabular-nums tracking-tight"
                data-testid="pomodoro-display"
              >
                {formatTimerSeconds(secondsLeft)}
              </span>
            </div>
          </div>

          {/* Progress bar + Primary Controls */}
          <div className="w-full max-w-md space-y-5">
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setCompletedMessage('');
                  if (secondsLeft === 0) setSecondsLeft(PRESETS[preset][phase] * 60);
                  setRunning((prev) => !prev);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-primary px-6 py-3 text-sm font-semibold text-white hover:bg-teal-hover transition-colors min-w-[132px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {running ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>{t.pauseTimer}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>{t.startTimer}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-lg border border-border-hairline bg-surface px-4 py-3 text-sm font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.resetTimer}</span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundEnabled ? t.soundOn : t.soundOff}
                aria-pressed={soundEnabled}
                className="inline-flex items-center justify-center rounded-lg border border-border-hairline bg-surface p-3 text-ink-secondary hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-teal-primary" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-4 h-4 text-ink-muted" aria-hidden="true" />
                )}
              </button>
            </div>

            {completedMessage && (
              <div className="rounded-lg bg-teal-soft px-4 py-3 text-center space-y-2" role="status">
                <p className="text-sm font-medium text-ink">{completedMessage}</p>
                <button
                  type="button"
                  onClick={() => handleSwitchPhase(phase === 'focus' ? 'break' : 'focus')}
                  className="text-xs font-semibold text-teal-primary hover:text-teal-hover cursor-pointer"
                >
                  {phase === 'focus' ? t.switchToBreak : t.switchToFocus}
                </button>
              </div>
            )}

            <p className="text-center text-xs text-ink-muted">{t.quietModeNote}</p>
          </div>
        </section>

        {/* Side Column: Today Summary + Gentle Break Reminders */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-surface border border-border-hairline rounded-xl p-6 space-y-4">
            <h2 className="text-sm font-semibold text-ink">{t.todaySummary}</h2>
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border-hairline">
              <div>
                <p className="font-mono text-3xl font-semibold text-ink tabular-nums">
                  {pomodoro.completedSessionsToday}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">{t.sessionsLabel}</p>
              </div>
              <div>
                <p className="font-mono text-3xl font-semibold text-ink tabular-nums">
                  {pomodoro.totalMinutesToday}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">{t.minutesLabel}</p>
              </div>
            </div>
          </div>

          <div className="bg-teal-soft/70 border border-border-hairline rounded-xl p-6 space-y-3">
            <p className="text-xs font-semibold text-teal-primary">{t.breakReminderTitle}</p>
            <h3 className="font-display text-lg font-medium text-ink">
              {reminder.title[lang]}
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {reminder.detail[lang]}
            </p>
            <button
              type="button"
              onClick={() => setReminderIdx((prev) => (prev + 1) % BREAK_REMINDERS.length)}
              className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-teal-primary hover:text-teal-hover cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nextReminder}</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
