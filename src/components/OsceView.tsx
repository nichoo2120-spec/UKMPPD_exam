import { OsceCircuit } from './OsceCircuit';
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
import type {
  Language,
  OsceAttempt,
  OsceCategory,
  OsceChecklistSection,
  OsceRubricScores,
} from '../types/study';
import type { TranslationDict } from '../data/translations';
import { OSCE_STATIONS } from '../data/osceStations';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { formatReadableDate, formatTimerSeconds, getTodayIsoDate } from '../utils/studyLogic';
import { playGentleChime, playWarningBell } from '../utils/sound';

interface OsceViewProps {
  lang: Language;
  t: TranslationDict;
  osceChecks: Record<string, boolean>;
  osceAttempts: OsceAttempt[];
  soundEnabled: boolean;
  warningBellEnabled: boolean;
  onToggleWarningBell: () => void;
  onToggleCheck: (itemId: string) => void;
  onResetStationChecks: (itemIds: string[]) => void;
  onSaveAttempt: (attempt: Omit<OsceAttempt, 'id'>) => void;
}

export function OsceView({
  lang,
  t,
  osceChecks,
  osceAttempts,
  soundEnabled,
  warningBellEnabled,
  onToggleWarningBell,
  onToggleCheck,
  onResetStationChecks,
  onSaveAttempt,
}: OsceViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | OsceCategory>('all');
  const [phrasingLang, setPhrasingLang] = useState<Language>(lang);
  const [blindMode, setBlindMode] = useState(false);
  const [revealedStation, setRevealedStation] = useState('');
  const [openStationId, setOpenStationId] = useState<string>(OSCE_STATIONS[0].id);

  // Rubric self-scorer draft state
  const [rubricScores, setRubricScores] = useState<OsceRubricScores>({
    anamnesis: 2,
    physicalExam: 2,
    diagnosis: 2,
    management: 2,
    communication: 2,
    professionalism: 3,
    globalRating: 'pass',
  });
  const [rubricNote, setRubricNote] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  // Built-in station countdown timer (default 15 minutes)
  const [durationMinutes, setDurationMinutes] = useState<number>(15);
  const [secondsLeft, setSecondsLeft] = useState<number>(15 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const [warningFired, setWarningFired] = useState<boolean>(false);
  const [readingDoneFired, setReadingDoneFired] = useState<boolean>(false);

  useEffect(() => {
    setPhrasingLang(lang);
  }, [lang]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (durationMinutes === 15 && prev === 14 * 60 + 1) {
          setReadingDoneFired(true);
          if (soundEnabled) playGentleChime();
        }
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
  }, [running, soundEnabled, warningBellEnabled, durationMinutes]);

  const applyPreset = (mins: number) => {
    setRunning(false);
    setCompleted(false);
    setWarningFired(false);
    setReadingDoneFired(false);
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const resetTimer = () => {
    setRunning(false);
    setCompleted(false);
    setWarningFired(false);
    setReadingDoneFired(false);
    setSecondsLeft(durationMinutes * 60);
  };

  const totalSeconds = durationMinutes * 60;
  const progressPct = ((totalSeconds - secondsLeft) / totalSeconds) * 100;
  const isReadingPhase = durationMinutes === 15 && secondsLeft > 14 * 60 && !completed;
  const readingRemaining = Math.max(0, secondsLeft - 14 * 60);

  const filteredStations =
    categoryFilter === 'all'
      ? OSCE_STATIONS
      : OSCE_STATIONS.filter((st) => st.category === categoryFilter);

  const sectionOrder: OsceChecklistSection[] = [
    'history',
    'exam',
    'workup',
    'diagnosis',
    'management',
    'communication',
  ];

  const sectionLabelMap: Record<OsceChecklistSection, string> = {
    history: t.sectionHistory,
    exam: t.sectionExam,
    workup: t.sectionWorkup,
    diagnosis: t.sectionDiagnosis,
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

      <OsceCircuit />

      {/* Station Countdown Timer Bar */}
      <section className="bg-surface border border-border-hairline rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold text-ink-muted">{t.stationTimerTitle}</p>
              {durationMinutes === 15 && !completed && (
                <span
                  data-testid="osce-phase-badge"
                  className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold ${
                    isReadingPhase
                      ? 'bg-status-amber-soft text-status-amber'
                      : 'bg-teal-soft text-teal-primary'
                  }`}
                >
                  {isReadingPhase
                    ? lang === 'id'
                      ? `Baca Soal (1 mnt) · sisa ${formatTimerSeconds(readingRemaining)}`
                      : `Read Prompt (1 min) · ${formatTimerSeconds(readingRemaining)} left`
                    : lang === 'id'
                      ? 'Pelaksanaan (14 mnt)'
                      : 'Execution (14 min)'}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-baseline gap-4">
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
                  {lang === 'id' ? '15 mnt (1+14)' : '15 min (1+14)'}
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
                  setReadingDoneFired(false);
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

        <div className="relative h-2 w-full rounded-full bg-surface-muted overflow-hidden" aria-hidden="true">
          <div
            className={`h-full transition-all duration-300 ${isReadingPhase ? 'bg-status-amber' : 'bg-teal-primary'}`}
            style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
          />
          {durationMinutes === 15 && (
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-surface"
              style={{ left: `${(1 / 15) * 100}%` }}
            />
          )}
        </div>

        {durationMinutes === 15 && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted tabular-nums">
            <span>
              {lang === 'id' ? '15:00 → 14:00: Baca soal & susun fokus' : '15:00 → 14:00: Read prompt & frame plan'}
            </span>
            <span>
              {lang === 'id' ? '14:00 → 00:00: Pelaksanaan stasiun (bel sisa 2 mnt)' : '14:00 → 00:00: Station execution (2-min bell)'}
            </span>
          </div>
        )}

        {readingDoneFired && !warningFired && !completed && (
          <p className="text-sm font-medium text-teal-primary" role="status">
            {lang === 'id'
              ? 'Waktu baca soal selesai — mulai pelaksanaan stasiun sekarang.'
              : 'Reading minute complete — begin station execution now.'}
          </p>
        )}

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

      <div className="flex flex-wrap gap-3 items-center print:hidden">
        <label className="inline-flex items-center gap-2 text-sm font-medium text-ink">
          <input type="checkbox" checked={blindMode} onChange={(e) => { setBlindMode(e.target.checked); setRevealedStation(''); }} />
          {lang === 'id' ? 'Mode ujian (sembunyikan panduan)' : 'Exam mode (hide guidance)'}
        </label>
        <button type="button" disabled={!filteredStations.length} onClick={() => {
          const choices = filteredStations.filter((s) => s.id !== openStationId);
          const next = (choices.length ? choices : filteredStations)[Math.floor(Math.random() * (choices.length || filteredStations.length))];
          if (next) { setOpenStationId(next.id); setRevealedStation(''); applyPreset(next.recommendedMinutes); }
        }} className="rounded-lg border border-border-hairline px-3 py-2 text-sm font-semibold text-teal-primary">
          {lang === 'id' ? 'Stasiun acak' : 'Random station'}
        </button>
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
                onClick={() => { setOpenStationId(isOpen ? '' : station.id); setRevealedStation(''); if (!isOpen) applyPreset(station.recommendedMinutes); }}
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

                  {blindMode && revealedStation !== station.id ? (
                    <button type="button" onClick={() => setRevealedStation(station.id)} className="rounded-lg border px-4 py-2 text-sm font-semibold text-teal-primary border-border-hairline">
                      {lang === 'id' ? 'Selesai praktik — buka panduan & rubrik' : 'Done practicing — reveal guidance & rubric'}
                    </button>
                  ) : (<>
                  {station.source && <a href={station.source.url} target="_blank" rel="noopener noreferrer" className="text-xs underline text-teal-primary">{station.source.label}</a>}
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

                    <div className="space-y-4 border-t border-border-hairline pt-3">
                      {sectionOrder.map((sec) => {
                        const secItems = station.checklist.filter((item) => item.section === sec);
                        if (secItems.length === 0) return null;
                        const secDone = secItems.filter((item) => osceChecks[item.id]).length;
                        return (
                          <div key={sec} className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-xs font-semibold text-teal-primary">
                                {sectionLabelMap[sec]}
                              </h4>
                              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                                {secDone}/{secItems.length}
                              </span>
                            </div>
                            <ul className="divide-y divide-border-hairline rounded-lg border border-border-hairline bg-canvas/35 px-3">
                              {secItems.map((item) => {
                                const checked = Boolean(osceChecks[item.id]);
                                return (
                                  <li key={item.id}>
                                    <label className="flex items-start gap-3 py-2.5 cursor-pointer hover:bg-surface/60 transition-colors">
                                      <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => onToggleCheck(item.id)}
                                        className="mt-0.5 h-4 w-4 accent-teal-primary rounded shrink-0 cursor-pointer"
                                      />
                                      <span
                                        className={`text-sm leading-snug ${
                                          checked ? 'line-through text-ink-muted' : 'text-ink'
                                        }`}
                                      >
                                        {item.label[phrasingLang]}
                                      </span>
                                    </label>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Rubric Self-Scorer */}
                  <div className="rounded-xl border border-border-hairline bg-canvas/70 p-4 sm:p-5 space-y-4 print:hidden">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-ink">
                        {lang === 'id' ? 'Rubrik Penilaian Mandiri (0–3)' : 'Self-Score Rubric (0–3)'}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-teal-primary tabular-nums">
                        {rubricScores.anamnesis +
                          rubricScores.physicalExam +
                          rubricScores.diagnosis +
                          rubricScores.management +
                          rubricScores.communication +
                          rubricScores.professionalism}
                        /18
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                      {(
                        [
                          ['anamnesis', lang === 'id' ? 'Anamnesis' : 'History Taking'],
                          ['physicalExam', lang === 'id' ? 'Pemeriksaan Fisik' : 'Physical Exam'],
                          ['diagnosis', lang === 'id' ? 'Diagnosis' : 'Diagnosis'],
                          ['management', lang === 'id' ? 'Tatalaksana' : 'Management'],
                          ['communication', lang === 'id' ? 'Komunikasi' : 'Communication'],
                          ['professionalism', lang === 'id' ? 'Profesionalisme' : 'Professionalism'],
                        ] as const
                      ).map(([field, label]) => (
                        <div key={field} className="flex items-center justify-between gap-2 bg-surface rounded-lg border border-border-hairline px-3 py-2">
                          <span className="text-ink-secondary truncate">{label}</span>
                          <div className="flex gap-1 shrink-0">
                            {[0, 1, 2, 3].map((pt) => (
                              <button
                                key={pt}
                                type="button"
                                onClick={() => setRubricScores((prev) => ({ ...prev, [field]: pt }))}
                                className={`w-6 h-6 rounded text-[11px] font-mono font-semibold cursor-pointer ${
                                  rubricScores[field] === pt
                                    ? 'bg-teal-primary text-white'
                                    : 'bg-canvas text-ink-muted hover:text-ink'
                                }`}
                              >
                                {pt}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <select
                        value={rubricScores.globalRating}
                        onChange={(e) =>
                          setRubricScores((prev) => ({
                            ...prev,
                            globalRating: e.target.value as OsceRubricScores['globalRating'],
                          }))
                        }
                        aria-label="Global rating"
                        className="rounded-lg border border-border-hairline bg-surface px-3 py-2 text-xs font-medium text-ink"
                      >
                        <option value="fail">Global: {lang === 'id' ? 'Tidak Lulus' : 'Fail'}</option>
                        <option value="borderline">Global: Borderline</option>
                        <option value="pass">Global: {lang === 'id' ? 'Lulus' : 'Pass'}</option>
                        <option value="superior">Global: Superior</option>
                      </select>

                      <input
                        type="text"
                        value={rubricNote}
                        onChange={(e) => setRubricNote(e.target.value)}
                        placeholder={lang === 'id' ? 'Catatan refleksi singkat (opsional)...' : 'Short reflection note (optional)...'}
                        className="flex-1 rounded-lg border border-border-hairline bg-surface px-3 py-2 text-xs text-ink"
                      />

                      <button
                        type="button"
                        onClick={() => {
                          const total =
                            rubricScores.anamnesis +
                            rubricScores.physicalExam +
                            rubricScores.diagnosis +
                            rubricScores.management +
                            rubricScores.communication +
                            rubricScores.professionalism;
                          onSaveAttempt({
                            stationId: station.id,
                            date: getTodayIsoDate(),
                            durationSeconds: durationMinutes * 60 - secondsLeft,
                            checklistDone: doneCount,
                            checklistTotal: station.checklist.length,
                            totalScore: total,
                            maxScore: 18,
                            scores: { ...rubricScores },
                            note: rubricNote.trim(),
                          });
                          setRubricNote('');
                          setSavedNotice(station.id);
                          window.setTimeout(() => setSavedNotice(''), 2500);
                        }}
                        className="rounded-lg bg-teal-primary px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover whitespace-nowrap cursor-pointer"
                      >
                        {lang === 'id' ? 'Simpan Nilai Latihan' : 'Save Practice Run'}
                      </button>
                    </div>

                    {savedNotice === station.id && (
                      <p className="text-xs font-medium text-status-green" role="status">
                        {lang === 'id' ? 'Hasil latihan stasiun tersimpan!' : 'Practice attempt saved!'}
                      </p>
                    )}

                    {osceAttempts.filter((a) => a.stationId === station.id).length > 0 && (
                      <div className="pt-2 border-t border-border-hairline space-y-1.5">
                        <p className="text-[11px] font-semibold text-ink-muted">
                          {lang === 'id' ? 'Riwayat Latihan Stasiun Ini' : 'Saved Runs for This Station'}
                        </p>
                        {osceAttempts
                          .filter((a) => a.stationId === station.id)
                          .slice(0, 3)
                          .map((att) => (
                            <div key={att.id} className="text-xs text-ink-secondary flex flex-wrap items-center justify-between gap-2">
                              <span className="tabular-nums">
                                {formatReadableDate(att.date, lang)} · <strong className="font-mono text-ink">{att.totalScore}/{att.maxScore}</strong> · {att.scores.globalRating.toUpperCase()} · {att.checklistDone}/{att.checklistTotal} cek
                              </span>
                              {att.note && <span className="italic text-ink-muted truncate max-w-[260px]">{att.note}</span>}
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                  </>)}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
