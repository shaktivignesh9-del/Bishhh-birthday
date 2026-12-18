import React from 'react';

export const RouteLoader: React.FC = () => (
  <div
    className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black text-zinc-300"
    role="status"
    aria-live="polite"
  >
    <div className="h-px w-40 overflow-hidden bg-white/10">
      <div className="h-full w-1/2 animate-pulse bg-gradient-to-r from-transparent via-amber-300/80 to-transparent" />
    </div>
    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
      Loading Module...
    </p>
  </div>
);
