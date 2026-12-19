import { useState, type FormEvent } from 'react';
import { CheckCircle2, Plus, Search, Trash2 } from 'lucide-react';
import type { ErrorLogEntry, Language, MistakeType } from '../types/study';
import type { TranslationDict } from '../data/translations';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { filterErrorLogs, formatReadableDate, getTodayIsoDate } from '../utils/studyLogic';
import { isDueTodayOrOverdue } from '../utils/clinicalLogic';

interface ErrorLogViewProps {
  lang: Language;
  t: TranslationDict;
  entries: ErrorLogEntry[];
  onAddEntry: (entry: Omit<ErrorLogEntry, 'id' | 'createdAt'>) => void;
  onDeleteEntry: (id: string) => void;
  onMarkReviewed: (id: string) => void;
}

const MISTAKE_TYPES: MistakeType[] = [
  'concept',
  'careless',
  'misread',
  'management',
  'pharmacology',
];

export function ErrorLogView({
  lang,
  t,
  entries,
  onAddEntry,
  onDeleteEntry,
  onMarkReviewed,
}: ErrorLogViewProps) {
  const [topic, setTopic] = useState('');
  const [systemId, setSystemId] = useState(SYLLABUS_SYSTEMS[0].id);
  const [mistakeType, setMistakeType] = useState<MistakeType>('concept');
  const [takeaway, setTakeaway] = useState('');
  const [sourceNote, setSourceNote] = useState('');
  const [formError, setFormError] = useState('');

  const [query, setQuery] = useState('');
  const [filterSystem, setFilterSystem] = useState('all');
  const [filterMistake, setFilterMistake] = useState<'all' | MistakeType>('all');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTopic = topic.trim();
    const cleanTakeaway = takeaway.trim();
    if (!cleanTopic || !cleanTakeaway) {
      setFormError(t.validationErrorRequired);
      return;
    }
    setFormError('');
    onAddEntry({
      topic: cleanTopic,
      systemId,
      mistakeType,
      takeaway: cleanTakeaway,
      sourceNote: sourceNote.trim(),
    });
    setTopic('');
    setTakeaway('');
    setSourceNote('');
  };

  const filtered = filterErrorLogs(entries, {
    query,
    systemId: filterSystem,
    mistakeType: filterMistake,
  });

  const formatEntryDate = (iso: string) => {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return '';
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(dt);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
          {t.errorLogHeading}
        </h1>
        <p className="text-[15px] text-ink-secondary max-w-2xl">
          {t.errorLogLead}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Add Entry Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-5 bg-surface border border-border-hairline rounded-xl p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-medium text-ink">
            {t.addEntryTitle}
          </h2>

          <div className="space-y-1.5">
            <label htmlFor="error-topic" className="block text-xs font-semibold text-ink-secondary">
              {t.topicLabel} <span className="text-status-red">*</span>
            </label>
            <input
              id="error-topic"
              type="text"
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder={t.topicPlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-teal-primary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="error-system" className="block text-xs font-semibold text-ink-secondary">
                {t.systemLabel}
              </label>
              <select
                id="error-system"
                value={systemId}
                onChange={(e) => setSystemId(e.target.value)}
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
              <label htmlFor="error-type" className="block text-xs font-semibold text-ink-secondary">
                {t.mistakeTypeLabel}
              </label>
              <select
                id="error-type"
                value={mistakeType}
                onChange={(e) => setMistakeType(e.target.value as MistakeType)}
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2.5 text-sm text-ink"
              >
                {MISTAKE_TYPES.map((mt) => (
                  <option key={mt} value={mt}>
                    {t.mistakeTypes[mt]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="error-takeaway" className="block text-xs font-semibold text-ink-secondary">
              {t.takeawayLabel} <span className="text-status-red">*</span>
            </label>
            <textarea
              id="error-takeaway"
              rows={4}
              value={takeaway}
              onChange={(e) => {
                setTakeaway(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder={t.takeawayPlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-teal-primary resize-y"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="error-source" className="block text-xs font-semibold text-ink-secondary">
              {t.sourceNoteLabel}
            </label>
            <input
              id="error-source"
              type="text"
              value={sourceNote}
              onChange={(e) => setSourceNote(e.target.value)}
              placeholder={t.sourceNotePlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-teal-primary"
            />
          </div>

          {formError && (
            <p className="text-xs font-medium text-status-red" role="alert">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-teal-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-hover transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{t.saveEntry}</span>
          </button>
        </form>

        {/* Entries List */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="error-search" className="sr-only">
                {t.searchErrorsPlaceholder}
              </label>
              <input
                id="error-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchErrorsPlaceholder}
                className="w-full rounded-lg border border-border-hairline bg-surface pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-muted"
              />
            </div>

            <label htmlFor="error-filter-system" className="sr-only">
              {t.systemLabel}
            </label>
            <select
              id="error-filter-system"
              value={filterSystem}
              onChange={(e) => setFilterSystem(e.target.value)}
              className="rounded-lg border border-border-hairline bg-surface px-3 py-2 text-sm text-ink sm:w-44"
            >
              <option value="all">{t.allSystems}</option>
              {SYLLABUS_SYSTEMS.map((sys) => (
                <option key={sys.id} value={sys.id}>
                  {sys.title[lang]}
                </option>
              ))}
            </select>

            <label htmlFor="error-filter-mistake" className="sr-only">
              {t.mistakeTypeLabel}
            </label>
            <select
              id="error-filter-mistake"
              value={filterMistake}
              onChange={(e) => setFilterMistake(e.target.value as 'all' | MistakeType)}
              className="rounded-lg border border-border-hairline bg-surface px-3 py-2 text-sm text-ink sm:w-40"
            >
              <option value="all">{t.allMistakeTypes}</option>
              {MISTAKE_TYPES.map((mt) => (
                <option key={mt} value={mt}>
                  {t.mistakeTypes[mt]}
                </option>
              ))}
            </select>
          </div>

          <p className="text-xs text-ink-muted tabular-nums">
            {filtered.length} / {entries.length} {t.entriesCount}
          </p>

          {entries.length === 0 ? (
            <div className="bg-surface border border-border-hairline rounded-xl p-10 text-center space-y-2">
              <p className="text-sm font-medium text-ink">{t.noErrorLogsTitle}</p>
              <p className="text-xs text-ink-muted max-w-md mx-auto">{t.noErrorLogsBody}</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-surface border border-border-hairline rounded-xl p-8 text-center">
              <p className="text-sm text-ink-secondary">{t.noFilteredErrors}</p>
            </div>
          ) : (
            <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
              {filtered.map((entry) => {
                const sys = SYLLABUS_SYSTEMS.find((s) => s.id === entry.systemId);
                const today = getTodayIsoDate();
                const isDue = isDueTodayOrOverdue(entry.review, today);
                return (
                  <article key={entry.id} className="p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1 min-w-0">
                        <h3 className="text-base font-semibold text-ink leading-snug">
                          {entry.topic}
                        </h3>
                        <p className="text-xs text-ink-muted">
                          {sys?.title[lang] ?? entry.systemId} · {t.mistakeTypes[entry.mistakeType]}
                          {entry.createdAt ? ` · ${formatEntryDate(entry.createdAt)}` : ''}
                          {entry.review && (
                            <span className={isDue ? ' text-status-amber font-medium' : ' text-status-green'}>
                              {' '}· {isDue
                                ? (lang === 'id' ? 'Jatuh tempo hari ini' : 'Due today')
                                : `${lang === 'id' ? 'Ulang:' : 'Next:'} ${formatReadableDate(entry.review.dueDate, lang)}`}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onMarkReviewed(entry.id)}
                          aria-label={`${lang === 'id' ? 'Sudah diulas:' : 'Mark reviewed:'} ${entry.topic}`}
                          title={lang === 'id' ? 'Tandai sudah diulas (jadwalkan ulang otomatis)' : 'Mark reviewed (schedule next spaced review)'}
                          className="p-2 rounded-md text-ink-muted hover:text-status-green hover:bg-status-green-soft transition-colors cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteEntry(entry.id)}
                          aria-label={`${t.deleteEntry}: ${entry.topic}`}
                          className="p-2 rounded-md text-ink-muted hover:text-status-red hover:bg-status-red-soft transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {entry.takeaway}
                    </p>
                    {entry.sourceNote && (
                      <p className="text-xs text-ink-muted italic">{entry.sourceNote}</p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
