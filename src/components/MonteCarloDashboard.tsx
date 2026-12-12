import { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  CartesianGrid,
  Cell,
} from 'recharts';
import {
  CheckCircle2,
  AlertTriangle,
  XOctagon,
  RefreshCw,
  RotateCcw,
  Info,
} from 'lucide-react';
import {
  MONTE_CARLO_REFERENCE,
  MONTE_CARLO_SENSITIVITY,
} from '../data/strategyData';
import AnimatedCounter from './AnimatedCounter';

interface SimParams {
  schoolConversionPct: number;      // Reference: 22%
  teacherParticipationPct: number;  // Reference: 42%
  advisorCostPerCall: number;       // Reference: ₹480
  acquisitionCost: number;          // Reference: ₹2,100
  policyConversionPct: number;      // Reference: 24%
  renewalRatePct: number;           // Reference: 84%
  partnerRevSharePct: number;       // Reference: 12%
  techCostMonthlyLakhs: number;     // Reference: ₹19L amortized / setup
}

const REFERENCE_PARAMS: SimParams = {
  schoolConversionPct: 22,
  teacherParticipationPct: 42,
  advisorCostPerCall: 480,
  acquisitionCost: 2100,
  policyConversionPct: 24,
  renewalRatePct: 84,
  partnerRevSharePct: 12,
  techCostMonthlyLakhs: 19,
};

const OPTIMIZED_PILOT_PARAMS: SimParams = {
  schoolConversionPct: 26,
  teacherParticipationPct: 48,
  advisorCostPerCall: 370,
  acquisitionCost: 1750,
  policyConversionPct: 29,
  renewalRatePct: 88,
  partnerRevSharePct: 10,
  techCostMonthlyLakhs: 15,
};

const STRESS_PARAMS: SimParams = {
  schoolConversionPct: 15,
  teacherParticipationPct: 30,
  advisorCostPerCall: 620,
  acquisitionCost: 2700,
  policyConversionPct: 17,
  renewalRatePct: 76,
  partnerRevSharePct: 18,
  techCostMonthlyLakhs: 25,
};

// Seeded PRNG (Mulberry32) + Box-Muller Gaussian for reproducible, smooth 2,000-trial interactive sandbox
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rand: () => number): number {
  const u1 = Math.max(1e-7, rand());
  const u2 = rand();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function percentile(sorted: number[], p: number): number {
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.floor((p / 100) * sorted.length)));
  return sorted[idx];
}

