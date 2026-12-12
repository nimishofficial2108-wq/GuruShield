import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertTriangle, Clock, XCircle, Play, RotateCcw } from 'lucide-react';
import {
  MATRIX_PERSONAS,
  MATRIX_QUADRANTS,
  MatrixPersona,
  MatrixQuadrant,
} from '../data/strategyData';

export default function EligibilityMatrix() {
  const [selectedQuadrantId, setSelectedQuadrantId] = useState<MatrixQuadrant['id']>('green');
  const [selectedPersonaId, setSelectedPersonaId] = useState<string | null>(null);
  const [routed, setRouted] = useState(true);

  const selectedQuadrant =
    MATRIX_QUADRANTS.find((q) => q.id === selectedQuadrantId) ?? MATRIX_QUADRANTS[1];
  const selectedPersona: MatrixPersona | undefined = MATRIX_PERSONAS.find(
    (p) => p.id === selectedPersonaId
  );

  const getDecisionIcon = (id: MatrixQuadrant['id']) => {
    switch (id) {
      case 'green':
        return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
      case 'amber':
        return <AlertTriangle className="h-4 w-4 text-amber-400" />;
      case 'grey':
        return <Clock className="h-4 w-4 text-slate-300" />;
      case 'red':
        return <XCircle className="h-4 w-4 text-rose-400" />;
    }
  };

  return (
    <section
      id="matrix"
      className="relative border-t border-white/[0.07] bg-[#060C1C] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-cyan-300">
              Chapter 01 <span aria-hidden="true">·</span> Pillar Alignment: Sustainable Growth & New Customers
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The Eligibility × Feasibility Matrix
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Sustainable insurance distribution fails when teams treat technical underwriting qualification as commercial readiness. Every lead must pass both axes before advisor capacity is committed.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setRouted((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-500/12 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20"
            >
              {routed ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Show Pre-Filter Soft Screen
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Apply Feasibility Routing
                </>
              )}
            </button>
          </div>
        </div>

        {/* Soft Eligibility vs Feasibility Clear Conceptual Distinction */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/[0.08] bg-[#0B152C]/70 p-6">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold text-blue-300">Vertical Axis · Eligibility</span>
              <span>Necessary, Not Sufficient</span>
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">Soft Eligibility</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              A preliminary indication that a person satisfies basic underwriting, age, employment, or policy entry conditions. It does <strong className="text-white">not</strong> mean the individual is financially, operationally, or practically ready to hold coverage.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0B152C]/70 p-6">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold text-emerald-300">Horizontal Axis · Feasibility</span>
              <span>Commercial & Suitability Gate</span>
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">Practical Feasibility</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Whether the protection solution is genuinely <strong className="text-white">affordable, suitable, accessible, and sustainable</strong> over multi-year renewals—preventing advisor burn and early lapses from pushing technically eligible but unready users.
            </p>
          </div>
        </div>

        {/* Interactive Matrix + Inspector Layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left 7 Cols: 2D Matrix Canvas */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex flex-1 flex-col rounded-2xl border border-white/[0.09] bg-[#091226] p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
                <span>
                  Click any quadrant or animated customer avatar to inspect advisor protocol
                </span>
                <span className="font-mono-data text-cyan-300">
                  {routed ? 'Feasibility Routed' : 'Raw Soft-Eligibility Pool'}
                </span>
              </div>

              <div className="relative flex flex-1 items-stretch pl-7 pb-7">
                {/* Vertical Y-Axis Label */}
                <div className="pointer-events-none absolute left-0 top-0 bottom-7 flex w-6 items-center justify-center">
                  <span className="-rotate-90 whitespace-nowrap text-[11px] font-semibold tracking-[0.14em] text-slate-400">
                    ELIGIBILITY ↑
                  </span>
                </div>

                {/* 2x2 Quadrant Grid */}
                <div className="relative grid flex-1 grid-cols-2 grid-rows-2 gap-3 min-h-[380px] sm:min-h-[430px]">
                  {MATRIX_QUADRANTS.map((q) => {
                    const isSelected = selectedQuadrantId === q.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setSelectedQuadrantId(q.id);
                          setSelectedPersonaId(null);
                        }}
                        className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:p-5 ${
                          q.surfaceClass
                        } ${
                          isSelected
                            ? `${q.borderClass} ring-1 ring-white/25 shadow-lg`
                            : 'border-white/[0.08]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-[11px] font-semibold tracking-wide ${q.textClass}`}>
                              {q.decision}
                            </span>
                            {getDecisionIcon(q.id)}
                          </div>
                          <h4 className="mt-2 text-sm font-bold text-white sm:text-base">
                            {q.title}
                          </h4>
                        </div>
                        <div className="mt-8 text-[11px] text-slate-400">
                          {q.eligibilityLabel} <span aria-hidden="true">·</span> {q.feasibilityLabel}
                        </div>
                      </button>
                    );
                  })}

                  {/* Animated Customer Avatars Moving Through Matrix */}
                  <div className="pointer-events-none absolute inset-0">
                    {MATRIX_PERSONAS.map((persona) => {
                      const qMeta = MATRIX_QUADRANTS.find((q) => q.id === persona.quadrant)!;
                      const isActive = selectedPersonaId === persona.id;
                      const leftPos = routed ? persona.endX : persona.startX;
                      const topPos = routed ? persona.endY : persona.startY;
                      return (
                        <motion.button
                          key={persona.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPersonaId(persona.id);
                            setSelectedQuadrantId(persona.quadrant);
                          }}
                          animate={{
                            left: `${leftPos}%`,
                            top: `${topPos}%`,
                            scale: isActive ? 1.18 : 1,
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 110,
                            damping: 18,
                          }}
                          style={{
                            borderColor: qMeta.accentHex,
                          }}
                          className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-[#060C1C] text-xs font-bold text-white shadow-lg transition-shadow hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                            isActive ? 'ring-4 ring-white/25 z-20' : 'z-10'
                          }`}
                          title={`${persona.name} — ${persona.role}`}
                        >
                          {persona.initials}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Horizontal X-Axis Label */}
                <div className="pointer-events-none absolute bottom-0 left-7 right-0 flex items-center justify-between pt-2 text-[11px] font-semibold tracking-[0.12em] text-slate-400">
                  <span>LOWER FEASIBILITY</span>
                  <span>FEASIBILITY →</span>
                  <span>HIGH FEASIBILITY</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Selected Quadrant & Persona Protocol Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0B152C]/85 p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <p className="text-xs text-slate-400">Selected Quadrant Protocol</p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {selectedQuadrant.title}
                  </h3>
                </div>
                <span
                  className={`font-mono-data text-xs font-bold ${selectedQuadrant.textClass}`}
                >
                  {selectedQuadrant.decision}
                </span>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-slate-400">What This Category Means</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {selectedQuadrant.meaning}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-400">Advisor Action Protocol</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {selectedQuadrant.advisorAction}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-400">Customer Pathway</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {selectedQuadrant.customerOutcome}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#060C1C]/70 p-4">
                  <p className="text-xs font-semibold text-slate-400">
                    Commercial Risk If Misclassified
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {selectedQuadrant.riskIfIgnored}
                  </p>
                </div>
              </div>

              {/* Active Persona Spotlight if clicked */}
              {selectedPersona && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5 rounded-xl border border-cyan-400/30 bg-cyan-500/[0.08] p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">{selectedPersona.name}</p>
                    <span className="text-xs text-cyan-300">Illustrative Persona</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{selectedPersona.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-200">
                    {selectedPersona.note}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Central Message */}
            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <p className="text-sm font-semibold leading-snug text-cyan-200 sm:text-base">
                “We don’t optimise for eligibility alone. We optimise for suitable, feasible outcomes.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
