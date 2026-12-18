import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  FileText,
  HardDrive,
  MessageSquare,
  Pause,
  Play,
  RefreshCw,
  WifiOff,
  type LucideIcon,
} from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { SeasonTransition } from '@/components/common/SeasonTransition';
import { MediaFrame } from '@/components/common/MediaFrame';
import { WishLetter } from '@/components/common/WishLetter';

type S2Tab = 'telemetry' | 'recovery' | 'conversations' | 'wish';

const DigitalRainCanvas: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chars = '01·:|=+*<>';
    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let rafId = 0;
    let lastTime = 0;
    let hidden = document.hidden;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      const cols = Math.min(54, Math.floor(width / 28));
      drops = Array.from({ length: cols }, () => Math.random() * (height / 18));
    };

    resize();

    const draw = (time: number) => {
      if (hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }
      // Cap rain update to ~16 FPS for ultra-calm, battery-friendly motion
      if (time - lastTime < 62) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }
      lastTime = time;

      ctx.fillStyle = 'rgba(5, 9, 20, 0.14)';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.28)';
      ctx.font = '12px "JetBrains Mono", monospace';

      const stepX = width / Math.max(1, drops.length);
      for (let i = 0; i < drops.length; i += 1) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        const x = i * stepX + 8;
        const y = drops[i] * 18;
        ctx.fillText(ch, x, y);
        if (y > height && Math.random() > 0.96) {
          drops[i] = 0;
        } else {
          drops[i] += 0.72;
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      hidden = document.hidden;
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-65"
    />
  );
};

