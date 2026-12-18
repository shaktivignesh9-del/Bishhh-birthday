import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';

export const EndCreditsModal: React.FC = () => {
  const { activeModal, closeModal, performance } = useExperience();
  const isOpen = activeModal === 'credits';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="credits-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/95 p-6 backdrop-blur-md"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="credits-title"
        >
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close End Credits"
            className="fixed top-5 right-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-zinc-200 transition hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[82vh] w-full max-w-xl overflow-hidden text-center"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          >
            <motion.div
              initial={performance.reducedMotion ? { y: 0 } : { y: '48%' }}
              animate={performance.reducedMotion ? { y: 0 } : { y: '-8%' }}
              transition={
                performance.reducedMotion
                  ? { duration: 0.2 }
                  : { duration: 18, ease: 'linear' }
              }
              className="flex flex-col items-center py-12 space-y-8"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#d4af37]">
                  End Credits
                </p>
                <h2 id="credits-title" className="mt-2 font-serif text-4xl sm:text-5xl text-[#f5f2eb]">
                  {storyConfig.projectTitle}
                </h2>
                <p className="mt-1 font-mono text-xs tracking-[0.3em] text-zinc-400">
                  {storyConfig.projectSubtitle}
                </p>
              </div>

              <div className="h-px w-24 bg-[#d4af37]/40" />

              <dl className="space-y-6 w-full">
                {storyConfig.credits.map((item, idx) => (
                  <div key={idx}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      {item.role}
                    </dt>
                    <dd className="mt-1 font-serif text-2xl text-[#f2e2b6]">{item.name}</dd>
                  </div>
                ))}
              </dl>

              <div className="h-px w-24 bg-[#d4af37]/40" />

              <div className="space-y-2 pb-12">
                <p className="font-serif italic text-xl text-zinc-300">
                  {storyConfig.taglineLines[0]}
                </p>
                <p className="font-serif italic text-xl text-[#f2e2b6]">
                  {storyConfig.taglineLines[1]}
                </p>
                <p className="pt-6 font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
                  {storyConfig.footerLines[0]} · {storyConfig.footerLines[1]}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
