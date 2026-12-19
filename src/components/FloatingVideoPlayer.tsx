import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  GripHorizontal,
  Maximize2,
  Minimize2,
  Minus,
  X,
} from 'lucide-react';
import type { Language, StudyVideo } from '../types/study';

interface FloatingVideoPlayerProps {
  video: StudyVideo;
  lang: Language;
  isWatched: boolean;
  onToggleWatched: (id: string) => void;
  onClose: () => void;
}

type PlayerSize = 'compact' | 'standard' | 'large';

const SIZE_WIDTHS: Record<PlayerSize, number> = {
  compact: 280,
  standard: 360,
  large: 480,
};

export function FloatingVideoPlayer({
  video,
  lang,
  isWatched,
  onToggleWatched,
  onClose,
}: FloatingVideoPlayerProps) {
  const [size, setSize] = useState<PlayerSize>('standard');
  const [minimized, setMinimized] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number }>(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    const playerW = Math.min(360, Math.max(260, w - 24));
    return {
      x: Math.max(12, w - playerW - 20),
      y: Math.max(68, h - 360),
    };
  });
  const [isDragging, setIsDragging] = useState(false);
  const dragOffset = useRef({ dx: 0, dy: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const clampedWidth = () => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    return Math.min(SIZE_WIDTHS[size], Math.max(260, vw - 24));
  };

  useEffect(() => {
    const clampToViewport = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.min(SIZE_WIDTHS[size], Math.max(260, vw - 24));
      const h = minimized ? 56 : Math.round((w * 9) / 16) + 86;
      setPos((prev) => ({
        x: Math.max(12, Math.min(prev.x, Math.max(12, vw - w - 12))),
        y: Math.max(12, Math.min(prev.y, Math.max(12, vh - h - 12))),
      }));
    };
    clampToViewport();
    window.addEventListener('resize', clampToViewport);
    return () => window.removeEventListener('resize', clampToViewport);
  }, [size, minimized]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Do not start dragging when clicking header action buttons
    if ((e.target as HTMLElement).closest('button, a')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragOffset.current = {
      dx: e.clientX - pos.x,
      dy: e.clientY - pos.y,
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = clampedWidth();
    const h = containerRef.current?.offsetHeight ?? 260;
    const nextX = e.clientX - dragOffset.current.dx;
    const nextY = e.clientY - dragOffset.current.dy;
    setPos({
      x: Math.max(8, Math.min(nextX, Math.max(8, vw - w - 8))),
      y: Math.max(8, Math.min(nextY, Math.max(8, vh - h - 8))),
    });
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer already released
    }
  };

  const cycleSize = () => {
    setMinimized(false);
    setSize((prev) => (prev === 'compact' ? 'standard' : prev === 'standard' ? 'large' : 'compact'));
  };

  const snapCorner = (corner: 'br' | 'bl' | 'tr' | 'tl') => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = clampedWidth();
    const h = minimized ? 56 : Math.round((w * 9) / 16) + 86;
    const leftEdge = vw >= 1024 ? 272 : 16;
    setPos({
      x: corner === 'bl' || corner === 'tl' ? leftEdge : Math.max(leftEdge, vw - w - 16),
      y: corner === 'tl' || corner === 'tr' ? 68 : Math.max(16, vh - h - 84),
    });
  };

  const widthPx = clampedWidth();
  const embedSrc = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1&autoplay=1`;
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

  return (
    <div
      ref={containerRef}
      data-testid="floating-video-player"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        width: `${widthPx}px`,
      }}
      className={`fixed z-50 rounded-xl border border-border-strong bg-surface shadow-2xl overflow-hidden print:hidden ${
        isDragging ? 'select-none cursor-grabbing ring-2 ring-teal-primary/40' : ''
      }`}
      role="dialog"
      aria-label={video.title}
      aria-modal="false"
    >
      {/* Draggable Header */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="flex items-center justify-between gap-2 px-3 py-2 bg-surface border-b border-border-hairline cursor-grab active:cursor-grabbing touch-none"
        title={lang === 'id' ? 'Seret untuk memindahkan video' : 'Drag to move video player'}
      >
        <div className="flex items-center gap-2 min-w-0">
          <GripHorizontal className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
          <p className="text-xs font-semibold text-ink truncate">{video.title}</p>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => setMinimized((prev) => !prev)}
            aria-label={minimized ? (lang === 'id' ? 'Tampilkan video' : 'Restore video') : (lang === 'id' ? 'Perkecil' : 'Minimize')}
            className="p-1.5 rounded-md text-ink-muted hover:text-ink hover:bg-canvas transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={cycleSize}
            aria-label={lang === 'id' ? 'Ubah ukuran player' : 'Resize player'}
            className="p-1.5 rounded-md text-ink-muted hover:text-ink hover:bg-canvas transition-colors cursor-pointer"
          >
            {size === 'large' ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup video' : 'Close video'}
            className="p-1.5 rounded-md text-ink-muted hover:text-status-red hover:bg-status-red-soft transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Video Iframe (kept mounted in minimized mode via hidden? better collapse height so audio can keep playing) */}
      <div className={minimized ? 'h-0 overflow-hidden' : 'aspect-video w-full bg-black'}>
        <iframe
          src={embedSrc}
          title={video.title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      {/* Footer Actions */}
      {!minimized && (
        <div className="px-3 py-2 bg-canvas border-t border-border-hairline flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => onToggleWatched(video.id)}
              className={`inline-flex items-center gap-1 font-medium whitespace-nowrap cursor-pointer ${
                isWatched ? 'text-status-green' : 'text-ink-secondary hover:text-teal-primary'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isWatched ? (lang === 'id' ? 'Selesai ditonton' : 'Watched') : (lang === 'id' ? 'Tandai selesai' : 'Mark watched')}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-1 text-ink-muted" role="group" aria-label={lang === 'id' ? 'Posisi sudut' : 'Snap corner'}>
              {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => (
                <button
                  key={corner}
                  type="button"
                  onClick={() => snapCorner(corner)}
                  className="px-1.5 py-0.5 rounded border border-border-hairline hover:border-teal-primary hover:text-teal-primary uppercase text-[10px] font-mono cursor-pointer"
                  aria-label={`${lang === 'id' ? 'Pindah ke sudut' : 'Move to corner'} ${corner.toUpperCase()}`}
                >
                  {corner}
                </button>
              ))}
            </div>
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-teal-primary hover:text-teal-hover font-medium whitespace-nowrap"
              title={lang === 'id' ? 'Buka langsung di YouTube' : 'Open directly on YouTube'}
            >
              <span>YouTube</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