const Season2Page: React.FC = () => {
  const season = storyConfig.seasons['2026'];
  useDocumentTitle(`${season.code} ${season.year} — ${season.osName}`);
  const { performance } = useExperience();

  const [activeTab, setActiveTab] = useState<S2Tab>('telemetry');
  const [visibleLogs, setVisibleLogs] = useState<number>(performance.reducedMotion ? 4 : 0);
  const [drift, setDrift] = useState(42);
  const [autoDrift, setAutoDrift] = useState(!performance.reducedMotion);
  const [recoveredIds, setRecoveredIds] = useState<Record<string, boolean>>({});

  const memories = useMemo(() => storyConfig.memories.filter((m) => m.season === '2026'), []);
  const threads = useMemo(() => storyConfig.conversations.filter((c) => c.season === '2026'), []);
  const signalData = storyConfig.season2SignalTimeline;

  // Reveal system logs sequentially
  useEffect(() => {
    if (performance.reducedMotion) {
      setVisibleLogs(storyConfig.season2SystemLogs.length);
      return;
    }
    const timer = window.setInterval(() => {
      setVisibleLogs((count) => {
        if (count >= storyConfig.season2SystemLogs.length) {
          window.clearInterval(timer);
          return count;
        }
        return count + 1;
      });
    }, 650);
    return () => window.clearInterval(timer);
  }, [performance.reducedMotion]);

  // Gently drift the two network nodes apart over time
  useEffect(() => {
    if (!autoDrift || performance.reducedMotion) return;
    const timer = window.setInterval(() => {
      setDrift((prev) => (prev >= 94 ? 18 : prev + 0.5));
    }, 120);
    return () => window.clearInterval(timer);
  }, [autoDrift, performance.reducedMotion]);

  const recoverMemory = (id: string) => {
    setRecoveredIds((prev) => ({ ...prev, [id]: true }));
  };

  // Build SVG polyline for connection graph
  const graphWidth = 560;
  const graphHeight = 160;
  const padX = 28;
  const padY = 20;
  const plotW = graphWidth - padX * 2;
  const plotH = graphHeight - padY * 2;

  const points = signalData.map((d, i) => {
    const x = padX + (i / Math.max(1, signalData.length - 1)) * plotW;
    const y = padY + (1 - d.stability / 100) * plotH;
    return { x, y, ...d };
  });
  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');
  const lineLength = Math.ceil(
    points.reduce((sum, p, idx) => {
      if (idx === 0) return 0;
      const prev = points[idx - 1];
      return sum + Math.hypot(p.x - prev.x, p.y - prev.y);
    }, 0),
  );
  const areaPath = `M ${points[0]?.x ?? padX},${graphHeight - padY} L ${points
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' L ')} L ${points[points.length - 1]?.x ?? graphWidth - padX},${graphHeight - padY} Z`;

  // Two-node positions
  const nodeOffset = 22 + (drift / 100) * 145;
  const nodeAX = 220 - nodeOffset * 0.65;
  const nodeBX = 220 + nodeOffset * 0.65;
  const signalStrength = Math.max(12, Math.round(100 - drift * 0.86));
  const latencyMs = Math.round(28 + drift * 7.8);

  const tabs: { id: S2Tab; label: string; icon: LucideIcon }[] = [
    { id: 'telemetry', label: 'Network Monitor', icon: Activity },
    { id: 'recovery', label: 'Memory Recovery', icon: HardDrive },
    { id: 'conversations', label: 'Archived Logs', icon: MessageSquare },
    { id: 'wish', label: 'Birthday_Wish_2026.txt', icon: FileText },
  ];

  const enableRain =
    storyConfig.features.enableDigitalRain && !performance.reducedMotion && !performance.lowPower;

  return (
    <SeasonTransition className="relative min-h-[100svh] s2-wallpaper text-slate-100 overflow-x-hidden pb-28">
      <div aria-hidden="true" className="s2-grid-overlay pointer-events-none fixed inset-0 z-0 opacity-60" />
      <DigitalRainCanvas active={enableRain} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-8 sm:pt-10">
        {/* Top Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-cyan-400/20 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-950/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-200">
              <WifiOff className="h-3 w-3 text-cyan-300" />
              Season 02 — 2026 · {season.osName}
            </div>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white glitch-subtle">
              {season.title}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-300/85 max-w-xl">
              {season.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg border border-violet-400/30 bg-violet-950/50 px-3 py-1.5 font-mono text-[11px] text-violet-200">
              Status: {season.status} · {season.version}
            </span>
            <Link
              to="/season/2027"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 font-mono text-[11px] text-cyan-100 transition hover:bg-cyan-400/20"
            >
              Continue to 2027
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        {/* Tabs */}
        <nav aria-label="FriendshipOS 2.0 modules" className="mt-6 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                data-testid={`s2-tab-${tab.id}`}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs transition ${
                  active
                    ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-100 shadow-s2-glow'
                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/30 hover:text-cyan-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            {activeTab === 'telemetry' && (
              <motion.div
                key="telemetry"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="grid gap-5 lg:grid-cols-2"
              >
                {/* Drifting Two-Node Visualization */}
                <section className="rounded-2xl s2-glass p-5 sm:p-6 shadow-s2-glow flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300/80">
                        Node Distance Monitor
                      </p>
                      <h2 className="mt-0.5 font-display text-lg font-semibold text-white">
                        Two paths moving at different speeds
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAutoDrift((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[10px] text-cyan-200 hover:bg-cyan-400/20"
                    >
                      {autoDrift ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      {autoDrift ? 'Pause' : 'Drift'}
                    </button>
                  </div>

                  <div className="mt-4 rounded-xl border border-cyan-400/15 bg-[#040814]/80 p-3">
                    <svg viewBox="0 0 440 160" className="w-full h-36 sm:h-40" role="img" aria-label="Two network nodes drifting apart gradually">
                      <line
                        x1={nodeAX}
                        y1={80}
                        x2={nodeBX}
                        y2={80}
                        stroke="#22d3ee"
                        strokeWidth="1.8"
                        strokeDasharray="6 6"
                        strokeOpacity={Math.max(0.18, signalStrength / 100)}
                      />
                      <circle cx={nodeAX} cy={80} r={24} fill="rgba(34,211,238,0.08)" stroke="rgba(34,211,238,0.28)" />
                      <circle cx={nodeAX} cy={80} r={10} fill="#22d3ee" />
                      <text x={nodeAX} y={120} textAnchor="middle" fill="#a5f3fc" fontSize="10" fontFamily="JetBrains Mono">
                        NODE_A
                      </text>

                      <circle cx={nodeBX} cy={80} r={24} fill="rgba(167,139,250,0.08)" stroke="rgba(167,139,250,0.28)" />
                      <circle cx={nodeBX} cy={80} r={10} fill="#a78bfa" />
                      <text x={nodeBX} y={120} textAnchor="middle" fill="#ddd6fe" fontSize="10" fontFamily="JetBrains Mono">
                        NODE_B
                      </text>
                    </svg>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-300">
                      <label htmlFor="drift-slider">Timeline Drift</label>
                      <span className="tabular-nums text-cyan-200">{Math.round(drift)}%</span>
                    </div>
                    <input
                      id="drift-slider"
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(drift)}
                      onChange={(e) => {
                        setAutoDrift(false);
                        setDrift(Number(e.target.value));
                      }}
                      className="w-full accent-cyan-400"
                    />
                    <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-[11px]">
                      <div className="rounded-lg border border-white/10 bg-black/30 p-2.5">
                        <span className="text-slate-400 block text-[10px]">Signal Stability</span>
                        <span className="text-cyan-200 font-semibold tabular-nums">{signalStrength}%</span>
                      </div>
                      <div className="rounded-lg border border-white/10 bg-black/30 p-2.5">
                        <span className="text-slate-400 block text-[10px]">Reply Latency</span>
                        <span className="text-violet-200 font-semibold tabular-nums">{latencyMs}ms</span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* System Logs */}
                <section className="rounded-2xl s2-glass p-5 sm:p-6 shadow-s2-glow flex flex-col">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300/80">
                    System Event Log
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-semibold text-white">
                    FriendshipOS 2.0 Diagnostics
                  </h2>
                  <div
                    className="mt-4 flex-1 rounded-xl border border-cyan-400/20 bg-[#040814]/90 p-4 font-mono text-xs sm:text-[13px] space-y-2.5"
                    aria-live="polite"
                  >
                    {storyConfig.season2SystemLogs.slice(0, visibleLogs).map((log, idx) => (
                      <motion.p
                        key={idx}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={
                          log.includes('[WARN]')
                            ? 'text-amber-300'
                            : log.includes('[NOTICE]')
                              ? 'text-violet-300'
                              : 'text-cyan-200'
                        }
                      >
                        {log}
                      </motion.p>
                    ))}
                  </div>

                  {/* Release Note Summary */}
                  <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      Release Notes — {season.releaseNote.version}
                    </p>
                    <p className="mt-1 text-sm font-medium text-cyan-100">
                      {season.releaseNote.headline}
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-300 list-disc pl-4">
                      {season.releaseNote.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* Animated Connection Graph */}
                <section className="lg:col-span-2 rounded-2xl s2-glass p-5 sm:p-6 shadow-s2-glow">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300/80">
                        Annual Continuity Graph
                      </p>
                      <h2 className="font-display text-lg font-semibold text-white">
                        Connection Signal — 2026
                      </h2>
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">
                      No blame assigned · Memories preserved
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <svg viewBox={`0 0 ${graphWidth} ${graphHeight}`} className="w-full min-w-[440px] h-44">
                      <defs>
                        <linearGradient id="s2Area" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
                          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      {[25, 50, 75, 100].map((v) => {
                        const y = padY + (1 - v / 100) * plotH;
                        return (
                          <line
                            key={v}
                            x1={padX}
                            y1={y}
                            x2={graphWidth - padX}
                            y2={y}
                            stroke="rgba(148,163,184,0.14)"
                            strokeDasharray="4 4"
                          />
                        );
                      })}
                      <path d={areaPath} fill="url(#s2Area)" />
                      <motion.path
                        d={linePath}
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeDasharray={lineLength}
                        initial={performance.reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: lineLength }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 1.4, ease: 'easeOut' }}
                      />
                      {points.map((p) => (
                        <g key={p.month}>
                          <circle cx={p.x} cy={p.y} r="3.5" fill="#06b6d4" stroke="#081226" strokeWidth="1.5">
                            <title>{`${p.month}: ${p.stability}% (${p.label})`}</title>
                          </circle>
                          <text
                            x={p.x}
                            y={graphHeight - 4}
                            textAnchor="middle"
                            fill="#94a3b8"
                            fontSize="9"
                            fontFamily="JetBrains Mono"
                          >
                            {p.month}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                </section>
              </motion.div>
            )}

            {activeTab === 'recovery' && (
              <motion.div
                key="recovery"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="grid gap-5 md:grid-cols-3"
              >
                {memories.map((mem) => {
                  const recovered = Boolean(recoveredIds[mem.id]);
                  const integrity = recovered ? 100 : (mem.initialIntegrity ?? 40);
                  return (
                    <article
                      key={mem.id}
                      className={`rounded-2xl s2-glass p-5 flex flex-col gap-4 transition ${
                        recovered ? 'border-cyan-400/50 shadow-s2-glow' : 'opacity-85 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-cyan-300">{mem.tag}</span>
                        <span className={recovered ? 'text-emerald-300' : 'text-amber-300'}>
                          Integrity {integrity}%
                        </span>
                      </div>
                      <MediaFrame
                        src={mem.media?.src}
                        alt={mem.media?.alt ?? mem.title}
                        caption={mem.media?.caption}
                        variant="s2"
                        aspectClass="aspect-[4/3]"
                        className={recovered ? '' : 'opacity-50 grayscale'}
                      />
                      <div className="flex-1">
                        <h3 className="font-display text-base font-semibold text-white">
                          {mem.title}
                        </h3>
                        <p className="mt-1 font-mono text-[10px] text-slate-400">{mem.date}</p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
                          {recovered ? mem.details : mem.summary}
                        </p>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            recovered ? 'bg-emerald-400' : 'bg-cyan-400/70'
                          }`}
                          style={{ width: `${integrity}%` }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => recoverMemory(mem.id)}
                        disabled={recovered}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-2 font-mono text-[11px] text-cyan-100 transition hover:bg-cyan-400/20 disabled:border-emerald-400/30 disabled:bg-emerald-400/10 disabled:text-emerald-200"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        {recovered ? 'Memory Restored' : 'Restore Snapshot'}
                      </button>
                    </article>
                  );
                })}
              </motion.div>
            )}

            {activeTab === 'conversations' && (
              <motion.div
                key="conversations"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-4"
              >
                {threads.map((thread) => (
                  <div key={thread.id} className="rounded-2xl s2-glass overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-400/20 bg-cyan-950/30 px-5 py-3.5">
                      <div>
                        <h3 className="font-mono text-sm font-semibold text-cyan-100">
                          {thread.title}
                        </h3>
                        <p className="font-mono text-[10px] text-slate-400">{thread.date}</p>
                      </div>
                      <span className="rounded border border-violet-400/30 bg-violet-400/10 px-2.5 py-0.5 font-mono text-[10px] text-violet-200">
                        {thread.statusLabel}
                      </span>
                    </div>
                    <div className="p-5 space-y-3">
                      {thread.messages.map((msg) =>
                        msg.sender === 'system' ? (
                          <p
                            key={msg.id}
                            className="rounded border border-white/10 bg-black/40 px-3 py-2 font-mono text-[11px] text-slate-400 text-center"
                          >
                            {msg.text}
                          </p>
                        ) : (
                          <div
                            key={msg.id}
                            className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}
                          >
                            <span className="mb-1 font-mono text-[10px] text-slate-400">
                              {msg.senderLabel} · {msg.time}
                            </span>
                            <div
                              className={`max-w-[82%] rounded-xl border px-4 py-2.5 text-sm ${
                                msg.sender === 'me'
                                  ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-50'
                                  : 'border-violet-400/30 bg-violet-400/10 text-violet-50'
                              }`}
                            >
                              {msg.text}
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'wish' && (
              <motion.div
                key="wish"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <WishLetter
                  fileName={season.letterFileName}
                  heading={season.letterHeading}
                  date={season.letterDate}
                  senderName={storyConfig.senderName}
                  wishText={season.birthdayWish}
                  isPlaceholder={season.birthdayWishIsPlaceholder}
                  variant="s2"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SeasonTransition>
  );
};

export default Season2Page;
