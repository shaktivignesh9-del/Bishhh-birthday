import { useEffect, useState } from 'react';

export interface PerformanceTier {
  reducedMotion: boolean;
  lowPower: boolean;
  isTouch: boolean;
}

export function usePerformanceTier(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>(() => {
    if (typeof window === 'undefined') {
      return { reducedMotion: false, lowPower: false, isTouch: false };
    }
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const isTouch = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const lowCores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
    const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
    const saveData = nav.connection?.saveData === true;
    return {
      reducedMotion,
      lowPower: lowCores || lowMem || saveData,
      isTouch,
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(pointer: coarse)');

    const update = () => {
      setTier((prev) => ({
        ...prev,
        reducedMotion: mq.matches,
        isTouch: pointerMq.matches,
      }));
    };

    mq.addEventListener?.('change', update);
    pointerMq.addEventListener?.('change', update);
    return () => {
      mq.removeEventListener?.('change', update);
      pointerMq.removeEventListener?.('change', update);
    };
  }, []);

  return tier;
}
