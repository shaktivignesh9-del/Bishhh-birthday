import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Lock, Unlock, X } from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';

export const TimeCapsuleModal: React.FC = () => {
  const { activeModal, closeModal } = useExperience();
  const [openedIds, setOpenedIds] = useState<string[]>([]);

  const isOpen = activeModal === 'capsule';

  const toggleCapsule = (id: string) => {
    setOpenedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="capsule-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="capsule-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#0b0b0d] text-zinc-100 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#f2e2b6]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <h2 id="capsule-title" className="font-serif text-xl text-[#f2e2b6]">
                    Digital Time Capsule
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    Snapshots &amp; special dates · 2025 — 2027
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close Time Capsule"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-6">
              <div className="space-y-3">
                {storyConfig.timeCapsule.map((item) => {
                  const isOpened = openedIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleCapsule(item.id)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-white/[0.04]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#f2e2b6]">
                            {isOpened ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-zinc-100 truncate">{item.label}</p>
                            <p className="font-mono text-[10px] text-zinc-400">
                              {item.unlockDate} · {item.prompt}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#d4af37] shrink-0">
                          {isOpened ? 'Close' : 'Open'}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpened && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden border-t border-white/10 bg-black/40"
                          >
                            <p className="whitespace-pre-wrap p-4 text-sm leading-relaxed text-zinc-200">
                              {item.message}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-white/10 pt-5">
                <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-3">
                  <Calendar className="h-3.5 w-3.5 text-[#d4af37]" />
                  Special Dates
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {storyConfig.specialDates.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-lg border border-white/10 bg-white/[0.02] p-3"
                    >
                      <p className="font-mono text-[10px] text-[#d4af37]">{entry.date}</p>
                      <p className="mt-1 text-xs font-medium text-zinc-100">{entry.label}</p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">{entry.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
