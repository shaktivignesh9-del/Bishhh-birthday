import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Archive, ArrowRight, FileText, X } from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { SeasonTransition } from '@/components/common/SeasonTransition';
import { MediaFrame } from '@/components/common/MediaFrame';
import { WishLetter } from '@/components/common/WishLetter';
import type { SeasonKey } from '@/types/story';

const StarfieldCanvas: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let hidden = document.hidden;

    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.4 + Math.random() * 1.4,
      speed: 0.4 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.72,
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.fillStyle = s.gold ? 'rgba(242,226,182,0.55)' : 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (!active) {
      drawStatic();
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const render = (t: number) => {
      if (!hidden) {
        ctx.clearRect(0, 0, width, height);
        const sec = t / 1000;
        for (const s of stars) {
          const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(sec * s.speed + s.phase));
          ctx.fillStyle = s.gold
            ? `rgba(212, 175, 55, ${alpha.toFixed(2)})`
            : `rgba(245, 242, 235, ${(alpha * 0.85).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    const onVisibility = () => {
      hidden = document.hidden;
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
};

const Season3Page: React.FC = () => {
  const season = storyConfig.seasons['2027'];
  useDocumentTitle(`${season.code} ${season.year} — ${season.osName}`);
  const { performance } = useExperience();

  const [letterOpen, setLetterOpen] = useState(false);
  const [archiveFilter, setArchiveFilter] = useState<'all' | SeasonKey>('all');

  const archiveMemories = useMemo(
    () =>
      archiveFilter === 'all'
        ? storyConfig.memories
        : storyConfig.memories.filter((m) => m.season === archiveFilter),
    [archiveFilter],
  );

  useEffect(() => {
    if (!letterOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLetterOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [letterOpen]);

  const repoMeta = [
    ['Repository', 'Archived'],
    ['Connection', 'Closed'],
    ['Access', 'Read Only'],
    ['Memories', 'Preserved'],
    ['Respect', 'Unchanged'],
  ];

  return (
    <SeasonTransition className="relative min-h-[100svh] s3-wallpaper text-[#f5f2eb] overflow-x-hidden pb-28">
      <StarfieldCanvas active={storyConfig.features.enableParticles && !performance.reducedMotion} />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 pt-10 sm:pt-14">
        {/* Hero Header */}
        <header className="text-center max-w-2xl mx-auto">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#d4af37]">
            Season 03 — 2027 · {season.osName}
          </p>
          <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-medium tracking-wide text-[#f5f2eb]">
            {season.title}
          </h1>
          <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
          <p className="mt-5 font-serif italic text-xl sm:text-2xl text-zinc-300 leading-relaxed">
            {season.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setLetterOpen(true)}
              data-testid="open-final-letter-btn"
              className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#d4af37]/15 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-[#f2e2b6] shadow-s3-gold transition hover:bg-[#d4af37]/25 hover:border-[#f2e2b6]"
            >
              <FileText className="h-4 w-4" />
              [ Open Final Birthday Letter ]
            </button>
          </div>
        </header>

        {/* Repository Status Metadata */}
        <section
          aria-label="Repository status"
          className="mt-12 rounded-2xl s3-glass p-6 sm:p-8 shadow-s3-gold"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#d4af37]">
              <Archive className="h-3.5 w-3.5" />
              Archive Manifest · {season.version}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              No response expected
            </span>
          </div>
          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {repoMeta.map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-white/10 bg-black/40 p-4 text-center"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  {label}
                </dt>
                <dd className="mt-1.5 font-serif text-xl text-[#f2e2b6]">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Unified Read-Only Archive */}
        <section className="mt-14" aria-label="Preserved memories archive">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#d4af37]">
                Permanent Record
              </p>
              <h2 className="mt-1 font-serif text-3xl text-[#f5f2eb]">Preserved Archive</h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', '2025', '2026', '2027'] as const).map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setArchiveFilter(yr)}
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition ${
                    archiveFilter === yr
                      ? 'border-[#d4af37]/60 bg-[#d4af37]/15 text-[#f2e2b6]'
                      : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {archiveMemories.map((mem) => (
              <article
                key={mem.id}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 flex flex-col gap-3 transition hover:border-[#d4af37]/35"
              >
                <MediaFrame
                  src={mem.media?.src}
                  alt={mem.media?.alt ?? mem.title}
                  kind={mem.media?.kind ?? 'image'}
                  caption={mem.media?.caption}
                  variant="s3"
                  aspectClass="aspect-[4/3]"
                  className="grayscale contrast-110"
                />
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
                  <span className="text-[#d4af37]">{mem.season}</span>
                  <span>{mem.tag}</span>
                </div>
                <h3 className="font-serif text-xl text-[#f5f2eb]">{mem.title}</h3>
                <p className="text-xs leading-relaxed text-zinc-400 flex-1">{mem.summary}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Release Notes & Next Step */}
        <section className="mt-14 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#d4af37]">
              Release Notes — {season.releaseNote.version}
            </p>
            <h2 className="mt-1 font-serif text-2xl text-[#f5f2eb]">
              {season.releaseNote.headline}
            </h2>
            <ul className="mt-3 space-y-1 text-xs text-zinc-400 list-disc pl-5">
              {season.releaseNote.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
          <Link
            to="/finale"
            className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/60 bg-[#d4af37]/15 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#f2e2b6] transition hover:bg-[#d4af37]/25"
          >
            Final Deployment
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>

      {/* Final Birthday Letter Modal */}
      <AnimatePresence>
        {letterOpen && (
          <motion.div
            key="s3-letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLetterOpen(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Final birthday letter"
            data-testid="final-letter-modal"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl"
            >
              <button
                type="button"
                onClick={() => setLetterOpen(false)}
                aria-label="Close final letter"
                className="absolute -top-12 right-0 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-zinc-200 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
              <WishLetter
                fileName={season.letterFileName}
                heading={season.letterHeading}
                date={season.letterDate}
                senderName={storyConfig.senderName}
                wishText={season.birthdayWish}
                isPlaceholder={season.birthdayWishIsPlaceholder}
                variant="s3"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SeasonTransition>
  );
};

export default Season3Page;
