import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Play,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import type { Language, StudyVideo, VideoExamSection } from '../types/study';
import { CURATED_VIDEOS } from '../data/videos';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { extractYouTubeId } from '../utils/clinicalLogic';

interface VideosViewProps {
  lang: Language;
  customVideos: StudyVideo[];
  watchedVideoIds: Record<string, boolean>;
  activeVideoId: string | null;
  onPlayVideo: (video: StudyVideo) => void;
  onToggleWatched: (videoId: string) => void;
  onAddCustomVideo: (video: Omit<StudyVideo, 'id'>) => void;
  onDeleteCustomVideo: (videoId: string) => void;
}

const EXAM_SECTIONS: Array<{ id: 'all' | VideoExamSection; label: { id: string; en: string } }> = [
  { id: 'all', label: { id: 'Semua Bagian Ujian', en: 'All Exam Sections' } },
  { id: 'exam_strategy', label: { id: 'Strategi CBT & Soal', en: 'CBT Strategy & Cases' } },
  { id: 'osce_guide', label: { id: 'Panduan OSCE', en: 'OSCE Guides' } },
  { id: 'physical_exam', label: { id: 'Pemeriksaan Fisik', en: 'Physical Exam' } },
  { id: 'diagnostics', label: { id: 'EKG, AGD & Biostatistik', en: 'ECG, ABG & Biostats' } },
  { id: 'high_yield', label: { id: 'Materi Sistem Inti', en: 'High-Yield Systems' } },
];

