import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import type {
  ConfidenceStatus,
  Language,
  PlannerConfig,
  TabId,
  TryoutScoreEntry,
} from '../types/study';
import { SYLLABUS_SYSTEMS } from '../data/syllabus';
import { EXAM_WEEK_CHECKLIST_ITEMS } from '../data/clinicalRef';
import { generateAdaptiveStudyPlan } from '../utils/clinicalLogic';
import { formatReadableDate, getTodayIsoDate } from '../utils/studyLogic';

interface PlannerViewProps {
  lang: Language;
  cbtDate: string;
  chapterStatuses: Record<string, ConfidenceStatus>;
  tryoutLogs: TryoutScoreEntry[];
  planner: PlannerConfig;
  onUpdatePlanner: (next: PlannerConfig) => void;
  onNavigateTab: (tab: TabId, systemId?: string) => void;
}

const DAY_NAMES: Record<Language, string[]> = {
  id: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

export function PlannerView({
  lang,
  cbtDate,
  chapterStatuses,
  tryoutLogs,
  planner,
  onUpdatePlanner,
  onNavigateTab,
}: PlannerViewProps) {
  const today = getTodayIsoDate();
  const planDays = generateAdaptiveStudyPlan(
    SYLLABUS_SYSTEMS,
    chapterStatuses,
    tryoutLogs,
    cbtDate,
    planner.hoursPerDay,
    planner.restDayOfWeek,
    today,
    14,
  );

  const toggleChecklist = (id: string) => {
    onUpdatePlanner({
      ...planner,
      examWeekChecklist: {
        ...planner.examWeekChecklist,
        [id]: !planner.examWeekChecklist[id],
      },
    });
  };

  const checkedCount = EXAM_WEEK_CHECKLIST_ITEMS.filter(
    (item) => planner.examWeekChecklist[item.id],
  ).length;

  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-border-hairline pb-6">
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink">
          {lang === 'id' ? 'Rencana Belajar Adaptif & Minggu Ujian' : 'Adaptive Study Plan & Exam Week'}
        </h1>
        <p className="text-[15px] text-ink-secondary max-w-2xl">
          {lang === 'id'
            ? 'Jadwal 14 hari ke depan otomatis memprioritaskan sistem berstatus Baca Ulang (Merah) dan sistem terlemah dari tryout, sambil menjaga hari istirahat tetap terlindungi.'
            : 'Automatically generates a calm 14-day schedule prioritizing Red syllabus topics and weak tryout systems while protecting your rest day.'}
        </p>
      </header>

      {/* Controls */}
      <section className="bg-surface border border-border-hairline rounded-xl p-5 flex flex-col sm:flex-row sm:items-end gap-4">
        <label className="space-y-1.5 sm:w-48">
          <span className="block text-xs font-semibold text-ink-secondary">
            {lang === 'id' ? 'Jam belajar / hari' : 'Study hours / day'}
          </span>
          <input
            type="number"
            min="1"
            max="10"
            step="0.5"
            value={planner.hoursPerDay}
            onChange={(e) =>
              onUpdatePlanner({
                ...planner,
                hoursPerDay: Math.max(1, Math.min(10, Number(e.target.value) || 4)),
              })
            }
            className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm font-mono tabular-nums text-ink"
          />
        </label>

        <label className="space-y-1.5 sm:w-56">
          <span className="block text-xs font-semibold text-ink-secondary">
            {lang === 'id' ? 'Hari Istirahat Mingguan' : 'Protected Rest Day'}
          </span>
          <select
            value={planner.restDayOfWeek}
            onChange={(e) =>
              onUpdatePlanner({
                ...planner,
                restDayOfWeek: Number(e.target.value),
              })
            }
            className="w-full rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-sm text-ink"
          >
            {DAY_NAMES[lang].map((name, i) => (
              <option key={name} value={i}>{name}</option>
            ))}
          </select>
        </label>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Adaptive 14-day schedule */}
        <section className="lg:col-span-7 space-y-3">
          <h2 className="font-display text-xl font-medium text-ink">
            {lang === 'id' ? 'Jadwal 14 Hari Berikutnya' : 'Next 14 Days'}
          </h2>
          <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
            {planDays.map((day) => {
              const sys = day.systemId ? SYLLABUS_SYSTEMS.find((s) => s.id === day.systemId) : null;
              return (
                <div key={day.dateIso} className="px-5 py-3.5 flex items-center justify-between gap-4">
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs text-ink-muted tabular-nums">
                      {DAY_NAMES[lang][day.dayOfWeek]} · {formatReadableDate(day.dateIso, lang)}
                    </p>
                    {day.isRestDay ? (
                      <p className="text-sm font-medium text-teal-primary">
                        {lang === 'id' ? 'Hari Istirahat — pulihkan energi' : 'Rest Day — recharge calmly'}
                      </p>
                    ) : (
                      <p className="text-sm font-semibold text-ink truncate">
                        {sys?.title[lang] ?? day.focusLabel}
                      </p>
                    )}
                    {!day.isRestDay && (
                      <p className="text-[11px] text-ink-muted">
                        {day.priority === 'red'
                          ? lang === 'id' ? 'Prioritas: ada topik Baca Ulang (Merah)' : 'Priority: has Red re-read topics'
                          : day.priority === 'weak_to'
                            ? lang === 'id' ? 'Prioritas: sistem terlemah dari Tryout' : 'Priority: weak system from Tryout'
                            : lang === 'id' ? 'Penguatan & latihan soal rutin' : 'Steady review & practice'}
                      </p>
                    )}
                  </div>

                  {!day.isRestDay && sys && (
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs text-ink-muted tabular-nums">{day.hours}h</span>
                      <button
                        type="button"
                        onClick={() => onNavigateTab('syllabus', sys.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-teal-primary hover:text-teal-hover cursor-pointer"
                      >
                        <span>{lang === 'id' ? 'Buka' : 'Open'}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Exam-Week Readiness Checklist */}
        <section className="lg:col-span-5 space-y-3">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-xl font-medium text-ink">
              {lang === 'id' ? 'Daftar Kesiapan Minggu Ujian' : 'Exam-Week Checklist'}
            </h2>
            <span className="font-mono text-xs text-ink-muted tabular-nums">
              {checkedCount}/{EXAM_WEEK_CHECKLIST_ITEMS.length}
            </span>
          </div>
          <div className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline">
            {EXAM_WEEK_CHECKLIST_ITEMS.map((item) => {
              const checked = Boolean(planner.examWeekChecklist[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklist(item.id)}
                  className="w-full px-5 py-3.5 flex items-start gap-3 text-left hover:bg-canvas/60 transition-colors cursor-pointer"
                >
                  {checked ? (
                    <CheckCircle2 className="w-4 h-4 text-status-green shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Circle className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span className={`text-sm leading-snug ${checked ? 'line-through text-ink-muted' : 'text-ink'}`}>
                    {item.label[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
