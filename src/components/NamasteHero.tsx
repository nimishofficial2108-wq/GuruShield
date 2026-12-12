import { motion } from 'motion/react';
import { ArrowDown, ChevronRight, RotateCcw } from 'lucide-react';
import { STRATEGIC_PILLARS } from '../data/strategyData';

interface NamasteHeroProps {
  onReplayIntro?: () => void;
}

export default function NamasteHero({ onReplayIntro }: NamasteHeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="opening"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#040814] pt-24 pb-20"
    >
      {/* Subtle architectural grid + central glowing dawn aura */}
      <div className="pointer-events-none absolute inset-0 bg-strategy-grid opacity-70" />
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-1/2 top-[34%] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18)_0%,rgba(37,99,235,0.11)_36%,rgba(4,8,20,0)_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Centerpiece Namaste Sequence */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Traditional Namaste Greeting Line-Art SVG */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-col items-center"
          >
            <svg
              width="92"
              height="92"
              viewBox="0 0 96 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Traditional Namaste greeting illustration"
              className="drop-shadow-[0_0_24px_rgba(34,211,238,0.35)]"
            >
              {/* Soft radiating halo arcs */}
              <motion.circle
                cx="48"
                cy="42"
                r="34"
                stroke="url(#namasteHalo)"
                strokeWidth="1"
                strokeDasharray="3 5"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 0.75, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.45 }}
              />
              {/* Left folded palm */}
              <motion.path
                d="M48 16 C42 26, 36 38, 33 52 C32 58, 35 64, 41 68 L48 72"
                stroke="url(#namasteStroke)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Right folded palm */}
              <motion.path
                d="M48 16 C54 26, 60 38, 63 52 C64 58, 61 64, 55 68 L48 72"
                stroke="url(#namasteStroke)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Central seam & fingers */}
              <motion.path
                d="M48 16 L48 72"
                stroke="#67E8F9"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.85 }}
                transition={{ duration: 0.9, delay: 0.55 }}
              />
              {/* Left & right thumb folds */}
              <motion.path
                d="M44 38 C39 45, 37 53, 41 61"
                stroke="#93C5FD"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              />
              <motion.path
                d="M52 38 C57 45, 59 53, 55 61"
                stroke="#93C5FD"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.7 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              />
              {/* Subtle wrist cuffs */}
              <motion.path
                d="M36 74 L48 79 L60 74"
                stroke="#34D399"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.7, delay: 0.85 }}
              />
              {/* Top dawn rays */}
              <motion.path
                d="M48 5 V10 M33 10 L36 14 M63 10 L60 14"
                stroke="#22D3EE"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{ duration: 0.6, delay: 1.0 }}
              />
              <defs>
                <linearGradient id="namasteStroke" x1="33" y1="16" x2="63" y2="72" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#67E8F9" />
                  <stop offset="0.55" stopColor="#60A5FA" />
                  <stop offset="1" stopColor="#34D399" />
                </linearGradient>
                <linearGradient id="namasteHalo" x1="14" y1="10" x2="82" y2="76" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#22D3EE" stopOpacity="0.6" />
                  <stop offset="1" stopColor="#10B981" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Devanagari Namaste Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-devanagari mb-4 text-5xl font-bold tracking-normal text-white sm:text-6xl lg:text-7xl"
          >
            <span className="bg-gradient-to-b from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent">
              नमस्ते।
            </span>
          </motion.div>

          {/* Quiet Editorial Context Line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mb-5 text-xs font-medium tracking-wide text-slate-400 sm:text-sm"
          >
            GuruShield × Ditto Strategic Proposal <span aria-hidden="true">·</span> Interactive Business Architecture
          </motion.p>

          {/* Core Strategic Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.12] tracking-tight text-white"
          >
            Protecting People. Empowering Growth. Building Sustainable Distribution.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.88 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            A connected distribution, protection-discovery, and unit-economics blueprint engineered to scale Ditto responsibly—anchored permanently in three strategic priorities.
          </motion.p>

          {/* Primary Action */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.02 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('matrix')}
              className="inline-flex items-center gap-2.5 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#040814] transition-all hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Explore Strategic Chapters
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('monte-carlo')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
            >
              Jump to Monte Carlo Model
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/25 bg-amber-400/[0.07] px-4 py-3 text-sm font-medium text-amber-100 transition-colors hover:border-amber-300/50 hover:bg-amber-400/[0.14]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-amber-300" />
                Replay Namaste Intro
              </button>
            )}
          </motion.div>
        </div>

        {/* Three Permanent Strategic Pillars Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 border-t border-white/[0.09] pt-10"
        >
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-cyan-300">Permanent Governance Frame</p>
              <h2 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                Three Strategic Priorities Illuminating Every Chapter
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Pinned in the top header · Watch them illuminate as you scroll through each initiative
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {STRATEGIC_PILLARS.map((pillar, index) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => scrollTo(pillar.primarySectionId)}
                className="group flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#0B152C]/75 p-6 text-left transition-all duration-200 hover:border-white/25 hover:bg-[#0E1B38]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-data text-xs text-slate-500">
                      0{index + 1}
                    </span>
                    <span
                      className={`text-xs font-semibold tracking-[0.09em] ${pillar.textClass}`}
                    >
                      {pillar.label}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {pillar.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-xs font-medium text-slate-400 group-hover:text-white">
                  <span>Inspect flagship chapter</span>
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
