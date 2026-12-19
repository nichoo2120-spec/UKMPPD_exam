import { useState } from 'react';
import {
  AlertTriangle,
  FlaskConical,
  KeyRound,
  Pill,
  Search,
  X,
} from 'lucide-react';
import type { Language } from '../types/study';
import { SKDI_4A_CHEAT_SHEETS } from '../data/skdi4aCheatSheets';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';

interface CheatSheetsViewProps {
  lang: Language;
}

export function CheatSheetsView({ lang }: CheatSheetsViewProps) {
  const [query, setQuery] = useState('');
  const [systemFilter, setSystemFilter] = useState('all');

  const q = query.trim().toLowerCase();
  const filtered = SKDI_4A_CHEAT_SHEETS.filter((item) => {
    if (systemFilter !== 'all' && item.systemId !== systemFilter) return false;
    if (!q) return true;
    const sys = SYLLABUS_SYSTEMS.find((s) => s.id === item.systemId);
    return (
      item.title.id.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.keywords.id.toLowerCase().includes(q) ||
      item.keywords.en.toLowerCase().includes(q) ||
      item.goldStandard.id.toLowerCase().includes(q) ||
      item.goldStandard.en.toLowerCase().includes(q) ||
      item.firstLineTherapy.id.toLowerCase().includes(q) ||
      item.firstLineTherapy.en.toLowerCase().includes(q) ||
      item.redFlags.id.toLowerCase().includes(q) ||
      item.redFlags.en.toLowerCase().includes(q) ||
      (sys?.title.id.toLowerCase().includes(q) ?? false) ||
      (sys?.title.en.toLowerCase().includes(q) ?? false)
    );
  });

  const activeSystems = SYLLABUS_SYSTEMS.filter((sys) =>
    SKDI_4A_CHEAT_SHEETS.some((item) => item.systemId === sys.id),
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
            {lang === 'id' ? 'Ringkasan Cepat SKDI 4A' : 'High-Yield SKDI 4A Cheat Sheets'}
          </h1>
          <span className="font-mono text-xs font-medium text-teal-primary tabular-nums">
            {filtered.length} / {SKDI_4A_CHEAT_SHEETS.length}{' '}
            {lang === 'id' ? 'kondisi' : 'conditions'}
          </span>
        </div>
        <p className="text-[15px] text-ink-secondary max-w-2xl">
          {lang === 'id'
            ? 'Kartu 1 layar ringkas berisi kata kunci soal, baku emas diagnosis, terapi lini pertama beserta dosis dewasa standar, dan red flags untuk kilas cepat sebelum ujian.'
            : 'Scannable 1-screen cards covering exam keywords, gold standard diagnosis, first-line adult dosing, and red flags for rapid pre-exam review.'}
        </p>
      </header>

      {/* Search & System Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'id'
                ? 'Cari penyakit, kata kunci, obat...'
                : 'Search disease, keyword, drug...'
            }
            data-testid="cheat-sheet-search"
            className={`w-full rounded-lg border border-border-hairline bg-surface pl-10 py-2.5 text-sm text-ink placeholder:text-ink-muted ${
              query ? 'pr-9' : 'pr-4'
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={lang === 'id' ? 'Hapus pencarian' : 'Clear search'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <select
          value={systemFilter}
          onChange={(e) => setSystemFilter(e.target.value)}
          aria-label={lang === 'id' ? 'Filter sistem SKDI' : 'Filter SKDI system'}
          className="sm:w-64 rounded-lg border border-border-hairline bg-surface px-3 py-2.5 text-sm text-ink"
        >
          <option value="all">
            {lang === 'id'
              ? `Semua Sistem (${SKDI_4A_CHEAT_SHEETS.length})`
              : `All Systems (${SKDI_4A_CHEAT_SHEETS.length})`}
          </option>
          {activeSystems.map((sys) => {
            const cnt = SKDI_4A_CHEAT_SHEETS.filter((item) => item.systemId === sys.id).length;
            return (
              <option key={sys.id} value={sys.id}>
                {String(sys.number).padStart(2, '0')}. {sys.title[lang]} ({cnt})
              </option>
            );
          })}
        </select>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-surface border border-border-hairline rounded-xl p-10 text-center space-y-2">
          <p className="text-sm text-ink-secondary">
            {lang === 'id'
              ? 'Tidak ada kartu SKDI 4A yang cocok dengan pencarianmu.'
              : 'No SKDI 4A cheat sheets match your search.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSystemFilter('all');
            }}
            className="text-xs font-semibold text-teal-primary hover:underline cursor-pointer"
          >
            {lang === 'id' ? 'Reset pencarian' : 'Reset search'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((card) => {
            const sys = SYLLABUS_SYSTEMS.find((s) => s.id === card.systemId);
            return (
              <article
                key={card.id}
                data-testid={`cheat-card-${card.id}`}
                className="bg-surface border border-border-hairline rounded-xl p-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3 border-b border-border-hairline pb-3">
                    <div className="min-w-0">
                      <h2 className="font-display text-lg font-medium text-ink leading-snug">
                        {card.title[lang]}
                      </h2>
                      <p className="text-xs text-ink-muted mt-0.5">
                        {sys?.title[lang]}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-teal-soft text-teal-primary shrink-0">
                      SKDI 4A
                    </span>
                  </div>

                  <dl className="space-y-3 text-sm">
                    <div className="space-y-1">
                      <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
                        <KeyRound className="w-3.5 h-3.5 text-teal-primary shrink-0" aria-hidden="true" />
                        <span>{lang === 'id' ? 'Kata Kunci Soal' : 'Exam Keywords'}</span>
                      </dt>
                      <dd className="text-ink leading-relaxed text-[13px]">
                        {card.keywords[lang]}
                      </dd>
                    </div>

                    <div className="space-y-1">
                      <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
                        <FlaskConical className="w-3.5 h-3.5 text-teal-primary shrink-0" aria-hidden="true" />
                        <span>{lang === 'id' ? 'Gold Standard Diagnosis' : 'Gold Standard Diagnosis'}</span>
                      </dt>
                      <dd className="text-ink leading-relaxed text-[13px]">
                        {card.goldStandard[lang]}
                      </dd>
                    </div>

                    <div className="rounded-lg bg-teal-soft/55 border border-border-hairline p-3 space-y-1">
                      <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-primary">
                        <Pill className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{lang === 'id' ? 'Terapi Lini Pertama (Dosis Dewasa)' : 'First-Line Therapy (Adult Dosing)'}</span>
                      </dt>
                      <dd className="text-ink leading-relaxed text-[13px]">
                        {card.firstLineTherapy[lang]}
                      </dd>
                    </div>

                    <div className="rounded-lg bg-status-red-soft/65 p-3 space-y-1">
                      <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-status-red">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{lang === 'id' ? 'Red Flags' : 'Red Flags'}</span>
                      </dt>
                      <dd className="text-ink leading-relaxed text-[13px]">
                        {card.redFlags[lang]}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="text-xs text-ink-muted leading-relaxed">
        {lang === 'id'
          ? 'Catatan belajar: Dosis yang ditampilkan adalah dosis dewasa standar untuk persiapan ujian — selalu sesuaikan dengan panduan PPK Kemenkes terbaru, fungsi organ, berat badan, dan kondisi klinis pasien.'
          : 'Study note: Doses shown are standard adult reference doses for exam prep — always verify against current national guidelines, organ function, weight, and patient-specific factors.'}
      </p>
    </div>
  );
}
