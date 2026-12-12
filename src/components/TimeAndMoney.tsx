import { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Wallet, CheckCircle2, HelpCircle } from 'lucide-react';

interface JourneyFrictionRow {
  stage: string;
  traditionalLabel: string;
  traditionalPct: number;
  gurushieldLabel: string;
  gurushieldPct: number;
}

const TIME_FRICTION_ROWS: JourneyFrictionRow[] = [
  {
    stage: 'Outreach & Trust Building',
    traditionalLabel: 'Repeated cold calls & scepticism',
    traditionalPct: 92,
    gurushieldLabel: 'Single school-endorsed awareness session',
    gurushieldPct: 34,
  },
  {
    stage: 'Consultation Scheduling',
    traditionalLabel: 'Fragmented 1-by-1 follow-ups',
    traditionalPct: 84,
    gurushieldLabel: 'Centralised campus slot booking',
    gurushieldPct: 28,
  },
  {
    stage: 'Policy Explanation & Eligibility',
    traditionalLabel: 'Starting from zero on every call',
    traditionalPct: 78,
    gurushieldLabel: 'Pre-educated via FinEdTech & feasibility screen',
    gurushieldPct: 38,
  },
  {
    stage: 'Documentation & Renewals',
    traditionalLabel: 'Manual chasing & scattered records',
    traditionalPct: 74,
    gurushieldLabel: 'Digital vault & automated annual reminders',
    gurushieldPct: 24,
  },
];

export default function TimeAndMoney() {
  const [viewMode, setViewMode] = useState<'gurushield' | 'traditional'>('gurushield');

  return (
    <section
      id="time-money"
      className="relative border-t border-white/[0.08] bg-[#050B1A] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Dramatic Headline */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-cyan-300">
              Chapter 10 <span aria-hidden="true">·</span> Pillar Alignment: All Three Permanent Priorities
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              We save two currencies: <span className="text-cyan-300">TIME</span> and{' '}
              <span className="text-emerald-300">MONEY</span>.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Every structural layer of GuruShield—from campus consolidation to feasibility routing—attacks operational friction across both customer hours and acquisition capital.
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0A142B] p-1 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setViewMode('gurushield')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === 'gurushield'
                  ? 'bg-cyan-400 text-[#040814]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              GuruShield Model
            </button>
            <button
              type="button"
              onClick={() => setViewMode('traditional')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                viewMode === 'traditional'
                  ? 'bg-slate-200 text-[#040814]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Traditional Retail Funnel
            </button>
          </div>
        </div>

        {/* Split-Screen Animated Two Currencies */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LEFT HALF: TIME */}
          <div className="flex flex-col justify-between rounded-2xl border border-cyan-400/30 bg-gradient-to-b from-cyan-500/[0.08] to-[#081226] p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.09] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15">
                    <Clock className="h-5 w-5 text-cyan-300" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-cyan-300">CURRENCY 01</p>
                    <h3 className="text-2xl font-extrabold text-white">TIME</h3>
                  </div>
                </div>
                <span className="text-xs text-slate-400">Operational Velocity</span>
              </div>

              {/* Mechanism List */}
              <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                {[
                  'School-level distribution reaches entire employee cohorts in one coordinated cycle.',
                  'Consolidated employee outreach eliminates repetitive cold discovery calls.',
                  'Structured consultations start with shared FinEdTech context instead of raw basics.',
                  'Centralised scheduling protects advisor calendar utilisation toward the ≥85% gate.',
                  'Digital policy documentation and automated renewal reminders cut servicing drag.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Animated Journey Friction Comparison */}
              <div className="mt-7 space-y-3.5 rounded-xl border border-white/[0.08] bg-[#040A18]/85 p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">
                    Relative Effort & Friction Across Journey
                  </span>
                  <span className="text-cyan-300">
                    {viewMode === 'gurushield' ? 'GuruShield Consolidated' : 'Traditional Cold Retail'}
                  </span>
                </div>
                {TIME_FRICTION_ROWS.map((row) => {
                  const pct =
                    viewMode === 'gurushield' ? row.gurushieldPct : row.traditionalPct;
                  const note =
                    viewMode === 'gurushield' ? row.gurushieldLabel : row.traditionalLabel;
                  return (
                    <div key={row.stage}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-200">{row.stage}</span>
                        <span className="text-[11px] text-slate-400">{note}</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          initial={false}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                          className={`h-full rounded-full ${
                            viewMode === 'gurushield' ? 'bg-cyan-400' : 'bg-slate-500'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
              <span>
                <strong className="text-slate-200">Observable Operational Mechanic:</strong> Centralised cohort scheduling and pre-consultation digital intake directly reduce unproductive advisor call time—measurable from Week 1 of any pilot.
              </span>
            </div>
          </div>

          {/* RIGHT HALF: MONEY */}
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-400/30 bg-gradient-to-b from-emerald-500/[0.08] to-[#081226] p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.09] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15">
                    <Wallet className="h-5 w-5 text-emerald-300" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-emerald-300">CURRENCY 02</p>
                    <h3 className="text-2xl font-extrabold text-white">MONEY</h3>
                  </div>
                </div>
                <span className="text-xs text-slate-400">Capital Discipline</span>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                {[
                  'Shared school-level outreach amortises activation spend across dozens of eligible staff.',
                  'Lower reliance on competitive paid-search auctions and repetitive lead-gen spend.',
                  'Feasibility pre-screening protects advisor cost per call (the −0.62 Monte Carlo driver).',
                  'Better customer targeting improves consultation quality and policy suitability.',
                  'Potentially stronger multi-year renewal economics compound recurring net fees.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Explicit Separation: Measurable Mechanics vs Pilot Hypotheses */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-400/25 bg-[#040A18]/85 p-4">
                  <p className="text-xs font-bold text-emerald-300">
                    Directly Measurable in Pilot
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                    <li>• School onboarding cost per eligible employee</li>
                    <li>• Show-up rate on scheduled campus consultations</li>
                    <li>• Blended advisor call duration & cost per call</li>
                    <li>• Qualified conversion rate per opted-in cohort</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-400/25 bg-[#040A18]/85 p-4">
                  <p className="text-xs font-bold text-amber-300">
                    Hypotheses to Validate (Not Guaranteed)
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                    <li>• Sustained Year-2 & Year-3 renewal lift vs. retail</li>
                    <li>• Organic staffroom referral / UGC multiplier</li>
                    <li>• Long-run CAC compression below 15m payback</li>
                    <li>• Multi-campus trust conversion velocity</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
              <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>
                <strong className="text-slate-200">Commercial Discipline:</strong> Savings are directional economic mechanisms—not guaranteed returns. Scaling capital unlocks only if the controlled pilot clears the 1.50x LTV/CAC, ≤15-month payback, and ≥85% utilisation gates.
              </span>
            </div>
          </div>
        </div>

        {/* Closing Rhythm Statement */}
        <div className="mt-10 rounded-2xl border border-white/[0.09] bg-[#091226] px-6 py-7 text-center">
          <p className="text-lg font-bold tracking-tight text-white sm:text-2xl">
            Less friction. Better access. Smarter distribution. Sustainable growth.
          </p>
        </div>
      </div>
    </section>
  );
}
