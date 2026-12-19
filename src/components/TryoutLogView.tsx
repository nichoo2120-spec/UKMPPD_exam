import { useState, type FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { Language, TryoutScoreEntry } from '../types/study';
import type { TranslationDict } from '../data/translations';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import {
  computeTryoutStats,
  formatReadableDate,
  getTodayIsoDate,
} from '../utils/studyLogic';

interface TryoutLogViewProps {
  lang: Language;
  t: TranslationDict;
  logs: TryoutScoreEntry[];
  onAddLog: (entry: Omit<TryoutScoreEntry, 'id'>) => void;
  onDeleteLog: (id: string) => void;
}

export function TryoutLogView({
  lang,
  t,
  logs,
  onAddLog,
  onDeleteLog,
}: TryoutLogViewProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState(getTodayIsoDate());
  const [score, setScore] = useState('');
  const [totalQuestions, setTotalQuestions] = useState('150');
  const [weakSystemId, setWeakSystemId] = useState(SYLLABUS_SYSTEMS[0].id);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const stats = computeTryoutStats(logs);
  const chronological = [...logs].sort((a, b) => a.date.localeCompare(b.date));
  const newestFirst = [...chronological].reverse();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const numericScore = Number(score);
    const numericQs = Math.max(1, Math.round(Number(totalQuestions) || 150));

    if (!cleanName || score.trim() === '' || Number.isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
      setError(t.tryoutValidationError);
      return;
    }

    setError('');
    onAddLog({
      name: cleanName,
      date: date || getTodayIsoDate(),
      scorePercent: Math.round(numericScore * 10) / 10,
      totalQuestions: numericQs,
      weakSystemId,
      note: note.trim(),
    });
    setName('');
    setScore('');
    setNote('');
  };

  // Inline SVG Trend Chart math
  const chartW = 560;
  const chartH = 190;
  const padL = 42;
  const padR = 28;
  const padT = 18;
  const padB = 30;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const yForScore = (s: number) => padT + (1 - s / 100) * plotH;
  const xForIdx = (i: number) =>
    chronological.length <= 1 ? padL + plotW / 2 : padL + (i / (chronological.length - 1)) * plotW;

  const polylinePoints = chronological
    .map((entry, idx) => `${xForIdx(idx).toFixed(1)},${yForScore(entry.scorePercent).toFixed(1)}`)
    .join(' ');

  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
          {t.tryoutHeading}
        </h1>
        <p className="text-[15px] text-ink-secondary max-w-2xl">{t.tryoutLead}</p>
      </header>

      {/* Compact Summary Strip */}
      <section className="grid grid-cols-3 gap-4">
        <div className="bg-surface border border-border-hairline rounded-xl p-5">
          <p className="text-xs font-medium text-ink-muted">{t.tryoutAverageLabel}</p>
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-ink tabular-nums mt-1">
            {stats.count > 0 ? `${stats.average}%` : '—'}
          </p>
        </div>
        <div className="bg-surface border border-border-hairline rounded-xl p-5">
          <p className="text-xs font-medium text-ink-muted">{t.tryoutBestLabel}</p>
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-teal-primary tabular-nums mt-1">
            {stats.count > 0 ? `${stats.best}%` : '—'}
          </p>
        </div>
        <div className="bg-surface border border-border-hairline rounded-xl p-5">
          <p className="text-xs font-medium text-ink-muted">{t.tryoutCountLabel}</p>
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-ink tabular-nums mt-1">
            {stats.count}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-5 bg-surface border border-border-hairline rounded-xl p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-medium text-ink">{t.addTryoutTitle}</h2>

          <div className="space-y-1.5">
            <label htmlFor="to-name" className="block text-xs font-semibold text-ink-secondary">
              {t.tryoutNameLabel} <span className="text-status-red">*</span>
            </label>
            <input
              id="to-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.tryoutNamePlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="to-score" className="block text-xs font-semibold text-ink-secondary">
                {t.tryoutScoreLabel} <span className="text-status-red">*</span>
              </label>
              <input
                id="to-score"
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={score}
                onChange={(e) => {
                  setScore(e.target.value);
                  if (error) setError('');
                }}
                placeholder="68"
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink font-mono tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="to-qs" className="block text-xs font-semibold text-ink-secondary">
                {t.tryoutQuestionsLabel}
              </label>
              <input
                id="to-qs"
                type="number"
                min="1"
                max="300"
                value={totalQuestions}
                onChange={(e) => setTotalQuestions(e.target.value)}
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink font-mono tabular-nums"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="to-date" className="block text-xs font-semibold text-ink-secondary">
              {t.tryoutDateLabel}
            </label>
            <input
              id="to-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2.5 text-sm text-ink"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="to-weak" className="block text-xs font-semibold text-ink-secondary">
              {t.tryoutWeakSystemLabel}
            </label>
            <select
              id="to-weak"
              value={weakSystemId}
              onChange={(e) => setWeakSystemId(e.target.value)}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2.5 text-sm text-ink"
            >
              {SYLLABUS_SYSTEMS.map((sys) => (
                <option key={sys.id} value={sys.id}>
                  {String(sys.number).padStart(2, '0')}. {sys.title[lang]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="to-note" className="block text-xs font-semibold text-ink-secondary">
              {t.tryoutNoteLabel}
            </label>
            <textarea
              id="to-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.tryoutNotePlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted resize-y"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-status-red" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-teal-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-hover transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{t.saveTryout}</span>
          </button>
        </form>

        {/* Chart + History List */}
        <section className="lg:col-span-7 space-y-5">
          {logs.length === 0 ? (
            <div className="bg-surface border border-border-hairline rounded-xl p-10 text-center space-y-2">
              <p className="text-sm font-medium text-ink">{t.tryoutEmptyTitle}</p>
              <p className="text-xs text-ink-muted max-w-md mx-auto">{t.tryoutEmptyBody}</p>
            </div>
          ) : (
            <>
              <div className="bg-surface border border-border-hairline rounded-xl p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-sm font-semibold text-ink">{t.tryoutTrendTitle}</h2>
                  <span className="text-xs text-ink-muted">{t.tryoutPassLineLabel}</span>
                </div>
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-auto"
                  role="img"
                  aria-label={t.tryoutTrendTitle}
                >
                  {[0, 50, 66, 100].map((val) => (
                    <g key={val}>
                      <line
                        x1={padL}
                        x2={chartW - padR}
                        y1={yForScore(val)}
                        y2={yForScore(val)}
                        stroke={val === 66 ? 'var(--color-status-green)' : 'var(--color-border-hairline)'}
                        strokeDasharray={val === 66 ? '5 4' : undefined}
                        strokeWidth={val === 66 ? 1.5 : 1}
                      />
                      <text
                        x={padL - 8}
                        y={yForScore(val) + 4}
                        textAnchor="end"
                        fontSize="10"
                        fill={val === 66 ? 'var(--color-status-green)' : 'var(--color-ink-muted)'}
                        fontFamily="var(--font-mono)"
                      >
                        {val}%
                      </text>
                    </g>
                  ))}
                  {chronological.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="var(--color-teal-primary)"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      points={polylinePoints}
                    />
                  )}
                  {chronological.map((entry, idx) => {
                    const anchor =
                      chronological.length <= 1
                        ? 'middle'
                        : idx === 0
                          ? 'start'
                          : idx === chronological.length - 1
                            ? 'end'
                            : 'middle';
                    const shortLabel =
                      entry.name.length > 14 ? `${entry.name.slice(0, 13)}…` : entry.name;
                    return (
                      <g key={entry.id}>
                        <circle
                          cx={xForIdx(idx)}
                          cy={yForScore(entry.scorePercent)}
                          r="4.5"
                          fill="var(--color-surface)"
                          stroke="var(--color-teal-primary)"
                          strokeWidth="2.5"
                        />
                        <text
                          x={xForIdx(idx)}
                          y={chartH - 8}
                          textAnchor={anchor}
                          fontSize="10"
                          fill="var(--color-ink-muted)"
                        >
                          {shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
                {newestFirst.map((entry) => {
                  const weakSys = SYLLABUS_SYSTEMS.find((s) => s.id === entry.weakSystemId);
                  const aboveTarget = entry.scorePercent >= 66;
                  return (
                    <article key={entry.id} className="p-5 flex items-start justify-between gap-4">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <h3 className="text-base font-semibold text-ink">{entry.name}</h3>
                          <span
                            className={`font-mono text-sm font-semibold tabular-nums ${
                              aboveTarget ? 'text-status-green' : 'text-status-amber'
                            }`}
                          >
                            {entry.scorePercent}%
                          </span>
                        </div>
                        <p className="text-xs text-ink-muted tabular-nums">
                          {formatReadableDate(entry.date, lang)} · {entry.totalQuestions} {t.questionsUnit} · {t.tryoutWeakSystemLabel}: {weakSys?.title[lang] ?? (entry.weakSystemId || '—')}
                        </p>
                        {entry.note && (
                          <p className="text-sm text-ink-secondary pt-1 leading-relaxed">{entry.note}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteLog(entry.id)}
                        aria-label={`${t.deleteEntry}: ${entry.name}`}
                        className="p-2 rounded-md text-ink-muted hover:text-status-red hover:bg-status-red-soft transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
