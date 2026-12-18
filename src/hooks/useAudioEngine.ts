import { useCallback, useEffect, useRef, useState } from 'react';
import type { AudioTrackConfig } from '@/types/story';

export interface AudioState {
  isMuted: boolean;
  isPlaying: boolean;
  hasTrack: boolean;
  hasError: boolean;
  activeTrack: AudioTrackConfig | null;
  toggleMute: () => void;
  unlockAudio: () => void;
}

/**
 * Manages optional per-season background audio.
 * Strictly obeys browser autoplay policy: never plays with sound before user gesture.
 * Degrades cleanly if track src is empty or fails to load.
 */
export function useAudioEngine(track: AudioTrackConfig | null, enabled: boolean): AudioState {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const hasTrack = Boolean(enabled && track?.src && track.src.trim().length > 0);

  // Create audio element lazily when needed
  useEffect(() => {
    if (!enabled) return;
    if (!audioRef.current) {
      const audio = new Audio();
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = 0.4;
      audioRef.current = audio;
    }

    const audio = audioRef.current;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
    };
  }, [enabled]);

  // Swap track when route changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setHasError(false);

    if (!hasTrack || !track?.src) {
      audio.pause();
      audio.removeAttribute('src');
      setIsPlaying(false);
      return;
    }

    const resolvedSrc = track.src.trim();
    if (audio.dataset.trackSrc !== resolvedSrc) {
      audio.pause();
      audio.src = resolvedSrc;
      audio.dataset.trackSrc = resolvedSrc;
      audio.load();
    }

    if (hasInteracted && !isMuted) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [hasTrack, track?.src, hasInteracted, isMuted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
      }
    };
  }, []);

  const unlockAudio = useCallback(() => {
    setHasInteracted(true);
  }, []);

  const toggleMute = useCallback(() => {
    setHasInteracted(true);
    setIsMuted((prev) => {
      const nextMuted = !prev;
      const audio = audioRef.current;
      if (audio && hasTrack && !hasError) {
        if (nextMuted) {
          audio.pause();
        } else {
          audio.play().catch(() => {
            setHasError(true);
            setIsPlaying(false);
          });
        }
      }
      return nextMuted;
    });
  }, [hasTrack, hasError]);

  return {
    isMuted,
    isPlaying,
    hasTrack,
    hasError,
    activeTrack: track,
    toggleMute,
    unlockAudio,
  };
}
