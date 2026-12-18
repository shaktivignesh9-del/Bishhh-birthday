import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';
import { storyConfig } from '@/config/story';
import { useAudioEngine, type AudioState } from '@/hooks/useAudioEngine';
import { useEasterEgg } from '@/hooks/useEasterEgg';
import { usePerformanceTier, type PerformanceTier } from '@/hooks/usePerformanceTier';
import type { AudioTrackConfig, RouteTheme, SeasonKey } from '@/types/story';

export type ActiveModal = 'none' | 'git' | 'capsule' | 'credits' | 'easterEgg';

interface ExperienceContextValue {
  routeTheme: RouteTheme;
  performance: PerformanceTier;
  audio: AudioState;
  activeModal: ActiveModal;
  openModal: (modal: ActiveModal) => void;
  closeModal: () => void;
  easterEggUnlocked: boolean;
  isFullscreen: boolean;
  fullscreenSupported: boolean;
  toggleFullscreen: () => void;
  visitedSeasons: SeasonKey[];
  markSeasonVisited: (season: SeasonKey) => void;
  cursorLabel: string | null;
  setCursorLabel: (label: string | null) => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

function resolveTheme(pathname: string): RouteTheme {
  if (pathname.startsWith('/season/2025')) return 's1';
  if (pathname.startsWith('/season/2026')) return 's2';
  if (pathname.startsWith('/season/2027')) return 's3';
  if (pathname.startsWith('/finale')) return 'finale';
  if (pathname.startsWith('/seasons')) return 'dashboard';
  return 'boot';
}

function resolveTrack(theme: RouteTheme): AudioTrackConfig | null {
  switch (theme) {
    case 's1':
      return storyConfig.seasons['2025'].track;
    case 's2':
      return storyConfig.seasons['2026'].track;
    case 's3':
      return storyConfig.seasons['2027'].track;
    case 'finale':
      return storyConfig.finaleTrack;
    default:
      return null;
  }
}

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const routeTheme = resolveTheme(location.pathname);
  const performance = usePerformanceTier();
  const activeTrack = useMemo(() => resolveTrack(routeTheme), [routeTheme]);
  const audio = useAudioEngine(activeTrack, storyConfig.features.enableAudio);

  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [easterEggUnlocked, setEasterEggUnlocked] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [visitedSeasons, setVisitedSeasons] = useState<SeasonKey[]>([]);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fullscreenSupported =
    typeof document !== 'undefined' &&
    Boolean(document.documentElement.requestFullscreen) &&
    storyConfig.features.enableFullscreenControl;

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const markSeasonVisited = useCallback((season: SeasonKey) => {
    setVisitedSeasons((prev) => (prev.includes(season) ? prev : [...prev, season]));
  }, []);

  useEffect(() => {
    if (routeTheme === 's1') markSeasonVisited('2025');
    if (routeTheme === 's2') markSeasonVisited('2026');
    if (routeTheme === 's3') markSeasonVisited('2027');
  }, [routeTheme, markSeasonVisited]);

  // Update body cursor class on desktop fine pointers
  useEffect(() => {
    const useCustom =
      storyConfig.features.enableCustomCursor && !performance.isTouch && !performance.reducedMotion;
    document.body.classList.toggle('custom-cursor-enabled', useCustom);
    return () => {
      document.body.classList.remove('custom-cursor-enabled');
    };
  }, [performance.isTouch, performance.reducedMotion]);

  // Sync fullscreen status
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!fullscreenSupported) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      document.documentElement.requestFullscreen?.().catch(() => {
        showToast('Fullscreen is unavailable in this browser.');
      });
    }
  }, [fullscreenSupported, showToast]);

  const openModal = useCallback((modal: ActiveModal) => {
    setActiveModal(modal);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal('none');
  }, []);

  // Hidden Easter Egg: typing "2025"
  useEasterEgg(storyConfig.easterEgg.triggerCode, storyConfig.features.enableEasterEgg, () => {
    setEasterEggUnlocked(true);
    setActiveModal('easterEgg');
    showToast('Secret commit unlocked: #001 (2025)');
  });

  // Close active modal on Escape
  useEffect(() => {
    if (activeModal === 'none') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal('none');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModal]);

  const value = useMemo<ExperienceContextValue>(
    () => ({
      routeTheme,
      performance,
      audio,
      activeModal,
      openModal,
      closeModal,
      easterEggUnlocked,
      isFullscreen,
      fullscreenSupported,
      toggleFullscreen,
      visitedSeasons,
      markSeasonVisited,
      cursorLabel,
      setCursorLabel,
      toastMessage,
      showToast,
    }),
    [
      routeTheme,
      performance,
      audio,
      activeModal,
      openModal,
      closeModal,
      easterEggUnlocked,
      isFullscreen,
      fullscreenSupported,
      toggleFullscreen,
      visitedSeasons,
      markSeasonVisited,
      cursorLabel,
      toastMessage,
      showToast,
    ],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
};

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
}
