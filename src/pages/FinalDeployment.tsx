import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { Film, LayoutGrid, RotateCcw, Sparkles, Terminal } from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

const GOLD_PALETTE = ['#F2E2B6', '#D4AF37', '#FFD166', '#FFF4D4', '#F4C95D'];

const FireworksCanvas: React.FC<{ active: boolean; lowPower: boolean }> = ({
  active,
  lowPower,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let burstTimer = 0;
    let hidden = document.hidden;
    const particles: Particle[] = [];
    const maxParticles = lowPower ? 120 : 280;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawnBurst = (cx: number, cy: number) => {
      if (particles.length > maxParticles) return;
      const count = lowPower ? 26 : 46;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.1 + Math.random() * 3.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          alpha: 1,
          decay: 0.008 + Math.random() * 0.011,
          size: 1.2 + Math.random() * 2,
          color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
        });
      }
    };

    // Opening double burst
    spawnBurst(width * 0.34, height * 0.32);
    spawnBurst(width * 0.66, height * 0.28);

    burstTimer = window.setInterval(() => {
      if (hidden) return;
      spawnBurst(width * (0.18 + Math.random() * 0.64), height * (0.16 + Math.random() * 0.4));
    }, lowPower ? 2400 : 1550);

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a')) return;
      spawnBurst(e.clientX, e.clientY);
    };

    const render = () => {
      if (!hidden) {
        ctx.fillStyle = 'rgba(5, 5, 7, 0.19)';
        ctx.fillRect(0, 0, width, height);

        for (let i = particles.length - 1; i >= 0; i -= 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.032; // gentle gravity
          p.vx *= 0.992;
          p.alpha -= p.decay;

          if (p.alpha <= 0.02) {
            particles.splice(i, 1);
            continue;
          }

          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      rafId = window.requestAnimationFrame(render);
    };

    const onVisibility = () => {
      hidden = document.hidden;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('click', onClick);
    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(burstTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [active, lowPower]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};

const FinalDeployment: React.FC = () => {
  useDocumentTitle(`Final Deployment — ${storyConfig.projectTitle}`);
  const { performance, openModal } = useExperience();
  const lines = storyConfig.finaleTerminalLines;

  const [visibleCount, setVisibleCount] = useState(performance.reducedMotion ? lines.length : 0);
  const [phase, setPhase] = useState<'deploying' | 'celebration'>(
    performance.reducedMotion ? 'celebration' : 'deploying',
  );
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (performance.reducedMotion) return;

    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setVisibleCount(index);
      if (index >= lines.length) {
        window.clearInterval(interval);
        window.setTimeout(() => setPhase('celebration'), 700);
      }
    }, 520);

    return () => window.clearInterval(interval);
  }, [lines.length, performance.reducedMotion]);

  useEffect(() => {
    if (phase !== 'celebration' || performance.reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.finale-stagger',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.14, ease: 'power3.out' },
      );
    }, heroRef);
    return () => ctx.revert();
  }, [phase, performance.reducedMotion]);

  const fireworksActive =
    phase === 'celebration' &&
    storyConfig.features.enableFireworks &&
    !performance.reducedMotion;

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden bg-[#050507] text-[#f5f2eb] flex flex-col justify-between pb-24">
      <FireworksCanvas active={fireworksActive} lowPower={performance.lowPower} />

      {/* Warm subtle radial glow behind celebration */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            phase === 'celebration'
              ? 'radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.14) 0%, transparent 56%)'
              : 'radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.08) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-16">
        <AnimatePresence mode="wait">
          {phase === 'deploying' ? (
            <motion.section
              key="deploy-terminal"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              aria-label="Deployment terminal"
              className="w-full max-w-xl rounded-2xl border border-[#d4af37]/30 bg-[#08090c]/92 p-6 sm:p-8 shadow-2xl backdrop-blur-md"
            >
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#d4af37]">
                  <Terminal className="h-3.5 w-3.5" />
                  Final Deployment Pipeline
                </span>
                <button
                  type="button"
                  onClick={() => setPhase('celebration')}
                  className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 hover:text-white"
                >
                  Skip
                </button>
              </div>
              <div className="min-h-[190px] space-y-2.5 font-mono text-xs sm:text-sm" aria-live="polite">
                {lines.slice(0, visibleCount).map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={
                      line.includes('Deployment successful')
                        ? 'text-[#f2e2b6] font-semibold'
                        : 'text-emerald-200/90'
                    }
                  >
                    {line}
                  </motion.p>
                ))}
                {visibleCount < lines.length && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-[1em] w-[0.55em] bg-[#d4af37] animate-cursor-blink"
                  />
                )}
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="celebration"
              ref={heroRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
              data-testid="finale-celebration"
              className="w-full max-w-3xl text-center px-2"
            >
              <p className="finale-stagger inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.3em] text-[#f2e2b6]">
                <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                Deployment Successful
              </p>

              <h1 className="finale-stagger mt-7 font-serif text-4xl sm:text-6xl md:text-7xl font-medium leading-[1.1] tracking-wide text-[#f5f2eb]">
                HAPPY BIRTHDAY,
                <span className="block mt-2 bg-gradient-to-r from-[#f2e2b6] via-[#d4af37] to-[#f2e2b6] bg-clip-text text-transparent">
                  {storyConfig.recipientName}
                </span>
              </h1>

              <div className="finale-stagger mx-auto mt-8 h-px w-28 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

              <p className="finale-stagger mt-7 mx-auto max-w-xl whitespace-pre-wrap text-sm sm:text-lg leading-relaxed text-zinc-300">
                {storyConfig.closingMessage}
              </p>

              <div className="finale-stagger mt-10 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/"
                  data-testid="replay-journey-btn"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/60 bg-[#d4af37]/15 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#f2e2b6] transition hover:bg-[#d4af37]/25"
                >
                  <RotateCcw className="h-4 w-4" />
                  Replay Journey
                </Link>
                <Link
                  to="/seasons"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-200 transition hover:bg-white/10"
                >
                  <LayoutGrid className="h-4 w-4" />
                  Seasons
                </Link>
                <button
                  type="button"
                  onClick={() => openModal('credits')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-200 transition hover:bg-white/10"
                >
                  <Film className="h-4 w-4" />
                  End Credits
                </button>
              </div>

              {fireworksActive && (
                <p className="finale-stagger mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                  Click anywhere for extra golden sparks
                </p>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center px-5 pb-2 font-mono text-[11px] tracking-[0.2em] text-zinc-500 space-y-1">
        <p>{storyConfig.footerLines[0]}</p>
        <p className="text-[#d4af37]/80">{storyConfig.footerLines[1]}</p>
      </footer>
    </main>
  );
};

export default FinalDeployment;
