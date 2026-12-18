import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { SkipForward, Terminal } from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const BootSequence: React.FC = () => {
  useDocumentTitle(`${storyConfig.projectTitle} — ${storyConfig.projectSubtitle}`);
  const navigate = useNavigate();
  const { performance, audio } = useExperience();
  const lines = storyConfig.bootLines;

  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [typingLine, setTypingLine] = useState('');
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'booting' | 'reveal'>('booting');
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!storyConfig.features.enableBootSequence) {
      navigate('/seasons', { replace: true });
      return;
    }

    if (performance.reducedMotion) {
      setCompletedLines(lines);
      setTypingLine('');
      setProgress(100);
      setPhase('reveal');
      return;
    }

    let cancelled = false;
    let timeoutId = 0;
    let lineIdx = 0;
    let charIdx = 0;

    const totalChars = lines.reduce((sum, l) => sum + l.length, 0);
    let typedChars = 0;

    const step = () => {
      if (cancelled) return;

      if (lineIdx >= lines.length) {
        setProgress(100);
        setTypingLine('');
        timeoutId = window.setTimeout(() => {
          if (!cancelled) setPhase('reveal');
        }, 420);
        return;
      }

      const current = lines[lineIdx];
      if (charIdx < current.length) {
        charIdx += 1;
        typedChars += 1;
        setTypingLine(current.slice(0, charIdx));
        setProgress(Math.min(99, Math.round((typedChars / totalChars) * 100)));
        timeoutId = window.setTimeout(step, 18 + Math.random() * 14);
      } else {
        setCompletedLines((prev) => [...prev, current]);
        setTypingLine('');
        lineIdx += 1;
        charIdx = 0;
        timeoutId = window.setTimeout(step, 145);
      }
    };

    timeoutId = window.setTimeout(step, 260);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [lines, navigate, performance.reducedMotion]);

  useEffect(() => {
    if (phase !== 'reveal' || performance.reducedMotion || !titleRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.boot-reveal-item',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.14, ease: 'power3.out' },
      );
    }, titleRef);
    return () => ctx.revert();
  }, [phase, performance.reducedMotion]);

  const handleEnter = () => {
    audio.unlockAudio();
    navigate('/seasons');
  };

  const handleSkip = () => {
    audio.unlockAudio();
    navigate('/seasons');
  };

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden bg-black text-zinc-100 flex flex-col items-center justify-center px-5 py-12">
      {/* Subtle digital grid & vignette */}
      <div aria-hidden="true" className="terminal-grid pointer-events-none absolute inset-0 opacity-80" />
      <div aria-hidden="true" className="terminal-vignette pointer-events-none absolute inset-0" />
      {!performance.reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-emerald-400/[0.04] to-transparent animate-scanline"
        />
      )}

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={handleSkip}
        data-testid="skip-intro-btn"
        className="fixed top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-300 backdrop-blur-md transition hover:border-white/35 hover:text-white"
      >
        Skip Intro
        <SkipForward className="h-3.5 w-3.5" />
      </button>

      <div className="relative z-10 w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {phase === 'booting' ? (
            <motion.section
              key="terminal"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              aria-label="System boot sequence"
              className="rounded-2xl border border-emerald-400/20 bg-[#050706]/90 p-5 sm:p-8 shadow-2xl backdrop-blur-md"
            >
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-300/90">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>MemoryOS Boot Terminal</span>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
              </div>

              <div
                className="min-h-[240px] sm:min-h-[260px] space-y-2 font-mono text-xs sm:text-sm leading-relaxed text-emerald-200/95"
                aria-live="polite"
              >
                {completedLines.map((line, i) => (
                  <p
                    key={i}
                    className={
                      line.includes('Deployment successful')
                        ? 'text-amber-200 font-medium'
                        : line.includes('Birthday event')
                          ? 'text-white'
                          : 'text-emerald-200/90'
                    }
                  >
                    {line}
                  </p>
                ))}
                {typingLine && (
                  <p className="text-emerald-100">
                    {typingLine}
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-[1em] w-[0.55em] translate-y-[2px] bg-emerald-300 animate-cursor-blink"
                    />
                  </p>
                )}
                {!typingLine && completedLines.length < lines.length && (
                  <p>
                    <span
                      aria-hidden="true"
                      className="inline-block h-[1em] w-[0.55em] translate-y-[2px] bg-emerald-300 animate-cursor-blink"
                    />
                  </p>
                )}
              </div>

              {/* Loading Bar */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  <span>System Load</span>
                  <span data-testid="boot-progress" className="text-emerald-300 tabular-nums">
                    {progress}%
                  </span>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-200 transition-[width] duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="reveal"
              ref={titleRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center px-2"
            >
              <p className="boot-reveal-item font-mono text-[11px] uppercase tracking-[0.4em] text-emerald-300/80">
                Deployment Successful · MemoryOS Ready
              </p>

              <h1 className="boot-reveal-item mt-5 font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.08em] text-white">
                {storyConfig.projectTitle}
              </h1>

              <p className="boot-reveal-item mt-3 font-mono text-sm sm:text-lg tracking-[0.38em] text-[#d4af37]">
                {storyConfig.projectSubtitle}
              </p>

              <div className="boot-reveal-item mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-white/35 to-transparent" />

              <blockquote className="boot-reveal-item mt-8 space-y-1 font-serif italic text-xl sm:text-2xl text-zinc-300 max-w-xl mx-auto leading-relaxed">
                <p>&ldquo;{storyConfig.taglineLines[0]}</p>
                <p>{storyConfig.taglineLines[1]}&rdquo;</p>
              </blockquote>

              <div className="boot-reveal-item mt-10 flex flex-col items-center gap-4">
                <button
                  type="button"
                  onClick={handleEnter}
                  data-testid="init-journey-btn"
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#d4af37]/60 bg-[#d4af37]/10 px-7 py-3.5 font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#f2e2b6] transition hover:border-[#f2e2b6] hover:bg-[#d4af37]/20 hover:shadow-[0_0_30px_rgba(212,175,55,0.25)]"
                >
                  [ Initialize Journey ]
                </button>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Dedicated to {storyConfig.recipientName}
                </p>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
};

export default BootSequence;