export default function MonteCarloDashboard() {
  const [params, setParams] = useState<SimParams>(REFERENCE_PARAMS);
  const [seed, setSeed] = useState<number>(202604);
  const [activeDriver, setActiveDriver] = useState<string>(MONTE_CARLO_SENSITIVITY[0].label);

  const isReferenceExact =
    JSON.stringify(params) === JSON.stringify(REFERENCE_PARAMS);

  // Run 2,000-trial client-side scenario simulation anchored to the 20,000-run Reference Baseline
  const simResult = useMemo(() => {
    const N = 2000;
    const rand = mulberry32(seed);

    // Relative ratios against Reference Baseline so default sliders calibrate cleanly onto the reported reference medians
    const schoolRatio = params.schoolConversionPct / REFERENCE_PARAMS.schoolConversionPct;
    const partRatio = params.teacherParticipationPct / REFERENCE_PARAMS.teacherParticipationPct;
    const polConvRatio = params.policyConversionPct / REFERENCE_PARAMS.policyConversionPct;
    const advCostRatio = params.advisorCostPerCall / REFERENCE_PARAMS.advisorCostPerCall;
    const acqRatio = params.acquisitionCost / REFERENCE_PARAMS.acquisitionCost;
    const renewRatio = params.renewalRatePct / REFERENCE_PARAMS.renewalRatePct;
    const shareFactor = (1 - params.partnerRevSharePct / 100) / (1 - REFERENCE_PARAMS.partnerRevSharePct / 100);
    const techRatio = params.techCostMonthlyLakhs / REFERENCE_PARAMS.techCostMonthlyLakhs;

    const baseMeanPolicies =
      1004 * Math.pow(schoolRatio, 0.42) * Math.pow(partRatio, 0.48) * Math.pow(polConvRatio, 0.65);

    const baseLtvFactor = Math.pow(renewRatio, 0.85) * shareFactor;
    const baseCacFactor =
      0.42 * acqRatio +
      0.38 * (advCostRatio / Math.pow(polConvRatio, 0.72)) +
      0.20 * (1 / Math.pow(schoolRatio * partRatio, 0.35));

    const baseMeanLtvCac = 1.39 * (baseLtvFactor / Math.max(0.45, baseCacFactor));

    const policiesSamples: number[] = [];
    const ltvCacSamples: number[] = [];
    const setupLtvCacSamples: number[] = [];

    for (let i = 0; i < N; i++) {
      const zPol = gaussian(rand);
      const zCost = gaussian(rand);
      const zRenew = gaussian(rand);

      // Monthly policies: calibrated sigma (~120 around 1004 gives P5~804, P95~1200, P(>=1000)~51.4%, P(>=1500)=0%)
      const pol = Math.max(
        220,
        baseMeanPolicies + zPol * (baseMeanPolicies * 0.12)
      );
      policiesSamples.push(pol);

      // Portfolio LTV/CAC: calibrated sigma (~0.125 around 1.39 gives P5~1.19, P95~1.60)
      const ltvCac = Math.max(
        0.55,
        baseMeanLtvCac +
          zPol * 0.068 -
          zCost * 0.072 +
          zRenew * 0.045
      );
      ltvCacSamples.push(ltvCac);

      // Setup-adjusted LTV/CAC (anchored at 1.04x when reference tech cost = ₹19L/mo & 1,004 policies)
      const setupDrag = 0.336 * techRatio * (1004 / Math.max(350, pol));
      const setupAdjusted = ltvCac / (1 + setupDrag);
      setupLtvCacSamples.push(setupAdjusted);
    }

    const sortedPol = [...policiesSamples].sort((a, b) => a - b);
    const sortedLtv = [...ltvCacSamples].sort((a, b) => a - b);
    const sortedSetupLtv = [...setupLtvCacSamples].sort((a, b) => a - b);

    const p5Pol = Math.round(percentile(sortedPol, 5));
    const medPol = Math.round(percentile(sortedPol, 50));
    const p95Pol = Math.round(percentile(sortedPol, 95));

    const p5Ltv = percentile(sortedLtv, 5);
    const medLtv = percentile(sortedLtv, 50);
    const p95Ltv = percentile(sortedLtv, 95);
    const medSetupLtv = percentile(sortedSetupLtv, 50);

    const prob1000 =
      (policiesSamples.filter((v) => v >= 1000).length / N) * 100;
    const prob1500 =
      (policiesSamples.filter((v) => v >= 1500).length / N) * 100;

    // Derived Payback (months) and Advisor Utilisation (%) for Decision Engine
    const paybackMonths = Math.max(
      7.5,
      Math.min(34, 17.5 * (1.39 / Math.max(0.6, medLtv)))
    );
    const utilisationPct = Math.max(
      52,
      Math.min(97, 83 * Math.pow(medPol / 1004, 0.32) * Math.pow(partRatio, 0.14))
    );

    // Build Policies Histogram (16 bins between 450 and 1650)
    const polBins = [];
    const polMin = 450;
    const polStep = 75;
    for (let b = 0; b < 16; b++) {
      const start = polMin + b * polStep;
      const end = start + polStep;
      const count = policiesSamples.filter((v) => v >= start && v < end).length;
      polBins.push({
        label: `${start}`,
        rangeLabel: `${start}–${end}`,
        midpoint: start + polStep / 2,
        pct: Number(((count / N) * 100).toFixed(1)),
        meetsTarget: start + polStep / 2 >= 1000,
      });
    }

    // Build LTV/CAC Histogram (14 bins between 0.70x and 2.10x)
    const ltvBins = [];
    const ltvMin = 0.7;
    const ltvStep = 0.1;
    for (let b = 0; b < 14; b++) {
      const start = ltvMin + b * ltvStep;
      const end = start + ltvStep;
      const count = ltvCacSamples.filter((v) => v >= start && v < end).length;
      ltvBins.push({
        label: `${start.toFixed(1)}x`,
        rangeLabel: `${start.toFixed(2)}x–${end.toFixed(2)}x`,
        midpoint: start + ltvStep / 2,
        pct: Number(((count / N) * 100).toFixed(1)),
        passesGate: start + ltvStep / 2 >= 1.5,
      });
    }

    // Decision Engine Verdict against Exact Case Rules
    const passLtv = medLtv >= MONTE_CARLO_REFERENCE.decisionRules.minLtvCac;
    const passPayback = paybackMonths <= MONTE_CARLO_REFERENCE.decisionRules.maxPaybackMonths;
    const passUtil = utilisationPct >= MONTE_CARLO_REFERENCE.decisionRules.minUtilisationPct;
    const passedCount = [passLtv, passPayback, passUtil].filter(Boolean).length;

    let verdict: 'GREEN' | 'AMBER' | 'RED' = 'AMBER';
    if (passedCount === 3) {
      verdict = 'GREEN';
    } else if (medLtv < 1.15 || paybackMonths > 22 || utilisationPct < 70) {
      verdict = 'RED';
    } else {
      verdict = 'AMBER';
    }

    return {
      p5Pol,
      medPol,
      p95Pol,
      p5Ltv,
      medLtv,
      p95Ltv,
      medSetupLtv,
      prob1000,
      prob1500,
      paybackMonths,
      utilisationPct,
      polBins,
      ltvBins,
      passLtv,
      passPayback,
      passUtil,
      verdict,
    };
  }, [params, seed]);

  const updateParam = (key: keyof SimParams, val: number) => {
    setParams((prev) => ({ ...prev, [key]: val }));
  };

  const selectedDriverInfo =
    MONTE_CARLO_SENSITIVITY.find((d) => d.label === activeDriver) ??
    MONTE_CARLO_SENSITIVITY[0];

  return (
    <section
      id="monte-carlo"
      className="relative border-t border-white/[0.08] bg-[#040814] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-emerald-300">
              Chapter 07 <span aria-hidden="true">·</span> Pillar Alignment: Sustainable Growth
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Monte Carlo Simulation — Will GuruShield Succeed?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Stress-testing the core commercial question: <strong className="text-white">Is GuruShield commercially scalable, and under what exact operating conditions?</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setParams(REFERENCE_PARAMS)}
              className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                isReferenceExact
                  ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                  : 'border-white/10 bg-white/[0.04] text-slate-300 hover:text-white'
              }`}
            >
              Reference Baseline
            </button>
            <button
              type="button"
              onClick={() => setParams(OPTIMIZED_PILOT_PARAMS)}
              className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20 whitespace-nowrap"
            >
              Optimized Pilot (Green)
            </button>
            <button
              type="button"
              onClick={() => setParams(STRESS_PARAMS)}
              className="rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20 whitespace-nowrap"
            >
              Downside Stress (Red)
            </button>
          </div>
        </div>

        {/* Critical Methodology Distinction Banner */}
        <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-cyan-400/30 bg-cyan-500/[0.06] p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-cyan-300">
                Original Case Model (Reference Baseline)
              </span>
              <span className="font-mono-data text-slate-300">
                20,000 runs · 17 uncertain inputs
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <p className="text-[11px] text-slate-400">P(≥ 1,000 / mo)</p>
                <p className="mt-0.5 font-mono-data text-lg font-bold text-white">
                  {MONTE_CARLO_REFERENCE.prob1000Policies}%
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">P(≥ 1,500 / mo)</p>
                <p className="mt-0.5 font-mono-data text-lg font-bold text-rose-300">
                  {MONTE_CARLO_REFERENCE.prob1500Policies.toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Median Policies</p>
                <p className="mt-0.5 font-mono-data text-lg font-bold text-cyan-300">
                  {MONTE_CARLO_REFERENCE.medianMonthlyPolicies.toLocaleString('en-IN')}
                </p>
                <p className="text-[10px] text-slate-400">
                  P5–P95: {MONTE_CARLO_REFERENCE.p5MonthlyPolicies}–{MONTE_CARLO_REFERENCE.p95MonthlyPolicies}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Portfolio LTV/CAC</p>
                <p className="mt-0.5 font-mono-data text-lg font-bold text-amber-300">
                  {MONTE_CARLO_REFERENCE.medianPortfolioLtvCac.toFixed(2)}x
                </p>
                <p className="text-[10px] text-slate-400">
                  Incl. setup: {MONTE_CARLO_REFERENCE.medianSetupAdjustedLtvCac.toFixed(2)}x
                </p>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              P5–P95 Portfolio LTV/CAC: {MONTE_CARLO_REFERENCE.p5LtvCac.toFixed(2)}x–{MONTE_CARLO_REFERENCE.p95LtvCac.toFixed(2)}x · Month-6 median monthly growth: {MONTE_CARLO_REFERENCE.monthSixMedianGrowth.toLocaleString('en-IN')} policies/mo.
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.09] bg-[#091226] p-5">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              <div>
                <p className="text-xs font-semibold text-white">
                  Model Provenance: Reference Case vs. Interactive Scenario Sandbox
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  The Reference Baseline box on the left preserves the exact outputs of the original{' '}
                  <strong className="text-white">20,000-run, 17-input A1 Monte Carlo case model</strong>. The interactive dashboard below runs a simplified{' '}
                  <strong className="text-cyan-200">2,000-trial client-side scenario sandbox</strong> calibrated to those baseline medians and sensitivity directions so evaluators can test what-if operating levers without claiming to replicate the proprietary Excel workbook distributions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* D. LIVE DECISION ENGINE VERDICT BANNER */}
        <div
          className={`mt-8 rounded-2xl border p-6 transition-colors ${
            simResult.verdict === 'GREEN'
              ? 'border-emerald-400/45 bg-emerald-500/[0.09]'
              : simResult.verdict === 'AMBER'
              ? 'border-amber-400/45 bg-amber-500/[0.09]'
              : 'border-rose-400/45 bg-rose-500/[0.09]'
          }`}
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="mt-1 shrink-0">
                {simResult.verdict === 'GREEN' && (
                  <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                )}
                {simResult.verdict === 'AMBER' && (
                  <AlertTriangle className="h-8 w-8 text-amber-400" />
                )}
                {simResult.verdict === 'RED' && (
                  <XOctagon className="h-8 w-8 text-rose-400" />
                )}
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-300">
                  DECISION ENGINE VERDICT ·{' '}
                  {isReferenceExact ? 'CALIBRATED TO REFERENCE CASE' : 'LIVE SCENARIO OUTPUT'}
                </p>
                <h3
                  className={`mt-1 text-2xl font-extrabold tracking-tight ${
                    simResult.verdict === 'GREEN'
                      ? 'text-emerald-300'
                      : simResult.verdict === 'AMBER'
                      ? 'text-amber-300'
                      : 'text-rose-300'
                  }`}
                >
                  {simResult.verdict === 'GREEN' && 'GREEN — PROCEED TO SCALED ROLLOUT'}
                  {simResult.verdict === 'AMBER' && 'AMBER — WATCH CLOSELY (CONTROLLED PILOT ONLY)'}
                  {simResult.verdict === 'RED' && 'RED — AVOID AT SCALE / REDESIGN ECONOMICS'}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-200">
                  {simResult.verdict === 'GREEN'
                    ? 'All three commercial gates clear simultaneously: conversion lift and disciplined advisor call costs push portfolio LTV/CAC above 1.50x with sub-15-month payback.'
                    : simResult.verdict === 'AMBER'
                    ? 'The reference case achieves ~1,004 median policies/mo (51.4% odds of ≥1,000, 0% odds of 1,500), but median LTV/CAC (1.39x operating / 1.04x incl. setup) sits below the 1.50x proceed gate. Scale only after pilot proof improves conversion and compresses advisor call cost.'
                    : 'Unit economics break below viable return thresholds. Launching at scale under these parameters destroys capital and overloads advisor capacity.'}
                </p>
              </div>
            </div>

            {/* 3 Explicit Decision Rules Checklist */}
            <div className="grid shrink-0 grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#040814]/80 px-3.5 py-3 text-center">
                <p className="text-[10px] text-slate-400">LTV/CAC ≥ 1.50x</p>
                <p
                  className={`mt-1 font-mono-data text-base font-bold ${
                    simResult.passLtv ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  {simResult.medLtv.toFixed(2)}x
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-slate-300">
                  {simResult.passLtv ? 'PASS' : 'BELOW GATE'}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#040814]/80 px-3.5 py-3 text-center">
                <p className="text-[10px] text-slate-400">Payback ≤ 15m</p>
                <p
                  className={`mt-1 font-mono-data text-base font-bold ${
                    simResult.passPayback ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  {simResult.paybackMonths.toFixed(1)}m
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-slate-300">
                  {simResult.passPayback ? 'PASS' : 'EXTENDED'}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#040814]/80 px-3.5 py-3 text-center">
                <p className="text-[10px] text-slate-400">Utilisation ≥ 85%</p>
                <p
                  className={`mt-1 font-mono-data text-base font-bold ${
                    simResult.passUtil ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  {Math.round(simResult.utilisationPct)}%
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-slate-300">
                  {simResult.passUtil ? 'PASS' : 'UNDER-UTIL'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Interactive Dashboard Grid: Controls + Histograms */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* A. Simulation Controls (Left 4 Cols) */}
          <div className="lg:col-span-4 rounded-2xl border border-white/[0.09] bg-[#0B152C]/85 p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
              <div>
                <h3 className="text-base font-bold text-white">Scenario Controls</h3>
                <p className="text-xs text-slate-400">8 interactive model levers</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSeed((s) => s + 137)}
                  title="Re-draw 2,000 random trials"
                  className="rounded-md border border-white/10 p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setParams(REFERENCE_PARAMS)}
                  title="Reset to Reference Case"
                  className="rounded-md border border-white/10 p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {(
                [
                  { key: 'schoolConversionPct', label: 'School Conversion Rate', min: 8, max: 40, step: 1, fmt: (v: number) => `${v}%` },
                  { key: 'teacherParticipationPct', label: 'Teacher Participation Rate', min: 15, max: 70, step: 1, fmt: (v: number) => `${v}%` },
                  { key: 'policyConversionPct', label: 'Policy Conversion (GuruShield)', min: 10, max: 40, step: 1, fmt: (v: number) => `${v}%` },
                  { key: 'advisorCostPerCall', label: 'Advisor Cost per Consultation', min: 250, max: 800, step: 10, fmt: (v: number) => `₹${v}` },
                  { key: 'acquisitionCost', label: 'Direct Acquisition Cost (CAC)', min: 1000, max: 3500, step: 50, fmt: (v: number) => `₹${v.toLocaleString('en-IN')}` },
                  { key: 'renewalRatePct', label: 'Annual Renewal Rate', min: 65, max: 95, step: 1, fmt: (v: number) => `${v}%` },
                  { key: 'partnerRevSharePct', label: 'Partner Revenue Share', min: 0, max: 25, step: 1, fmt: (v: number) => `${v}%` },
                  { key: 'techCostMonthlyLakhs', label: 'Technology & Setup Cost', min: 6, max: 35, step: 1, fmt: (v: number) => `₹${v}L / mo` },
                ] as const
              ).map((c) => (
                <div key={c.key}>
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor={`mc-${c.key}`} className="text-slate-300">
                      {c.label}
                    </label>
                    <span className="font-mono-data font-semibold text-cyan-200">
                      {c.fmt(params[c.key])}
                    </span>
                  </div>
                  <input
                    id={`mc-${c.key}`}
                    type="range"
                    min={c.min}
                    max={c.max}
                    step={c.step}
                    value={params[c.key]}
                    onChange={(e) => updateParam(c.key, Number(e.target.value))}
                    className="strategy-slider mt-1.5"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* B. Monte Carlo Distributions (Right 8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Live Scenario Summary Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#081226] p-4">
                <p className="text-[11px] text-slate-400">Live Median Policies/Mo</p>
                <p className="mt-1 font-mono-data text-2xl font-bold text-white">
                  <AnimatedCounter value={simResult.medPol} />
                </p>
                <p className="mt-1 font-mono-data text-[10px] text-slate-400">
                  P5–P95: {simResult.p5Pol}–{simResult.p95Pol}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#081226] p-4">
                <p className="text-[11px] text-slate-400">P(≥ 1,000 Policies/Mo)</p>
                <p className="mt-1 font-mono-data text-2xl font-bold text-cyan-300">
                  <AnimatedCounter value={simResult.prob1000} decimals={1} suffix="%" />
                </p>
                <p className="mt-1 font-mono-data text-[10px] text-slate-400">
                  P(≥ 1,500): {simResult.prob1500.toFixed(1)}%
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#081226] p-4">
                <p className="text-[11px] text-slate-400">Live Median LTV/CAC</p>
                <p className="mt-1 font-mono-data text-2xl font-bold text-emerald-300">
                  <AnimatedCounter value={simResult.medLtv} decimals={2} suffix="x" />
                </p>
                <p className="mt-1 font-mono-data text-[10px] text-slate-400">
                  P5–P95: {simResult.p5Ltv.toFixed(2)}x–{simResult.p95Ltv.toFixed(2)}x
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#081226] p-4">
                <p className="text-[11px] text-slate-400">Incl. Setup LTV/CAC</p>
                <p className="mt-1 font-mono-data text-2xl font-bold text-amber-300">
                  <AnimatedCounter value={simResult.medSetupLtv} decimals={2} suffix="x" />
                </p>
                <p className="mt-1 font-mono-data text-[10px] text-slate-400">
                  2,000 live sandbox runs
                </p>
              </div>
            </div>

            {/* Chart 1: Monthly Policies Distribution Histogram */}
            <div className="rounded-2xl border border-white/[0.09] bg-[#081226] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Additional Monthly Policies Distribution (Month-6 Run Rate)
                  </h4>
                  <p className="text-xs text-slate-400">
                    Cyan bars meet or exceed the 1,000-policy monthly scale target
                  </p>
                </div>
                <span className="font-mono-data text-xs text-slate-400">
                  P5: {simResult.p5Pol} · P50: {simResult.medPol} · P95: {simResult.p95Pol}
                </span>
              </div>
              <div className="mt-4 h-[210px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={simResult.polBins} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: '#94A3B8', fontSize: 10 }}
                      axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#94A3B8', fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                      content={({ active, payload }) => {
                        if (!active || !payload?.length) return null;
                        const row = payload[0].payload;
                        return (
                          <div className="rounded-lg border border-white/15 bg-[#040814] px-3 py-2 text-xs">
                            <p className="font-semibold text-white">{row.rangeLabel} policies/mo</p>
                            <p className="font-mono-data text-cyan-300">{row.pct}% of trials</p>
                          </div>
                        );
                      }}
                    />
                    <ReferenceLine
                      x="975"
                      stroke="#22D3EE"
                      strokeDasharray="4 4"
                      label={{ value: '1,000 Target', position: 'top', fill: '#22D3EE', fontSize: 10 }}
                    />
                    <ReferenceLine
                      x="1500"
                      stroke="#F43F5E"
                      strokeDasharray="3 3"
                      label={{ value: '1,500 Stretch', position: 'top', fill: '#FDA4AF', fontSize: 10 }}
                    />
                    <Bar dataKey="pct" radius={[3, 3, 0, 0]} animationDuration={400}>
                      {simResult.polBins.map((bin, idx) => (
                        <Cell
                          key={`pbin-${idx}`}
                          fill={bin.meetsTarget ? '#22D3EE' : '#334155'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: LTV/CAC Distribution Histogram */}
            <div className="rounded-2xl border border-white/[0.09] bg-[#081226] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Portfolio LTV / CAC Probability Distribution
                  </h4>
                  <p className="text-xs text-slate-400">
                    Emerald bars clear the 1.50x PROCEED return threshold
                  </p>
                </div>
                <span className="font-mono-data text-xs text-slate-400">
                  P5: {simResult.p5Ltv.toFixed(2)}x · P50: {simResult.medLtv.toFixed(2)}x · P95: {simResult.p95Ltv.toFixed(2)}x
                </span>
              </div>
              <div className="mt-4 h-[195px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={simResult.ltvBins} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: '#94A3B8', fontSize: 10 }}
                      axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#94A3B8', fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                      content={({ active, payload }) => {
                        if (!active || !payload?.length) return null;
                        const row = payload[0].payload;
                        return (
                          <div className="rounded-lg border border-white/15 bg-[#040814] px-3 py-2 text-xs">
                            <p className="font-semibold text-white">{row.rangeLabel} LTV/CAC</p>
                            <p className="font-mono-data text-emerald-300">{row.pct}% of trials</p>
                          </div>
                        );
                      }}
                    />
                    <ReferenceLine
                      x="1.5x"
                      stroke="#10B981"
                      strokeDasharray="4 4"
                      label={{ value: '1.50x Gate', position: 'top', fill: '#34D399', fontSize: 10 }}
                    />
                    <Bar dataKey="pct" radius={[3, 3, 0, 0]} animationDuration={400}>
                      {simResult.ltvBins.map((bin, idx) => (
                        <Cell
                          key={`lbin-${idx}`}
                          fill={bin.passesGate ? '#10B981' : '#3B82F6'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* C. SENSITIVITY ANALYSIS — TORNADO CHART (EXACT REPORTED CASE DRIVERS) */}
        <div className="mt-10 rounded-2xl border border-white/[0.09] bg-[#081226] p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-cyan-300">
                Case-Provided Sensitivity Analysis · Rank Correlation with Portfolio Return
              </p>
              <h3 className="mt-1 text-xl font-bold text-white">
                Tornado Chart — What Actually Drives GuruShield Economics?
              </h3>
            </div>
            <span className="text-xs text-slate-400">
              Exact reported coefficients & directions preserved from source A1 Monte Carlo slide
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-3">
              {MONTE_CARLO_SENSITIVITY.map((driver) => {
                const isPos = driver.correlation >= 0;
                const widthPct = (Math.abs(driver.correlation) / 0.7) * 50; // half-axis max = 50%
                const isSelected = activeDriver === driver.label;
                return (
                  <button
                    key={driver.label}
                    type="button"
                    onClick={() => setActiveDriver(driver.label)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors ${
                      isSelected
                        ? 'border-cyan-400/40 bg-white/[0.05]'
                        : 'border-white/[0.06] bg-[#050B1A] hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{driver.label}</span>
                      <span
                        className={`font-mono-data font-bold ${
                          isPos ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {isPos ? '+' : '−'}
                        {Math.abs(driver.correlation).toFixed(2)}
                      </span>
                    </div>
                    {/* Centered Diverging Tornado Bar */}
                    <div className="relative mt-2 h-3 w-full overflow-hidden rounded-full bg-white/[0.05]">
                      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-500/70" />
                      <div
                        className={`absolute top-0 bottom-0 rounded-full transition-all duration-300 ${
                          isPos ? 'bg-emerald-400' : 'bg-rose-400'
                        }`}
                        style={
                          isPos
                            ? { left: '50%', width: `${widthPct}%` }
                            : { left: `${50 - widthPct}%`, width: `${widthPct}%` }
                        }
                      />
                    </div>
                  </button>
                );
              })}
              <div className="flex justify-between px-1 font-mono-data text-[10px] text-slate-500">
                <span>−0.70 (Negative Return Impact)</span>
                <span>0.00</span>
                <span>+0.70 (Positive Return Impact)</span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#050B1A] p-6">
              <p className="text-xs font-semibold text-cyan-300">Selected Sensitivity Driver</p>
              <div className="mt-2 flex items-baseline justify-between gap-2">
                <h4 className="text-lg font-bold text-white">{selectedDriverInfo.label}</h4>
                <span
                  className={`font-mono-data text-xl font-bold ${
                    selectedDriverInfo.correlation >= 0 ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {selectedDriverInfo.correlation >= 0 ? '+' : '−'}
                  {Math.abs(selectedDriverInfo.correlation).toFixed(2)}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {selectedDriverInfo.interpretation}
              </p>

              <div className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-slate-300">
                <strong className="text-white">Strategic Takeaway:</strong> Two operational levers—
                <span className="text-emerald-300"> GuruShield conversion (+0.63)</span> and{' '}
                <span className="text-rose-300">Advisor cost per call (−0.62)</span>—dominate portfolio return. This mathematically validates why our{' '}
                <strong className="text-white">Eligibility × Feasibility Matrix</strong> is non-negotiable: pre-filtering unfeasible leads simultaneously boosts conversion and slashes wasted call cost.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
