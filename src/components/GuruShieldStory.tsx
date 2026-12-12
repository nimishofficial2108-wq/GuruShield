import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, RotateCcw, Users, Building2, CheckCircle2, Info } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

interface EcosystemRole {
  id: string;
  label: string;
  countInSample: number;
  accent: string;
  summary: string;
  protectionContext: string;
}

const ECOSYSTEM_ROLES: EcosystemRole[] = [
  {
    id: 'teachers',
    label: 'Classroom Teachers',
    countInSample: 62,
    accent: '#10B981',
    summary: 'Primary, secondary, and senior faculty forming the core academic workforce.',
    protectionContext:
      'High household financial responsibility; often rely on modest institutional cover that ends upon changing schools.',
  },
  {
    id: 'admin',
    label: 'Administrative Staff',
    countInSample: 14,
    accent: '#38BDF8',
    summary: 'Coordinators, counsellors, accounts, admissions, and office managers.',
    protectionContext:
      'Salaried staff with predictable payroll cycles who benefit from structured family floater and term reviews.',
  },
  {
    id: 'support',
    label: 'Support & Campus Staff',
    countInSample: 16,
    accent: '#60A5FA',
    summary: 'Lab assistants, librarians, sports coaches, and campus operations staff.',
    protectionContext:
      'Diverse income brackets—requiring strict Feasibility screening so only affordable, suitable options are advised.',
  },
  {
    id: 'other',
    label: 'Other Eligible Employees',
    countInSample: 8,
    accent: '#A7F3D0',
    summary: 'Special educators, IT administrators, and full-time school nurses.',
    protectionContext:
      'Included transparently in voluntary campus awareness sessions without mandatory purchase obligations.',
  },
];

interface EmployeeTile {
  id: number;
  name: string;
  role: string;
  department: string;
  tenureYears: number;
  participating: boolean;
  choiceNote: string;
}

const FIRST_NAMES = [
  'Aarav', 'Bhavna', 'Chitra', 'Deepak', 'Esha', 'Farhan', 'Gauri', 'Harsh', 'Isha', 'Jayant',
  'Kavita', 'Lakshmi', 'Manish', 'Neha', 'Omkar', 'Pallavi', 'Raghav', 'Sneha', 'Tarun', 'Usha',
  'Varun', 'Wafa', 'Yash', 'Zoya', 'Anjali', 'Devika', 'Gopal', 'Hema', 'Kiran', 'Madhav',
];

const LAST_NAMES = [
  'Sharma', 'Patel', 'Nair', 'Kulkarni', 'Reddy', 'Joshi', 'Mehta', 'Verma', 'Iyer', 'Gupta',
  'Desai', 'Menon', 'Rao', 'Bhatt', 'Chatterjee', 'Singh', 'Kapoor', 'Bose', 'Pillai', 'Malhotra',
];

const DEPARTMENTS = [
  'Science Faculty', 'Mathematics', 'Primary Wing', 'English & Humanities',
  'Admissions & Admin', 'Library & Labs', 'Sports & Wellness', 'IT & Operations',
];

