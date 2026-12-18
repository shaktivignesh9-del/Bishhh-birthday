import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, GitCommit, ChevronDown, Tag, X, FileText } from 'lucide-react';
import { storyConfig } from '@/config/story';
import { useExperience } from '@/context/ExperienceContext';
import type { SeasonKey } from '@/types/story';

const seasonColor: Record<SeasonKey, string> = {
  '2025': 'border-amber-300/40 bg-amber-300/15 text-amber-200',
  '2026': 'border-cyan-400/40 bg-cyan-400/15 text-cyan-200',
  '2027': 'border-[#d4af37]/40 bg-[#d4af37]/15 text-[#f2e2b6]',
};

const dotColor: Record<SeasonKey, string> = {
  '2025': 'bg-amber-300',
  '2026': 'bg-cyan-400',
  '2027': 'bg-[#d4af37]',
};

export const GitHistoryModal: React.FC = () => {
  const { activeModal, closeModal } = useExperience();
  const [tab, setTab] = useState<'commits' | 'releases'>('commits');
  const [filter, setFilter] = useState<'all' | SeasonKey>('all');
  const [expanded, setExpanded] = useState<string | null>(storyConfig.gitHistory[0]?.hash ?? null);

  const isOpen = activeModal === 'git';
  const commits =
    filter === 'all'
      ? storyConfig.gitHistory
      : storyConfig.gitHistory.filter((c) => c.season === filter);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="git-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="git-history-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0a0c12] text-zinc-100 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-amber-200">
                  <GitBranch className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2 id="git-history-title" className="font-mono text-sm font-semibold tracking-wide truncate">
                    the-last-deployment.git
                  </h2>
                  <p className="font-mono text-[11px] text-zinc-400">
                    Yearly commit log &amp; season release notes
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close Git History"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs & Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.02] px-5 py-3">
              <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-black/40 p-0.5">
                <button
                  type="button"
                  onClick={() => setTab('commits')}
                  className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition ${
                    tab === 'commits' ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Commit Graph
                </button>
                <button
                  type="button"
                  onClick={() => setTab('releases')}
                  className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition ${
                    tab === 'releases' ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Release Notes
                </button>
              </div>

              {tab === 'commits' && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['all', '2025', '2026', '2027'] as const).map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setFilter(yr)}
                      className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition ${
                        filter === yr
                          ? 'border-amber-300/50 bg-amber-300/15 text-amber-100'
                          : 'border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto custom-scroll p-5">
              {tab === 'commits' ? (
                <ol className="relative space-y-3 border-l border-white/15 pl-6 ml-2">
                  {commits.map((commit) => {
                    const isExpanded = expanded === commit.hash;
                    return (
                      <li key={commit.hash} className="relative">
                        <span
                          className={`absolute -left-[30px] top-4 h-3 w-3 rounded-full ring-4 ring-[#0a0c12] ${dotColor[commit.season]}`}
                        />
                        <button
                          type="button"
                          onClick={() => setExpanded(isExpanded ? null : commit.hash)}
                          className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-white/20 hover:bg-white/[0.05]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <code className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-300">
                                <GitCommit className="h-3.5 w-3.5 text-zinc-500" />
                                {commit.hash}
                              </code>
                              <span
                                className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${seasonColor[commit.season]}`}
                              >
                                {commit.season}
                              </span>
                              <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                                {commit.branch}
                              </span>
                              {commit.tag && (
                                <span className="inline-flex items-center gap-1 rounded border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-200">
                                  <Tag className="h-2.5 w-2.5" />
                                  {commit.tag}
                                </span>
                              )}
                            </div>
                            <ChevronDown
                              className={`h-4 w-4 text-zinc-400 transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </div>
                          <p className="mt-2 font-mono text-xs sm:text-sm text-zinc-100">
                            {commit.message}
                          </p>
                          <p className="mt-1 font-mono text-[10px] text-zinc-500">
                            {commit.date} · {commit.author}
                          </p>
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-2 rounded-xl border border-white/10 bg-black/50 p-4">
                                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                                  {commit.details}
                                </p>
                                <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[#05070c] p-3 font-mono text-[11px] leading-relaxed">
                                  {commit.diffLines.map((line, idx) => (
                                    <div
                                      key={idx}
                                      className={
                                        line.type === 'add'
                                          ? 'text-emerald-300'
                                          : line.type === 'remove'
                                            ? 'text-rose-300'
                                            : 'text-zinc-400'
                                      }
                                    >
                                      {line.text}
                                    </div>
                                  ))}
                                </pre>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <div className="space-y-4">
                  {(['2025', '2026', '2027'] as SeasonKey[]).map((key) => {
                    const season = storyConfig.seasons[key];
                    return (
                      <section
                        key={key}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-zinc-400" />
                            <h3 className="font-mono text-sm font-semibold text-white">
                              {season.code} · {season.osName} ({season.releaseNote.version})
                            </h3>
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${seasonColor[key]}`}
                          >
                            {season.status}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-zinc-200">{season.releaseNote.headline}</p>
                        <ul className="mt-3 space-y-1.5 text-xs text-zinc-300 list-disc pl-5">
                          {season.releaseNote.highlights.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                        <div className="mt-3 border-t border-white/10 pt-3">
                          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                            Notes
                          </p>
                          <ul className="mt-1.5 space-y-1 text-xs text-zinc-400 list-disc pl-5">
                            {season.releaseNote.knownChanges.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