export function VideosView({
  lang,
  customVideos,
  watchedVideoIds,
  activeVideoId,
  onPlayVideo,
  onToggleWatched,
  onAddCustomVideo,
  onDeleteCustomVideo,
}: VideosViewProps) {
  const [groupMode, setGroupMode] = useState<'exam' | 'subject'>('exam');
  const [examFilter, setExamFilter] = useState<'all' | VideoExamSection>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [langFilter, setLangFilter] = useState<'all' | Language>('all');
  const [query, setQuery] = useState('');

  // Add custom YouTube link state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newChannel, setNewChannel] = useState('');
  const [newSystemId, setNewSystemId] = useState<string>('general');
  const [newExamSection, setNewExamSection] = useState<VideoExamSection>('high_yield');
  const [newLang, setNewLang] = useState<Language>(lang);
  const [formError, setFormError] = useState('');

  const allVideos = [...customVideos, ...CURATED_VIDEOS];
  const watchedCount = allVideos.filter((v) => watchedVideoIds[v.id]).length;

  const q = query.trim().toLowerCase();
  const filtered = allVideos.filter((v) => {
    if (examFilter !== 'all' && v.examSection !== examFilter) return false;
    if (subjectFilter !== 'all' && v.systemId !== subjectFilter) return false;
    if (langFilter !== 'all' && v.language !== langFilter) return false;
    if (!q) return true;
    return (
      v.title.toLowerCase().includes(q) ||
      v.channel.toLowerCase().includes(q) ||
      v.description[lang].toLowerCase().includes(q)
    );
  });

  const getSystemLabel = (systemId: string) => {
    if (systemId === 'general') return lang === 'id' ? 'Umum & Strategi Ujian' : 'General & Exam Strategy';
    return SYLLABUS_SYSTEMS.find((s) => s.id === systemId)?.title[lang] ?? systemId;
  };

  const getExamLabel = (sec: VideoExamSection) =>
    EXAM_SECTIONS.find((s) => s.id === sec)?.label[lang] ?? sec;

  // Group filtered videos cleanly
  const groupedSections: Array<{ key: string; title: string; items: StudyVideo[] }> = (() => {
    const map = new Map<string, { title: string; items: StudyVideo[] }>();
    if (groupMode === 'exam') {
      for (const sec of EXAM_SECTIONS.slice(1)) {
        const items = filtered.filter((v) => v.examSection === sec.id);
        if (items.length > 0) map.set(sec.id, { title: sec.label[lang], items });
      }
    } else {
      const generalItems = filtered.filter((v) => v.systemId === 'general');
      if (generalItems.length > 0) {
        map.set('general', { title: getSystemLabel('general'), items: generalItems });
      }
      for (const sys of SYLLABUS_SYSTEMS) {
        const items = filtered.filter((v) => v.systemId === sys.id);
        if (items.length > 0) map.set(sys.id, { title: `${String(sys.number).padStart(2, '0')}. ${sys.title[lang]}`, items });
      }
    }
    return Array.from(map.entries()).map(([key, val]) => ({ key, ...val }));
  })();

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ytId = extractYouTubeId(newUrl);
    if (!ytId) {
      setFormError(
        lang === 'id'
          ? 'Masukkan tautan YouTube yang valid (mis. youtube.com/watch?v=... atau youtu.be/...).'
          : 'Enter a valid YouTube URL (e.g., youtube.com/watch?v=... or youtu.be/...).',
      );
      return;
    }
    if (!newTitle.trim()) {
      setFormError(lang === 'id' ? 'Mohon isi judul video.' : 'Please enter a video title.');
      return;
    }
    setFormError('');
    onAddCustomVideo({
      youtubeId: ytId,
      title: newTitle.trim(),
      channel: newChannel.trim() || (lang === 'id' ? 'Video Pilihan' : 'Saved Video'),
      language: newLang,
      systemId: newSystemId,
      examSection: newExamSection,
      description: {
        id: 'Video tambahan pribadi untuk latihan belajar UKMPPD.',
        en: 'Personal saved YouTube video for UKMPPD study.',
      },
      isCustom: true,
    });
    setNewUrl('');
    setNewTitle('');
    setNewChannel('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-hairline pb-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
            {lang === 'id' ? 'Video Belajar UKMPPD' : 'UKMPPD Video Library'}
          </h1>
          <p className="text-[15px] text-ink-secondary">
            {lang === 'id'
              ? 'Video YouTube terverifikasi yang dibagi per bagian ujian dan sistem SKDI. Saat diputar, video mengambang di sudut dan bisa diseret sambil membuka halaman lain.'
              : 'Verified YouTube lectures organized by exam section and SKDI organ system. Videos float in a draggable corner player so you can browse other tabs while watching.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-mono text-ink-muted tabular-nums whitespace-nowrap">
            {watchedCount} / {allVideos.length} {lang === 'id' ? 'ditonton' : 'watched'}
          </span>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-hover transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'id' ? 'Tambah Video' : 'Add Video'}</span>
          </button>
        </div>
      </header>

      {/* Optional Add Custom YouTube Link Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          noValidate
          className="bg-surface border border-border-hairline rounded-xl p-5 space-y-4"
        >
          <h2 className="text-sm font-semibold text-ink">
            {lang === 'id' ? 'Simpan Tautan YouTube Pribadi' : 'Save a Custom YouTube Video'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="yt-url" className="block text-xs font-medium text-ink-secondary">
                {lang === 'id' ? 'Tautan YouTube *' : 'YouTube URL *'}
              </label>
              <input
                id="yt-url"
                type="url"
                value={newUrl}
                onChange={(e) => {
                  setNewUrl(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="yt-title" className="block text-xs font-medium text-ink-secondary">
                {lang === 'id' ? 'Judul Video *' : 'Video Title *'}
              </label>
              <input
                id="yt-title"
                type="text"
                value={newTitle}
                onChange={(e) => {
                  setNewTitle(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder={lang === 'id' ? 'Mis. Review EKG Blok Kardio' : 'e.g., ECG Arrhythmia Review'}
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="yt-channel" className="block text-xs font-medium text-ink-secondary">
                {lang === 'id' ? 'Kanal / Pengajar' : 'Channel / Creator'}
              </label>
              <input
                id="yt-channel"
                type="text"
                value={newChannel}
                onChange={(e) => setNewChannel(e.target.value)}
                placeholder="e.g., Geeky Medics / MEDTOOLS"
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="yt-section" className="block text-xs font-medium text-ink-secondary">
                {lang === 'id' ? 'Bagian Ujian' : 'Exam Section'}
              </label>
              <select
                id="yt-section"
                value={newExamSection}
                onChange={(e) => setNewExamSection(e.target.value as VideoExamSection)}
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink"
              >
                {EXAM_SECTIONS.slice(1).map((sec) => (
                  <option key={sec.id} value={sec.id}>{sec.label[lang]}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="yt-sys" className="block text-xs font-medium text-ink-secondary">
                {lang === 'id' ? 'Sistem SKDI / Subjek' : 'SKDI Subject'}
              </label>
              <select
                id="yt-sys"
                value={newSystemId}
                onChange={(e) => setNewSystemId(e.target.value)}
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink"
              >
                <option value="general">{getSystemLabel('general')}</option>
                {SYLLABUS_SYSTEMS.map((s) => (
                  <option key={s.id} value={s.id}>{String(s.number).padStart(2, '0')}. {s.title[lang]}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="yt-lang" className="block text-xs font-medium text-ink-secondary">
                {lang === 'id' ? 'Bahasa Video' : 'Video Language'}
              </label>
              <select
                id="yt-lang"
                value={newLang}
                onChange={(e) => setNewLang(e.target.value as Language)}
                className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink"
              >
                <option value="id">Bahasa Indonesia</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>

          {formError && (
            <p className="text-xs font-medium text-status-red" role="alert">{formError}</p>
          )}

          <div className="flex items-center gap-2 justify-end">
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setFormError('');
              }}
              className="rounded-lg border border-border-hairline px-3.5 py-2 text-xs font-medium text-ink-secondary hover:text-ink cursor-pointer"
            >
              {lang === 'id' ? 'Batal' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="rounded-lg bg-teal-primary px-4 py-2 text-xs font-semibold text-white hover:bg-teal-hover cursor-pointer"
            >
              {lang === 'id' ? 'Simpan & Tampilkan' : 'Save Video'}
            </button>
          </div>
        </form>
      )}

      {/* Group Mode + Filters */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex rounded-lg bg-surface-muted p-1"
              role="group"
              aria-label={lang === 'id' ? 'Kelompokkan video' : 'Group videos'}
            >
              <button
                type="button"
                onClick={() => setGroupMode('exam')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  groupMode === 'exam' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {lang === 'id' ? 'Per Bagian Ujian' : 'By Exam Section'}
              </button>
              <button
                type="button"
                onClick={() => setGroupMode('subject')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  groupMode === 'subject' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {lang === 'id' ? 'Per Sistem SKDI' : 'By Subject'}
              </button>
            </div>

            <div className="inline-flex rounded-lg bg-surface-muted p-1" role="group" aria-label={lang === 'id' ? 'Filter bahasa video' : 'Video language filter'}>
              {(
                [
                  ['all', lang === 'id' ? 'Semua' : 'All'],
                  ['id', 'ID'],
                  ['en', 'EN'],
                ] as const
              ).map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLangFilter(code)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    langFilter === code ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative md:w-72">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari video, kanal, atau topik...' : 'Search video, channel, or topic...'}
              className="w-full rounded-lg border border-border-hairline bg-surface pl-10 pr-4 py-2 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            aria-label={lang === 'id' ? 'Filter bagian ujian' : 'Filter exam section'}
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value as 'all' | VideoExamSection)}
            className="w-full rounded-lg border border-border-hairline bg-surface px-3 py-2 text-sm text-ink"
          >
            {EXAM_SECTIONS.map((sec) => (
              <option key={sec.id} value={sec.id}>{sec.label[lang]}</option>
            ))}
          </select>

          <select
            aria-label={lang === 'id' ? 'Filter sistem SKDI' : 'Filter SKDI subject'}
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="w-full rounded-lg border border-border-hairline bg-surface px-3 py-2 text-sm text-ink"
          >
            <option value="all">{lang === 'id' ? 'Semua Sistem SKDI' : 'All SKDI Subjects'}</option>
            <option value="general">{getSystemLabel('general')}</option>
            {SYLLABUS_SYSTEMS.map((s) => (
              <option key={s.id} value={s.id}>{String(s.number).padStart(2, '0')}. {s.title[lang]}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grouped Video Sections */}
      {groupedSections.length === 0 ? (
        <div className="bg-surface border border-border-hairline rounded-xl p-10 text-center space-y-2">
          <p className="text-sm text-ink-secondary">
            {lang === 'id' ? 'Tidak ada video yang cocok dengan filter.' : 'No videos match your current filters.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setExamFilter('all');
              setSubjectFilter('all');
              setLangFilter('all');
              setQuery('');
            }}
            className="text-sm font-semibold text-teal-primary hover:text-teal-hover cursor-pointer"
          >
            {lang === 'id' ? 'Reset filter' : 'Reset filters'}
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedSections.map((group) => (
            <section key={group.key} className="space-y-3">
              <div className="flex items-baseline justify-between gap-2 border-b border-border-hairline pb-2">
                <h2 className="font-display text-xl font-medium text-ink">{group.title}</h2>
                <span className="text-xs font-mono text-ink-muted tabular-nums">
                  {group.items.length} video
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((video) => {
                  const watched = Boolean(watchedVideoIds[video.id]);
                  const isPlaying = activeVideoId === video.id;
                  const thumbUrl = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;

                  return (
                    <article
                      key={video.id}
                      className={`bg-surface border rounded-xl overflow-hidden flex flex-col transition-colors ${
                        isPlaying ? 'border-teal-primary' : 'border-border-hairline'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onPlayVideo(video)}
                        className="relative aspect-video w-full bg-surface-muted overflow-hidden group cursor-pointer text-left"
                      >
                        <img
                          src={thumbUrl}
                          alt={video.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-end justify-end p-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold shadow-sm transition-colors ${
                              isPlaying
                                ? 'bg-teal-primary text-white'
                                : 'bg-black/75 text-white group-hover:bg-teal-primary'
                            }`}
                          >
                            <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                            <span>
                              {isPlaying
                                ? lang === 'id'
                                  ? 'Sedang diputar'
                                  : 'Playing'
                                : lang === 'id'
                                  ? 'Putar'
                                  : 'Play'}
                            </span>
                          </span>
                        </div>
                      </button>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5">
                          <p className="text-[11px] font-medium text-ink-muted">
                            {video.channel} · {video.language.toUpperCase()} · {groupMode === 'exam' ? getSystemLabel(video.systemId) : getExamLabel(video.examSection)}
                          </p>
                          <h3 className="text-sm font-semibold text-ink leading-snug line-clamp-2">
                            {video.title}
                          </h3>
                          <p className="text-xs text-ink-secondary leading-relaxed line-clamp-2">
                            {video.description[lang]}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-border-hairline flex items-center justify-between gap-2 text-xs">
                          <button
                            type="button"
                            onClick={() => onToggleWatched(video.id)}
                            className={`inline-flex items-center gap-1.5 font-medium cursor-pointer ${
                              watched ? 'text-status-green' : 'text-ink-muted hover:text-teal-primary'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{watched ? (lang === 'id' ? 'Sudah ditonton' : 'Watched') : (lang === 'id' ? 'Tandai ditonton' : 'Mark watched')}</span>
                          </button>

                          <div className="flex items-center gap-2">
                            <a
                              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${lang === 'id' ? 'Buka di YouTube:' : 'Open on YouTube:'} ${video.title}`}
                              className="text-ink-muted hover:text-teal-primary p-1"
                            >
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                            {video.isCustom && (
                              <button
                                type="button"
                                onClick={() => onDeleteCustomVideo(video.id)}
                                aria-label={`${lang === 'id' ? 'Hapus video:' : 'Delete video:'} ${video.title}`}
                                className="text-ink-muted hover:text-status-red p-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
