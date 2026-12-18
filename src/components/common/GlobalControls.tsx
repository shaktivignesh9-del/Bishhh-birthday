import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  GitBranch,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';

const routeOrder = [
  { path: '/season/2025', label: 'S01 · 2025' },
  { path: '/season/2026', label: 'S02 · 2026' },
  { path: '/season/2027', label: 'S03 · 2027' },
  { path: '/finale', label: 'Finale' },
];

export const GlobalControls: React.FC = () => {
  const navigate = useNavigate();
  const {
    routeTheme,
    audio,
    openModal,
    isFullscreen,
    fullscreenSupported,
    toggleFullscreen,
    toastMessage,
    showToast,
  } = useExperience();

  // Keep boot screen pure & minimal — boot has its own Skip Intro control
  if (routeTheme === 'boot') return null;

  const isLightTheme = routeTheme === 's1';
  const currentIdx = routeOrder.findIndex(
    (r) =>
      (routeTheme === 's1' && r.path === '/season/2025') ||
      (routeTheme === 's2' && r.path === '/season/2026') ||
      (routeTheme === 's3' && r.path === '/season/2027') ||
      (routeTheme === 'finale' && r.path === '/finale'),
  );

  const prevRoute = currentIdx > 0 ? routeOrder[currentIdx - 1] : null;
  const nextRoute = currentIdx >= 0 && currentIdx < routeOrder.length - 1 ? routeOrder[currentIdx + 1] : null;

  const barClass = isLightTheme
    ? 'bg-[#fff9f2]/85 text-[#3a2635] border-white/80 shadow-lg'
    : routeTheme === 's2'
      ? 'bg-[#070f24]/85 text-cyan-100 border-cyan-400/25 shadow-s2-glow'
      : 'bg-[#0c0c0c]/85 text-zinc-100 border-[#d4af37]/25 shadow-2xl';

  const btnClass = isLightTheme
    ? 'hover:bg-rose-900/10 text-[#3a2635]'
    : routeTheme === 's2'
      ? 'hover:bg-cyan-400/15 text-cyan-100'
      : 'hover:bg-white/10 text-zinc-200';

  const handleAudioClick = () => {
    audio.toggleMute();
    if (!audio.hasTrack) {
      showToast('No audio track set for this season yet — add one in src/config/story.ts.');
    } else if (audio.hasError) {
      showToast('Audio file could not be loaded — check path in src/config/story.ts.');
    }
  };

  return (
    <>
      <nav
        aria-label="Archive controls"
        className={`fixed bottom-4 left-1/2 z-50 -translate-x-1/2 flex max-w-[calc(100vw-1.5rem)] items-center gap-0.5 sm:gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl ${barClass}`}
      >
        <Link
          to="/seasons"
          title="Season Dashboard"
          aria-label="Season Dashboard"
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${btnClass}`}
        >
          <LayoutGrid className="h-4 w-4" />
        </Link>

        {currentIdx >= 0 && (
          <div className="hidden sm:flex items-center gap-0.5 border-l border-current/15 pl-1 ml-0.5">
            <button
              type="button"
              onClick={() => prevRoute && navigate(prevRoute.path)}
              disabled={!prevRoute}
              title={prevRoute ? `Previous: ${prevRoute.label}` : 'First season'}
              aria-label="Previous season"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition disabled:opacity-30 ${btnClass}`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-1.5 font-mono text-[10px] uppercase tracking-widest opacity-80 whitespace-nowrap">
              {routeOrder[currentIdx].label}
            </span>
            <button
              type="button"
              onClick={() => nextRoute && navigate(nextRoute.path)}
              disabled={!nextRoute}
              title={nextRoute ? `Next: ${nextRoute.label}` : 'End of journey'}
              aria-label="Next season"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition disabled:opacity-30 ${btnClass}`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="flex items-center gap-0.5 border-l border-current/15 pl-1 ml-0.5">
          <button
            type="button"
            onClick={() => openModal('git')}
            title="Git Friendship History"
            aria-label="Open Git History"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${btnClass}`}
          >
            <GitBranch className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => openModal('capsule')}
            title="Digital Time Capsule"
            aria-label="Open Time Capsule"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${btnClass}`}
          >
            <Clock className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => openModal('credits')}
            title="End Credits"
            aria-label="Open End Credits"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${btnClass}`}
          >
            <Film className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-0.5 border-l border-current/15 pl-1 ml-0.5">
          {storyConfig.features.enableAudio && (
            <button
              type="button"
              onClick={handleAudioClick}
              data-testid="audio-toggle"
              title={
                audio.isMuted
                  ? audio.hasTrack
                    ? `Unmute: ${audio.activeTrack?.title}`
                    : 'Music muted (no track configured)'
                  : 'Mute music'
              }
              aria-label={audio.isMuted ? 'Unmute background music' : 'Mute background music'}
              aria-pressed={!audio.isMuted}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${btnClass}`}
            >
              {audio.isMuted || !audio.hasTrack ? (
                <VolumeX className="h-4 w-4 opacity-75" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          )}

          {fullscreenSupported && (
            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className={`hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full transition ${btnClass}`}
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </nav>

      {/* Subtle Toast Notifications */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 left-1/2 z-[110] -translate-x-1/2 max-w-[90vw] rounded-full border border-white/15 bg-zinc-950/90 px-4 py-2 font-mono text-[11px] text-zinc-100 shadow-2xl backdrop-blur-md text-center"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
