import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Search,
  X,
} from 'lucide-react';
import type { ConfidenceStatus, Language } from '../types/study';
import type { TranslationDict } from '../data/translations';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { computeProgressStats, filterChapters } from '../utils/studyLogic';

interface SyllabusViewProps {
  lang: Language;
  t: TranslationDict;
  chapterStatuses: Record<string, ConfidenceStatus>;
  focusedSystemId?: string | null;
  onSetChapterStatus: (chapterId: string, status: ConfidenceStatus) => void;
}

export function SyllabusView({
  lang,
  t,
  chapterStatuses,
  focusedSystemId,
  onSetChapterStatus,
}: SyllabusViewProps) {
  const [query, setQuery] = useState('');
  const [systemFilter, setSystemFilter] = useState<string>(focusedSystemId || 'all');
  const [statusFilter, setStatusFilter] = useState<'all' | ConfidenceStatus>('all');
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    SYLLABUS_SYSTEMS.forEach((sys, i) => {
      initial[sys.id] = focusedSystemId ? sys.id === focusedSystemId : i < 2;
    });
    return initial;
  });

  useEffect(() => {
    if (focusedSystemId) {
      setSystemFilter('all');
      setExpanded((prev) => ({ ...prev, [focusedSystemId]: true }));
      const timer = window.setTimeout(() => {
        sectionRefs.current[focusedSystemId]?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [focusedSystemId]);

  const filteredSystems = filterChapters(SYLLABUS_SYSTEMS, chapterStatuses, {
    query,
    systemId: systemFilter,
    statusFilter,
  });

  const toggleSystem = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    SYLLABUS_SYSTEMS.forEach((s) => {
      next[s.id] = true;
    });
    setExpanded(next);
  };

  const collapseAll = () => {
    setExpanded({});
  };

  const handleToggleStatus = (chapterId: string, target: ConfidenceStatus) => {
    const current = chapterStatuses[chapterId] ?? 'unrated';
    onSetChapterStatus(chapterId, current === target ? 'unrated' : target);
  };

  const hasActiveFilters = query.trim() !== '' || systemFilter !== 'all' || statusFilter !== 'all';

  return (
    <div className="space-y-6">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
          {t.syllabusHeading}
        </h1>
        <p className="text-[15px] text-ink-secondary max-w-2xl">
          {t.syllabusLead}
        </p>
      </header>

      {/* Search & Filter Toolbar */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="syllabus-search" className="sr-only">
              {t.searchChaptersPlaceholder}
            </label>
            <input
              id="syllabus-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchChaptersPlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-surface pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-teal-primary"
            />
          </div>

          <div className="relative md:w-64">
            <label htmlFor="syllabus-system-filter" className="sr-only">
              {t.systemLabel}
            </label>
            <select
              id="syllabus-system-filter"
              value={systemFilter}
              onChange={(e) => setSystemFilter(e.target.value)}
              className="w-full appearance-none rounded-lg border border-border-hairline bg-surface pl-3.5 pr-9 py-2.5 text-sm text-ink focus:border-teal-primary cursor-pointer"
            >
              <option value="all">{t.allSystems}</option>
              {SYLLABUS_SYSTEMS.map((sys) => (
                <option key={sys.id} value={sys.id}>
                  {String(sys.number).padStart(2, '0')}. {sys.title[lang]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-ink-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-surface-muted p-1"
            role="group"
            aria-label={t.markChapterStatus}
          >
            {(
              [
                ['all', t.allStatuses],
                ['red', t.statusRed],
                ['amber', t.statusAmber],
                ['green', t.statusGreen],
                ['unrated', t.statusUnrated],
              ] as const
            ).map(([key, label]) => {
              const active = statusFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatusFilter(key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-ink-secondary">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSystemFilter('all');
                  setStatusFilter('all');
                }}
                className="inline-flex items-center gap-1 text-teal-primary hover:text-teal-hover cursor-pointer whitespace-nowrap shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.resetFilters}</span>
              </button>
            )}
            <button
              type="button"
              onClick={expandAll}
              className="hover:text-ink cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.expandAll}
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="hover:text-ink cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.collapseAll}
            </button>
          </div>
        </div>
      </div>

      {/* Systems Accordion List */}
      {filteredSystems.length === 0 ? (
        <div className="bg-surface border border-border-hairline rounded-xl p-10 text-center space-y-3">
          <p className="text-sm text-ink-secondary">{t.noChaptersMatch}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSystemFilter('all');
              setStatusFilter('all');
            }}
            className="text-sm font-semibold text-teal-primary hover:text-teal-hover cursor-pointer"
          >
            {t.resetFilters}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSystems.map((sys) => {
            const fullSys = SYLLABUS_SYSTEMS.find((s) => s.id === sys.id) ?? sys;
            const sysStats = computeProgressStats(fullSys.chapters, chapterStatuses);
            const isOpen = hasActiveFilters ? true : Boolean(expanded[sys.id]);

            return (
              <section
                key={sys.id}
                ref={(el) => {
                  sectionRefs.current[sys.id] = el;
                }}
                className="bg-surface border border-border-hairline rounded-xl overflow-hidden scroll-mt-20"
              >
                <button
                  type="button"
                  onClick={() => toggleSystem(sys.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-canvas/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                    )}
                    <div className="min-w-0">
                      <h2 className="text-base font-semibold text-ink truncate">
                        {String(sys.number).padStart(2, '0')}. {sys.title[lang]}
                      </h2>
                      <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
                        {fullSys.chapters.length} {t.chaptersCount} · {t.statusGreen}: {sysStats.green} · {t.statusAmber}: {sysStats.amber} · {t.statusRed}: {sysStats.red}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-teal-primary tabular-nums shrink-0">
                    {sysStats.readinessPercent}%
                  </span>
                </button>

                {isOpen && (
                  <div className="divide-y divide-border-hairline border-t border-border-hairline">
                    {sys.chapters.map((ch) => {
                      const status = chapterStatuses[ch.id] ?? 'unrated';
                      const otherLang = lang === 'id' ? 'en' : 'id';

                      return (
                        <div
                          key={ch.id}
                          className="px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5"
                        >
                          <div className="space-y-1 min-w-0">
                            <p className="text-sm font-medium text-ink leading-snug">
                              {ch.title[lang]}
                            </p>
                            <p className="text-xs text-ink-muted">
                              {ch.title[otherLang]} · {ch.highYieldNote[lang]}
                            </p>
                          </div>

                          <div
                            className="flex flex-wrap items-center gap-1.5 shrink-0"
                            role="group"
                            aria-label={`${t.markChapterStatus}: ${ch.title[lang]}`}
                          >
                            <button
                              type="button"
                              onClick={() => handleToggleStatus(ch.id, 'red')}
                              aria-pressed={status === 'red'}
                              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                status === 'red'
                                  ? 'bg-status-red-soft border-status-red text-status-red'
                                  : 'bg-surface border-border-hairline text-ink-secondary hover:border-status-red/50 hover:text-status-red'
                              }`}
                            >
                              <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.statusRed}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleStatus(ch.id, 'amber')}
                              aria-pressed={status === 'amber'}
                              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                status === 'amber'
                                  ? 'bg-status-amber-soft border-status-amber text-status-amber'
                                  : 'bg-surface border-border-hairline text-ink-secondary hover:border-status-amber/50 hover:text-status-amber'
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.statusAmber}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleStatus(ch.id, 'green')}
                              aria-pressed={status === 'green'}
                              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                status === 'green'
                                  ? 'bg-status-green-soft border-status-green text-status-green'
                                  : 'bg-surface border-border-hairline text-ink-secondary hover:border-status-green/50 hover:text-status-green'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.statusGreen}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
