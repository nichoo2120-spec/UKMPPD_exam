import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  FolderOpen,
  Home,
  Layers,
  Moon,
  NotebookPen,
  Settings,
  Sun,
  Timer,
  TrendingUp,
} from 'lucide-react';
import type {
  ConfidenceStatus,
  CustomNote,
  ErrorLogEntry,
  FlashcardMastery,
  Language,
  ResourceItem,
  StudyState,
  TabId,
  ThemeMode,
  TryoutScoreEntry,
} from './types/study';
import { translations } from './data/translations';
import { ALL_CHAPTERS } from './data/syllabus';
import {
  calculateCountdown,
  computeProgressStats,
  createDefaultState,
  getTodayIsoDate,
  loadStudyState,
  saveStudyState,
} from './utils/studyLogic';
import { DashboardView } from './components/DashboardView';
import { SyllabusView } from './components/SyllabusView';
import { FlashcardsView } from './components/FlashcardsView';
import { OsceView } from './components/OsceView';
import { TryoutLogView } from './components/TryoutLogView';
import { ErrorLogView } from './components/ErrorLogView';
import { FocusTimerView } from './components/FocusTimerView';
import { ResourceVaultView } from './components/ResourceVaultView';
import { SettingsModal } from './components/SettingsModal';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';

export default function App() {
  const [state, setState] = useState<StudyState>(() => loadStudyState());
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [focusedSystemId, setFocusedSystemId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const lang = state.language;
  const t = translations[lang];

  useEffect(() => {
    saveStudyState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.appTitle;
  }, [lang, t.appTitle]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.theme === 'dark' ? '#111817' : '#0F6B63');
    }
  }, [state.theme]);

  const setLanguage = (next: Language) => {
    setState((prev) => ({ ...prev, language: next }));
  };

  const setTheme = (theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  };

  const handleNavigateTab = (tab: TabId, systemId?: string) => {
    setActiveTab(tab);
    if (tab === 'syllabus' && systemId) {
      setFocusedSystemId(systemId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateDates = (cbtDate: string, osceDate: string) => {
    setState((prev) => ({ ...prev, cbtDate, osceDate }));
  };

  const handleSetChapterStatus = (chapterId: string, status: ConfidenceStatus) => {
    setState((prev) => ({
      ...prev,
      chapterStatuses: { ...prev.chapterStatuses, [chapterId]: status },
    }));
  };

  const handleSetFlashcardMastery = (cardId: string, status: FlashcardMastery) => {
    setState((prev) => ({
      ...prev,
      flashcardStatuses: { ...prev.flashcardStatuses, [cardId]: status },
    }));
  };

  const handleToggleOsceCheck = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      osceChecks: { ...prev.osceChecks, [itemId]: !prev.osceChecks[itemId] },
    }));
  };

  const handleResetStationChecks = (itemIds: string[]) => {
    setState((prev) => {
      const next = { ...prev.osceChecks };
      itemIds.forEach((id) => {
        delete next[id];
      });
      return { ...prev, osceChecks: next };
    });
  };

  const handleToggleWarningBell = () => {
    setState((prev) => ({ ...prev, osceWarningBell: !prev.osceWarningBell }));
  };

  const handleAddTryoutLog = (entry: Omit<TryoutScoreEntry, 'id'>) => {
    const newEntry: TryoutScoreEntry = {
      ...entry,
      id: `to-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    setState((prev) => ({ ...prev, tryoutLogs: [newEntry, ...prev.tryoutLogs] }));
  };

  const handleDeleteTryoutLog = (id: string) => {
    setState((prev) => ({
      ...prev,
      tryoutLogs: prev.tryoutLogs.filter((entry) => entry.id !== id),
    }));
  };

  const handleAddErrorLog = (entry: Omit<ErrorLogEntry, 'id' | 'createdAt'>) => {
    const newEntry: ErrorLogEntry = {
      ...entry,
      id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, errorLogs: [newEntry, ...prev.errorLogs] }));
  };

  const handleDeleteErrorLog = (id: string) => {
    setState((prev) => ({
      ...prev,
      errorLogs: prev.errorLogs.filter((entry) => entry.id !== id),
    }));
  };

  const handleCompleteFocusBlock = useCallback((minutes: number) => {
    const today = getTodayIsoDate();
    setState((prev) => {
      const sameDay = prev.pomodoro.lastSessionDate === today;
      return {
        ...prev,
        pomodoro: {
          completedSessionsToday: (sameDay ? prev.pomodoro.completedSessionsToday : 0) + 1,
          totalMinutesToday: (sameDay ? prev.pomodoro.totalMinutesToday : 0) + minutes,
          lastSessionDate: today,
        },
      };
    });
  }, []);

  const handleToggleSound = () => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleAddResource = (resource: Omit<ResourceItem, 'id'>) => {
    const newResource: ResourceItem = {
      ...resource,
      id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      isCustom: true,
    };
    setState((prev) => ({
      ...prev,
      customResources: [newResource, ...prev.customResources],
    }));
  };

  const handleDeleteResource = (id: string) => {
    setState((prev) => ({
      ...prev,
      customResources: prev.customResources.filter((r) => r.id !== id),
    }));
  };

  const handleAddCustomNote = (note: Omit<CustomNote, 'id'>) => {
    const newNote: CustomNote = {
      ...note,
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setState((prev) => ({ ...prev, customNotes: [newNote, ...prev.customNotes] }));
  };

  const handleDeleteCustomNote = (id: string) => {
    setState((prev) => ({
      ...prev,
      customNotes: prev.customNotes.filter((n) => n.id !== id),
    }));
  };

  const handleResetAll = () => {
    setState(createDefaultState());
  };

  const navItems: Array<{ id: TabId; label: string; icon: typeof Home }> = [
    { id: 'dashboard', label: t.tabDashboard, icon: Home },
    { id: 'syllabus', label: t.tabSyllabus, icon: BookOpen },
    { id: 'flashcards', label: t.tabFlashcards, icon: Layers },
    { id: 'osce', label: t.tabOsce, icon: ClipboardCheck },
    { id: 'tryoutLog', label: t.tabTryoutLog, icon: TrendingUp },
    { id: 'errorLog', label: t.tabErrorLog, icon: NotebookPen },
    { id: 'focusTimer', label: t.tabFocusTimer, icon: Timer },
    { id: 'resources', label: t.tabResources, icon: FolderOpen },
  ];

  const stats = computeProgressStats(ALL_CHAPTERS, state.chapterStatuses);
  const cbtCd = calculateCountdown(state.cbtDate);
  const activeNavItem = navItems.find((item) => item.id === activeTab) ?? navItems[0];

  return (
    <div className="min-h-screen bg-canvas text-ink flex transition-colors">
      {/* Desktop Quiet Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-border-hairline bg-surface sticky top-0 h-screen print:hidden">
        <div className="px-6 py-5 border-b border-border-hairline">
          <button
            type="button"
            onClick={() => handleNavigateTab('dashboard')}
            className="text-left cursor-pointer group"
          >
            <span className="font-display text-lg font-medium tracking-tight text-ink block group-hover:text-teal-primary transition-colors">
              {t.appTitle}
            </span>
          </button>
        </div>

        <nav aria-label={t.navLabel} className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-teal-soft text-teal-primary'
                    : 'text-ink-secondary hover:text-ink hover:bg-canvas'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-border-hairline space-y-3 text-xs text-ink-muted">
          <div className="px-2 space-y-1.5">
            <div className="flex items-center justify-between gap-2 tabular-nums">
              <span>{t.cbtLabel}</span>
              <span className="font-mono font-semibold text-ink">
                {cbtCd.valid ? `${cbtCd.daysDiff >= 0 ? `H-${cbtCd.daysDiff}` : `+${Math.abs(cbtCd.daysDiff)}`}` : '—'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 tabular-nums">
              <span>{t.overallProgress}</span>
              <span className="font-mono font-semibold text-teal-primary">{stats.readinessPercent}%</span>
            </div>
          </div>

          <PWAInstallButton t={t} compact />

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="w-full flex items-center gap-2.5 rounded-lg border border-border-hairline bg-canvas px-3 py-2 text-xs font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.settingsButton}</span>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar: single row, pinned ID | EN toggle + subtle theme/settings icon controls */}
        <header className="sticky top-0 z-20 h-14 px-4 sm:px-6 lg:px-10 border-b border-border-hairline bg-surface/95 backdrop-blur-sm flex items-center justify-between gap-3 print:hidden">
          <div className="min-w-0 flex items-center gap-3">
            <span className="font-display text-base font-medium text-ink truncate lg:hidden">
              {t.appTitle}
            </span>
            <span className="hidden lg:block text-sm font-medium text-ink-secondary truncate">
              {activeNavItem.label}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setTheme(state.theme === 'dark' ? 'light' : 'dark')}
              aria-label={state.theme === 'dark' ? t.lightMode : t.eveningMode}
              className="p-2 rounded-lg border border-border-hairline bg-canvas text-ink-secondary hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
            >
              {state.theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={t.settingsButton}
              className="lg:hidden p-2 rounded-lg border border-border-hairline bg-canvas text-ink-secondary hover:text-ink hover:border-border-strong transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4" aria-hidden="true" />
            </button>

            <div
              className="inline-flex items-center rounded-lg border border-border-hairline bg-canvas p-0.5 shrink-0"
              role="group"
              aria-label={t.langToggleLabel}
            >
              <button
                type="button"
                onClick={() => setLanguage('id')}
                aria-pressed={lang === 'id'}
                className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'id'
                    ? 'bg-teal-primary text-white'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-teal-primary text-white'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </header>

        {/* Mobile/Tablet Horizontal Scrollable Underline Navigation */}
        <nav
          aria-label={t.navLabel}
          className="lg:hidden border-b border-border-hairline bg-surface px-4 overflow-x-auto no-scrollbar print:hidden"
        >
          <div className="flex items-center gap-5 min-w-max">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 py-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-teal-primary text-teal-primary'
                      : 'border-transparent text-ink-secondary hover:text-ink'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Main View Canvas */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-10">
          {activeTab === 'dashboard' && (
            <DashboardView
              lang={lang}
              t={t}
              learnerName={state.learnerName}
              customNotes={state.customNotes}
              cbtDate={state.cbtDate}
              osceDate={state.osceDate}
              chapterStatuses={state.chapterStatuses}
              flashcardStatuses={state.flashcardStatuses}
              tryoutLogs={state.tryoutLogs}
              errorLogs={state.errorLogs}
              pomodoro={state.pomodoro}
              onUpdateDates={handleUpdateDates}
              onNavigateTab={handleNavigateTab}
            />
          )}

          {activeTab === 'syllabus' && (
            <SyllabusView
              lang={lang}
              t={t}
              chapterStatuses={state.chapterStatuses}
              focusedSystemId={focusedSystemId}
              onSetChapterStatus={handleSetChapterStatus}
            />
          )}

          {activeTab === 'flashcards' && (
            <FlashcardsView
              lang={lang}
              t={t}
              flashcardStatuses={state.flashcardStatuses}
              onSetCardMastery={handleSetFlashcardMastery}
            />
          )}

          {activeTab === 'osce' && (
            <OsceView
              lang={lang}
              t={t}
              osceChecks={state.osceChecks}
              soundEnabled={state.soundEnabled}
              warningBellEnabled={state.osceWarningBell}
              onToggleWarningBell={handleToggleWarningBell}
              onToggleCheck={handleToggleOsceCheck}
              onResetStationChecks={handleResetStationChecks}
            />
          )}

          {activeTab === 'tryoutLog' && (
            <TryoutLogView
              lang={lang}
              t={t}
              logs={state.tryoutLogs}
              onAddLog={handleAddTryoutLog}
              onDeleteLog={handleDeleteTryoutLog}
            />
          )}

          {activeTab === 'errorLog' && (
            <ErrorLogView
              lang={lang}
              t={t}
              entries={state.errorLogs}
              onAddEntry={handleAddErrorLog}
              onDeleteEntry={handleDeleteErrorLog}
            />
          )}

          {activeTab === 'focusTimer' && (
            <FocusTimerView
              lang={lang}
              t={t}
              pomodoro={state.pomodoro}
              soundEnabled={state.soundEnabled}
              onCompleteFocusBlock={handleCompleteFocusBlock}
              onToggleSound={handleToggleSound}
            />
          )}

          {activeTab === 'resources' && (
            <ResourceVaultView
              lang={lang}
              t={t}
              customResources={state.customResources}
              onAddResource={handleAddResource}
              onDeleteResource={handleDeleteResource}
            />
          )}
        </main>

        <footer className="border-t border-border-hairline px-4 sm:px-6 lg:px-10 py-5 text-xs text-ink-muted flex flex-col sm:flex-row sm:items-center justify-between gap-2 print:hidden">
          <span>{t.appTitle} · {t.appSubtitle}</span>
          <div className="flex items-center gap-4">
            <span>{t.savedLocally}</span>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="text-teal-primary hover:text-teal-hover font-medium cursor-pointer"
            >
              {t.settingsButton}
            </button>
          </div>
        </footer>
      </div>

      {settingsOpen && (
        <SettingsModal
          t={t}
          state={state}
          onClose={() => setSettingsOpen(false)}
          onUpdateLearnerName={(learnerName) => setState((prev) => ({ ...prev, learnerName }))}
          onSetTheme={setTheme}
          onAddCustomNote={handleAddCustomNote}
          onDeleteCustomNote={handleDeleteCustomNote}
          onImportState={(next) => setState(next)}
          onResetAll={handleResetAll}
        />
      )}

      <OfflineIndicator t={t} />
    </div>
  );
}
