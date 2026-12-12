import { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
  CartesianGrid,
} from 'recharts';
import { RotateCcw, SlidersHorizontal, ArrowRight, Info } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

interface EconInputs {
  directCac: number;
  acquisitionInvestment: number;
  distributionExpenditure: number;
  advisorCost: number;
  netIssueFee: number;
  netRenewalFee: number;
  renewalRatePct: number;
  partnerRevenueSharePct: number;
  setupCostPerPolicy: number;
}

const CALIBRATED_DEFAULTS: EconInputs = {
  directCac: 2100,
  acquisitionInvestment: 1000,
  distributionExpenditure: 600,
  advisorCost: 1950,
  netIssueFee: 5600,
  netRenewalFee: 2150,
  renewalRatePct: 84,
  partnerRevenueSharePct: 12,
  setupCostPerPolicy: 1900,
};

interface WaterfallPoint {
  name: string;
  base: number;
  value: number;
  rawDelta: number;
  fill: string;
  category: string;
}

export default function UnitEconomics() {
  const [inputs, setInputs] = useState<EconInputs>(CALIBRATED_DEFAULTS);
  const [showEditor, setShowEditor] = useState<boolean>(true);

  const metrics = useMemo(() => {
    const r = inputs.renewalRatePct / 100;
    const shareRate = inputs.partnerRevenueSharePct / 100;

    // One-time vs Recurring Gross Fee Revenue (3-Year Horizon)
    const oneTimeGross = inputs.netIssueFee;
    const year2Gross = inputs.netRenewalFee * r;
    const year3Gross = inputs.netRenewalFee * r * r;
    const recurringGross = year2Gross + year3Gross;
    const grossRevenue3Yr = oneTimeGross + recurringGross;

    // Partner Revenue Share deduction
    const partnerShareAmt = grossRevenue3Yr * shareRate;
    const netRevenue3Yr = grossRevenue3Yr - partnerShareAmt;

    // Year-by-Year Net Cash Flows (for Payback Calculation)
    const y1NetRev = oneTimeGross * (1 - shareRate);
    const y2NetRev = year2Gross * (1 - shareRate);
    const y3NetRev = year3Gross * (1 - shareRate);

    // Cost Stack
    const totalOperatingCac =
      inputs.directCac +
      inputs.acquisitionInvestment +
      inputs.distributionExpenditure +
      inputs.advisorCost;
    const totalCostInclSetup = totalOperatingCac + inputs.setupCostPerPolicy;

    // Programme-Level Contribution
    const operatingContribution = netRevenue3Yr - totalOperatingCac;
    const setupAdjustedContribution = netRevenue3Yr - totalCostInclSetup;

    // 3-Year LTV/CAC Ratios
    const ltvCacOperating = totalOperatingCac > 0 ? netRevenue3Yr / totalOperatingCac : 0;
    const ltvCacWithSetup = totalCostInclSetup > 0 ? netRevenue3Yr / totalCostInclSetup : 0;

    // Payback Period (Operating CAC vs Net Cumulative Cash Inflows)
    let paybackMonths = 36;
    if (y1NetRev >= totalOperatingCac) {
      paybackMonths = (totalOperatingCac / Math.max(1, y1NetRev)) * 12;
    } else if (y1NetRev + y2NetRev >= totalOperatingCac) {
      paybackMonths = 12 + ((totalOperatingCac - y1NetRev) / Math.max(1, y2NetRev)) * 12;
    } else if (y1NetRev + y2NetRev + y3NetRev >= totalOperatingCac) {
      paybackMonths =
        24 + ((totalOperatingCac - y1NetRev - y2NetRev) / Math.max(1, y3NetRev)) * 12;
    } else {
      paybackMonths = 36;
    }

    // Build Stacked Waterfall Chart Data
    let running = 0;
    const steps: {
      name: string;
      delta: number;
      isTotal?: boolean;
      fill: string;
      category: string;
    }[] = [
      { name: 'Issue Fee (Y1)', delta: oneTimeGross, fill: '#3B82F6', category: 'One-Time Revenue' },
      { name: 'Renewals (Y2-Y3)', delta: recurringGross, fill: '#22D3EE', category: 'Recurring Revenue' },
      { name: 'Partner Share', delta: -partnerShareAmt, fill: '#F59E0B', category: 'Revenue Share' },
      { name: 'Direct CAC', delta: -inputs.directCac, fill: '#F43F5E', category: 'Acquisition Cost' },
      { name: 'Acq. Invest', delta: -inputs.acquisitionInvestment, fill: '#FB7185', category: 'Channel Investment' },
      { name: 'Dist. Ops', delta: -inputs.distributionExpenditure, fill: '#E11D48', category: 'Distribution Spend' },
      { name: 'Advisor Cost', delta: -inputs.advisorCost, fill: '#F97316', category: 'Advisory Cost' },
      {
        name: 'Op. Contrib.',
        delta: operatingContribution,
        isTotal: true,
        fill: operatingContribution >= 0 ? '#10B981' : '#EF4444',
        category: 'Programme Contribution',
      },
    ];

    const waterfall: WaterfallPoint[] = steps.map((s) => {
      if (s.isTotal) {
        return {
          name: s.name,
          base: s.delta >= 0 ? 0 : s.delta,
          value: Math.abs(s.delta),
          rawDelta: s.delta,
          fill: s.fill,
          category: s.category,
        };
      }
      const prev = running;
      running += s.delta;
      const low = Math.min(prev, running);
      const height = Math.abs(s.delta);
      return {
        name: s.name,
        base: low,
        value: height,
        rawDelta: s.delta,
        fill: s.fill,
        category: s.category,
      };
    });

    return {
      oneTimeGross,
      recurringGross,
      grossRevenue3Yr,
      partnerShareAmt,
      netRevenue3Yr,
      totalOperatingCac,
      totalCostInclSetup,
      operatingContribution,
      setupAdjustedContribution,
      ltvCacOperating,
      ltvCacWithSetup,
      paybackMonths,
      waterfall,
    };
  }, [inputs]);

  const updateField = (key: keyof EconInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section
      id="unit-economics"
      className="relative border-t border-white/[0.08] bg-[#050A18] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-emerald-300">
              Chapter 06 <span aria-hidden="true">·</span> Pillar Alignment: Sustainable Growth
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Unit Economics — Per-Policy Financial Storytelling
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Separating one-time issuance fees from recurring renewals, and clearly isolating gross revenue, partner share, advisor delivery costs, and true programme-level contribution across a three-year cohort horizon.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowEditor((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/[0.1]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-300" />
              {showEditor ? 'Hide Assumption Controls' : 'Edit Case Assumptions'}
            </button>
            <button
              type="button"
              onClick={() => setInputs(CALIBRATED_DEFAULTS)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2.5 text-xs font-medium text-slate-400 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Baseline
            </button>
          </div>
        </div>

        {/* Data Provenance Integrity Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-cyan-400/25 bg-cyan-500/[0.06] px-4 py-3.5 text-xs leading-relaxed text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
          <div>
            <strong className="text-cyan-200">Assumption Transparency:</strong> Default per-policy INR figures below are explicitly labeled as{' '}
            <strong className="text-white">Illustrative Model Assumptions</strong> calibrated to reproduce the supplied case reference ratios (
            <span className="font-mono-data text-white">1.39x</span> Operating Portfolio LTV/CAC and{' '}
            <span className="font-mono-data text-white">1.04x</span> Setup-Adjusted LTV/CAC). Adjust any input below to plug in exact workbook line items live during evaluation.
          </div>
        </div>

        {/* 5-Stage Visual Value Bridge */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#091226]/90 p-5 sm:p-6">
          <p className="text-xs font-semibold text-slate-400">
            End-to-End Commercial Value Bridge
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-5">
            {[
              {
                stage: '01 · Acquisition',
                metric: `₹${Math.round(inputs.directCac + inputs.acquisitionInvestment).toLocaleString('en-IN')}`,
                sub: 'Direct CAC + School Activation',
                color: 'text-rose-300',
              },
              {
                stage: '02 · Consultation',
                metric: `₹${Math.round(inputs.advisorCost + inputs.distributionExpenditure).toLocaleString('en-IN')}`,
                sub: 'Advisor Call + Dist. Ops',
                color: 'text-amber-300',
              },
              {
                stage: '03 · Policy Issuance',
                metric: `₹${Math.round(metrics.oneTimeGross).toLocaleString('en-IN')}`,
                sub: 'Year-1 One-Time Issue Fee',
                color: 'text-blue-300',
              },
              {
                stage: '04 · Renewal (Y2–Y3)',
                metric: `₹${Math.round(metrics.recurringGross).toLocaleString('en-IN')}`,
                sub: `Recurring @ ${inputs.renewalRatePct}% persistency`,
                color: 'text-cyan-300',
              },
              {
                stage: '05 · 3-Yr Net LTV',
                metric: `₹${Math.round(metrics.netRevenue3Yr).toLocaleString('en-IN')}`,
                sub: `After ${inputs.partnerRevenueSharePct}% Partner Share`,
                color: 'text-emerald-300',
              },
            ].map((item, idx) => (
              <div
                key={item.stage}
                className="relative flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#050B1A] p-4"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>{item.stage}</span>
                  {idx < 4 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-slate-600 md:block" />
                  )}
                </div>
                <div className={`mt-2.5 font-mono-data text-xl font-bold ${item.color}`}>
                  {item.metric}
                </div>
                <div className="mt-1 text-[11px] text-slate-400">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Headline KPI Readout Strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-white/[0.08] bg-[#0B152C]/80 p-5">
            <p className="text-xs text-slate-400">3-Year Operating LTV / CAC</p>
            <p className="mt-2 font-mono-data text-3xl font-bold text-cyan-300">
              <AnimatedCounter value={metrics.ltvCacOperating} decimals={2} suffix="x" />
            </p>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Case Reference Median: 1.39x · Target Gate: ≥ 1.50x
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0B152C]/80 p-5">
            <p className="text-xs text-slate-400">LTV / CAC (Incl. Setup Costs)</p>
            <p className="mt-2 font-mono-data text-3xl font-bold text-amber-300">
              <AnimatedCounter value={metrics.ltvCacWithSetup} decimals={2} suffix="x" />
            </p>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Case Reference Median: 1.04x · Amortized Tech & Setup
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0B152C]/80 p-5">
            <p className="text-xs text-slate-400">Programme Contribution / Policy</p>
            <p
              className={`mt-2 font-mono-data text-3xl font-bold ${
                metrics.operatingContribution >= 0 ? 'text-emerald-300' : 'text-rose-400'
              }`}
            >
              <AnimatedCounter
                value={Math.round(metrics.operatingContribution)}
                prefix={metrics.operatingContribution >= 0 ? '₹' : '-₹'}
              />
            </p>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Setup-Adjusted: ₹{Math.round(metrics.setupAdjustedContribution).toLocaleString('en-IN')}
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0B152C]/80 p-5">
            <p className="text-xs text-slate-400">Estimated Payback Period</p>
            <p
              className={`mt-2 font-mono-data text-3xl font-bold ${
                metrics.paybackMonths <= 15 ? 'text-emerald-300' : 'text-amber-300'
              }`}
            >
              <AnimatedCounter value={metrics.paybackMonths} decimals={1} suffix=" mo" />
            </p>
            <p className="mt-1.5 text-[11px] text-slate-400">
              Decision Gate: ≤ 15.0 months payback
            </p>
          </div>
        </div>

        {/* Main Analytical Grid: Waterfall Chart + Accounting Separation + Assumption Controls */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Animated Contribution Waterfall Chart */}
          <div className={showEditor ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <div className="rounded-2xl border border-white/[0.09] bg-[#081226] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.07]">
                <div>
                  <h3 className="text-base font-bold text-white">
                    3-Year Per-Policy Contribution Waterfall (INR)
                  </h3>
                  <p className="text-xs text-slate-400">
                    One-time vs. recurring inflows stepping down through partner share and full delivery costs
                  </p>
                </div>
                <span className="font-mono-data text-xs text-slate-400">Illustrative Model</span>
              </div>

              <div className="mt-6 h-[340px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={metrics.waterfall}
                    margin={{ top: 12, right: 12, left: 6, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                      axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
                      tickLine={false}
                      interval={0}
                      angle={-18}
                      textAnchor="end"
                      height={54}
                    />
                    <YAxis
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                    />
                    <ReferenceLine y={0} stroke="rgba(148,163,184,0.35)" />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                      content={({ active, payload }) => {
                        if (!active || !payload || !payload.length) return null;
                        const row = payload[0].payload as WaterfallPoint;
                        return (
                          <div className="rounded-lg border border-white/15 bg-[#040814] px-3.5 py-2.5 text-xs shadow-xl">
                            <p className="font-semibold text-white">{row.name}</p>
                            <p className="mt-0.5 text-slate-400">{row.category}</p>
                            <p className="mt-1.5 font-mono-data text-sm font-bold text-cyan-300">
                              {row.rawDelta >= 0 ? '+' : '-'}₹
                              {Math.abs(Math.round(row.rawDelta)).toLocaleString('en-IN')}
                            </p>
                          </div>
                        );
                      }}
                    />
                    {/* Invisible base stack bar */}
                    <Bar dataKey="base" stackId="wf" fill="transparent" isAnimationActive={false} />
                    {/* Visible delta bar */}
                    <Bar dataKey="value" stackId="wf" radius={[4, 4, 0, 0]} animationDuration={550}>
                      {metrics.waterfall.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Clean Accounting Distinction Table */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.07] bg-[#050B1A] p-4">
                  <p className="text-xs font-semibold text-cyan-300">One-Time vs. Recurring Mix</p>
                  <div className="mt-3 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">One-Time Net Issue Fee (Y1)</span>
                      <span className="font-mono-data text-white">
                        ₹{Math.round(metrics.oneTimeGross).toLocaleString('en-IN')} (
                        {Math.round((metrics.oneTimeGross / Math.max(1, metrics.grossRevenue3Yr)) * 100)}%)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Recurring Renewal Fees (Y2–Y3)</span>
                      <span className="font-mono-data text-cyan-300">
                        ₹{Math.round(metrics.recurringGross).toLocaleString('en-IN')} (
                        {Math.round((metrics.recurringGross / Math.max(1, metrics.grossRevenue3Yr)) * 100)}%)
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/[0.07] pt-2 font-semibold">
                      <span className="text-slate-200">Gross 3-Year Fee Revenue</span>
                      <span className="font-mono-data text-white">
                        ₹{Math.round(metrics.grossRevenue3Yr).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#050B1A] p-4">
                  <p className="text-xs font-semibold text-emerald-300">
                    Gross vs. Net vs. Cost Separation
                  </p>
                  <div className="mt-3 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Net Revenue (3-Yr LTV)</span>
                      <span className="font-mono-data text-white">
                        ₹{Math.round(metrics.netRevenue3Yr).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Total Operating Acquisition Cost</span>
                      <span className="font-mono-data text-rose-300">
                        ₹{Math.round(metrics.totalOperatingCac).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/[0.07] pt-2 font-semibold">
                      <span className="text-slate-200">Programme-Level Contribution</span>
                      <span
                        className={`font-mono-data ${
                          metrics.operatingContribution >= 0 ? 'text-emerald-300' : 'text-rose-400'
                        }`}
                      >
                        ₹{Math.round(metrics.operatingContribution).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Assumption Workbench */}
          {showEditor && (
            <div className="lg:col-span-5 rounded-2xl border border-white/[0.09] bg-[#0B152C]/85 p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div>
                  <h3 className="text-base font-bold text-white">Assumption Workbench</h3>
                  <p className="text-xs text-slate-400">
                    Illustrative inputs · Live recalculation
                  </p>
                </div>
                <span className="text-[11px] font-medium text-cyan-300">Editable</span>
              </div>

              <div className="mt-4 space-y-4">
                {(
                  [
                    { key: 'netIssueFee', label: 'Net Issue Fee (One-Time Y1)', min: 3000, max: 9000, step: 100, unit: '₹' },
                    { key: 'netRenewalFee', label: 'Net Renewal Fee (Annual)', min: 1000, max: 4000, step: 50, unit: '₹' },
                    { key: 'renewalRatePct', label: 'Annual Renewal Rate', min: 60, max: 95, step: 1, unit: '%' },
                    { key: 'partnerRevenueSharePct', label: 'Partner Revenue Share', min: 0, max: 25, step: 1, unit: '%' },
                    { key: 'directCac', label: 'Direct Customer Acquisition Cost', min: 800, max: 4500, step: 50, unit: '₹' },
                    { key: 'advisorCost', label: 'Advisor Consultation Cost', min: 800, max: 3500, step: 50, unit: '₹' },
                    { key: 'acquisitionInvestment', label: 'School Acquisition Investment', min: 300, max: 2500, step: 50, unit: '₹' },
                    { key: 'distributionExpenditure', label: 'Distribution & Ops Expenditure', min: 200, max: 1800, step: 50, unit: '₹' },
                    { key: 'setupCostPerPolicy', label: 'Amortized Tech & Setup Cost', min: 400, max: 3500, step: 50, unit: '₹' },
                  ] as const
                ).map((ctrl) => {
                  const val = inputs[ctrl.key];
                  return (
                    <div key={ctrl.key}>
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor={`econ-${ctrl.key}`} className="text-slate-300">
                          {ctrl.label}
                        </label>
                        <span className="font-mono-data font-semibold text-white">
                          {ctrl.unit === '₹'
                            ? `₹${val.toLocaleString('en-IN')}`
                            : `${val}%`}
                        </span>
                      </div>
                      <input
                        id={`econ-${ctrl.key}`}
                        type="range"
                        min={ctrl.min}
                        max={ctrl.max}
                        step={ctrl.step}
                        value={val}
                        onChange={(e) => updateField(ctrl.key, Number(e.target.value))}
                        className="strategy-slider mt-1.5"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
