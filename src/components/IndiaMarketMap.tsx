import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Building2, Users, BookOpen, ExternalLink } from 'lucide-react';
import {
  INDIA_STATE_PROFILES,
  IndiaStateProfile,
  UDISE_MANAGEMENT_BREAKDOWN,
  UDISE_NATIONAL_SUMMARY,
} from '../data/strategyData';
import AnimatedCounter from './AnimatedCounter';

// Stylized, clean geographic outline of mainland India + Sri Lanka/Islands reference on 520x580 canvas
const INDIA_OUTLINE_PATH =
  'M195,38 L225,28 L252,44 L268,66 L256,88 L272,110 L292,126 L284,148 L314,174 L350,186 L378,176 L418,162 L448,172 L462,196 L444,218 L428,236 L422,262 L404,254 L392,222 L374,228 L368,256 L354,274 L334,294 L306,326 L282,356 L264,394 L250,432 L238,472 L218,512 L198,538 L184,522 L172,486 L158,442 L144,394 L132,352 L116,326 L88,314 L74,290 L88,266 L72,248 L100,236 L114,202 L140,174 L152,146 L168,120 L166,86 L180,58 Z';

export default function IndiaMarketMap() {
  const [selectedStateId, setSelectedStateId] = useState<string>('MH');

  const selectedState: IndiaStateProfile =
    INDIA_STATE_PROFILES.find((s) => s.id === selectedStateId) ??
    INDIA_STATE_PROFILES[1];

  // Bengaluru hub coordinate for visual expansion arcs
  const hubX = 182;
  const hubY = 444;

  return (
    <section
      id="market-validation"
      className="relative border-t border-white/[0.08] bg-[#060C1C] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-emerald-300">
            Chapter 08 <span aria-hidden="true">·</span> Pillar Alignment: New Customers & Sustainable Growth
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Market Validation — India’s Private Unaided School Ecosystem
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Ground-truthing addressable scale using official <strong className="text-white">UDISE+ Ministry of Education</strong> datasets—strictly separating Private Unaided Recognized schools from Government and Government-Aided institutions.
          </p>
        </div>

        {/* Verified National UDISE+ Headline Metrics */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.07] p-5">
            <div className="flex items-center justify-between text-xs text-emerald-300">
              <span>Private Unaided Recognized Schools</span>
              <Building2 className="h-4 w-4" />
            </div>
            <p className="mt-3 font-mono-data text-3xl font-bold text-white">
              <AnimatedCounter value={UDISE_NATIONAL_SUMMARY.privateUnaidedSchools2023_24} />
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-300">
              22.5% of India’s 14.72L schools (UDISE+ 2023–24); ~3.42L in 2024–25 benchmark
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/[0.07] p-5">
            <div className="flex items-center justify-between text-xs text-cyan-300">
              <span>Private Unaided Teachers</span>
              <Users className="h-4 w-4" />
            </div>
            <p className="mt-3 font-mono-data text-3xl font-bold text-white">
              <AnimatedCounter value={37.3} decimals={2} suffix="L" />
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-300">
              37,30,047 teachers (UDISE+ 2023–24) · ~39.1% share of India’s 1.01 Cr teachers in 2024–25
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0B152C]/80 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Total Teachers Nationwide</span>
              <BookOpen className="h-4 w-4 text-blue-300" />
            </div>
            <p className="mt-3 font-mono-data text-3xl font-bold text-white">
              <AnimatedCounter value={1.01} decimals={2} suffix=" Cr" />
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
              Exact UDISE+ 2024–25 total: 1,01,22,420 across all school managements (first time above 1 Cr)
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0B152C]/80 p-5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Addressable Framing Discipline</span>
              <MapPin className="h-4 w-4 text-cyan-300" />
            </div>
            <p className="mt-3 text-lg font-bold text-white leading-snug">
              Workforce Opportunity ≠ Uninsured Count
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
              37.3L+ teachers (plus admin/support staff) represent the addressable distribution pool—not a claim that all lack insurance.
            </p>
          </div>
        </div>

        {/* Strict Category Separation Bar (Never Mixing Govt / Aided / Private Unaided) */}
        <div className="mt-8 rounded-2xl border border-white/[0.09] bg-[#091226] p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-base font-bold text-white">
                Strict Management Separation — India’s 14,71,891 Schools (UDISE+ 2023–24)
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Government, Government-Aided, and Private Unaided categories are separated explicitly so addressable sizing never inflates targetable schools.
              </p>
            </div>
            <span className="font-mono-data text-xs text-cyan-300">
              Externally Verified · Ministry of Education
            </span>
          </div>

          {/* Stacked Proportion Visual Bar */}
          <div className="mt-5 flex h-4 w-full overflow-hidden rounded-full bg-white/[0.05]">
            {UDISE_MANAGEMENT_BREAKDOWN.map((seg) => (
              <div
                key={seg.category}
                style={{ width: `${seg.shareOfSchoolsPct}%`, backgroundColor: seg.color }}
                title={`${seg.category}: ${seg.schools2023_24.toLocaleString('en-IN')} schools (${seg.shareOfSchoolsPct}%)`}
                className="h-full transition-all"
              />
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {UDISE_MANAGEMENT_BREAKDOWN.map((seg) => (
              <div
                key={seg.category}
                className="rounded-xl border border-white/[0.07] bg-[#050B1A] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{seg.category}</span>
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-xs"
                    style={{ backgroundColor: seg.color }}
                  />
                </div>
                <p className="mt-2 font-mono-data text-xl font-bold text-slate-100">
                  {seg.schools2023_24.toLocaleString('en-IN')}
                </p>
                <p className="mt-0.5 font-mono-data text-[11px] text-slate-400">
                  {seg.shareOfSchoolsPct}% of schools · {seg.teacherShare2024_25Pct}% of teachers (2024–25)
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                  {seg.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Animated India Map + State Inspector */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left 7 Cols: Interactive India SVG Map */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl border border-white/[0.09] bg-[#040A18] p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>Select any highlighted state corridor to inspect UDISE+ private unaided evidence</span>
              <span className="text-emerald-300">10 Key State Corridors</span>
            </div>

            <div className="relative flex flex-1 items-center justify-center">
              <svg
                viewBox="0 0 520 570"
                className="h-auto w-full max-w-[490px]"
                role="img"
                aria-label="Interactive map of India highlighting major private unaided school state corridors"
              >
                <defs>
                  <radialGradient id="mapAura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#040A18" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="240" cy="295" r="245" fill="url(#mapAura)" />

                {/* Mainland India Stylized Contour */}
                <path
                  d={INDIA_OUTLINE_PATH}
                  fill="#0B1933"
                  stroke="#38BDF8"
                  strokeOpacity="0.45"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />

                {/* Subtle lat/lon reference grid lines */}
                {[150, 260, 370, 480].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="60"
                    y1={y}
                    x2="470"
                    y2={y}
                    stroke="#38BDF8"
                    strokeOpacity="0.06"
                    strokeDasharray="3 6"
                  />
                ))}

                {/* Animated Distribution Arc from Hub to Selected State */}
                <motion.path
                  key={`arc-${selectedState.id}`}
                  d={`M ${hubX} ${hubY} Q ${(hubX + selectedState.cx) / 2 - 22} ${
                    (hubY + selectedState.cy) / 2 - 28
                  } ${selectedState.cx} ${selectedState.cy}`}
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={{ pathLength: 1, opacity: 0.85 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* State Corridor Nodes */}
                {INDIA_STATE_PROFILES.map((state) => {
                  const isSelected = state.id === selectedStateId;
                  const fillColor =
                    state.tier === 'Tier-1 Priority'
                      ? '#10B981'
                      : state.tier === 'High-Density Urban'
                      ? '#22D3EE'
                      : '#3B82F6';
                  return (
                    <g
                      key={state.id}
                      onClick={() => setSelectedStateId(state.id)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <motion.circle
                          cx={state.cx}
                          cy={state.cy}
                          r={state.radius + 9}
                          fill={fillColor}
                          fillOpacity="0.16"
                          stroke={fillColor}
                          strokeWidth="1.5"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                      <circle
                        cx={state.cx}
                        cy={state.cy}
                        r={isSelected ? state.radius * 0.72 : state.radius * 0.56}
                        fill="#061226"
                        stroke={fillColor}
                        strokeWidth={isSelected ? 2.8 : 1.7}
                      />
                      <text
                        x={state.cx}
                        y={state.cy + 4}
                        textAnchor="middle"
                        fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                        fontSize="10.5"
                        fontWeight="700"
                      >
                        {state.shortCode}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3 text-[11px] text-slate-400">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Tier-1 Priority
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  High-Density Urban
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                  Emerging Corridor
                </span>
              </div>
              <span>Stylized corridor map · UDISE+ 2023–24</span>
            </div>
          </div>

          {/* Right 5 Cols: Selected State Profile + Quick Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0B152C]/85 p-6">
            <div>
              {/* Quick State Buttons */}
              <div className="flex flex-wrap gap-1.5 border-b border-white/[0.08] pb-4">
                {INDIA_STATE_PROFILES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedStateId(s.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      s.id === selectedStateId
                        ? 'bg-emerald-400 text-[#040814]'
                        : 'bg-white/[0.05] text-slate-300 hover:bg-white/[0.1] hover:text-white'
                    }`}
                  >
                    {s.shortCode}
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-2xl font-bold text-white">{selectedState.name}</h3>
                  <span className="text-xs font-semibold text-emerald-300">
                    {selectedState.tier}
                  </span>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-slate-400">Statewide School Network Context</dt>
                    <dd className="mt-1 text-slate-100">{selectedState.totalNetworkContext}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-slate-400">
                      Documented Private Unaided Footprint (UDISE+ 2023–24)
                    </dt>
                    <dd className="mt-1 text-slate-200 leading-relaxed">
                      {selectedState.privateUnaidedEvidence}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-[#050B1A] p-4">
                    <dt className="text-xs font-semibold text-cyan-300">
                      GuruShield Go-To-Market Implication
                    </dt>
                    <dd className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {selectedState.keyStructuralInsight}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-4 text-[11px] leading-relaxed text-slate-400">
              <p>
                <strong className="text-slate-200">Primary Sources:</strong>{' '}
                {UDISE_NATIONAL_SUMMARY.sourceCitation}
              </p>
              <a
                href="https://dashboard.udiseplus.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-medium text-cyan-300 hover:text-cyan-200"
              >
                Verify live district & management breakdowns on UDISE+ Portal
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
