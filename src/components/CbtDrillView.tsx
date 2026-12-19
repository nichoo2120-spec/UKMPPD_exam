import { ClinicalCaseLab } from './ClinicalCaseLab';
import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  NotebookPen,
  Play,
  RotateCcw,
  Send,
  Timer,
  XCircle,
} from 'lucide-react';
import type { CbtQuestion, ErrorLogEntry, Language, TryoutScoreEntry } from '../types/study';
import { CBT_QUESTION_BANK } from '../data/cbtQuestions';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { readCbtSession, writeCbtSession } from '../utils/cbtSession';
import { formatTimerSeconds, getTodayIsoDate } from '../utils/studyLogic';

interface CbtDrillViewProps {
  lang: Language;
  preset?: { count: number; systemId: string; timed: boolean };
  onSaveResult: (entry: Omit<TryoutScoreEntry, 'id'>) => void;
  onSendToErrorLog: (entry: Omit<ErrorLogEntry, 'id' | 'createdAt'>) => void;
}

type DrillPhase = 'setup' | 'running' | 'summary';
type ReviewFilter = 'all' | 'missed';

const DECK_PRESETS = [5, 10, 15, 20, 40, 50, 100, 150] as const;
// Realistic UKMPPD pacing: ~1.3 minutes (80 seconds) per question
const SECONDS_PER_QUESTION = 80;