export default function GuruShieldStory() {
  const [shieldOpen, setShieldOpen] = useState(true);
  const [selectedRoleId, setSelectedRoleId] = useState<string>('teachers');
  const [participationRate, setParticipationRate] = useState<number>(42);
  const [waveKey, setWaveKey] = useState<number>(0);
  const [selectedTileId, setSelectedTileId] = useState<number>(12);

  const selectedRole =
    ECOSYSTEM_ROLES.find((r) => r.id === selectedRoleId) ?? ECOSYSTEM_ROLES[0];

  // Build deterministic 100-employee voluntary cohort
  const employees: EmployeeTile[] = useMemo(() => {
    const list: EmployeeTile[] = [];
    for (let i = 0; i < 100; i++) {
      // Deterministic spread across the grid so opt-ins look organic across departments
      const optInRank = ((i * 37 + 13) % 100);
      const participating = optInRank < participationRate;
      const role =
        i < 62
          ? 'Classroom Teacher'
          : i < 76
          ? 'Administrative Staff'
          : i < 92
          ? 'Support & Campus Staff'
          : 'Other Eligible Employee';
      const first = FIRST_NAMES[i % FIRST_NAMES.length];
      const last = LAST_NAMES[(i * 3 + 5) % LAST_NAMES.length];
      const department = DEPARTMENTS[i % DEPARTMENTS.length];
      const tenureYears = 1 + ((i * 7) % 14);
      const choiceNote = participating
        ? 'Voluntarily opted in for a zero-pressure Ditto protection consultation and feasibility check.'
        : 'Chose not to participate in this enrollment window. Retains full standing and future voluntary access with zero penalty.';

      list.push({
        id: i + 1,
        name: `${first} ${last}`,
        role,
        department,
        tenureYears,
        participating,
        choiceNote,
      });
    }
    return list;
  }, [participationRate]);

  const selectedEmployee =
    employees.find((e) => e.id === selectedTileId) ?? employees[0];

  const participatingCount = employees.filter((e) => e.participating).length;
  const nonParticipatingCount = 100 - participatingCount;

  return (
    <section
      id="gurushield"
      className="gurushield-story-scope relative border-t border-white/[0.08] bg-gradient-to-b from-[#071226] via-[#0A1830] to-[#060F22] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold text-emerald-300">
              Chapter 02 <span aria-hidden="true">·</span> Pillar Alignment: New Customers & Sustainable Growth
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              GuruShield — Protecting the School Ecosystem
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              A warm, teacher-first access programme that partners with private unaided schools to bring transparent protection guidance to entire school communities—never mandatory, always voluntary.
            </p>
          </div>
          <div className="shrink-0 text-xs text-slate-400">
            Intentional Typography Contrast: Friendly Educator Identity
          </div>
        </div>

        {/* ACT 1: GLOWING SHIELD -> SCHOOL ECOSYSTEM REVEAL */}
        <div className="mt-12 rounded-2xl border border-emerald-400/25 bg-[#071428]/90 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <p className="text-xs text-emerald-300">Act 1 · Ecosystem Activation</p>
              <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                From Glowing Shield to Living School Community
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShieldOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25"
            >
              <Shield className="h-4 w-4" />
              {shieldOpen ? 'Replay Shield Opening' : 'Open GuruShield Crest'}
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            {/* Interactive Animated Shield & School SVG Stage */}
            <div className="lg:col-span-7">
              <div className="relative flex min-h-[370px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_50%_45%,rgba(16,185,129,0.16),rgba(11,21,44,0.95)_68%)] p-6">
                <AnimatePresence mode="wait">
                  {!shieldOpen ? (
                    <motion.div
                      key="closed-shield"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.15 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => setShieldOpen(true)}
                      className="flex cursor-pointer flex-col items-center text-center"
                    >
                      <svg
                        width="190"
                        height="210"
                        viewBox="0 0 190 210"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="drop-shadow-[0_0_38px_rgba(16,185,129,0.45)]"
                      >
                        <path
                          d="M95 14 L168 44 V102 C168 152 135 182 95 198 C55 182 22 152 22 102 V44 L95 14 Z"
                          fill="url(#shieldFill)"
                          stroke="#34D399"
                          strokeWidth="3"
                        />
                        <path
                          d="M95 30 L152 54 V100 C152 141 126 166 95 180 C64 166 38 141 38 100 V54 L95 30 Z"
                          stroke="#67E8F9"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />
                        <text
                          x="95"
                          y="100"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="20"
                          fontWeight="700"
                        >
                          GuruShield
                        </text>
                        <text
                          x="95"
                          y="124"
                          textAnchor="middle"
                          fill="#A7F3D0"
                          fontSize="11"
                        >
                          × Ditto Advisory
                        </text>
                        <defs>
                          <linearGradient id="shieldFill" x1="22" y1="14" x2="168" y2="198" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#0F294A" />
                            <stop offset="1" stopColor="#064E3B" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <p className="mt-4 text-sm font-bold text-emerald-300">
                        Click shield to open the School Ecosystem
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="open-school"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full"
                    >
                      <svg
                        viewBox="0 0 600 320"
                        className="h-auto w-full"
                        role="img"
                        aria-label="GuruShield opening to reveal a school building surrounded by teachers, administrative staff, support staff, and other eligible employees"
                      >
                        {/* Parted Protective Shield Wings */}
                        <motion.path
                          initial={{ x: 55, opacity: 0.9 }}
                          animate={{ x: 0, opacity: 0.38 }}
                          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                          d="M150 28 C92 50 56 85 56 155 C56 220 96 266 150 290"
                          fill="none"
                          stroke="#34D399"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <motion.path
                          initial={{ x: -55, opacity: 0.9 }}
                          animate={{ x: 0, opacity: 0.38 }}
                          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                          d="M450 28 C508 50 544 85 544 155 C544 220 504 266 450 290"
                          fill="none"
                          stroke="#22D3EE"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />

                        {/* School Campus Ground */}
                        <ellipse cx="300" cy="264" rx="225" ry="22" fill="#0B223F" stroke="#1E3A5F" strokeWidth="1.2" />

                        {/* Central School Building */}
                        <motion.g
                          initial={{ y: 18, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.6, delay: 0.12 }}
                        >
                          {/* Main Wings */}
                          <rect x="195" y="138" width="210" height="118" rx="6" fill="#10294B" stroke="#38BDF8" strokeWidth="1.6" />
                          {/* Central Pediment / Roof */}
                          <polygon points="182,138 300,76 418,138" fill="#133A63" stroke="#34D399" strokeWidth="2" />
                          {/* Flagpole & Banner */}
                          <line x1="300" y1="42" x2="300" y2="76" stroke="#67E8F9" strokeWidth="2" />
                          <polygon points="300,44 334,53 300,62" fill="#10B981" />
                          {/* Clock / School Crest */}
                          <circle cx="300" cy="112" r="14" fill="#071428" stroke="#34D399" strokeWidth="1.8" />
                          <path d="M300 105 V112 L305 115" stroke="#67E8F9" strokeWidth="1.6" strokeLinecap="round" />
                          {/* Windows */}
                          {[216, 250, 324, 358].map((wx) => (
                            <g key={wx}>
                              <rect x={wx} y="156" width="22" height="24" rx="3" fill="#22D3EE" fillOpacity="0.22" stroke="#67E8F9" strokeWidth="1" />
                              <rect x={wx} y="196" width="22" height="24" rx="3" fill="#34D399" fillOpacity="0.2" stroke="#34D399" strokeWidth="1" />
                            </g>
                          ))}
                          {/* Main Entrance Arch */}
                          <path d="M282 256 V206 C282 195 318 195 318 206 V256 Z" fill="#071428" stroke="#34D399" strokeWidth="1.6" />
                          <text x="300" y="185" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="700">
                            PARTNER SCHOOL
                          </text>
                        </motion.g>

                        {/* 4 Illustrated Employee Archetypes Around Campus */}
                        {[
                          { id: 'teachers', x: 118, y: 175, color: '#10B981', label: 'Teachers (62%)' },
                          { id: 'admin', x: 482, y: 175, color: '#38BDF8', label: 'Admin Staff (14%)' },
                          { id: 'support', x: 145, y: 248, color: '#60A5FA', label: 'Support Staff (16%)' },
                          { id: 'other', x: 455, y: 248, color: '#A7F3D0', label: 'Other Staff (8%)' },
                        ].map((actor, i) => {
                          const isSelected = selectedRoleId === actor.id;
                          return (
                            <motion.g
                              key={actor.id}
                              initial={{ opacity: 0, scale: 0.7 }}
                              animate={{ opacity: 1, scale: isSelected ? 1.08 : 1 }}
                              transition={{ duration: 0.45, delay: 0.25 + i * 0.1 }}
                              onClick={() => setSelectedRoleId(actor.id)}
                              className="cursor-pointer"
                            >
                              {/* Connecting Line to School */}
                              <line
                                x1={actor.x}
                                y1={actor.y}
                                x2={300}
                                y2={196}
                                stroke={actor.color}
                                strokeOpacity={isSelected ? 0.75 : 0.25}
                                strokeWidth={isSelected ? 2 : 1}
                                strokeDasharray="4 4"
                              />
                              {/* Avatar Badge */}
                              <circle
                                cx={actor.x}
                                cy={actor.y}
                                r={isSelected ? 26 : 22}
                                fill="#071428"
                                stroke={actor.color}
                                strokeWidth={isSelected ? 3 : 1.8}
                              />
                              {/* Professional Head & Shoulders Illustration */}
                              <circle cx={actor.x} cy={actor.y - 6} r="6.5" fill={actor.color} />
                              <path
                                d={`M${actor.x - 11} ${actor.y + 12} C${actor.x - 10} ${actor.y + 3} ${actor.x + 10} ${actor.y + 3} ${actor.x + 11} ${actor.y + 12}`}
                                fill={actor.color}
                                fillOpacity="0.85"
                              />
                              <text
                                x={actor.x}
                                y={actor.y + 39}
                                textAnchor="middle"
                                fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                                fontSize="11"
                                fontWeight={isSelected ? '700' : '500'}
                              >
                                {actor.label}
                              </text>
                            </motion.g>
                          );
                        })}
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right 5 Cols: Ecosystem Role Explorer */}
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-bold text-slate-200">
                Click an employee group to explore the school-wide ecosystem:
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {ECOSYSTEM_ROLES.map((role) => {
                  const active = role.id === selectedRoleId;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRoleId(role.id)}
                      className={`rounded-xl border px-3.5 py-3 text-left transition-all ${
                        active
                          ? 'border-emerald-400/50 bg-emerald-500/15 text-white'
                          : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'
                      }`}
                    >
                      <div className="text-xs font-bold">{role.label}</div>
                      <div className="mt-1 text-[11px] text-slate-400">
                        {role.countInSample} of 100 cohort
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-white/[0.09] bg-[#0B1B36]/80 p-5">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-white">{selectedRole.label}</h4>
                  <span className="text-xs font-bold text-emerald-300">
                    Illustrative Cohort Share: {selectedRole.countInSample}%
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  {selectedRole.summary}
                </p>
                <div className="mt-4 border-t border-white/[0.08] pt-3.5">
                  <p className="text-xs font-bold text-cyan-300">Protection Relevance</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {selectedRole.protectionContext}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ACT 2: INTERACTIVE VOLUNTARY EMPLOYEE WAFFLE CHART */}
        <div className="mt-10 rounded-2xl border border-white/[0.09] bg-[#08152B]/90 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs text-emerald-300">Act 2 · Voluntary & Transparent Opt-In</p>
              <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Interactive School Cohort Waffle Chart (100 Eligible Staff)
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Every tile represents one school employee. Non-participating tiles reflect <strong className="text-white">voluntary choice</strong>—never rejection or penalty.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#050D1E] px-3.5 py-2">
                <label htmlFor="opt-in-slider" className="text-xs text-slate-300 whitespace-nowrap">
                  Opt-In Rate: <strong className="text-emerald-300">{participationRate}%</strong>
                </label>
                <input
                  id="opt-in-slider"
                  type="range"
                  min={15}
                  max={80}
                  step={1}
                  value={participationRate}
                  onChange={(e) => setParticipationRate(Number(e.target.value))}
                  className="strategy-slider w-28"
                />
              </div>
              <button
                type="button"
                onClick={() => setWaveKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-white/[0.1]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Fill
              </button>
            </div>
          </div>

          {/* 5 Population Metrics Strip */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-xl border border-white/[0.08] bg-[#061022] p-4">
              <p className="text-[11px] text-slate-400">Total Eligible</p>
              <p className="mt-1 text-2xl font-bold text-white">
                <AnimatedCounter value={100} />
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#061022] p-4">
              <p className="text-[11px] text-slate-400">Employees Invited</p>
              <p className="mt-1 text-2xl font-bold text-cyan-300">
                <AnimatedCounter value={100} />
              </p>
            </div>
            <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/[0.09] p-4">
              <p className="text-[11px] text-emerald-200">Participating (Opt-In)</p>
              <p className="mt-1 text-2xl font-bold text-emerald-300">
                <AnimatedCounter value={participatingCount} />
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#061022] p-4">
              <p className="text-[11px] text-slate-400">Not Participating</p>
              <p className="mt-1 text-2xl font-bold text-slate-300">
                <AnimatedCounter value={nonParticipatingCount} />
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-xl border border-white/[0.08] bg-[#061022] p-4">
              <p className="text-[11px] text-slate-400">Participation Rate</p>
              <p className="mt-1 text-2xl font-bold text-white">
                <AnimatedCounter value={participationRate} suffix="%" />
              </p>
            </div>
          </div>

          {/* Waffle Grid + Employee Profile Inspector */}
          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-3 w-3 rounded-xs bg-emerald-400" />
                    Voluntary Participating ({participatingCount})
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-3 w-3 rounded-xs bg-slate-600/75" />
                    Voluntary Not Participating ({nonParticipatingCount})
                  </span>
                </div>
                <span className="text-slate-400">Click any tile to inspect</span>
              </div>

              <div
                key={waveKey}
                className="grid grid-cols-10 gap-1.5 sm:gap-2 rounded-xl border border-white/[0.08] bg-[#050D1E] p-3.5 sm:p-4"
              >
                {employees.map((emp, idx) => {
                  const isSelected = emp.id === selectedTileId;
                  return (
                    <motion.button
                      key={emp.id}
                      type="button"
                      initial={{ opacity: 0.25, scale: 0.78 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.28,
                        delay: (idx % 10) * 0.02 + Math.floor(idx / 10) * 0.03,
                      }}
                      onClick={() => setSelectedTileId(emp.id)}
                      aria-label={`Employee ${emp.name}, ${emp.role}, ${
                        emp.participating ? 'Participating' : 'Not Participating'
                      }`}
                      className={`group relative aspect-square rounded-md border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 flex items-center justify-center ${
                        emp.participating
                          ? 'border-emerald-300/60 bg-emerald-500/80 hover:bg-emerald-400 text-[#04120d]'
                          : 'border-slate-600/50 bg-slate-700/55 hover:bg-slate-600/70 text-slate-200'
                      } ${isSelected ? 'ring-2 ring-white scale-110 z-10' : ''}`}
                    >
                      <Users className="h-3.5 w-3.5 opacity-85" />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Selected Employee Profile Panel */}
            <div className="lg:col-span-5 rounded-xl border border-white/[0.09] bg-[#0B1B36]/85 p-6">
              <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <p className="text-xs text-slate-400">Illustrative Employee Profile · Tile #{selectedEmployee.id}</p>
                  <h4 className="mt-1 text-xl font-bold text-white">{selectedEmployee.name}</h4>
                  <p className="mt-0.5 text-sm text-cyan-200">{selectedEmployee.role}</p>
                </div>
                <span
                  className={`text-xs font-bold ${
                    selectedEmployee.participating ? 'text-emerald-300' : 'text-slate-300'
                  }`}
                >
                  {selectedEmployee.participating ? 'Opted In' : 'Not Participating'}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-slate-400">Department</dt>
                  <dd className="mt-1 font-bold text-slate-100">{selectedEmployee.department}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-400">School Tenure</dt>
                  <dd className="mt-1 font-bold text-slate-100">{selectedEmployee.tenureYears} years</dd>
                </div>
              </dl>

              <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#061022] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                  {selectedEmployee.participating ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Info className="h-4 w-4 text-slate-400" />
                  )}
                  Participation Status
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {selectedEmployee.choiceNote}
                </p>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                Illustrative cohort model: actual participation rates vary by school size, trust endorsement, existing cover, and feasibility screening.
              </p>
            </div>
          </div>
        </div>

        {/* ACT 3: GURUSHIELD COMMERCIAL & FUNDING CLARITY */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.09] bg-[#08152B]/85 p-6">
            <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
              <Building2 className="h-4 w-4" />
              01 · Employer-Funded Benefits (Optional)
            </div>
            <h4 className="mt-2.5 text-lg font-bold text-white">
              What the School Enables — Without Forced Purchase
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Schools act as trusted <strong className="text-white">distribution & welfare enablers</strong>: hosting awareness sessions, sharing opt-in scheduling links, and optionally offering employer-funded base group health cover where institutional budgets exist. GuruShield <strong className="text-white">never assumes</strong> an employer automatically buys insurance for every employee.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.06] p-6">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
              <Users className="h-4 w-4" />
              02 · Voluntary Teacher Purchases
            </div>
            <h4 className="mt-2.5 text-lg font-bold text-white">
              Individual Retail Choice & Portability
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Teachers and staff retain <strong className="text-white">100% individual choice</strong>. Through structured Ditto consultations, feasible employees may voluntarily purchase personal health cover, super top-ups, or term insurance that stays with their family even if they switch schools.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.09] bg-[#08152B]/85 p-6">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-300">
              <Shield className="h-4 w-4" />
              03 · Programme & Advisory Economics
            </div>
            <h4 className="mt-2.5 text-lg font-bold text-white">
              Scalable Channel & Service Structure
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Ditto earns standard transparent insurance distribution/issue & renewal fees on completed voluntary policies, clearly separated from any compliant programme administration or partner enablement fees—creating a repeatable, warm-trust acquisition funnel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
