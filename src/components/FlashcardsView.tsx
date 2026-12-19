import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import type {
  FlashcardItem,
  FlashcardMastery,
  Language,
  SpacedReviewMeta,
} from '../types/study';
import type { TranslationDict } from '../data/translations';
import { HIGH_YIELD_FLASHCARDS } from '../data/flashcards';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { filterFlashcards, formatReadableDate, getTodayIsoDate } from '../utils/studyLogic';
import { isDueTodayOrOverdue } from '../utils/clinicalLogic';

interface FlashcardsViewProps {
  lang: Language;
  t: TranslationDict;
  flashcardStatuses: Record<string, FlashcardMastery>;
  flashcardReviews: Record<string, SpacedReviewMeta>;
  customFlashcards: FlashcardItem[];
  onSetCardMastery: (cardId: string, status: FlashcardMastery) => void;
  onAddCustomCard: (card: Omit<FlashcardItem, 'id'>) => void;
  onDeleteCustomCard: (cardId: string) => void;
}

export function FlashcardsView({
  lang,
  t,
  flashcardStatuses,
  flashcardReviews,
  customFlashcards,
  onSetCardMastery,
  onAddCustomCard,
  onDeleteCustomCard,
}: FlashcardsViewProps) {
  const [mode, setMode] = useState<'deck' | 'sheet'>('deck');
  const [filter, setFilter] = useState<'all' | 'due' | 'review' | 'mastered'>('all');
  const [query, setQuery] = useState('');
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  // Custom creator form
  const [showCreator, setShowCreator] = useState(false);
  const [cTitle, setCTitle] = useState('');
  const [cPrompt, setCPrompt] = useState('');
  const [cAnswer, setCAnswer] = useState('');
  const [cTip, setCTip] = useState('');
  const [cSystemId, setCSystemId] = useState(SYLLABUS_SYSTEMS[0].id);
  const [cError, setCError] = useState('');

  const today = getTodayIsoDate();
  const allCards = [...customFlashcards, ...HIGH_YIELD_FLASHCARDS];
  const dueCount = allCards.filter((c) => isDueTodayOrOverdue(flashcardReviews[c.id], today)).length;

  const baseFiltered = filterFlashcards(allCards, flashcardStatuses, {
    query,
    filter: filter === 'due' ? 'all' : filter,
  });
  const filtered =
    filter === 'due'
      ? baseFiltered.filter((c) => isDueTodayOrOverdue(flashcardReviews[c.id], today))
      : baseFiltered;

  const masteredCount = allCards.filter(
    (c) => flashcardStatuses[c.id] === 'mastered',
  ).length;

  const safeIndex = filtered.length > 0 ? cardIndex % filtered.length : 0;
  const activeCard = filtered[safeIndex] ?? null;

  const getSystemTitle = (systemId: string) =>
    SYLLABUS_SYSTEMS.find((s) => s.id === systemId)?.title[lang] ?? systemId;

  const goPrev = () => {
    if (filtered.length === 0) return;
    setRevealed(false);
    setCardIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const goNext = () => {
    if (filtered.length === 0) return;
    setRevealed(false);
    setCardIndex((prev) => (prev + 1) % filtered.length);
  };

  const handleMark = (status: FlashcardMastery) => {
    if (!activeCard) return;
    onSetCardMastery(activeCard.id, status);
    setRevealed(false);
    if (filtered.length > 1) {
      setCardIndex((prev) => (prev + 1) % filtered.length);
    }
  };

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim() || !cPrompt.trim() || !cAnswer.trim()) {
      setCError(lang === 'id' ? 'Isi judul, pertanyaan, dan jawaban terlebih dahulu.' : 'Please enter title, prompt, and answer.');
      return;
    }
    setCError('');
    onAddCustomCard({
      systemId: cSystemId,
      title: { id: cTitle.trim(), en: cTitle.trim() },
      prompt: { id: cPrompt.trim(), en: cPrompt.trim() },
      answer: { id: cAnswer.trim(), en: cAnswer.trim() },
      memoryTip: {
        id: cTip.trim() || (lang === 'id' ? 'Kartu buatan pribadi.' : 'Personal custom flashcard.'),
        en: cTip.trim() || 'Personal custom flashcard.',
      },
      isCustom: true,
    });
    setCTitle('');
    setCPrompt('');
    setCAnswer('');
    setCTip('');
    setShowCreator(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-hairline pb-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
            {t.flashcardsHeading}
          </h1>
          <p className="text-[15px] text-ink-secondary">{t.flashcardsLead}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <p className="text-xs font-mono text-ink-muted tabular-nums whitespace-nowrap">
            {masteredCount} / {allCards.length} {t.flashcardsMasteredCount}
          </p>
          <button
            type="button"
            onClick={() => setShowCreator((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-hover transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'id' ? 'Buat Kartu' : 'New Card'}</span>
          </button>
        </div>
      </header>

      {showCreator && (
        <form onSubmit={handleCreate} noValidate className="bg-surface border border-border-hairline rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-ink">
            {lang === 'id' ? 'Buat Kartu Cepat Pribadi' : 'Create Custom Flashcard'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="block text-xs font-medium text-ink-secondary">{lang === 'id' ? 'Judul Topik *' : 'Title *'}</span>
              <input value={cTitle} onChange={(e) => setCTitle(e.target.value)} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink" placeholder="e.g., Kriteria Wells DVT" />
            </label>
            <label className="space-y-1">
              <span className="block text-xs font-medium text-ink-secondary">{lang === 'id' ? 'Sistem Organ' : 'Organ System'}</span>
              <select value={cSystemId} onChange={(e) => setCSystemId(e.target.value)} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink">
                {SYLLABUS_SYSTEMS.map((s) => (
                  <option key={s.id} value={s.id}>{String(s.number).padStart(2, '0')}. {s.title[lang]}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="block space-y-1">
            <span className="block text-xs font-medium text-ink-secondary">{lang === 'id' ? 'Pertanyaan *' : 'Prompt / Question *'}</span>
            <input value={cPrompt} onChange={(e) => setCPrompt(e.target.value)} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink" />
          </label>
          <label className="block space-y-1">
            <span className="block text-xs font-medium text-ink-secondary">{lang === 'id' ? 'Jawaban Inti *' : 'Answer *'}</span>
            <textarea rows={2} value={cAnswer} onChange={(e) => setCAnswer(e.target.value)} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink resize-y" />
          </label>
          <label className="block space-y-1">
            <span className="block text-xs font-medium text-ink-secondary">{t.memoryTipLabel} ({lang === 'id' ? 'opsional' : 'optional'})</span>
            <input value={cTip} onChange={(e) => setCTip(e.target.value)} className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink" />
          </label>
          {cError && <p className="text-xs font-medium text-status-red" role="alert">{cError}</p>}
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowCreator(false)} className="rounded-lg border border-border-hairline px-3.5 py-2 text-xs text-ink-secondary cursor-pointer">
              {t.cancelLabel}
            </button>
            <button type="submit" className="rounded-lg bg-teal-primary px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover cursor-pointer">
              {lang === 'id' ? 'Simpan Kartu' : 'Save Card'}
            </button>
          </div>
        </form>
      )}

      {/* Mode & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex rounded-lg bg-surface-muted p-1"
            role="group"
            aria-label={lang === 'id' ? 'Mode tampilan' : 'View mode'}
          >
            <button
              type="button"
              onClick={() => setMode('deck')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'deck' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {t.modeDeck}
            </button>
            <button
              type="button"
              onClick={() => setMode('sheet')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'sheet' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {t.modeCheatSheet}
            </button>
          </div>

          <div
            className="inline-flex flex-wrap rounded-lg bg-surface-muted p-1"
            role="group"
            aria-label={lang === 'id' ? 'Filter kartu' : 'Card filter'}
          >
            {(
              [
                ['all', t.filterAllCards],
                ['due', `${lang === 'id' ? 'Jatuh Tempo' : 'Due Today'} (${dueCount})`],
                ['review', t.filterReviewCards],
                ['mastered', t.filterMasteredCards],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFilter(key);
                  setCardIndex(0);
                  setRevealed(false);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === key ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative md:w-72">
          <Search
            className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="flashcard-search" className="sr-only">
            {t.searchCardsPlaceholder}
          </label>
          <input
            id="flashcard-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCardIndex(0);
              setRevealed(false);
            }}
            placeholder={t.searchCardsPlaceholder}
            className="w-full rounded-lg border border-border-hairline bg-surface pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-muted"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface border border-border-hairline rounded-xl p-10 text-center space-y-3">
          <p className="text-sm text-ink-secondary">{t.noCardsMatch}</p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="text-sm font-semibold text-teal-primary hover:text-teal-hover cursor-pointer"
          >
            {t.resetFilters}
          </button>
        </div>
      ) : mode === 'deck' && activeCard ? (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-ink-muted tabular-nums">
            <span>
              {t.cardCounter} {safeIndex + 1} / {filtered.length} · {getSystemTitle(activeCard.systemId)}
            </span>
            <span>
              {flashcardReviews[activeCard.id]
                ? `${lang === 'id' ? 'Ulang berikutnya:' : 'Next review:'} ${formatReadableDate(flashcardReviews[activeCard.id].dueDate, lang)}`
                : flashcardStatuses[activeCard.id] === 'mastered'
                  ? t.filterMasteredCards
                  : flashcardStatuses[activeCard.id] === 'review'
                    ? t.filterReviewCards
                    : t.statusUnrated}
            </span>
          </div>

          <article className="bg-surface border border-border-hairline rounded-xl p-6 sm:p-8 space-y-6 min-h-[280px] flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold text-teal-primary">
                  {activeCard.title[lang]}
                </p>
                {activeCard.isCustom && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustomCard(activeCard.id)}
                    aria-label={`${lang === 'id' ? 'Hapus kartu:' : 'Delete card:'} ${activeCard.title[lang]}`}
                    className="p-1 rounded text-ink-muted hover:text-status-red cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-medium text-ink leading-snug">
                {activeCard.prompt[lang]}
              </h2>

              {revealed && (
                <div className="pt-5 border-t border-border-hairline space-y-4">
                  <p className="text-[15px] text-ink leading-relaxed">
                    {activeCard.answer[lang]}
                  </p>
                  <div className="rounded-lg bg-teal-soft/70 px-4 py-3 space-y-1">
                    <p className="text-xs font-semibold text-teal-primary">{t.memoryTipLabel}</p>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {activeCard.memoryTip[lang]}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setRevealed((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-lg bg-teal-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {revealed ? (
                  <>
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                    <span>{t.hideAnswer}</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>{t.revealAnswer}</span>
                  </>
                )}
              </button>

              {revealed && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleMark('review')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-status-amber/50 bg-status-amber-soft px-3.5 py-2 text-xs font-semibold text-status-amber hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.markReviewAgain} (1d)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMark('mastered')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-status-green/50 bg-status-green-soft px-3.5 py-2 text-xs font-semibold text-status-green hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.markMastered}</span>
                  </button>
                </div>
              )}
            </div>
          </article>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-4 py-2 text-sm font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.prevCard}</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-hairline bg-surface px-4 py-2 text-sm font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
            >
              <span>{t.nextCard}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
          {filtered.map((card) => {
            const mastery = flashcardStatuses[card.id] ?? 'unseen';
            return (
              <article key={card.id} className="p-5 sm:p-6 space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs text-ink-muted">
                      {getSystemTitle(card.systemId)}
                    </p>
                    <h2 className="text-base font-semibold text-ink">
                      {card.title[lang]}
                    </h2>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSetCardMastery(card.id, mastery === 'review' ? 'unseen' : 'review')}
                      aria-pressed={mastery === 'review'}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        mastery === 'review'
                          ? 'bg-status-amber-soft border-status-amber text-status-amber'
                          : 'border-border-hairline text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {t.markReviewAgain}
                    </button>
                    <button
                      type="button"
                      onClick={() => onSetCardMastery(card.id, mastery === 'mastered' ? 'unseen' : 'mastered')}
                      aria-pressed={mastery === 'mastered'}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        mastery === 'mastered'
                          ? 'bg-status-green-soft border-status-green text-status-green'
                          : 'border-border-hairline text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {t.markMastered}
                    </button>
                    {card.isCustom && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomCard(card.id)}
                        className="p-1.5 rounded text-ink-muted hover:text-status-red cursor-pointer"
                        aria-label={`${lang === 'id' ? 'Hapus:' : 'Delete:'} ${card.title[lang]}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-sm text-ink leading-relaxed">{card.answer[lang]}</p>
                <p className="text-xs text-teal-primary font-medium">
                  {t.memoryTipLabel}: <span className="text-ink-secondary font-normal">{card.memoryTip[lang]}</span>
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
