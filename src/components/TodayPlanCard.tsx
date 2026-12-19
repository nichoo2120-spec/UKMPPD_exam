import { ArrowRight, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';
import type { ConfidenceStatus, DailyPlanState, Language, TabId } from '../types/study';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { resolveDailyPlanCandidates } from '../utils/dailyPlanLogic';
import { calculateCountdown } from '../utils/studyLogic';

interface TodayPlanCardProps {
  lang: Language;
  cbtDate: string;
  chapterStatuses: Record<string, ConfidenceStatus>;
  dailyPlan?: DailyPlanState;
  onToggleItem: (chapterId: string, activeTopicIds: string[]) => void;
  onShufflePlan: (nextTopicIds: string[]) => void;
  onNavigateTab: (tab: TabId, systemId?: string) => void;
}

export function TodayPlanCard({
  lang,
  cbtDate,
  chapterStatuses,
  dailyPlan,
  onToggleItem,
  onShufflePlan,
  onNavigateTab,
}: TodayPlanCardProps) {
  const cbtCd = calculateCountdown(cbtDate);
  const cbtDaysLeft = cbtCd.valid ? cbtCd.daysDiff : null;

  const items = resolveDailyPlanCandidates(
    SYLLABUS_SYSTEMS,
    chapterStatuses,
    dailyPlan,
    cbtDaysLeft,
  );
  const activeTopicIds = items.map((i) => i.chapter.id);
  const completedIds = dailyPlan?.completedIds ?? {};
  const doneCount = items.filter((i) => Boolean(completedIds[i.chapter.id])).length;
  const allDone = items.length > 0 && doneCount === items.length;

  const subtitle = (() => {
    const countText = lang === 'id' ? `${items.length} topik pilihan` : `${items.length} picked topics`;
    if (cbtDaysLeft !== null && cbtDaysLeft >= 0) {
      return lang === 'id'
        ? `H-${cbtDaysLeft} CBT · ${countText} dari Baca Ulang & sistem terlemah`
        : `CBT D-${cbtDaysLeft} · ${countText} from Re-read & weakest systems`;
    }
    return lang === 'id'
      ? `${countText} dari prioritas Baca Ulang & sistem terlemah`
      : `${countText} prioritized from Re-read & weakest systems`;
  })();

  const getReasonLabel = (reason: (typeof items)[number]['reasonTag']) => {
    if (lang === 'id') {
      if (reason === 'red') return { text: 'Baca Ulang', cls: 'text-status-red bg-status-red-soft' };
      if (reason === 'weak_system') return { text: 'Sistem lemah', cls: 'text-status-amber bg-status-amber-soft' };
      if (reason === 'unrated') return { text: 'Belum ditinjau', cls: 'text-ink-muted bg-surface-muted' };
      return { text: 'Ulas ulang', cls: 'text-teal-primary bg-teal-soft' };
    }
    if (reason === 'red') return { text: 'Re-read', cls: 'text-status-red bg-status-red-soft' };
    if (reason === 'weak_system') return { text: 'Weak system', cls: 'text-status-amber bg-status-amber-soft' };
    if (reason === 'unrated') return { text: 'Unrated', cls: 'text-ink-muted bg-surface-muted' };
    return { text: 'Review', cls: 'text-teal-primary bg-teal-soft' };
  };

  return (
    <section
      className="bg-surface border border-border-hairline rounded-xl p-5 sm:p-6 space-y-4"
      data-testid="today-plan-card"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="font-display text-lg sm:text-xl font-medium text-ink leading-tight">
              {lang === 'id' ? 'Rencana Hari Ini' : "Today's Plan"}
            </h2>
            <span
              className="font-mono text-xs font-semibold text-teal-primary tabular-nums"
              data-testid="today-plan-count"
            >
              {doneCount}/{items.length}
            </span>
          </div>
          <p className="text-xs text-ink-muted">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => onShufflePlan(activeTopicIds)}
          data-testid="shuffle-plan-btn"
          className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-lg border border-border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-teal-primary hover:border-teal-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'id' ? 'Ganti rekomendasi' : 'Shuffle plan'}</span>
        </button>
      </div>

      <ul className="divide-y divide-border-hairline border-t border-border-hairline">
        {items.map((item) => {
          const checked = Boolean(completedIds[item.chapter.id]);
          const reason = getReasonLabel(item.reasonTag);
          return (
            <li
              key={item.chapter.id}
              className="py-3 flex items-start sm:items-center justify-between gap-3"
            >
              <label className="flex items-start gap-3 min-w-0 flex-1 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleItem(item.chapter.id, activeTopicIds)}
                  className="mt-0.5 h-4 w-4 accent-teal-primary rounded shrink-0 cursor-pointer"
                />
                <div className="min-w-0 space-y-1">
                  <span
                    className={`block text-sm font-medium leading-snug transition-colors ${
                      checked ? 'line-through text-ink-muted' : 'text-ink group-hover:text-teal-primary'
                    }`}
                  >
                    {item.chapter.title[lang]}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                    <span>{item.system.title[lang]}</span>
                    {item.chapter.skdiLevel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[11px] font-medium text-ink-secondary">
                          SKDI {item.chapter.skdiLevel}
                        </span>
                      </>
                    )}
                    <span
                      className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium ${reason.cls}`}
                    >
                      {reason.text}
                    </span>
                  </div>
                </div>
              </label>

              <button
                type="button"
                onClick={() => onNavigateTab('syllabus', item.system.id)}
                aria-label={`${lang === 'id' ? 'Buka topik' : 'Open topic'}: ${item.chapter.title[lang]}`}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-ink-muted hover:text-teal-primary hover:bg-canvas transition-colors shrink-0 cursor-pointer"
              >
                <span className="hidden sm:inline">{lang === 'id' ? 'Buka' : 'Open'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      {allDone && (
        <div className="flex items-center gap-2 rounded-lg bg-status-green-soft px-3.5 py-2.5 text-xs font-medium text-status-green" role="status">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {lang === 'id'
              ? 'Semua target hari ini selesai — langkah tenang yang konsisten!'
              : 'All daily targets completed — calm, consistent progress!'}
          </span>
        </div>
      )}

      {!allDone && items.some((i) => i.reasonTag === 'red') && (
        <p className="flex items-center gap-1.5 text-[11px] text-ink-muted">
          <Sparkles className="w-3.5 h-3.5 text-teal-primary shrink-0" aria-hidden="true" />
          <span>
            {lang === 'id'
              ? 'Topik berstatus Baca Ulang selalu diprioritaskan lebih dulu agar titik lemah cepat tertutup.'
              : 'Re-read topics are always placed first so weak spots close quickly.'}
          </span>
        </p>
      )}
    </section>
  );
}
