import { useEffect, useRef } from 'react';

interface ConfettiBurstProps {
  triggerKey: number;
  origin?: { x: number; y: number } | null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  width: number;
  height: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  shape: 'ribbon' | 'circle' | 'square';
  opacity: number;
  gravity: number;
  drag: number;
  wobblePhase: number;
  wobbleSpeed: number;
}

const CONFETTI_COLORS = [
  '#0F6B63', // teal primary
  '#2CA398', // bright teal
  '#E5B454', // warm gold
  '#D97706', // amber sparkle
  '#1B6E4A', // sage green
  '#5DC391', // mint green
  '#E07A5F', // warm coral
  '#4A90A4', // calm sky
];

export function ConfettiBurst({ triggerKey, origin }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (triggerKey <= 0) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const startX = origin ? origin.x : width * 0.5;
    const startY = origin ? origin.y : height * 0.34;

    const shapes: Array<Particle['shape']> = ['ribbon', 'circle', 'square'];
    const burstCount = 92;
    const created: Particle[] = [];

    for (let i = 0; i < burstCount; i += 1) {
      const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 4.5 + Math.random() * 10.5;
      const shape = shapes[i % shapes.length];
      created.push({
        x: startX + (Math.random() - 0.5) * 28,
        y: startY + (Math.random() - 0.5) * 14,
        vx: Math.cos(spreadAngle) * speed,
        vy: Math.sin(spreadAngle) * speed - Math.random() * 2.5,
        size: 5 + Math.random() * 4,
        width: shape === 'ribbon' ? 10 + Math.random() * 5 : 6 + Math.random() * 3,
        height: shape === 'ribbon' ? 4 + Math.random() * 2 : 6 + Math.random() * 3,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.24,
        shape,
        opacity: 1,
        gravity: 0.22 + Math.random() * 0.08,
        drag: 0.985,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.06 + Math.random() * 0.06,
      });
    }

    particlesRef.current = [...particlesRef.current, ...created];

    const animate = () => {
      const currentW = window.innerWidth;
      const currentH = window.innerHeight;
      ctx.clearRect(0, 0, currentW, currentH);

      const remaining: Particle[] = [];
      for (const p of particlesRef.current) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.wobblePhase += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobblePhase) * 0.8;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.opacity -= 0.0085;

        if (p.opacity > 0.02 && p.y < currentH + 40) {
          remaining.push(p);
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'ribbon') {
            ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
          } else {
            ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.width);
          }
          ctx.restore();
        }
      }

      particlesRef.current = remaining;
      if (remaining.length > 0) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, currentW, currentH);
        rafRef.current = null;
      }
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(animate);
    }

    return () => {
      // Let active bursts finish smoothly across renders unless unmounted
    };
  }, [triggerKey, origin]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      particlesRef.current = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="confetti-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] w-screen h-screen"
    />
  );
}
