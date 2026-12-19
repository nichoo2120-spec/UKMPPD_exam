import { useState } from 'react';
import { Download, X } from 'lucide-react';
import type { TranslationDict } from '../data/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface PWAInstallButtonProps {
  t: TranslationDict;
  compact?: boolean;
}

export function PWAInstallButton({ t, compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className={`w-full inline-flex items-center justify-center gap-2 rounded-lg border border-teal-primary/40 bg-teal-soft text-teal-primary font-semibold transition-colors hover:bg-teal-primary hover:text-white cursor-pointer whitespace-nowrap shrink-0 ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
        }`}
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{t.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`w-full inline-flex items-center justify-center gap-2 rounded-lg border border-border-hairline bg-surface text-ink-secondary font-medium hover:text-ink hover:border-border-strong transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
          }`}
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
            <div className="w-full max-w-sm rounded-xl border border-border-hairline bg-surface p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-medium text-ink">{t.installIOSTitle}</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t.closeLabel}
                  className="p-1.5 rounded-md text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <ol className="space-y-2 text-sm text-ink-secondary list-decimal list-inside leading-relaxed">
                <li>{t.installIOSBody1}</li>
                <li>{t.installIOSBody2}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full rounded-lg bg-teal-primary py-2.5 text-sm font-semibold text-white hover:bg-teal-hover transition-colors cursor-pointer"
              >
                {t.closeLabel}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator({ t }: { t: TranslationDict }) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-40 rounded-lg border border-status-amber/40 bg-status-amber-soft px-4 py-2.5 text-xs font-medium text-status-amber shadow-sm print:hidden"
    >
      {t.offlineBanner}
    </div>
  );
}