export function CbtDrillView({ lang, preset, onSendToErrorLog, onSaveResult }: CbtDrillViewProps) {
  const [restored] = useState(() => readCbtSession(CBT_QUESTION_BANK));
  const [phase, setPhase] = useState<DrillPhase>(restored?.phase ?? 'setup');
  const [systemFilter, setSystemFilter] = useState(preset?.systemId ?? 'all');
  const [deckSize, setDeckSize] = useState<number>(preset?.count ?? 10);
  const [deck, setDeck] = useState<CbtQuestion[]>(() => restored?.ids.map(id => CBT_QUESTION_BANK.find(q => q.id === id)!) ?? []);
  const [idx, setIdx] = useState(restored?.idx ?? 0);
  const [answers, setAnswers] = useState<Record<string, number>>(restored?.answers ?? {});
  const [flagged, setFlagged] = useState<Record<string, boolean>>(restored?.flagged ?? {});
  const [sentToLog, setSentToLog] = useState<Record<string, boolean>>(restored?.sentToLog ?? {});
  const [secondsLeft, setSecondsLeft] = useState(restored ? Math.max(0, Math.ceil((restored.deadline - Date.now()) / 1000)) : 0);
  const [timerRunning, setTimerRunning] = useState(Boolean(restored?.phase === 'running' && restored.timed));
  const [timed, setTimed] = useState(restored?.timed ?? preset?.timed ?? true);
  const [saved, setSaved] = useState(restored?.saved ?? false);
  const savedRef = useRef(restored?.saved ?? false);
  const deadlineRef = useRef(restored?.deadline ?? 0);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  useEffect(() => {
    writeCbtSession(phase === 'setup' ? null : {
      phase, ids: deck.map(q => q.id), idx, answers, flagged, sentToLog,
      timed, deadline: deadlineRef.current, saved,
    });
  }, [phase, deck, idx, answers, flagged, sentToLog, timed, saved]);

  const available = CBT_QUESTION_BANK.filter(
    (q) => systemFilter === 'all' || q.systemId === systemFilter,
  );

  useEffect(() => {
    if (phase !== 'running' || !timerRunning) return;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) {
        setTimerRunning(false);
        setPhase('summary');
      }
    };
    const handle = window.setInterval(tick, 250);
    window.addEventListener('focus', tick);
    tick();
    return () => { window.clearInterval(handle); window.removeEventListener('focus', tick); };
  }, [phase, timerRunning]);

  const beginDeck = (picked: CbtQuestion[]) => {
    if (!picked.length) return;
    setDeck(picked);
    setIdx(0);
    setAnswers({});
    setFlagged({});
    setSentToLog({});
    setReviewFilter('all');
    savedRef.current = false;
    setSaved(false);
    deadlineRef.current = Date.now() + picked.length * SECONDS_PER_QUESTION * 1000;
    setSecondsLeft(picked.length * SECONDS_PER_QUESTION);
    setTimerRunning(timed);
    setPhase('running');
  };

  const startDrill = () => {
    const shuffled = [...available];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    beginDeck(shuffled.slice(0, Math.min(deckSize, shuffled.length)));
  };

  const submitDrill = () => {
    setTimerRunning(false);
    setPhase('summary');
  };

  const getSystemName = (id: string) =>
    SYLLABUS_SYSTEMS.find((s) => s.id === id)?.title[lang] ?? id;

  const handleSaveMistake = (q: CbtQuestion) => {
    onSendToErrorLog({
      topic: getSystemName(q.systemId) + (q.skdiLevel ? ` (${q.skdiLevel})` : ''),
      systemId: q.systemId,
      mistakeType: q.mistakeHint,
      takeaway: `${q.options[q.correctIndex][lang]} — ${q.rationale[lang]}`,
      sourceNote: lang === 'id' ? 'Simulasi Mini CBT' : 'Mini CBT Simulation',
    });
    setSentToLog((prev) => ({ ...prev, [q.id]: true }));
  };

  const answeredCount = deck.filter((q) => answers[q.id] !== undefined).length;
  const flaggedCount = deck.filter((q) => Boolean(flagged[q.id])).length;
  const scoreCount = deck.filter((q) => answers[q.id] === q.correctIndex).length;
  const missedCount = deck.length - scoreCount;
  const scorePct = deck.length > 0 ? Math.round((scoreCount / deck.length) * 100) : 0;

  const breakdown = SYLLABUS_SYSTEMS.map((sys) => {
    const items = deck.filter((q) => q.systemId === sys.id);
    return { id: sys.id, total: items.length, correct: items.filter((q) => answers[q.id] === q.correctIndex).length };
  }).filter((row) => row.total > 0);

  const saveResult = () => {
    if (savedRef.current || !deck.length) return;
    const weak = [...breakdown].filter((row) => row.correct < row.total)
      .sort((a, b) => a.correct / a.total - b.correct / b.total || b.total - a.total)[0];
    savedRef.current = true;
    onSaveResult({
      name: lang === 'id' ? 'Latihan CBT' : 'CBT Practice',
      date: getTodayIsoDate(),
      scorePercent: scorePct,
      totalQuestions: deck.length,
      weakSystemId: weak?.id ?? '',
      note: breakdown.map((row) => `${getSystemName(row.id)}: ${row.correct}/${row.total}`).join(' · '),
    });
    setSaved(true);
  };

  if (phase === 'setup') {
    const actualCount = Math.min(deckSize, available.length);
    return (
      <div className="space-y-8">
        <header className="space-y-2 border-b border-border-hairline pb-6">
          <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
            {lang === 'id' ? 'Simulasi Mini CBT' : 'Mini CBT Simulation'}
          </h1>
          <p className="text-[15px] text-ink-secondary max-w-2xl">
            {lang === 'id'
              ? 'Latihan vinyet klinis berwaktu dengan ritme UKMPPD (~1,3 menit/soal), navigator soal, tombol Ragu-ragu, serta pembahasan dan simpan 1-klik ke Catatan Salah Kaprah setelah dikumpulkan.'
              : 'Timed clinical vignette practice paced to the real UKMPPD (~1.3 min/question) with question navigator, Flag button, full rationales after submit, and 1-click save to Error Log.'}
          </p>
        </header>

        <ClinicalCaseLab />
        <section className="max-w-xl bg-surface border border-border-hairline rounded-xl p-6 space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="cbt-system" className="block text-xs font-semibold text-ink-secondary">
              {lang === 'id' ? 'Pilih Sistem Organ' : 'Organ System'}
            </label>
            <select
              id="cbt-system"
              value={systemFilter}
              onChange={(e) => { setSystemFilter(e.target.value); if (deckSize >= 50 && CBT_QUESTION_BANK.filter(q => e.target.value === 'all' || q.systemId === e.target.value).length < deckSize) setDeckSize(10); }}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2.5 text-sm text-ink"
            >
              <option value="all">
                {lang === 'id'
                  ? `Semua Sistem (${CBT_QUESTION_BANK.length} soal campuran)`
                  : `All Systems (${CBT_QUESTION_BANK.length} mixed questions)`}
              </option>
              {SYLLABUS_SYSTEMS.map((sys) => {
                const count = CBT_QUESTION_BANK.filter((q) => q.systemId === sys.id).length;
                if (count === 0) return null;
                return (
                  <option key={sys.id} value={sys.id}>
                    {String(sys.number).padStart(2, '0')}. {sys.title[lang]} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-ink-secondary">
              {lang === 'id' ? 'Jumlah Soal' : 'Number of Questions'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {DECK_PRESETS.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setDeckSize(n)}
                  disabled={n > available.length && n >= 50}
                  data-testid={`cbt-preset-${n}`}
                  className={`rounded-lg border px-3 py-2 text-sm font-mono font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    deckSize === n
                      ? 'bg-teal-soft border-teal-primary text-teal-primary'
                      : 'border-border-hairline bg-canvas text-ink-secondary hover:text-ink'
                  }`}
                >
                  {n} {lang === 'id' ? 'soal' : 'Qs'}
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-muted tabular-nums pt-1">
              {timed ? (lang === 'id'
                ? `Alokasi waktu: ${formatTimerSeconds(actualCount * SECONDS_PER_QUESTION)} (~1,3 menit/soal · ${actualCount} soal tersedia)`
                : `Time budget: ${formatTimerSeconds(actualCount * SECONDS_PER_QUESTION)} (~1.3 min/question · ${actualCount} available)`) : (lang === 'id' ? `Tanpa timer · ${actualCount} soal` : `Untimed · ${actualCount} questions`)}
            </p>
          </div>

          <label className="flex items-center gap-2 text-sm text-ink">
            <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
            {lang === 'id' ? 'Gunakan timer latihan' : 'Use practice timer'}
          </label>
          <p className="text-xs text-ink-muted">{lang === 'id' ? 'Bank berisi soal latihan, bukan soal resmi. Pilihan 100/150 soal tersedia setelah bank mencukupi. Durasi bukan konfirmasi format ujian terbaru.' : 'These are practice items, not official exam questions. 100/150-item decks unlock when the bank is large enough. Timing is not confirmation of the latest exam format.'}</p>
          <button
            type="button"
            disabled={!available.length || (deckSize >= 50 && deckSize > available.length)}
            onClick={startDrill}
            data-testid="cbt-start-btn"
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-teal-primary px-4 py-3 text-sm font-semibold text-white hover:bg-teal-hover transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>{lang === 'id' ? 'Mulai Simulasi CBT' : 'Start CBT Simulation'}</span>
          </button>
        </section>
      </div>
    );
  }

  if (phase === 'summary') {
    const visibleDeck = deck
      .map((q, originalIdx) => ({ q, originalIdx }))
      .filter(({ q }) => reviewFilter === 'all' || answers[q.id] !== q.correctIndex);

    return (
      <div className="space-y-6">
        <section className="bg-surface border border-border-hairline rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-teal-primary">
              {lang === 'id' ? 'Hasil Simulasi Mini CBT' : 'Mini CBT Summary'}
            </p>
            <h1 className="font-display text-3xl font-medium text-ink tabular-nums" data-testid="cbt-score-heading">
              {scoreCount} / {deck.length} ({scorePct}%)
            </h1>
            <p className="text-sm text-ink-secondary">
              {lang === 'id' ? 'Ini skor latihan, bukan prediksi kelulusan. Ulas konsep yang belum dikuasai.' : 'This is a practice score, not a prediction of exam success. Review missed concepts.'}
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-ink-muted tabular-nums">
              <span>{lang === 'id' ? 'Dijawab' : 'Answered'}: <strong className="text-ink">{answeredCount}/{deck.length}</strong></span>
              <span>{lang === 'id' ? 'Ragu-ragu' : 'Flagged'}: <strong className="text-status-amber">{flaggedCount}</strong></span>
              <span>{lang === 'id' ? 'Perlu diulas' : 'Missed'}: <strong className="text-status-red">{missedCount}</strong></span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => { if (!savedRef.current && !window.confirm(lang === 'id' ? 'Mulai latihan baru tanpa menyimpan hasil ini?' : 'Start a new session without saving this result?')) return; setPhase('setup'); }}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-hover shrink-0 self-start sm:self-center cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'id' ? 'Latihan Baru' : 'New Simulation'}</span>
          </button>
        </section>

        <section className="bg-surface border border-border-hairline rounded-xl p-5 space-y-3">
          <h2 className="font-semibold text-ink">{lang === 'id' ? 'Hasil per sistem' : 'Results by system'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {breakdown.map((row) => <div key={row.id} className="flex items-center justify-between gap-2 text-sm rounded-md bg-canvas p-2">
              <span>{getSystemName(row.id)}</span><strong className="tabular-nums">{row.correct}/{row.total}</strong>
            </div>)}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={saved} onClick={saveResult} className="rounded-lg bg-teal-primary px-4 py-2 text-white text-sm font-semibold disabled:opacity-60">
              {saved ? (lang === 'id' ? 'Tersimpan di riwayat' : 'Saved to history') : (lang === 'id' ? 'Simpan hasil & streak' : 'Save result & streak')}
            </button>
            {missedCount > 0 && <button type="button" onClick={() => beginDeck(deck.filter((q) => answers[q.id] !== q.correctIndex))} className="rounded-lg border border-border-hairline px-4 py-2 text-sm font-medium text-teal-primary">
              {lang === 'id' ? 'Ulangi soal salah / kosong' : 'Retry missed questions'}
            </button>}
          </div>
        </section>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-surface-muted p-1" role="group" aria-label="Review filter">
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                reviewFilter === 'all' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {lang === 'id' ? `Semua (${deck.length})` : `All (${deck.length})`}
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('missed')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                reviewFilter === 'missed' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {lang === 'id' ? `Salah / Kosong (${missedCount})` : `Missed (${missedCount})`}
            </button>
          </div>
        </div>

        <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
          {visibleDeck.length === 0 ? (
            <p className="p-8 text-center text-sm text-ink-muted">
              {lang === 'id'
                ? 'Semua soal berhasil dijawab tepat! Kerja yang luar biasa.'
                : 'Every question was answered correctly! Great job.'}
            </p>
          ) : (
            visibleDeck.map(({ q, originalIdx }) => {
              const picked = answers[q.id];
              const isCorrect = picked === q.correctIndex;
              const isUnanswered = picked === undefined;
              const sent = Boolean(sentToLog[q.id]);
              return (
                <article key={q.id} className="p-5 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-status-green shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-4 h-4 text-status-red shrink-0" aria-hidden="true" />
                      )}
                      <span className={isCorrect ? 'text-status-green' : 'text-status-red'}>
                        #{originalIdx + 1} · {getSystemName(q.systemId)}{q.skdiLevel ? ` · SKDI ${q.skdiLevel}` : ''}
                      </span>
                      {flagged[q.id] && (
                        <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 bg-status-amber-soft text-status-amber text-[11px] font-medium">
                          <Flag className="w-3 h-3" aria-hidden="true" />
                          {lang === 'id' ? 'Ragu-ragu' : 'Flagged'}
                        </span>
                      )}
                    </div>
                    {!isCorrect && (
                      <button
                        type="button"
                        disabled={sent}
                        onClick={() => handleSaveMistake(q)}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          sent
                            ? 'border-status-green text-status-green bg-status-green-soft cursor-default'
                            : 'border-border-hairline text-ink-secondary hover:border-teal-primary hover:text-teal-primary cursor-pointer'
                        }`}
                      >
                        <NotebookPen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {sent
                            ? lang === 'id' ? 'Tersimpan di Salah Kaprah' : 'Saved to Error Log'
                            : lang === 'id' ? 'Simpan ke Catatan Salah Kaprah' : 'Save to Error Log'}
                        </span>
                      </button>
                    )}
                  </div>

                  <p className="text-sm text-ink leading-relaxed">{q.vignette[lang]}</p>

                  <div className="space-y-1 text-xs">
                    <p className="text-ink-secondary">
                      <strong className={isCorrect ? 'text-status-green' : 'text-status-red'}>
                        {lang === 'id' ? 'Jawabanmu:' : 'Your answer:'}
                      </strong>{' '}
                      {isUnanswered
                        ? (lang === 'id' ? 'Tidak dijawab' : 'Unanswered')
                        : `${String.fromCharCode(65 + picked)}. ${q.options[picked][lang]}`}
                    </p>
                    <p className="text-ink-secondary">
                      <strong className="text-status-green">
                        {lang === 'id' ? 'Kunci Jawaban:' : 'Correct answer:'}
                      </strong>{' '}
                      {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex][lang]}
                    </p>
                  </div>

                  <div className="rounded-lg bg-teal-soft/60 border border-border-hairline px-4 py-3 space-y-1">
                    <p className="text-[11px] font-semibold text-teal-primary">
                      {lang === 'id' ? 'Pembahasan' : 'Explanation'}
                    </p>
                    <p className="text-xs sm:text-sm text-ink leading-relaxed">{q.rationale[lang]}</p>
                    {q.source && <a href={q.source.url} target="_blank" rel="noopener noreferrer" className="inline-block text-xs underline text-teal-primary">{q.source.label}</a>}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    );
  }

  const current = deck[idx];
  const chosen = answers[current.id];
  const isFlagged = Boolean(flagged[current.id]);
  const isLowTime = timed && secondsLeft <= 60;

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
        <span>{lang === 'id' ? 'Sesi tersimpan otomatis. Boleh pindah halaman; timer tetap berjalan jika diaktifkan.' : 'Session autosaved; enabled timer continues across pages.'}</span>
        <button className="shrink-0 underline text-teal-primary" onClick={() => { if (window.confirm(lang === 'id' ? 'Akhiri sesi ini tanpa menyimpan nilai?' : 'Discard this session?')) { setTimerRunning(false); setPhase('setup'); setTimed(preset?.timed ?? true); } }}>{lang === 'id' ? 'Akhiri sesi' : 'End session'}</button>
      </div>
      {/* Top Bar */}
      <div className="bg-surface border border-border-hairline rounded-xl px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-ink tabular-nums min-w-0">
          <span>{lang === 'id' ? 'Soal' : 'Q'} {idx + 1}/{deck.length}</span>
          <span className="text-border-strong">·</span>
          <span className="text-xs text-teal-primary font-semibold truncate">
            {getSystemName(current.systemId)}{current.skdiLevel ? ` · SKDI ${current.skdiLevel}` : ''}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 font-mono text-sm font-semibold tabular-nums ${
              isLowTime ? 'text-status-red' : 'text-ink'
            }`}
            data-testid="cbt-timer-display"
          >
            <Timer className={`w-4 h-4 ${isLowTime ? 'text-status-red' : 'text-teal-primary'}`} aria-hidden="true" />
            <span>{timed ? formatTimerSeconds(secondsLeft) : (lang === 'id' ? 'Tanpa timer' : 'Untimed')}</span>
          </div>
          <button
            type="button"
            onClick={submitDrill}
            data-testid="cbt-submit-btn"
            className="inline-flex items-center gap-1.5 rounded-md bg-teal-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-hover cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'id' ? 'Kumpulkan' : 'Submit'}</span>
          </button>
        </div>
      </div>

      {/* Question Card */}
      <article className="bg-surface border border-border-hairline rounded-xl p-5 sm:p-8 space-y-6">
        <p className="text-[15px] sm:text-base text-ink leading-relaxed">
          {current.vignette[lang]}
        </p>

        <div className="space-y-2.5">
          {current.options.map((opt, optIdx) => {
            const isSelected = chosen === optIdx;
            const stateClass = isSelected
              ? 'border-teal-primary bg-teal-soft text-teal-primary font-medium'
              : 'border-border-hairline bg-canvas text-ink hover:border-border-strong';

            return (
              <button
                key={optIdx}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: optIdx }))}
                aria-pressed={isSelected}
                className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors flex items-start gap-3 cursor-pointer ${stateClass}`}
              >
                <span className="font-mono text-xs font-semibold pt-0.5 shrink-0">
                  {String.fromCharCode(65 + optIdx)}.
                </span>
                <span className="flex-1">{opt[lang]}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-ink-muted">
          {lang === 'id'
            ? 'Kamu dapat mengganti pilihan atau menandai Ragu-ragu kapan saja sebelum menekan Kumpulkan.'
            : 'You can change your answer or flag for review anytime before pressing Submit.'}
        </p>
      </article>

      {/* Bottom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIdx((prev) => Math.max(0, prev - 1))}
          disabled={idx === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-4 py-2 text-sm font-medium text-ink-secondary hover:text-ink disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'id' ? 'Sebelumnya' : 'Previous'}</span>
        </button>

        <button
          type="button"
          onClick={() => setFlagged((prev) => ({ ...prev, [current.id]: !prev[current.id] }))}
          aria-pressed={isFlagged}
          data-testid="cbt-flag-btn"
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer ${
            isFlagged
              ? 'border-status-amber bg-status-amber-soft text-status-amber'
              : 'border-border-hairline bg-surface text-ink-secondary hover:text-ink'
          }`}
        >
          <Flag className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {isFlagged
              ? lang === 'id' ? 'Ditandai Ragu-ragu' : 'Flagged'
              : lang === 'id' ? 'Ragu-ragu' : 'Flag'}
          </span>
        </button>

        {idx < deck.length - 1 ? (
          <button
            type="button"
            onClick={() => setIdx((prev) => prev + 1)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-primary px-4 py-2 text-sm font-semibold text-white hover:bg-teal-hover cursor-pointer"
          >
            <span>{lang === 'id' ? 'Berikutnya' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={submitDrill}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-primary px-4 py-2 text-sm font-semibold text-white hover:bg-teal-hover cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'id' ? 'Kumpulkan Jawaban' : 'Submit Answers'}</span>
          </button>
        )}
      </div>

      {/* Question Navigator Strip */}
      <div className="bg-surface border border-border-hairline rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted tabular-nums">
          <span>
            {lang === 'id' ? 'Navigator Soal' : 'Question Navigator'} · {answeredCount}/{deck.length} {lang === 'id' ? 'terjawab' : 'answered'}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-teal-primary" aria-hidden="true" />
              {lang === 'id' ? 'Aktif' : 'Current'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-status-amber-soft border border-status-amber" aria-hidden="true" />
              {lang === 'id' ? 'Ragu-ragu' : 'Flagged'} ({flaggedCount})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-surface-muted border border-border-strong" aria-hidden="true" />
              {lang === 'id' ? 'Terjawab' : 'Answered'}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {deck.map((q, i) => {
            const isAns = answers[q.id] !== undefined;
            const isFl = Boolean(flagged[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`${lang === 'id' ? 'Soal' : 'Question'} ${i + 1}`}
                className={`w-8 h-8 rounded-md text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  i === idx
                    ? 'border-teal-primary bg-teal-primary text-white'
                    : isFl
                      ? 'border-status-amber bg-status-amber-soft text-status-amber'
                      : isAns
                        ? 'border-border-strong bg-surface-muted text-ink'
                        : 'border-border-hairline bg-canvas text-ink-muted hover:text-ink'
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
