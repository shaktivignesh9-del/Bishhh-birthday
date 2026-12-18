import React, { useEffect, useRef, useState } from 'react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';
import type { RouteTheme } from '@/types/story';

const themeColors: Record<RouteTheme, { dot: string; ring: string }> = {
  boot: { dot: '#d4f7dc', ring: 'rgba(134, 239, 172, 0.45)' },
  dashboard: { dot: '#f5d07a', ring: 'rgba(245, 208, 122, 0.4)' },
  s1: { dot: '#ff6f61', ring: 'rgba(255, 142, 114, 0.55)' },
  s2: { dot: '#22d3ee', ring: 'rgba(34, 211, 238, 0.55)' },
  s3: { dot: '#d4af37', ring: 'rgba(212, 175, 55, 0.5)' },
  finale: { dot: '#ffd166', ring: 'rgba(255, 209, 102, 0.6)' },
};

export const CustomCursor: React.FC = () => {
  const { routeTheme, performance, cursorLabel } = useExperience();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const enabled =
    storyConfig.features.enableCustomCursor && !performance.isTouch && !performance.reducedMotion;

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const tick = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
          interactive ? 1.45 : 1
        })`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      const target = e.target as HTMLElement | null;
      setInteractive(
        Boolean(
          target?.closest('a, button, [role="button"], input, textarea, select, [data-interactive="true"]'),
        ),
      );
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled, interactive]);

  if (!enabled) return null;

  const palette = themeColors[routeTheme];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,border-color] duration-200"
        style={{
          width: cursorLabel ? 56 : interactive ? 38 : 30,
          height: cursorLabel ? 56 : interactive ? 38 : 30,
          borderColor: palette.ring,
          backgroundColor: interactive ? 'rgba(255,255,255,0.06)' : 'transparent',
          willChange: 'transform',
        }}
      >
        {cursorLabel && (
          <span className="font-mono text-[8px] uppercase tracking-wider text-white/90">
            {cursorLabel}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full"
        style={{
          backgroundColor: palette.dot,
          boxShadow: `0 0 10px ${palette.ring}`,
          willChange: 'transform',
        }}
      />
    </div>
  );
};
