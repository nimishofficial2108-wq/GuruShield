import { useState } from 'react';
import { motion } from 'motion/react';
import { Radio, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';

interface NetworkNode {
  id: string;
  label: string;
  shortLabel: string;
  zone: 'core' | 'green' | 'red';
  tier: 0 | 1 | 2;
  x: number;
  y: number;
  parentId?: string;
  influencerType: string;
  audienceRelevance: string;
  potentialReachBand: string;
  contentFormat: string;
  conversionAssumption: string;
}

const NETWORK_NODES: NetworkNode[] = [
  {
    id: 'core',
    label: 'Ditto × GuruShield Core',
    shortLabel: 'Ditto Core',
    zone: 'core',
    tier: 0,
    x: 340,
    y: 230,
    influencerType: 'Central Brand & Advisory Engine',
    audienceRelevance: 'Anchor knowledge source & transparent advisory desk',
    potentialReachBand: 'Hub — amplified through distributed micro-communities',
    contentFormat: 'Plain-English insurance explainers, educator guides, claim checklists',
    conversionAssumption:
      'UGC stories & peer endorsements return into the central ecosystem, reinforcing organic trust over paid impressions.',
  },
  // GREEN ZONE — Tier 1
  {
    id: 'g1',
    label: 'Educator Finance Micro-Creators',
    shortLabel: 'Teacher Finance',
    zone: 'green',
    tier: 1,
    x: 215,
    y: 145,
    parentId: 'core',
    influencerType: 'Nano-Influencer (Personal Finance for Salaried Educators)',
    audienceRelevance: 'High — directly addresses teacher budgeting, tax, and family cover',
    potentialReachBand: 'Illustrative nano tier (qualitative — no fabricated reach figures)',
    contentFormat: '60-second myth-buster reels & downloadable term/health checklists',
    conversionAssumption:
      'Higher consultation intent per viewer due to domain credibility; requires pilot validation of actual booking rate.',
  },
  {
    id: 'g2',
    label: 'Local Parent-Teacher Associations',
    shortLabel: 'PTA Voices',
    zone: 'green',
    tier: 1,
    x: 455,
    y: 145,
    parentId: 'core',
    influencerType: 'Trusted Local School & Community Organisers',
    audienceRelevance: 'High — shared campus social proof among teachers and young families',
    potentialReachBand: 'Concentrated campus clusters (qualitative — city-by-city rollout)',
    contentFormat: 'WhatsApp awareness summaries, live Q&A clips, peer experience notes',
    conversionAssumption:
      'Warm peer referrals compress trust-building time during GuruShield campus onboarding.',
  },
  {
    id: 'g3',
    label: 'Regional Language Family Advisors',
    shortLabel: 'Vernacular Creators',
    zone: 'green',
    tier: 1,
    x: 225,
    y: 315,
    parentId: 'core',
    influencerType: 'Vernacular Nano-Creators (Hindi, Marathi, Tamil, Kannada)',
    audienceRelevance: 'High — removes English jargon barrier in Tier-1 & Tier-2 private schools',
    potentialReachBand: 'Focused regional educator & parent cohorts (qualitative)',
    contentFormat: 'Short regional explainer videos & claim-settlement walk-throughs',
    conversionAssumption:
      'Improves feasibility comprehension before consultation, lowering unqualified advisor call volume.',
  },
  {
    id: 'g4',
    label: 'Alumni & Teacher Peer Champions',
    shortLabel: 'Teacher UGC',
    zone: 'green',
    tier: 1,
    x: 455,
    y: 315,
    parentId: 'core',
    influencerType: 'Existing Policyholders & Participating Teachers (UGC)',
    audienceRelevance: 'Very High — authentic first-hand consultation experience',
    potentialReachBand: 'Direct colleague & family circles (qualitative)',
    contentFormat: 'Unscripted consultation reviews, referral testimonials, staffroom word-of-mouth',
    conversionAssumption:
      'Lowest marginal acquisition cost; feeds high-trust UGC directly back into Ditto’s content ecosystem.',
  },
  // GREEN ZONE — Tier 2 Branches
  {
    id: 'g1a',
    label: 'B.Ed. & New-Teacher Forums',
    shortLabel: 'New Teachers',
    zone: 'green',
    tier: 2,
    x: 120,
    y: 95,
    parentId: 'g1',
    influencerType: 'Early-Career Educator Communities',
    audienceRelevance: 'High — first salary milestone and initial health-cover discovery',
    potentialReachBand: 'Targeted early-career educator clusters (qualitative)',
    contentFormat: 'Starter financial hygiene posts & Q&A threads',
    conversionAssumption: 'Feeds FinEdTech awareness pipeline; filtered strictly for feasibility.',
  },
  {
    id: 'g2a',
    label: 'School Principal Roundtables',
    shortLabel: 'Principals',
    zone: 'green',
    tier: 2,
    x: 555,
    y: 95,
    parentId: 'g2',
    influencerType: 'Institutional Leadership & Trust Peers',
    audienceRelevance: 'High — school-to-school trust transfer unlocks multi-campus access',
    potentialReachBand: 'Peer principal circles across city school associations (qualitative)',
    contentFormat: 'Case brief walkthroughs & voluntary teacher welfare summaries',
    conversionAssumption: 'Lowers B2B school conversion friction when peer principals vouch for zero-spam advisory.',
  },
  {
    id: 'g3a',
    label: 'City Educator WhatsApp Groups',
    shortLabel: 'Local Groups',
    zone: 'green',
    tier: 2,
    x: 125,
    y: 375,
    parentId: 'g3',
    influencerType: 'Hyper-Local Subject Teacher Networks',
    audienceRelevance: 'High — tight geographic and occupational similarity',
    potentialReachBand: 'Neighborhood & district educator circles (qualitative)',
    contentFormat: 'Shareable infographics & short vernacular voice/video snippets',
    conversionAssumption: 'Generates opt-in workshop registrations with minimal paid media spend.',
  },
  {
    id: 'g4a',
    label: 'Verified Claim & Review Stories',
    shortLabel: 'UGC Loop',
    zone: 'green',
    tier: 2,
    x: 555,
    y: 375,
    parentId: 'g4',
    influencerType: 'Community User-Generated Content Loop',
    audienceRelevance: 'Very High — real policy clarity and service proof',
    potentialReachBand: 'Compounding organic library recycled into school & social channels',
    contentFormat: 'Short customer-authored experience cards & video reflections',
    conversionAssumption: 'Reduces future acquisition cost by compounding social proof without celebrity retainers.',
  },
  // RED ZONE — Distant / Low Relevance
  {
    id: 'r1',
    label: 'Generic Mega-Entertainment Influencers',
    shortLabel: 'Mega Celebs',
    zone: 'red',
    tier: 2,
    x: 340,
    y: 44,
    parentId: 'core',
    influencerType: 'Broad Mass-Entertainment Creators',
    audienceRelevance: 'Low — broad unfocused audience with weak insurance intent',
    potentialReachBand: 'High raw impressions, low audience proximity (qualitative)',
    contentFormat: 'Expensive one-off sponsored brand shoutouts',
    conversionAssumption:
      'High upfront fee & elevated unqualified click volume — risks pushing non-feasible leads onto advisors.',
  },
  {
    id: 'r2',
    label: 'Unrelated Lifestyle & Gadget Channels',
    shortLabel: 'Broad Lifestyle',
    zone: 'red',
    tier: 2,
    x: 612,
    y: 230,
    parentId: 'g2',
    influencerType: 'Generalist Consumer Lifestyle Accounts',
    audienceRelevance: 'Low — weak overlap with household protection decision moments',
    potentialReachBand: 'Dispersed reach with high outreach effort (qualitative)',
    contentFormat: 'Interruptive mid-roll sponsorship inserts',
    conversionAssumption:
      'Inefficient acquisition economics; high drop-off between impression and feasible consultation.',
  },
  {
    id: 'r3',
    label: 'Cold Paid Mass-Lead Aggregators',
    shortLabel: 'Cold Leads',
    zone: 'red',
    tier: 2,
    x: 68,
    y: 230,
    parentId: 'g1',
    influencerType: 'Non-Community Performance Lead Brokers',
    audienceRelevance: 'Very Low — zero trust context, high spam sensitivity',
    potentialReachBand: 'High volume, poor suitability fit (qualitative)',
    contentFormat: 'Generic clickbait lead forms',
    conversionAssumption:
      'Spikes advisor cost per call (the −0.62 negative sensitivity driver) and damages Ditto’s spam-free brand.',
  },
  {
    id: 'r4',
    label: 'Viral Trend-Chasing Meme Pages',
    shortLabel: 'Meme Pages',
    zone: 'red',
    tier: 2,
    x: 340,
    y: 420,
    parentId: 'core',
    influencerType: 'Short-Attention Viral Aggregators',
    audienceRelevance: 'Low — fleeting attention misaligned with long-term financial decisions',
    potentialReachBand: 'Volatile impressions, weak trust carryover (qualitative)',
    contentFormat: 'Paid meme templates',
    conversionAssumption:
      'Poor consultation conversion and negligible UGC feedback into the brand ecosystem.',
  },
];

export default function NanoNetwork() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('g1');
  const [zoneFilter, setZoneFilter] = useState<'all' | 'green' | 'red'>('all');
  const [ugcFlowActive, setUgcFlowActive] = useState<boolean>(true);

  const selectedNode =
    NETWORK_NODES.find((n) => n.id === selectedNodeId) ?? NETWORK_NODES[0];

  const getNodeById = (id: string) => NETWORK_NODES.find((n) => n.id === id);

  return (
    <section
      id="nano-network"
      className="relative border-t border-white/[0.08] bg-[#060C1D] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-blue-300">
              Chapter 04 <span aria-hidden="true">·</span> Pillar Alignment: New Customers
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Nano-Influencers & UGC — Distributed Network Effect
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Our second acquisition engine replaces expensive, noisy celebrity dependence with a living web of trusted micro-communities—separating high-proximity <strong className="text-emerald-300">Green-Zone</strong> voices from inefficient <strong className="text-rose-300">Red-Zone</strong> outreach.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0A142B] p-1">
              {(
                [
                  { id: 'all', label: 'Full Network' },
                  { id: 'green', label: 'Green Zone' },
                  { id: 'red', label: 'Red Zone' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setZoneFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    zoneFilter === tab.id
                      ? 'bg-white text-[#040814]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setUgcFlowActive((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                ugcFlowActive
                  ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                  : 'border-white/15 bg-white/[0.04] text-slate-300'
              }`}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {ugcFlowActive ? 'UGC Echo Active' : 'Paused UGC Flow'}
            </button>
          </div>
        </div>

        {/* Network Stage + Node Inspector */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Interactive Spider-Web SVG Canvas */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl border border-white/[0.09] bg-[#040A19] p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-0.5 w-5 bg-emerald-400" />
                  Green-Zone (Solid · High Relevance)
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-0.5 w-5 border-t-2 border-dashed border-rose-400" />
                  Red-Zone (Dotted · Inefficient Outreach)
                </span>
              </div>
              <span className="text-cyan-300">Click any node to inspect</span>
            </div>

            <div className="relative flex flex-1 items-center justify-center">
              <svg
                viewBox="0 0 680 460"
                className="h-auto w-full max-h-[470px]"
                role="img"
                aria-label="Interactive Nano-Influencer and UGC network diagram showing solid green high-relevance connections and dotted red low-relevance connections"
              >
                {/* Concentric Spider-Web Proximity Rings */}
                <circle cx="340" cy="230" r="95" fill="none" stroke="#10B981" strokeOpacity="0.14" strokeWidth="1" />
                <circle cx="340" cy="230" r="175" fill="none" stroke="#38BDF8" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 5" />
                <circle cx="340" cy="230" r="245" fill="none" stroke="#F43F5E" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 6" />

                {/* Cross-web lateral connections between Green Tier-1 nodes */}
                {[
                  ['g1', 'g2'],
                  ['g2', 'g4'],
                  ['g4', 'g3'],
                  ['g3', 'g1'],
                ].map(([aId, bId]) => {
                  const a = getNodeById(aId);
                  const b = getNodeById(bId);
                  if (!a || !b) return null;
                  const dimmed = zoneFilter === 'red';
                  return (
                    <line
                      key={`${aId}-${bId}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke="#10B981"
                      strokeWidth="1.1"
                      strokeOpacity={dimmed ? 0.06 : 0.25}
                    />
                  );
                })}

                {/* Primary Branch Edges + Animated UGC Signals */}
                {NETWORK_NODES.filter((n) => n.parentId).map((node) => {
                  const parent = getNodeById(node.parentId!);
                  if (!parent) return null;
                  const isGreen = node.zone === 'green';
                  const isVisible =
                    zoneFilter === 'all' ||
                    (zoneFilter === 'green' && isGreen) ||
                    (zoneFilter === 'red' && !isGreen);
                  const isSelectedEdge =
                    selectedNodeId === node.id || selectedNodeId === parent.id;

                  return (
                    <g key={`edge-${node.id}`}>
                      <line
                        x1={parent.x}
                        y1={parent.y}
                        x2={node.x}
                        y2={node.y}
                        stroke={isGreen ? '#10B981' : '#F43F5E'}
                        strokeWidth={isSelectedEdge ? 2.6 : isGreen ? 1.8 : 1.5}
                        strokeDasharray={isGreen ? undefined : '5 5'}
                        strokeOpacity={isVisible ? (isSelectedEdge ? 0.95 : 0.62) : 0.1}
                      />

                      {/* Outbound Brand Message + Return UGC Flow Particles (Green Zone only) */}
                      {ugcFlowActive && isGreen && isVisible && (
                        <>
                          <motion.circle
                            r="3.2"
                            fill="#22D3EE"
                            initial={{ cx: parent.x, cy: parent.y, opacity: 0.9 }}
                            animate={{
                              cx: [parent.x, node.x],
                              cy: [parent.y, node.y],
                              opacity: [0.9, 0.2],
                            }}
                            transition={{
                              duration: 2.6,
                              repeat: Infinity,
                              ease: 'linear',
                              delay: node.tier * 0.5,
                            }}
                          />
                          <motion.circle
                            r="3.2"
                            fill="#34D399"
                            initial={{ cx: node.x, cy: node.y, opacity: 0.9 }}
                            animate={{
                              cx: [node.x, parent.x],
                              cy: [node.y, parent.y],
                              opacity: [0.95, 0.25],
                            }}
                            transition={{
                              duration: 2.9,
                              repeat: Infinity,
                              ease: 'linear',
                              delay: 1.2 + node.tier * 0.4,
                            }}
                          />
                        </>
                      )}
                    </g>
                  );
                })}

                {/* Interactive Network Nodes */}
                {NETWORK_NODES.map((node) => {
                  const isSelected = selectedNodeId === node.id;
                  const isDimmed =
                    (zoneFilter === 'green' && node.zone === 'red') ||
                    (zoneFilter === 'red' && node.zone === 'green');

                  const fill =
                    node.zone === 'core'
                      ? '#0C2545'
                      : node.zone === 'green'
                      ? '#062C24'
                      : '#2A0D18';
                  const stroke =
                    node.zone === 'core'
                      ? '#22D3EE'
                      : node.zone === 'green'
                      ? '#10B981'
                      : '#F43F5E';
                  const radius =
                    node.zone === 'core' ? 30 : node.tier === 1 ? 20 : 15;

                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className="cursor-pointer"
                      style={{ opacity: isDimmed ? 0.2 : 1, transition: 'opacity 250ms ease' }}
                    >
                      {isSelected && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={radius + 7}
                          fill="none"
                          stroke={stroke}
                          strokeOpacity="0.45"
                          strokeWidth="2"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={radius}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isSelected ? 3 : 1.8}
                      />
                      <text
                        x={node.x}
                        y={node.y + (node.zone === 'core' ? 4 : radius + 15)}
                        textAnchor="middle"
                        fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                        fontSize={node.zone === 'core' ? '11' : '10.5'}
                        fontWeight={isSelected || node.zone === 'core' ? '700' : '500'}
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* UGC Loop Legend */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3.5 text-xs text-slate-400">
              <span>
                <strong className="text-cyan-300">Cyan flow:</strong> Brand guidance radiating outward
              </span>
              <span>
                <strong className="text-emerald-300">Emerald flow:</strong> Authentic UGC returning to ecosystem
              </span>
            </div>
          </div>

          {/* Right 5 Cols: Node Inspector + Core Thesis */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0B152C]/85 p-6 sm:p-7">
            <div>
              <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <p className="text-xs text-slate-400">Selected Network Node</p>
                  <h3 className="mt-1 text-xl font-bold text-white">{selectedNode.label}</h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold shrink-0 ${
                    selectedNode.zone === 'green'
                      ? 'text-emerald-300'
                      : selectedNode.zone === 'red'
                      ? 'text-rose-300'
                      : 'text-cyan-300'
                  }`}
                >
                  {selectedNode.zone === 'green' && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {selectedNode.zone === 'red' && <AlertCircle className="h-3.5 w-3.5" />}
                  {selectedNode.zone === 'core' && <Radio className="h-3.5 w-3.5" />}
                  {selectedNode.zone === 'green'
                    ? 'Green Zone'
                    : selectedNode.zone === 'red'
                    ? 'Red Zone'
                    : 'Brand Hub'}
                </span>
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-slate-400">Influencer / Community Type</dt>
                  <dd className="mt-1 text-slate-100">{selectedNode.influencerType}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-400">Audience Relevance</dt>
                  <dd className="mt-1 text-slate-200">{selectedNode.audienceRelevance}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-400">Potential Reach Profile</dt>
                  <dd className="mt-1 text-slate-200">{selectedNode.potentialReachBand}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-400">Content Format</dt>
                  <dd className="mt-1 text-slate-200">{selectedNode.contentFormat}</dd>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#060C1C]/80 p-4">
                  <dt className="text-xs font-semibold text-cyan-300">
                    Engagement & Conversion Hypothesis
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {selectedNode.conversionAssumption}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <p className="text-sm font-semibold leading-snug text-white">
                “Instead of depending only on a few expensive influencers, build a distributed network of trusted micro-communities.”
              </p>
              <p className="mt-2 text-[11px] text-slate-400">
                Integrity Note: No reach counts or conversion percentages are fabricated; actual nano-creator CAC and conversion rates are measured in live city pilots.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
