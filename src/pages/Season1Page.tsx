import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderOpen,
  Heart,
  Image as ImageIcon,
  MapPin,
  MessageSquare,
  Sparkles,
  Wifi,
  X,
  type LucideIcon,
} from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { SeasonTransition } from '@/components/common/SeasonTransition';
import { MediaFrame } from '@/components/common/MediaFrame';
import { WishLetter } from '@/components/common/WishLetter';
import type { PhotoItem } from '@/types/story';

type S1AppId = 'memories' | 'conversations' | 'wish' | 'photos' | 'status';

const desktopApps: { id: S1AppId; label: string; sub: string; icon: LucideIcon; accent: string }[] = [
  { id: 'wish', label: 'Birthday_Wish_2025.txt', sub: 'Open Letter', icon: FileText, accent: 'from-amber-400 to-orange-400' },
  { id: 'memories', label: 'Memories.exe', sub: 'Highlights', icon: FolderOpen, accent: 'from-rose-400 to-pink-400' },
  { id: 'conversations', label: 'Conversations.app', sub: 'Chat Log', icon: MessageSquare, accent: 'from-violet-400 to-purple-400' },
  { id: 'photos', label: 'PhotoArchive', sub: 'Gallery', icon: ImageIcon, accent: 'from-sky-400 to-indigo-400' },
  { id: 'status', label: 'ConnectionStatus', sub: 'System Info', icon: Activity, accent: 'from-emerald-400 to-teal-400' },
];

