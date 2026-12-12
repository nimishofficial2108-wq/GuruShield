import { motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { STRATEGIC_PILLARS } from '../data/strategyData';

export default function ClosingConvergence() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="closing"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#040814] pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle Convergence Aura */}
      <div className="pointer-events-none absolute left-1/2 top-[38%] h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.14)_0%,rgba(16,185,129,0.09)_38%,rgba(4,8,20,0)_72%)] blur-2xl" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-5 text-center sm:px-8">
        {/* Three Permanent Pillars Reappear */}
        <p className="text-xs font-medium text-cyan-300">
          Chapter 11 <span aria-hidden="true">·</span> Complete Strategic Convergence
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {STRATEGIC_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className={`rounded-lg border px-4 py-2 text-xs font-bold tracking-[0.1em] ${pillar.borderClass} ${pillar.bgSubtleClass} ${pillar.textClass}`}
            >
              {pillar.label}
            </div>
          ))}
        </div>

        {/* Animated Convergence SVG Emblem (Shield + FinEdTech + Nano-Web + Dark Matter) */}
        <div className="mx-auto mt-10 flex max-w-2xl items-center justify-center">
          <svg
            viewBox="0 0 640 300"
            className="h-auto w-full"
            role="img"
            aria-label="Visual convergence of GuruShield, FinEdTech Venn, Nano-Influencer Network, and Protection Dark Matter into a unified strategy core"
          >
            {/* Convergence Streams into Center (320, 150) */}
            {[
              { x: 105, y: 72, color: '#10B981', label: 'GuruShield Shield' },
              { x: 535, y: 72, color: '#3B82F6', label: 'FinEdTech Triad' },
              { x: 105, y: 228, color: '#34D399', label: 'Nano-UGC Web' },
              { x: 535, y: 228, color: '#22D3EE', label: 'Dark Matter Data' },
            ].map((node, i) => (
              <g key={node.label}>
                <motion.line
                  x1={node.x}
                  y1={node.y}
                  x2={320}
                  y2={150}
                  stroke={node.color}
                  strokeWidth="1.6"
                  strokeOpacity="0.45"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.12 }}
                />
                {/* Traveling light pulse converging to center */}
                <motion.circle
                  r="3.5"
                  fill={node.color}
                  animate={{
                    cx: [node.x, 320],
                    cy: [node.y, 150],
                    opacity: [0.95, 0.25],
                  }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.55,
                  }}
                />
                {/* Outer Strategic Engine Node */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="22"
                  fill="#081226"
                  stroke={node.color}
                  strokeWidth="1.8"
                />
                <text
                  x={node.x}
                  y={node.y + 38}
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="11.5"
                  fontWeight="600"
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* Outer Satellite Icons Inside the 4 Nodes */}
            {/* 1. Mini Shield */}
            <path d="M105 60 L114 64 V72 C114 78 110 82 105 85 C100 82 96 78 96 72 V64 Z" fill="none" stroke="#10B981" strokeWidth="1.7" />
            {/* 2. Mini Venn */}
            <circle cx="531" cy="70" r="6" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
            <circle cx="539" cy="70" r="6" fill="none" stroke="#34D399" strokeWidth="1.5" />
            <circle cx="535" cy="76" r="6" fill="none" stroke="#22D3EE" strokeWidth="1.5" />
            {/* 3. Mini Network */}
            <circle cx="105" cy="228" r="3" fill="#34D399" />
            <circle cx="96" cy="222" r="2.2" fill="#34D399" />
            <circle cx="114" cy="222" r="2.2" fill="#34D399" />
            <circle cx="105" cy="238" r="2.2" fill="#34D399" />
            <line x1="105" y1="228" x2="96" y2="222" stroke="#34D399" strokeWidth="1.2" />
            <line x1="105" y1="228" x2="114" y2="222" stroke="#34D399" strokeWidth="1.2" />
            <line x1="105" y1="228" x2="105" y2="238" stroke="#34D399" strokeWidth="1.2" />
            {/* 4. Mini Dark Matter Stars */}
            <circle cx="529" cy="224" r="2.2" fill="#22D3EE" />
            <circle cx="541" cy="225" r="2.6" fill="#67E8F9" />
            <circle cx="535" cy="234" r="2" fill="#34D399" />
            <circle cx="527" cy="233" r="1.5" fill="#94A3B8" />

            {/* Central Converged Strategy Emblem */}
            <motion.circle
              cx="320"
              cy="150"
              r="62"
              fill="none"
              stroke="#22D3EE"
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '320px', originY: '150px' }}
            />
            <circle
              cx="320"
              cy="150"
              r="46"
              fill="#091834"
              stroke="url(#coreGrad)"
              strokeWidth="2.5"
            />
            <path
              d="M320 124 L340 133 V150 C340 163 331 171 320 176 C309 171 300 163 300 150 V133 Z"
              fill="url(#coreShield)"
              stroke="#67E8F9"
              strokeWidth="1.8"
            />
            <defs>
              <linearGradient id="coreGrad" x1="274" y1="104" x2="366" y2="196" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22D3EE" />
                <stop offset="0.5" stopColor="#3B82F6" />
                <stop offset="1" stopColor="#10B981" />
              </linearGradient>
              <linearGradient id="coreShield" x1="300" y1="124" x2="340" y2="176" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0E2954" />
                <stop offset="1" stopColor="#065F46" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Final Strategic Statement */}
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75 }}
          className="mx-auto mt-6 max-w-3xl text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl lg:text-4xl"
        >
          GuruShield is not just an insurance distribution initiative. It is a scalable protection-discovery and customer-access strategy.
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-10"
        >
          <p className="text-4xl font-extrabold tracking-tight text-transparent bg-gradient-to-r from-cyan-300 via-white to-emerald-300 bg-clip-text sm:text-5xl">
            Thank You.
          </p>
        </motion.div>

        {/* Quiet Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-slate-400 sm:flex-row">
          <div className="text-left">
            <span className="font-semibold text-slate-200">GuruShield × Ditto</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Interactive Business Strategy Prototype</span>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.09] hover:text-white"
          >
            Return to Opening
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}
