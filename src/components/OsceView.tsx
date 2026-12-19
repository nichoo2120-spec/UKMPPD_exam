import { useEffect, useState } from 'react';
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Pause,
  Play,
  Printer,
  RotateCcw,
} from 'lucide-react';
import type { Language, OsceCategory } from '../types/study';
import type { TranslationDict } from '../data/translations';
import { OSCE_STATIONS } from '../data/osceStations';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { formatTimerSeconds } from '../utils/studyLogic';
import { playGentleChime, playWarningBell } from '../utils/sound';

interface OsceViewProps {
  lang: Language;
  t: TranslationDict;
  osceChecks: Record<string, boolean>;
  soundEnabled: boolean;
  warningBellEnabled: boolean;
  onToggleWarningBell: () => void;
  onToggleCheck: (itemId: string) => void;
  onResetStationChecks: (itemIds: string[]) => void;
}

export function OsceView({
  lang,
  t,
  osceChecks,
  soundEnabled,
  warningBellEnabled,
  onToggleWarningBell,
  onToggleCheck,
  onResetStationChecks,
}: OsceViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | OsceCategory>('all');
  const [phrasingLang, setPhrasingLang] = useState<Language>(lang);
  const [openStationId, setOpenStationId] = useState<string>(OSCE_STATIONS[0].id);

  // Built-in station countdown timer (default 15 minutes)
  const [durationMinutes, setDurationMinutes] = useState<number>(15);
  const [secondsLeft, setSecondsLeft] = useState<number>(15 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const [warningFired, setWarningFired] = useState<boolean>(false);

  useEffect(() => {
    setPhrasingLang(lang);
  }, [lang]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev === 121 && warningBellEnabled && soundEnabled) {
          setWarningFired(true);
          playWarningBell();
        }
        if (prev <= 1) {
          setRunning(false);
          setCompleted(true);
          if (soundEnabled) playGentleChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, soundEnabled, warningBellEnabled]);

  const applyPreset = (mins: number) => {
    setRunning(false);
    setCompleted(false);
    setWarningFired(false);
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const resetTimer = () => {
    setRunning(false);
    setCompleted(false);
    setWarningFired(false);
    setSecondsLeft(durationMinutes * 60);
  };

  const progressPct = ((durationMinutes * 60 - secondsLeft) / (durationMinutes * 60)) * 100;

  const filteredStations =
    categoryFilter === 'all'
      ? OSCE_STATIONS
      : OSCE_STATIONS.filter((st) => st.category === categoryFilter);

  const sectionLabelMap = {
    history: t.sectionHistory,
    exam: t.sectionExam,
    management: t.sectionManagement,
    communication: t.sectionCommunication,
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
          {t.osceHeading}
        </h1>
        <p className="text-[15px] text-ink-secondary max-w-2xl">
          {t.osceLead}
        </p>
      </header>

      {/* Station Countdown Timer Bar */}
      <section className="bg-surface border border-border-hairline rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-ink-muted">{t.stationTimerTitle}</p>
            <div className="flex items-baseline gap-4">
              <span
                className="font-mono text-4xl font-semibold text-ink tabular-nums"
                data-testid="osce-timer-display"
              >
                {formatTimerSeconds(secondsLeft)}
              </span>
              <div className="inline-flex items-center gap-1 rounded-lg bg-surface-muted p-1">
                <button
                  type="button"
                  onClick={() => applyPreset(15)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    durationMinutes === 15 ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {t.preset15}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(10)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    durationMinutes === 10 ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {t.preset10}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleWarningBell}
              aria-pressed={warningBellEnabled}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                warningBellEnabled
                  ? 'border-teal-primary/40 bg-teal-soft text-teal-primary'
                  : 'border-border-hairline bg-surface text-ink-muted hover:text-ink'
              }`}
            >
              <Bell className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.timerWarningBell}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCompleted(false);
                if (secondsLeft === 0) {
                  setSecondsLeft(durationMinutes * 60);
                  setWarningFired(false);
                }
                setRunning((prev) => !prev);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
              onClick={resetTimer}
              className="inline-flex items-center gap-2 rounded-lg border border-border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{t.resetTimer}</span>
            </button>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-teal-primary transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
          />
        </div>

        {warningFired && !completed && (
          <p className="text-sm font-medium text-status-amber" role="status">
            {t.timerWarningTriggered}
          </p>
        )}

        {completed && (
          <p className="text-sm font-medium text-teal-primary" role="status">
            {t.timerComplete}
          </p>
        )}
      </section>

      {/* Filters & Phrasing Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-surface-muted p-1"
          role="group"
          aria-label={t.allCategories}
        >
          {(
            [
              ['all', t.allCategories],
              ['anamnesis', t.categories.anamnesis],
              ['physical_exam', t.categories.physical_exam],
              ['counseling', t.categories.counseling],
              ['procedure', t.categories.procedure],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategoryFilter(key)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === key
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-ink-muted">{t.phrasingLabel}:</span>
          <div className="inline-flex rounded-md border border-border-hairline bg-surface p-0.5">
            <button
              type="button"
              onClick={() => setPhrasingLang('id')}
              aria-pressed={phrasingLang === 'id'}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                phrasingLang === 'id' ? 'bg-teal-soft text-teal-primary' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {t.phrasingToggleId}
            </button>
            <button
              type="button"
              onClick={() => setPhrasingLang('en')}
              aria-pressed={phrasingLang === 'en'}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                phrasingLang === 'en' ? 'bg-teal-soft text-teal-primary' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {t.phrasingToggleEn}
            </button>
          </div>
        </div>
      </div>

      {/* Station Practice Cards */}
      <div className="space-y-4">
        {filteredStations.map((station) => {
          const isOpen = openStationId === station.id;
          const sys = SYLLABUS_SYSTEMS.find((s) => s.id === station.systemId);
          const doneCount = station.checklist.filter((item) => osceChecks[item.id]).length;
          const itemIds = station.checklist.map((item) => item.id);

          return (
            <article
              key={station.id}
              className="bg-surface border border-border-hairline rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenStationId(isOpen ? '' : station.id)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-canvas/50 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3 min-w-0">
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 text-ink-muted mt-1 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-ink-muted mt-1 shrink-0" aria-hidden="true" />
                  )}
                  <div className="min-w-0 space-y-0.5">
                    <h2 className="text-base font-semibold text-ink">
                      {station.title[phrasingLang]}
                    </h2>
                    <p className="text-xs text-ink-muted">
                      {station.code} · {t.categories[station.category]} · {sys?.title[phrasingLang]} · {station.recommendedMinutes} min
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-medium text-teal-primary tabular-nums whitespace-nowrap shrink-0">
                  {doneCount}/{station.checklist.length} {t.itemsDone}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-6 pt-4 border-t border-border-hairline space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-semibold text-ink-muted">{t.scenarioLabel}</h3>
                      <p className="text-sm text-ink leading-relaxed">
                        {station.scenario[phrasingLang]}
                      </p>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-semibold text-ink-muted">{t.taskLabel}</h3>
                      <p className="text-sm text-ink leading-relaxed">
                        {station.task[phrasingLang]}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-surface-muted/70 px-4 py-3.5 space-y-1">
                    <p className="text-xs font-semibold text-teal-primary">{t.phrasingLabel}</p>
                    <p className="text-sm text-ink italic leading-relaxed">
                      {station.samplePhrasing[phrasingLang]}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-sm font-semibold text-ink">{t.checklistLabel}</h3>
                      <div className="flex items-center gap-3 print:hidden">
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-primary hover:text-teal-hover cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.printChecklist}</span>
                        </button>
                        {doneCount > 0 && (
                          <button
                            type="button"
                            onClick={() => onResetStationChecks(itemIds)}
                            className="text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
                          >
                            {t.resetChecklist}
                          </button>
                        )}
                      </div>
                    </div>

                    <ul className="divide-y divide-border-hairline border-t border-b border-border-hairline">
                      {station.checklist.map((item) => {
                        const checked = Boolean(osceChecks[item.id]);
                        return (
                          <li key={item.id}>
                            <label className="flex items-start gap-3 py-3 cursor-pointer hover:bg-canvas/40 transition-colors px-1">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleCheck(item.id)}
                                className="mt-1 h-4 w-4 accent-teal-primary rounded shrink-0 cursor-pointer"
                              />
                              <div className="space-y-0.5 min-w-0">
                                <span
                                  className={`text-sm block leading-snug ${
                                    checked ? 'line-through text-ink-muted' : 'text-ink'
                                  }`}
                                >
                                  {item.label[phrasingLang]}
                                </span>
                                <span className="text-xs text-ink-muted">
                                  {sectionLabelMap[item.section]}
                                </span>
                              </div>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
