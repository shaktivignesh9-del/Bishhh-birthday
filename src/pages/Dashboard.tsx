import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Film,
  GitBranch,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { SeasonTransition } from '@/components/common/SeasonTransition';
import type { SeasonKey } from '@/types/story';

const SeasonPreview: React.FC<{ season: SeasonKey; reducedMotion: boolean }> = ({
  season,
  reducedMotion,
}) => {
  if (season === '2025') {
    return (
      <div className="relative h-44 w-full overflow-hidden s1-wallpaper">
        <div
          aria-hidden="true"
          className={`absolute -top-6 -left-6 h-28 w-28 rounded-full bg-amber-300/60 blur-2xl ${
            reducedMotion ? '' : 'animate-float-slow'
          }`}
        />
        <div
          aria-hidden="true"
          className={`absolute -bottom-6 -right-4 h-32 w-32 rounded-full bg-violet-300/60 blur-2xl ${
            reducedMotion ? '' : 'animate-float-slower'
          }`}
        />
        {/* Mini Floating Polaroid Preview */}
        <div className="relative flex h-full items-center justify-center gap-3 p-4">
          <motion.div
            animate={reducedMotion ? undefined : { y: [0, -6, 0], rotate: [-8, -6, -8] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 rounded bg-white p-1.5 pb-4 shadow-lg"
          >
            <div className="aspect-square rounded-sm bg-gradient-to-br from-amber-200 via-rose-200 to-violet-200" />
          </motion.div>
          <motion.div
            animate={reducedMotion ? undefined : { y: [0, 5, 0], rotate: [5, 7, 5] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-24 rounded bg-white p-1.5 pb-5 shadow-xl"
          >
            <div className="aspect-square rounded-sm bg-gradient-to-br from-[#ffb38a] via-[#f5c6e0] to-[#c9b8ff] flex items-center justify-center font-mono text-[10px] text-[#4b3142]/80">
              v1.0.0
            </div>
          </motion.div>
        </div>
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Online
        </span>
      </div>
    );
  }

  if (season === '2026') {
    return (
      <div className="relative h-44 w-full overflow-hidden s2-wallpaper">
        <div aria-hidden="true" className="s2-grid-overlay absolute inset-0 opacity-70" />
        <div className="relative flex h-full items-center justify-center px-8">
          <svg viewBox="0 0 240 90" className="w-full h-24" aria-hidden="true">
            <motion.line
              x1="64"
              y1="45"
              x2="176"
              y2="45"
              stroke="#22d3ee"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              animate={reducedMotion ? undefined : { strokeOpacity: [0.25, 0.85, 0.2], x1: [76, 48, 76], x2: [164, 192, 164] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cy="45"
              r="11"
              fill="rgba(34,211,238,0.18)"
              stroke="#22d3ee"
              strokeWidth="1.5"
              animate={reducedMotion ? { cx: 62 } : { cx: [76, 48, 76] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cy="45"
              r="11"
              fill="rgba(167,139,250,0.18)"
              stroke="#a78bfa"
              strokeWidth="1.5"
              animate={reducedMotion ? { cx: 178 } : { cx: [164, 192, 164] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </div>
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-950/75 px-2.5 py-1 font-mono text-[10px] text-cyan-200">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Intermittent
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden s3-wallpaper">
      <div aria-hidden="true" className="absolute inset-0">
        {[
          { left: '16%', top: '24%' },
          { left: '34%', top: '68%' },
          { left: '52%', top: '18%' },
          { left: '74%', top: '34%' },
          { left: '84%', top: '72%' },
          { left: '22%', top: '52%' },
        ].map((pos, idx) => (
          <motion.span
            key={idx}
            style={{ left: pos.left, top: pos.top }}
            className="absolute h-1 w-1 rounded-full bg-[#f2e2b6]"
            animate={reducedMotion ? { opacity: 0.6 } : { opacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: 3.5 + idx * 0.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
      <div className="relative flex h-full items-center justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#d4af37]/35 bg-black/50 shadow-s3-gold">
          <span className="font-serif text-lg tracking-[0.2em] text-[#f2e2b6]">2027</span>
        </div>
      </div>
      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/35 bg-black/75 px-2.5 py-1 font-mono text-[10px] text-[#f2e2b6]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
        Read Only
      </span>
    </div>
  );
};

const Dashboard: React.FC = () => {
  useDocumentTitle(`Seasons — ${storyConfig.projectTitle}`);
  const { visitedSeasons, openModal, performance } = useExperience();
  const seasonOrder: SeasonKey[] = ['2025', '2026', '2027'];

  return (
    <SeasonTransition className="min-h-[100svh] bg-[#060608] text-zinc-100 pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-14">
        {/* Top Bar */}
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#d4af37]">
              MemoryOS · Season Dashboard
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {storyConfig.projectTitle}
            </h1>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-zinc-400">
              {storyConfig.taglineLines[0]} {storyConfig.taglineLines[1]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => openModal('git')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] text-zinc-200 transition hover:bg-white/10"
            >
              <GitBranch className="h-3.5 w-3.5 text-amber-200" />
              Git History
            </button>
            <button
              type="button"
              onClick={() => openModal('capsule')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] text-zinc-200 transition hover:bg-white/10"
            >
              <Clock className="h-3.5 w-3.5 text-amber-200" />
              Time Capsule
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] text-zinc-300 transition hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Intro
            </Link>
          </div>
        </header>

        {/* Seasons Grid */}
        <section aria-label="Seasons" className="mt-10 grid gap-6 md:grid-cols-3">
          {seasonOrder.map((key, index) => {
            const season = storyConfig.seasons[key];
            const visited = visitedSeasons.includes(key);

            return (
              <motion.article
                key={key}
                initial={performance.reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e13] transition hover:-translate-y-1 hover:border-white/25 hover:shadow-2xl"
              >
                <SeasonPreview season={key} reducedMotion={performance.reducedMotion} />

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                    <span>
                      {season.code} — {season.year}
                    </span>
                    <span className="rounded bg-white/5 px-2 py-0.5 text-zinc-300">
                      {season.version}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-xl font-semibold text-white">
                    {season.title}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed flex-1">
                    {season.subtitle}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px]">
                    <span className="text-zinc-400">
                      Status: <strong className="text-zinc-200 font-medium">{season.status}</strong>
                    </span>
                    {visited && (
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Visited
                      </span>
                    )}
                  </div>

                  <Link
                    to={season.route}
                    data-testid={`season-card-${season.year}`}
                    className="mt-4 inline-flex items-center justify-between rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-white transition group-hover:border-[#d4af37]/50 group-hover:bg-[#d4af37]/15 group-hover:text-[#f2e2b6]"
                  >
                    <span>Launch {season.osName}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </section>

        {/* Finale Callout Banner */}
        <section className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 rounded-2xl border border-[#d4af37]/30 bg-gradient-to-r from-[#14110b] via-[#100e12] to-[#0c0d11] p-6 sm:p-8 shadow-s3-gold">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-[#d4af37]">
              <Sparkles className="h-3.5 w-3.5" />
              Final Chapter
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#f5f2eb]">
              The Final Deployment — Birthday Finale
            </h2>
            <p className="text-sm text-zinc-400">
              Dedicated to {storyConfig.recipientName} · {storyConfig.birthdayDate}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openModal('credits')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-zinc-200 transition hover:bg-white/10"
            >
              <Film className="h-4 w-4" />
              Credits
            </button>
            <Link
              to="/finale"
              data-testid="launch-finale-btn"
              className="inline-flex items-center gap-2 rounded-lg border border-[#d4af37]/60 bg-[#d4af37]/15 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#f2e2b6] transition hover:bg-[#d4af37]/25"
            >
              Launch Finale
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Subtle Easter Egg Hint */}
        <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-600">
          Tip: Select any season in any order · Type &quot;{storyConfig.easterEgg.triggerCode}&quot; anywhere for a hidden archive snapshot
        </p>
      </div>
    </SeasonTransition>
  );
};

export default Dashboard;
