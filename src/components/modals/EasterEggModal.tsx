import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, GitCommit } from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';
import { MediaFrame } from '@/components/common/MediaFrame';

export const EasterEggModal: React.FC = () => {
  const { activeModal, closeModal } = useExperience();
  const isOpen = activeModal === 'easterEgg';
  const egg = storyConfig.easterEgg;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="easter-egg-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="easter-egg-title"
          data-testid="easter-egg-modal"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-amber-300/40 bg-gradient-to-b from-[#1a131c] to-[#0a0a0d] text-zinc-100 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-amber-300/20 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-300/15 text-amber-200">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h2 id="easter-egg-title" className="font-display text-sm font-semibold text-amber-100">
                    {egg.title}
                  </h2>
                  <p className="font-mono text-[10px] text-amber-200/70 flex items-center gap-1">
                    <GitCommit className="h-3 w-3" />
                    {egg.commitHash} · {egg.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close secret archive"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-zinc-300 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {egg.media && (
                <MediaFrame
                  src={egg.media.src}
                  alt={egg.media.alt}
                  kind={egg.media.kind}
                  caption={egg.media.caption}
                  variant="s1"
                  aspectClass="aspect-[16/10]"
                />
              )}
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">
                {egg.message}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-amber-200/60 text-center">
                Unlocked by typing &quot;{egg.triggerCode}&quot;
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
