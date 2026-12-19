import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  FileCheck2,
  FolderOpen,
  Info,
  Landmark,
  Plus,
  Trash2,
} from 'lucide-react';
import type {
  Language,
  ResourceCategory,
  ResourceItem,
  TabId,
} from '../types/study';
import type { TranslationDict } from '../data/translations';
import { CURATED_RESOURCES } from '../data/seedData';
import { CBT_QUESTION_BANK } from '../data/cbtQuestions';
import { OSCE_STATIONS } from '../data/osceStations';
import { ALL_CHAPTERS, SYLLABUS_SYSTEMS } from '../data/syllabus';
import { filterResources, isSafeHttpUrl } from '../utils/studyLogic';

interface ResourceVaultViewProps {
  lang: Language;
  t: TranslationDict;
  customResources: ResourceItem[];
  onAddResource: (resource: Omit<ResourceItem, 'id'>) => void;
  onDeleteResource: (id: string) => void;
  onNavigateTab: (tab: TabId, systemId?: string) => void;
}

const SECTION_ORDER: ResourceCategory[] = [
  'guideline',
  'tryout',
  'official',
  'personal',
];

export function ResourceVaultView({
  lang,
  t,
  customResources,
  onAddResource,
  onDeleteResource,
  onNavigateTab,
}: ResourceVaultViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | ResourceCategory>('all');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('personal');
  const [systemId, setSystemId] = useState<string>('');
  const [formError, setFormError] = useState('');

  const allResources = [...customResources, ...CURATED_RESOURCES];
  const filtered = filterResources(allResources, categoryFilter);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanUrl = url.trim();
    if (!cleanTitle || !cleanUrl) {
      setFormError(t.missingBookmarkFields);
      return;
    }
    if (!isSafeHttpUrl(cleanUrl)) {
      setFormError(t.invalidUrlError);
      return;
    }
    setFormError('');
    const note = description.trim();
    onAddResource({
      title: cleanTitle,
      url: cleanUrl,
      description: { id: note, en: note },
      category,
      sourceType: 'personal',
      systemId: systemId || undefined,
      isCustom: true,
    });
    setTitle('');
    setUrl('');
    setDescription('');
    setSystemId('');
  };

  const getSourceLabel = (sourceType: ResourceItem['sourceType']) => {
    if (sourceType === 'official') return t.badgeOfficial;
    if (sourceType === 'community') return t.badgeCommunity;
    return t.badgePersonal;
  };

  const getSystemLabel = (id?: string) => {
    if (!id) return null;
    const match = SYLLABUS_SYSTEMS.find((s) => s.id === id);
    return match ? match.title[lang] : null;
  };

  const getSectionIcon = (cat: ResourceCategory) => {
    if (cat === 'guideline') return BookOpen;
    if (cat === 'tryout') return FileCheck2;
    if (cat === 'official') return Landmark;
    return FolderOpen;
  };

  const getSectionHint = (cat: ResourceCategory) => {
    if (cat === 'guideline') {
      return lang === 'id'
        ? 'Standar resmi cakupan bab SKDI & panduan terapi PPK Kemenkes.'
        : 'Official SKDI chapter scope and Kemenkes treatment guidelines.';
    }
    if (cat === 'tryout') {
      return lang === 'id'
        ? 'Latihan soal CBT 150 soal & tryout mandiri dari platform tepercaya.'
        : 'Full 150-question CBT mock tryouts and mobile question banks.';
    }
    if (cat === 'official') {
      return lang === 'id'
        ? 'Situs resmi jadwal ujian, pengumuman, dan regulasi dokter Indonesia.'
        : 'Official sites for exam schedules, announcements, and regulations.';
    }
    return lang === 'id'
      ? 'Link PDF atau Google Drive pribadimu. Jika diberi label sistem, otomatis tampil juga di Silabus.'
      : 'Your own saved PDFs or Google Drive links. Tagged items also appear inside the matching Syllabus chapter.';
  };

  const renderResourceRow = (item: ResourceItem) => {
    const systemLabel = getSystemLabel(item.systemId);
    return (
      <article key={item.id} className="p-5 flex items-start justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-ink-muted">
            <span
              className={
                item.sourceType === 'official'
                  ? 'text-teal-primary font-semibold'
                  : item.sourceType === 'community'
                    ? 'text-status-amber font-semibold'
                    : 'text-ink-secondary font-semibold'
              }
            >
              {getSourceLabel(item.sourceType)}
            </span>
            {systemLabel && (
              <>
                <span aria-hidden="true"> · </span>
                <button
                  type="button"
                  onClick={() => onNavigateTab('syllabus', item.systemId)}
                  className="text-teal-primary hover:underline cursor-pointer"
                >
                  {systemLabel}
                </button>
              </>
            )}
          </p>
          <h3 className="text-base font-semibold text-ink leading-snug">{item.title}</h3>
          {item.description[lang] && (
            <p className="text-sm text-ink-secondary leading-relaxed">
              {item.description[lang]}
            </p>
          )}
          <div className="pt-1">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-primary hover:text-teal-hover"
            >
              <span>{t.openLink}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {item.isCustom && (
          <button
            type="button"
            onClick={() => onDeleteResource(item.id)}
            aria-label={`${t.deleteBookmark}: ${item.title}`}
            className="p-2 rounded-md text-ink-muted hover:text-status-red hover:bg-status-red-soft transition-colors shrink-0 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </article>
    );
  };

  const visibleSections =
    categoryFilter === 'all'
      ? SECTION_ORDER.filter((cat) =>
          cat === 'personal' ? true : filtered.some((item) => item.category === cat),
        )
      : [categoryFilter];

  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
          {t.resourcesHeading}
        </h1>
        <p className="text-[15px] text-ink-secondary max-w-2xl">{t.resourcesLead}</p>
      </header>

      {/* Direct In-App Quick Jump Cards (Built-in Chapters & Practice) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4" aria-label={lang === 'id' ? 'Materi bawaan aplikasi' : 'Built-in study material'}>
        <button
          type="button"
          onClick={() => onNavigateTab('syllabus')}
          className="text-left bg-surface border border-border-hairline rounded-xl p-5 hover:border-teal-primary transition-colors cursor-pointer group flex flex-col justify-between gap-3"
        >
          <div className="flex items-start justify-between gap-3">
            <BookOpen className="w-5 h-5 text-teal-primary shrink-0" aria-hidden="true" />
            <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-teal-primary transition-colors" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-ink">
              {lang === 'id' ? `Silabus 13 Sistem (${ALL_CHAPTERS.length} Bab)` : `13 Systems Syllabus (${ALL_CHAPTERS.length} Topics)`}
            </h2>
            <p className="text-xs text-ink-secondary">
              {lang === 'id'
                ? 'Tandai progres tiap bab & buka PDF terkait langsung di dalamnya.'
                : 'Track each chapter and open linked PDFs right inside the chapter.'}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('cbtDrill')}
          className="text-left bg-surface border border-border-hairline rounded-xl p-5 hover:border-teal-primary transition-colors cursor-pointer group flex flex-col justify-between gap-3"
        >
          <div className="flex items-start justify-between gap-3">
            <FileCheck2 className="w-5 h-5 text-teal-primary shrink-0" aria-hidden="true" />
            <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-teal-primary transition-colors" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-ink">
              {lang === 'id' ? `Latihan CBT (${CBT_QUESTION_BANK.length} Soal)` : `CBT Practice (${CBT_QUESTION_BANK.length} Questions)`}
            </h2>
            <p className="text-xs text-ink-secondary">
              {lang === 'id'
                ? 'Simulasi vinyet berwaktu langsung di dalam aplikasi.'
                : 'Timed clinical vignette practice built right into the app.'}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('osce')}
          className="text-left bg-surface border border-border-hairline rounded-xl p-5 hover:border-teal-primary transition-colors cursor-pointer group flex flex-col justify-between gap-3"
        >
          <div className="flex items-start justify-between gap-3">
            <ClipboardCheck className="w-5 h-5 text-teal-primary shrink-0" aria-hidden="true" />
            <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-teal-primary transition-colors" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-ink">
              {lang === 'id' ? `Stase OSCE (${OSCE_STATIONS.length} Kasus)` : `OSCE Stations (${OSCE_STATIONS.length} Cases)`}
            </h2>
            <p className="text-xs text-ink-secondary">
              {lang === 'id'
                ? 'Lengkap dengan timer 15 menit, checklist, dan rubrik nilai.'
                : 'Includes 15-minute timer, checklists, and scoring rubric.'}
            </p>
          </div>
        </button>
      </section>

      {/* Official vs Practice Disclaimer */}
      <aside className="rounded-xl border border-border-hairline bg-teal-soft/60 p-5 flex items-start gap-3.5">
        <Info className="w-5 h-5 text-teal-primary mt-0.5 shrink-0" aria-hidden="true" />
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-ink">{t.disclaimerTitle}</h2>
          <p className="text-sm text-ink-secondary leading-relaxed">{t.disclaimerBody}</p>
        </div>
      </aside>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Filter & Grouped Sections */}
        <section className="lg:col-span-7 space-y-6">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-surface-muted p-1"
            role="group"
            aria-label={t.allResourceCategories}
          >
            {(
              [
                ['all', t.allResourceCategories],
                ['guideline', t.resourceCategories.guideline],
                ['tryout', t.resourceCategories.tryout],
                ['official', t.resourceCategories.official],
                ['personal', t.resourceCategories.personal],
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

          <div className="space-y-6">
            {visibleSections.map((cat) => {
              const items = filtered.filter((item) => item.category === cat);
              const Icon = getSectionIcon(cat);
              if (categoryFilter === 'all' && cat === 'personal' && items.length === 0) {
                return null;
              }

              return (
                <div key={cat} className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Icon className="w-4 h-4 text-teal-primary mt-1 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <h2 className="font-display text-lg font-medium text-ink">
                        {t.resourceCategories[cat]}{' '}
                        <span className="font-mono text-xs font-normal text-ink-muted ml-1">
                          ({items.length})
                        </span>
                      </h2>
                      <p className="text-xs text-ink-muted">{getSectionHint(cat)}</p>
                    </div>
                  </div>

                  {items.length === 0 ? (
                    <div className="bg-surface border border-border-hairline rounded-xl p-6 text-center">
                      <p className="text-sm text-ink-secondary">{t.noResourcesMatch}</p>
                    </div>
                  ) : (
                    <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
                      {items.map(renderResourceRow)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Add Personal PDF / Link Bookmark Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-5 lg:sticky lg:top-20 bg-surface border border-border-hairline rounded-xl p-6 space-y-4"
        >
          <div className="space-y-1">
            <h2 className="font-display text-xl font-medium text-ink">
              {t.addBookmarkTitle}
            </h2>
            <p className="text-xs text-ink-muted">
              {lang === 'id'
                ? 'Punya PDF bab atau paket soal dari kampus / Google Drive? Simpan di sini agar mudah dibuka satu klik.'
                : 'Have chapter PDFs or mock papers on Google Drive? Save them here for one-click access.'}
            </p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="res-title" className="block text-xs font-semibold text-ink-secondary">
              {t.bookmarkNameLabel} <span className="text-status-red">*</span>
            </label>
            <input
              id="res-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder={t.bookmarkNamePlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="res-url" className="block text-xs font-semibold text-ink-secondary">
              {t.bookmarkUrlLabel} <span className="text-status-red">*</span>
            </label>
            <input
              id="res-url"
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder={t.bookmarkUrlPlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="res-category" className="block text-xs font-semibold text-ink-secondary">
                {t.bookmarkCategoryLabel}
              </label>
              <select
                id="res-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ResourceCategory)}
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2.5 text-sm text-ink"
              >
                <option value="personal">{t.resourceCategories.personal}</option>
                <option value="guideline">{t.resourceCategories.guideline}</option>
                <option value="tryout">{t.resourceCategories.tryout}</option>
                <option value="official">{t.resourceCategories.official}</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="res-system" className="block text-xs font-semibold text-ink-secondary">
                {lang === 'id' ? 'Sistem / Bab (opsional)' : 'System / Chapter (optional)'}
              </label>
              <select
                id="res-system"
                value={systemId}
                onChange={(e) => setSystemId(e.target.value)}
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2.5 text-sm text-ink"
              >
                <option value="">{lang === 'id' ? 'Umum (Semua bab)' : 'General (All chapters)'}</option>
                {SYLLABUS_SYSTEMS.map((sys) => (
                  <option key={sys.id} value={sys.id}>
                    {String(sys.number).padStart(2, '0')}. {sys.title[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="res-desc" className="block text-xs font-semibold text-ink-secondary">
              {t.bookmarkDescLabel}
            </label>
            <textarea
              id="res-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.bookmarkDescPlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted resize-y"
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
            <span>{t.addBookmarkButton}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
