import type { ReadingPreferences } from '../utils/comfortPreferences';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Download, FileText, Moon, Plus, Sun, Trash2, Upload, X } from 'lucide-react';
import type { CustomNote, StudyState, ThemeMode } from '../types/study';
import type { TranslationDict } from '../data/translations';
import { validateBackupJson } from '../utils/studyLogic';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsModalProps {
  t: TranslationDict;
  state: StudyState;
  onClose: () => void;
  onUpdateLearnerName: (name: string) => void;
  readingPreferences: ReadingPreferences;
  onSetReadingPreferences: (p: ReadingPreferences) => void;
  onSetTheme: (theme: ThemeMode) => void;
  onAddCustomNote: (note: Omit<CustomNote, 'id'>) => void;
  onDeleteCustomNote: (id: string) => void;
  onImportState: (next: StudyState) => void;
  onResetAll: () => void;
}

export function SettingsModal({
  t,
  state,
  onClose,
  onUpdateLearnerName,
  readingPreferences,
  onSetReadingPreferences,
  onSetTheme,
  onAddCustomNote,
  onDeleteCustomNote,
  onImportState,
  onResetAll,
}: SettingsModalProps) {
  const [noteText, setNoteText] = useState('');
  const [noteAuthor, setNoteAuthor] = useState('');
  const [backupMessage, setBackupMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleAddNote = (e: FormEvent) => {
    e.preventDefault();
    const clean = noteText.trim();
    if (!clean) return;
    onAddCustomNote({ text: clean, author: noteAuthor.trim() || undefined });
    setNoteText('');
    setNoteAuthor('');
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ukmppd-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? validateBackupJson(reader.result) : null;
      if (!result) {
        setBackupMessage({ type: 'err', text: t.importError });
      } else {
        onImportState(result);
        setBackupMessage({ type: 'ok', text: t.importSuccess });
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border border-border-hairline bg-surface p-6 space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-border-hairline pb-4">
          <h2 id="settings-modal-title" className="font-display text-2xl font-medium text-ink">
            {t.settingsTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Name & Appearance */}
        <section className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="learner-name" className="block text-xs font-semibold text-ink-secondary">
              {t.learnerNameLabel}
            </label>
            <input
              id="learner-name"
              type="text"
              value={state.learnerName}
              onChange={(e) => onUpdateLearnerName(e.target.value)}
              placeholder={t.learnerNamePlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
            />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-ink-secondary">{t.themeSectionLabel}</p>
            <div className="inline-flex rounded-lg bg-surface-muted p-1" role="group" aria-label={t.themeSectionLabel}>
              <button
                type="button"
                onClick={() => onSetTheme('light')}
                aria-pressed={state.theme === 'light'}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  state.theme === 'light' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.lightMode}</span>
              </button>
              <button
                type="button"
                onClick={() => onSetTheme('dark')}
                aria-pressed={state.theme === 'dark'}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  state.theme === 'dark' ? 'bg-surface text-ink shadow-xs' : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.eveningMode}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2 rounded-lg border border-border-hairline p-3">
            <p className="font-semibold text-sm text-ink">Kenyamanan membaca</p>
            <label className="flex items-center gap-2 text-sm text-ink-secondary"><input type="checkbox" checked={readingPreferences.warm} onChange={e=>{onSetReadingPreferences({...readingPreferences,warm:e.target.checked}); if(e.target.checked&&state.theme==='dark')onSetTheme('light');}}/> Nuansa hangat (mode terang)</label>
            <label className="flex items-center gap-2 text-sm text-ink-secondary"><input type="checkbox" checked={readingPreferences.large} onChange={e=>onSetReadingPreferences({...readingPreferences,large:e.target.checked})}/> Ukuran huruf lebih besar</label>
          </div>
          <PWAInstallButton t={t} />
        </section>

        {/* Custom Encouragement Notes */}
        <section className="space-y-3 pt-4 border-t border-border-hairline">
          <div className="space-y-0.5">
            <h3 className="text-sm font-semibold text-ink">{t.customNotesTitle}</h3>
            <p className="text-xs text-ink-muted">{t.customNotesLead}</p>
          </div>
          <form onSubmit={handleAddNote} className="space-y-2">
            <input
              type="text"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder={t.customNotePlaceholder}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={noteAuthor}
                onChange={(e) => setNoteAuthor(e.target.value)}
                placeholder={t.customAuthorPlaceholder}
                className="flex-1 rounded-lg border border-border-hairline bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.addCustomNote}</span>
              </button>
            </div>
          </form>

          {state.customNotes.length > 0 && (
            <ul className="divide-y divide-border-hairline border-t border-border-hairline">
              {state.customNotes.map((note) => (
                <li key={note.id} className="py-2.5 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-ink leading-snug">“{note.text}”</p>
                    {note.author && <p className="text-xs text-ink-muted">— {note.author}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteCustomNote(note.id)}
                    aria-label={`${t.deleteEntry}: ${note.text}`}
                    className="p-1.5 rounded-md text-ink-muted hover:text-status-red cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Export / Import Backup */}
        <section className="space-y-3 pt-4 border-t border-border-hairline">
          <div className="space-y-0.5">
            <h3 className="text-sm font-semibold text-ink">{t.backupTitle}</h3>
            <p className="text-xs text-ink-muted">{t.backupLead}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              data-testid="export-backup-btn"
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:border-teal-primary hover:text-teal-primary transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.exportBackup}</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              data-testid="import-backup-btn"
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:border-teal-primary hover:text-teal-primary transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.importBackup}</span>
            </button>
            <a
              href="/Ruang-Belajar-UKMPPD-Summary.pdf"
              download="Ruang-Belajar-UKMPPD-Summary.pdf"
              data-testid="download-summary-pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-teal-primary/40 bg-teal-soft px-3.5 py-2 text-xs font-semibold text-teal-primary hover:bg-teal-primary hover:text-white transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{state.language === 'id' ? 'Unduh PDF Ringkasan' : 'Download Summary PDF'}</span>
            </a>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
          {backupMessage && (
            <p
              className={`text-xs font-medium ${
                backupMessage.type === 'ok' ? 'text-status-green' : 'text-status-red'
              }`}
              role="status"
            >
              {backupMessage.text}
            </p>
          )}
        </section>

        {/* Safe Reset */}
        <section className="pt-4 border-t border-border-hairline space-y-2.5">
          <h3 className="text-sm font-semibold text-ink">{t.resetProgressTitle}</h3>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="rounded-lg border border-status-red/40 px-3.5 py-2 text-xs font-semibold text-status-red hover:bg-status-red-soft transition-colors cursor-pointer"
            >
              {t.resetProgressButton}
            </button>
          ) : (
            <div className="rounded-lg bg-status-red-soft p-3.5 space-y-2.5">
              <p className="text-xs font-medium text-status-red">{t.resetConfirmPrompt}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="rounded-md bg-status-red px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                >
                  {t.resetConfirmYes}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md bg-surface px-3 py-1.5 text-xs font-medium text-ink cursor-pointer"
                >
                  {t.cancelLabel}
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