const Season1Page: React.FC = () => {
  const season = storyConfig.seasons['2025'];
  useDocumentTitle(`${season.code} ${season.year} — ${season.osName}`);
  const { performance } = useExperience();

  const [activeApp, setActiveApp] = useState<S1AppId>('wish');
  const [selectedMemoryId, setSelectedMemoryId] = useState<string>(
    () => storyConfig.memories.find((m) => m.season === '2025')?.id ?? '',
  );
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [clockText, setClockText] = useState('');

  const memories = useMemo(() => storyConfig.memories.filter((m) => m.season === '2025'), []);
  const threads = useMemo(() => storyConfig.conversations.filter((c) => c.season === '2025'), []);
  const photos = useMemo<PhotoItem[]>(() => storyConfig.photos.filter((p) => p.season === '2025'), []);
  const selectedMemory = memories.find((m) => m.id === selectedMemoryId) ?? memories[0];

  useEffect(() => {
    const updateClock = () => {
      try {
        setClockText(
          new Intl.DateTimeFormat(undefined, {
            hour: '2-digit',
            minute: '2-digit',
          }).format(new Date()),
        );
      } catch {
        setClockText('2025');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Keyboard navigation for photo lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, photos.length]);

  const activeAppMeta = desktopApps.find((a) => a.id === activeApp) ?? desktopApps[0];

  const particlePositions = [
    { top: '12%', left: '8%', size: 120, color: 'rgba(255, 209, 102, 0.35)' },
    { top: '18%', left: '82%', size: 170, color: 'rgba(201, 184, 255, 0.42)' },
    { top: '68%', left: '14%', size: 150, color: 'rgba(255, 142, 114, 0.32)' },
    { top: '76%', left: '78%', size: 190, color: 'rgba(255, 244, 230, 0.48)' },
  ];

  return (
    <SeasonTransition className="relative min-h-[100svh] s1-wallpaper text-[#3a2635] overflow-x-hidden pb-28">
      {/* Ambient glowing sunset orbs */}
      {storyConfig.features.enableParticles && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
          {particlePositions.map((p, idx) => (
            <div
              key={idx}
              className={`absolute rounded-full blur-3xl ${
                performance.reducedMotion || performance.lowPower
                  ? ''
                  : idx % 2 === 0
                    ? 'animate-float-slow'
                    : 'animate-float-slower'
              }`}
              style={{
                top: p.top,
                left: p.left,
                width: p.size,
                height: p.size,
                background: p.color,
              }}
            />
          ))}
        </div>
      )}

      {/* Retro FriendshipOS Top Menu Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/60 bg-[#fff8f0]/75 px-4 sm:px-6 py-2.5 backdrop-blur-xl">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-rose-400 to-amber-400 text-white shadow-sm">
            <Heart className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight truncate">
            {season.osName}
          </span>
          <span className="hidden sm:inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-800">
            ● {season.status} · {season.version}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-[#5c3d52]">
          <span className="hidden md:inline-flex items-center gap-1">
            <Wifi className="h-3.5 w-3.5 text-emerald-600" />
            Strong
          </span>
          <span className="tabular-nums">{clockText}</span>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-8">
        {/* Season Intro Heading */}
        <section className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-rose-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-amber-500" />
              Season 01 — 2025
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#3f1f36]">
              {season.title}
            </h1>
            <p className="mt-1 text-sm sm:text-base text-[#5e3b53] max-w-xl">{season.subtitle}</p>
          </div>
          <Link
            to="/season/2026"
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 font-mono text-[11px] font-medium text-[#4b2740] shadow-sm transition hover:bg-white"
          >
            Continue to 2026
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        {/* Desktop OS Workspace Grid */}
        <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
          {/* App Launcher (Desktop Sidebar / Mobile Horizontal Dock) */}
          <aside aria-label="FriendshipOS applications">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {desktopApps.map((app) => {
                const Icon = app.icon;
                const isActive = activeApp === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setActiveApp(app.id)}
                    data-testid={`s1-app-${app.id}`}
                    className={`group flex items-center gap-3 rounded-2xl border p-3 text-left transition ${
                      isActive
                        ? 'border-white bg-white/90 shadow-lg scale-[1.01]'
                        : 'border-white/50 bg-white/45 hover:bg-white/75'
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${app.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] font-semibold text-[#3a2635]">
                        {app.label}
                      </p>
                      <p className="text-[11px] text-[#6d4961]">{app.sub}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Compact Connection Summary Card */}
            <div className="mt-5 hidden lg:block rounded-2xl s1-glass p-4 shadow-sm">
              <p className="font-mono text-[10px] uppercase tracking-widest text-rose-800/70">
                Connection Telemetry
              </p>
              <dl className="mt-3 space-y-2 text-xs">
                {[
                  ['Connection', 'Strong'],
                  ['Communication', 'Active'],
                  ['Version', '1.0.0'],
                  ['Status', 'Best Friends'],
                ].map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between gap-2">
                    <dt className="text-[#6b465f]">{label}</dt>
                    <dd className="font-mono font-semibold text-[#3c1e34]">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          {/* Active OS Window */}
          <motion.section
            layout
            className="rounded-3xl s1-glass shadow-s1-window overflow-hidden flex flex-col min-h-[520px]"
            aria-label={activeAppMeta.label}
          >
            {/* Window Chrome */}
            <div className="flex items-center justify-between border-b border-white/60 bg-white/55 px-4 sm:px-5 py-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-300" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <p className="font-mono text-xs font-medium text-[#4f3145] truncate px-2">
                {activeAppMeta.label}
              </p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-rose-800/60">
                v1.0.0
              </span>
            </div>

            {/* Window Content */}
            <div className="flex-1 p-4 sm:p-6">
              <AnimatePresence mode="wait">
                {activeApp === 'wish' && (
                  <motion.div
                    key="wish"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <WishLetter
                      fileName={season.letterFileName}
                      heading={season.letterHeading}
                      date={season.letterDate}
                      senderName={storyConfig.senderName}
                      wishText={season.birthdayWish}
                      isPlaceholder={season.birthdayWishIsPlaceholder}
                      variant="s1"
                    />
                    {season.optionalAudioNote && (
                      <MediaFrame
                        src={season.optionalAudioNote.src}
                        alt={season.optionalAudioNote.title}
                        caption={season.optionalAudioNote.artist}
                        kind="audio"
                        variant="s1"
                      />
                    )}
                  </motion.div>
                )}

                {activeApp === 'memories' && (
                  <motion.div
                    key="memories"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid gap-5 md:grid-cols-[240px_1fr]"
                  >
                    <div className="space-y-2.5">
                      {memories.map((mem) => {
                        const isSelected = selectedMemory?.id === mem.id;
                        return (
                          <button
                            key={mem.id}
                            type="button"
                            onClick={() => setSelectedMemoryId(mem.id)}
                            className={`w-full rounded-2xl border p-3.5 text-left transition ${
                              isSelected
                                ? 'border-rose-300 bg-white shadow-md'
                                : 'border-white/70 bg-white/50 hover:bg-white/80'
                            }`}
                          >
                            <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] text-amber-900">
                              {mem.tag}
                            </span>
                            <h3 className="mt-1.5 text-sm font-semibold text-[#3f1f36]">
                              {mem.title}
                            </h3>
                            <p className="mt-0.5 font-mono text-[10px] text-[#755069]">{mem.date}</p>
                          </button>
                        );
                      })}
                    </div>

                    {selectedMemory && (
                      <div className="rounded-2xl bg-white/85 border border-white p-5 shadow-sm space-y-4">
                        <MediaFrame
                          src={selectedMemory.media?.src}
                          alt={selectedMemory.media?.alt ?? selectedMemory.title}
                          kind={selectedMemory.media?.kind ?? 'image'}
                          caption={selectedMemory.media?.caption}
                          poster={selectedMemory.media?.poster}
                          variant="s1"
                          aspectClass="aspect-[16/10]"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-rose-800/75">
                            <span>{selectedMemory.date}</span>
                            {selectedMemory.location && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {selectedMemory.location}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#3f1f36]">
                            {selectedMemory.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#55364c] whitespace-pre-wrap">
                            {selectedMemory.details}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeApp === 'conversations' && (
                  <motion.div
                    key="conversations"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    {threads.map((thread) => (
                      <div
                        key={thread.id}
                        className="rounded-2xl border border-white bg-white/85 overflow-hidden shadow-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-100 bg-rose-50/60 px-4 py-3">
                          <div>
                            <h3 className="text-sm font-semibold text-[#3f1f36]">{thread.title}</h3>
                            <p className="font-mono text-[10px] text-[#755069]">{thread.date}</p>
                          </div>
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] text-emerald-800">
                            {thread.statusLabel}
                          </span>
                        </div>
                        <div className="p-4 space-y-3">
                          {thread.messages.map((msg) => {
                            if (msg.sender === 'system') {
                              return (
                                <p
                                  key={msg.id}
                                  className="mx-auto max-w-md rounded-full bg-amber-50 px-3 py-1 text-center font-mono text-[10px] text-amber-900/80"
                                >
                                  {msg.text}
                                </p>
                              );
                            }
                            const isMe = msg.sender === 'me';
                            return (
                              <div
                                key={msg.id}
                                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                              >
                                <span className="mb-1 px-1 font-mono text-[10px] text-[#7b556e]">
                                  {msg.senderLabel} · {msg.time}
                                </span>
                                <div
                                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                                    isMe
                                      ? 'rounded-br-sm bg-gradient-to-br from-rose-400 to-amber-400 text-white'
                                      : 'rounded-bl-sm bg-[#f4edf9] text-[#3a2635]'
                                  }`}
                                >
                                  {msg.text}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeApp === 'photos' && (
                  <motion.div
                    key="photos"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="mb-4 font-mono text-[11px] text-[#6d4961]">
                      Click any Polaroid to open full gallery view.
                    </p>
                    <div className="grid gap-6 sm:grid-cols-2">
                      {photos.map((photo, idx) => (
                        <motion.button
                          key={photo.id}
                          type="button"
                          onClick={() => setLightboxIdx(idx)}
                          data-testid={`polaroid-${idx}`}
                          whileHover={performance.reducedMotion ? undefined : { scale: 1.03, rotate: 0 }}
                          style={{
                            transform: performance.reducedMotion
                              ? undefined
                              : `rotate(${photo.tiltDeg ?? 0}deg)`,
                          }}
                          className="rounded-md bg-white p-3 pb-5 text-left shadow-xl transition-shadow hover:shadow-2xl"
                        >
                          <MediaFrame
                            src={photo.src}
                            alt={photo.alt}
                            caption={photo.caption}
                            variant="s1"
                            aspectClass="aspect-[4/3]"
                            className="rounded-sm"
                          />
                          <div className="mt-3 flex items-baseline justify-between gap-2 px-1">
                            <p className="font-serif text-lg font-medium text-[#3f1f36] truncate">
                              {photo.title}
                            </p>
                            <span className="font-mono text-[10px] text-[#7b556e] shrink-0">
                              {photo.date}
                            </span>
                          </div>
                          <p className="px-1 text-xs text-[#6d4961] truncate">{photo.caption}</p>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeApp === 'status' && (
                  <motion.div
                    key="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { label: 'Connection', value: 'Strong', note: 'Peak signal quality' },
                        { label: 'Communication', value: 'Active', note: 'Low-latency replies' },
                        { label: 'Version', value: '1.0.0', note: season.osName },
                        { label: 'Status', value: 'Best Friends', note: 'Season 01 — 2025' },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-2xl border border-white bg-white/85 p-4 shadow-sm"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-widest text-rose-800/70">
                            {stat.label}
                          </p>
                          <p className="mt-1 font-serif text-2xl font-semibold text-[#3f1f36]">
                            {stat.value}
                          </p>
                          <p className="mt-0.5 text-xs text-[#6d4961]">{stat.note}</p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl border border-white bg-white/85 p-5 shadow-sm">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-rose-800/70">
                        Release Notes — {season.releaseNote.version}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl text-[#3f1f36]">
                        {season.releaseNote.headline}
                      </h3>
                      <ul className="mt-3 space-y-1.5 text-sm text-[#55364c] list-disc pl-5">
                        {season.releaseNote.highlights.map((h, idx) => (
                          <li key={idx}>{h}</li>
                        ))}
                      </ul>
                      <ul className="mt-3 pt-3 border-t border-rose-100 space-y-1 text-xs text-[#755069] list-disc pl-5">
                        {season.releaseNote.knownChanges.map((c, idx) => (
                          <li key={idx}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && photos[lightboxIdx] && (
          <motion.div
            key="s1-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo gallery lightbox"
            data-testid="gallery-lightbox"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-[#fffaf3] p-4 sm:p-6 shadow-2xl text-[#3a2635]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close gallery"
                className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#3a2635] shadow hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
              <MediaFrame
                src={photos[lightboxIdx].src}
                alt={photos[lightboxIdx].alt}
                caption={photos[lightboxIdx].caption}
                variant="s1"
                aspectClass="aspect-[4/3]"
              />
              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-serif text-xl font-semibold truncate">
                    {photos[lightboxIdx].title}
                  </h3>
                  <p className="text-xs text-[#6d4961]">{photos[lightboxIdx].caption}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length))
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose-200 bg-white hover:bg-rose-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-xs tabular-nums">
                    {lightboxIdx + 1}/{photos.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length))
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose-200 bg-white hover:bg-rose-50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SeasonTransition>
  );
};

export default Season1Page;
