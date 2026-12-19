import { useState, type FormEvent } from 'react';
import { ExternalLink, Info, Plus, Trash2 } from 'lucide-react';
import type { Language, ResourceCategory, ResourceItem } from '../types/study';
import type { TranslationDict } from '../data/translations';
import { CURATED_RESOURCES } from '../data/seedData';
import { filterResources, isSafeHttpUrl } from '../utils/studyLogic';

interface ResourceVaultViewProps {
  lang: Language;
  t: TranslationDict;
  customResources: ResourceItem[];
  onAddResource: (resource: Omit<ResourceItem, 'id'>) => void;
  onDeleteResource: (id: string) => void;
}

export function ResourceVaultView({
  lang,
  t,
  customResources,
  onAddResource,
  onDeleteResource,
}: ResourceVaultViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | ResourceCategory>('all');
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('personal');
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
      isCustom: true,
    });
    setTitle('');
    setUrl('');
    setDescription('');
  };

  const getSourceLabel = (sourceType: ResourceItem['sourceType']) => {
    if (sourceType === 'official') return t.badgeOfficial;
    if (sourceType === 'community') return t.badgeCommunity;
    return t.badgePersonal;
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
          {t.resourcesHeading}
        </h1>
        <p className="text-[15px] text-ink-secondary max-w-2xl">
          {t.resourcesLead}
        </p>
      </header>

      {/* Official vs Unofficial Disclaimer */}
      <aside className="rounded-xl border border-border-hairline bg-teal-soft/60 p-5 flex items-start gap-3.5">
        <Info className="w-5 h-5 text-teal-primary mt-0.5 shrink-0" aria-hidden="true" />
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-ink">{t.disclaimerTitle}</h2>
          <p className="text-sm text-ink-secondary leading-relaxed">{t.disclaimerBody}</p>
        </div>
      </aside>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Filter & Resource List */}
        <section className="lg:col-span-7 space-y-4">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-surface-muted p-1"
            role="group"
            aria-label={t.allResourceCategories}
          >
            {(
              [
                ['all', t.allResourceCategories],
                ['official', t.resourceCategories.official],
                ['guideline', t.resourceCategories.guideline],
                ['tryout', t.resourceCategories.tryout],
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

          {filtered.length === 0 ? (
            <div className="bg-surface border border-border-hairline rounded-xl p-8 text-center">
              <p className="text-sm text-ink-secondary">{t.noResourcesMatch}</p>
            </div>
          ) : (
            <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
              {filtered.map((item) => (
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
                      <span aria-hidden="true"> · </span>
                      <span>{t.resourceCategories[item.category]}</span>
                    </p>
                    <h3 className="text-base font-semibold text-ink leading-snug">
                      {item.title}
                    </h3>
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
              ))}
            </div>
          )}
        </section>

        {/* Add Personal PDF / Link Bookmark Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-5 bg-surface border border-border-hairline rounded-xl p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-medium text-ink">
            {t.addBookmarkTitle}
          </h2>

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
              <option value="tryout">{t.resourceCategories.tryout}</option>
              <option value="guideline">{t.resourceCategories.guideline}</option>
              <option value="official">{t.resourceCategories.official}</option>
            </select>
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
