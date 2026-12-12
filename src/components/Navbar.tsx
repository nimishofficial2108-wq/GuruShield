import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { CHAPTERS, PillarId, STRATEGIC_PILLARS } from '../data/strategyData';

interface NavbarProps {
  activeChapterId: string;
  activePillars: PillarId[];
  scrollProgress: number;
}

export default function Navbar({
  activeChapterId,
  activePillars,
  scrollProgress,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeChapter =
    CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-[#040814]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection('opening')}
            className="shrink-0 whitespace-nowrap text-left text-base font-bold tracking-tight text-white transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            GuruShield <span className="text-cyan-400">×</span> Ditto
          </button>

          {/* Zone 2: Three Permanent Strategic Pillars */}
          <nav
            aria-label="Three Permanent Strategic Pillars"
            className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-4"
          >
            {STRATEGIC_PILLARS.map((pillar) => {
              const isIlluminated = activePillars.includes(pillar.id);
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => scrollToSection(pillar.primarySectionId)}
                  className={`group relative shrink-0 whitespace-nowrap rounded-md border px-2 py-1.5 text-[10px] font-semibold tracking-[0.08em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:px-3 sm:text-[11px] ${
                    isIlluminated
                      ? `${pillar.borderClass} ${pillar.bgSubtleClass} ${pillar.textClass} ${pillar.glowClass}`
                      : 'border-white/[0.08] bg-white/[0.02] text-slate-400 opacity-60 hover:opacity-95 hover:text-slate-200'
                  }`}
                >
                  <span className="hidden md:inline">{pillar.label}</span>
                  <span className="md:hidden">{pillar.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action — Chapter Navigator */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              aria-expanded={drawerOpen}
              aria-controls="chapter-drawer"
            >
              <span className="font-mono-data text-cyan-300">{activeChapter.number}</span>
              <span className="hidden sm:inline max-w-[120px] truncate">
                {activeChapter.shortTitle}
              </span>
              <Menu className="h-3.5 w-3.5 text-slate-300" />
            </button>
          </div>
        </div>

        {/* Hairline scroll progress bar */}
        <div className="h-[2px] w-full bg-white/[0.04]">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-transform duration-150 origin-left"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
          />
        </div>
      </header>

      {/* Chapter Index Slide-Over Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#02050d]/75 backdrop-blur-xs"
            />
            <motion.aside
              id="chapter-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#070E20] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
                <div>
                  <p className="text-xs font-medium text-cyan-300">Strategic Narrative</p>
                  <h2 className="text-lg font-bold text-white">Chapter Index</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close chapter menu"
                  className="rounded-lg border border-white/10 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4">
                <ul className="space-y-1">
                  {CHAPTERS.map((chapter) => {
                    const isCurrent = chapter.id === activeChapterId;
                    return (
                      <li key={chapter.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(chapter.id)}
                          className={`flex w-full items-center justify-between rounded-lg px-3.5 py-3 text-left transition-colors ${
                            isCurrent
                              ? 'bg-cyan-500/12 text-white border border-cyan-400/30'
                              : 'text-slate-300 hover:bg-white/[0.05] hover:text-white border border-transparent'
                          }`}
                        >
                          <div className="min-w-0 pr-3">
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`font-mono-data text-xs ${
                                  isCurrent ? 'text-cyan-300' : 'text-slate-500'
                                }`}
                              >
                                {chapter.number}
                              </span>
                              <span className="truncate text-sm font-medium">
                                {chapter.title}
                              </span>
                            </div>
                            <div className="mt-1 flex items-center gap-2 pl-7 text-[11px] text-slate-400">
                              {chapter.pillars.map((pid, idx) => {
                                const p = STRATEGIC_PILLARS.find((x) => x.id === pid);
                                if (!p) return null;
                                return (
                                  <span key={pid} className="inline-flex items-center gap-1.5">
                                    {idx > 0 && <span aria-hidden="true">·</span>}
                                    <span className={p.textClass}>{p.shortLabel}</span>
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="border-t border-white/[0.08] px-6 py-4 text-xs text-slate-400">
                Every chapter connects back to the three permanent strategic priorities illuminated in the top navigation bar.
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
