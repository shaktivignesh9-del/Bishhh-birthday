import { useEffect, useRef } from 'react';

/**
 * Listens for a keyboard sequence (e.g. "2025") typed anywhere outside inputs.
 * Calls `onUnlock` when the sequence matches.
 */
export function useEasterEgg(code: string, enabled: boolean, onUnlock: () => void) {
  const bufferRef = useRef('');
  const callbackRef = useRef(onUnlock);
  callbackRef.current = onUnlock;

  useEffect(() => {
    if (!enabled || !code) return;
    const target = code.toLowerCase();

    const handleKeyDown = (event: KeyboardEvent) => {
      const el = event.target as HTMLElement | null;
      if (
        el &&
        (el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          el.tagName === 'SELECT' ||
          el.isContentEditable)
      ) {
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.length !== 1) return;

      bufferRef.current = (bufferRef.current + event.key.toLowerCase()).slice(-target.length);
      if (bufferRef.current === target) {
        bufferRef.current = '';
        callbackRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [code, enabled]);
}
