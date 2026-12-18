import React from 'react';
import { FileText, Sparkles } from 'lucide-react';

interface WishLetterProps {
  fileName: string;
  heading: string;
  date: string;
  senderName: string;
  wishText: string;
  isPlaceholder?: boolean;
  variant: 's1' | 's2' | 's3';
}

export const WishLetter: React.FC<WishLetterProps> = ({
  fileName,
  heading,
  date,
  senderName,
  wishText,
  isPlaceholder,
  variant,
}) => {
  if (variant === 's1') {
    return (
      <article className="rounded-2xl bg-[#fffaf2] text-[#3a2635] border border-amber-200/80 shadow-inner overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/70 bg-gradient-to-r from-amber-50 via-rose-50 to-violet-50 px-5 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-rose-900/80">
            <FileText className="h-3.5 w-3.5 text-rose-500" />
            <span>{fileName}</span>
          </div>
          <span className="font-mono text-[11px] text-rose-900/60">{date}</span>
        </div>
        <div className="p-5 sm:p-7 max-h-[60vh] overflow-y-auto custom-scroll-warm">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#47243b]">
            {heading}
          </h3>
          {isPlaceholder && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-900">
              <Sparkles className="h-3 w-3" />
              Ready for your original 2025 wish
            </p>
          )}
          <div
            data-testid="wish-text-2025"
            className="mt-5 whitespace-pre-wrap break-words font-sans text-[15px] sm:text-base leading-relaxed text-[#4b3142]"
          >
            {wishText}
          </div>
          <div className="mt-7 border-t border-dashed border-amber-300/80 pt-4 text-sm text-[#6b445b]">
            <span className="font-mono text-[11px] uppercase tracking-widest opacity-70">From</span>
            <p className="mt-1 font-serif text-xl">{senderName}</p>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 's2') {
    return (
      <article className="rounded-xl border border-cyan-400/25 bg-[#060d20]/90 text-slate-100 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-400/20 bg-cyan-950/30 px-5 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
            <FileText className="h-3.5 w-3.5" />
            <span>{fileName}</span>
          </div>
          <span className="font-mono text-[11px] text-slate-400">{date}</span>
        </div>
        <div className="p-5 sm:p-7 max-h-[60vh] overflow-y-auto custom-scroll">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-cyan-100">
            {heading}
          </h3>
          {isPlaceholder && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-200">
              Ready for your original 2026 wish
            </p>
          )}
          <div
            data-testid="wish-text-2026"
            className="mt-5 whitespace-pre-wrap break-words font-sans text-[15px] sm:text-base leading-relaxed text-slate-200/95"
          >
            {wishText}
          </div>
          <div className="mt-7 border-t border-cyan-400/15 pt-4 font-mono text-xs text-slate-400">
            <span className="uppercase tracking-widest text-cyan-300/70">// signed:</span>{' '}
            <span className="text-slate-200">{senderName}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="rounded-2xl border border-[#d4af37]/30 bg-[#0d0d0d] text-[#f5f2eb] overflow-hidden shadow-s3-gold">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4af37]/20 bg-white/[0.02] px-6 py-4">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4af37]">
          <FileText className="h-3.5 w-3.5" />
          <span>{fileName}</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-400">{date}</span>
      </div>
      <div className="px-6 py-7 sm:px-10 sm:py-9 max-h-[62vh] overflow-y-auto custom-scroll">
        <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-wide text-[#f2e2b6]">
          {heading}
        </h3>
        <div className="mt-3 h-px w-20 bg-gradient-to-r from-[#d4af37] to-transparent" />
        {isPlaceholder && (
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f2e2b6]">
            Ready for your original 2027 wish
          </p>
        )}
        <div
          data-testid="wish-text-2027"
          className="mt-6 whitespace-pre-wrap break-words font-serif text-xl sm:text-[22px] leading-[1.7] text-[#ece8df]"
        >
          {wishText}
        </div>
        <div className="mt-9 border-t border-white/10 pt-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              With genuine good wishes
            </p>
            <p className="mt-1 font-serif text-2xl text-[#f2e2b6]">{senderName}</p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4af37]/70">
            Read Only
          </span>
        </div>
      </div>
    </article>
  );
};
