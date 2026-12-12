export type PillarId = 'existing' | 'new' | 'sustainable';

export interface StrategicPillar {
  id: PillarId;
  label: string;
  shortLabel: string;
  accentHex: string;
  textClass: string;
  borderClass: string;
  glowClass: string;
  bgSubtleClass: string;
  summary: string;
  primarySectionId: string;
}

export const STRATEGIC_PILLARS: StrategicPillar[] = [
  {
    id: 'existing',
    label: 'EXISTING CUSTOMERS',
    shortLabel: 'Existing',
    accentHex: '#22D3EE',
    textClass: 'text-cyan-300',
    borderClass: 'border-cyan-400/50',
    glowClass: 'shadow-[0_0_24px_rgba(34,211,238,0.28)]',
    bgSubtleClass: 'bg-cyan-500/12',
    summary:
      'Unlocking consent-first protection reviews as existing policyholders hit life, income, and family transitions.',
    primarySectionId: 'dark-matter',
  },
  {
    id: 'new',
    label: 'NEW CUSTOMERS',
    shortLabel: 'New',
    accentHex: '#3B82F6',
    textClass: 'text-blue-300',
    borderClass: 'border-blue-400/50',
    glowClass: 'shadow-[0_0_24px_rgba(59,130,246,0.28)]',
    bgSubtleClass: 'bg-blue-500/12',
    summary:
      'Building trusted institutional and community acquisition wedges via GuruShield schools, FinEdTech, and nano-influencers.',
    primarySectionId: 'gurushield',
  },
  {
    id: 'sustainable',
    label: 'SUSTAINABLE GROWTH',
    shortLabel: 'Sustainable',
    accentHex: '#10B981',
    textClass: 'text-emerald-300',
    borderClass: 'border-emerald-400/50',
    glowClass: 'shadow-[0_0_24px_rgba(16,185,129,0.28)]',
    bgSubtleClass: 'bg-emerald-500/12',
    summary:
      'Enforcing suitability discipline, capital-efficient unit economics, Monte Carlo risk gates, and recurring renewal compounding.',
    primarySectionId: 'monte-carlo',
  },
];

export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  pillars: PillarId[];
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'opening',
    number: '00',
    title: 'Namaste & Strategic Mandate',
    shortTitle: 'Opening',
    pillars: ['existing', 'new', 'sustainable'],
  },
  {
    id: 'matrix',
    number: '01',
    title: 'Eligibility × Feasibility Matrix',
    shortTitle: 'Matrix',
    pillars: ['sustainable', 'new'],
  },
  {
    id: 'gurushield',
    number: '02',
    title: 'GuruShield School Ecosystem',
    shortTitle: 'GuruShield',
    pillars: ['new', 'sustainable'],
  },
  {
    id: 'finedtech',
    number: '03',
    title: 'FinEdTech 3D Intersection',
    shortTitle: 'FinEdTech',
    pillars: ['new', 'sustainable'],
  },
  {
    id: 'nano-network',
    number: '04',
    title: 'Nano-Influencers & UGC Engine',
    shortTitle: 'Nano & UGC',
    pillars: ['new'],
  },
  {
    id: 'dark-matter',
    number: '05',
    title: 'Protection Dark Matter',
    shortTitle: 'Dark Matter',
    pillars: ['existing', 'sustainable'],
  },
  {
    id: 'unit-economics',
    number: '06',
    title: 'Unit Economics & Value Bridge',
    shortTitle: 'Economics',
    pillars: ['sustainable'],
  },
  {
    id: 'monte-carlo',
    number: '07',
    title: 'Monte Carlo Risk & Decision Engine',
    shortTitle: 'Monte Carlo',
    pillars: ['sustainable'],
  },
  {
    id: 'market-validation',
    number: '08',
    title: 'India Private Unaided Market',
    shortTitle: 'Market Size',
    pillars: ['new', 'sustainable'],
  },
  {
    id: 'precedents',
    number: '09',
    title: 'Real-World Institutional Precedents',
    shortTitle: 'Precedents',
    pillars: ['new', 'sustainable'],
  },
  {
    id: 'time-money',
    number: '10',
    title: 'Saving Time & Money',
    shortTitle: 'Two Currencies',
    pillars: ['existing', 'new', 'sustainable'],
  },
  {
    id: 'closing',
    number: '11',
    title: 'Strategic Convergence',
    shortTitle: 'Convergence',
    pillars: ['existing', 'new', 'sustainable'],
  },
];

/* -------------------------------------------------------------------------- */
/* CHAPTER 01: ELIGIBILITY x FEASIBILITY MATRIX                               */
/* -------------------------------------------------------------------------- */
export interface MatrixQuadrant {
  id: 'green' | 'amber' | 'grey' | 'red';
  title: string;
  eligibilityLabel: 'Eligible' | 'Not Eligible';
  feasibilityLabel: 'Feasible' | 'Not Feasible' | 'Potentially Feasible';
  decision: 'PROCEED' | 'WAIT / DEFER' | 'NURTURE / EDUCATE' | 'EXCLUDE';
  accentHex: string;
  surfaceClass: string;
  borderClass: string;
  textClass: string;
  meaning: string;
  advisorAction: string;
  customerOutcome: string;
  riskIfIgnored: string;
}

export const MATRIX_QUADRANTS: MatrixQuadrant[] = [
  {
    id: 'amber',
    title: 'Eligible, But Not Feasible',
    eligibilityLabel: 'Eligible',
    feasibilityLabel: 'Not Feasible',
    decision: 'WAIT / DEFER',
    accentHex: '#F59E0B',
    surfaceClass: 'bg-amber-500/[0.08] hover:bg-amber-500/[0.14]',
    borderClass: 'border-amber-400/35',
    textClass: 'text-amber-300',
    meaning:
      'Passes soft underwriting or employment criteria, yet the premium strains household cash flow, existing cover overlaps, or timing is impractical.',
    advisorAction:
      'Do NOT push for immediate conversion. Document protection awareness, avoid mis-selling pressure, and schedule an optional future check-in.',
    customerOutcome:
      'Wait or defer until income stability, budgeting capacity, or genuine coverage need aligns.',
    riskIfIgnored:
      'High Year-1 lapse rate, advisor time burn, reputational erosion at the partner school, and destructive CAC payback.',
  },
  {
    id: 'green',
    title: 'Eligible & Feasible',
    eligibilityLabel: 'Eligible',
    feasibilityLabel: 'Feasible',
    decision: 'PROCEED',
    accentHex: '#10B981',
    surfaceClass: 'bg-emerald-500/[0.10] hover:bg-emerald-500/[0.16]',
    borderClass: 'border-emerald-400/45',
    textClass: 'text-emerald-300',
    meaning:
      'Meets underwriting criteria AND has clear affordability, practical access, documented protection need, and genuine willingness to review cover.',
    advisorAction:
      'Prioritise structured Ditto consultation: compare transparent policy options, verify exclusions, and issue right-sized coverage.',
    customerOutcome:
      'Proceed smoothly into guided advisory, policy issuance, and high-persistency annual renewals.',
    riskIfIgnored:
      'Missed high-LTV cohorts with durable multi-year renewal economics.',
  },
  {
    id: 'red',
    title: 'Neither Eligible Nor Feasible',
    eligibilityLabel: 'Not Eligible',
    feasibilityLabel: 'Not Feasible',
    decision: 'EXCLUDE',
    accentHex: '#F43F5E',
    surfaceClass: 'bg-rose-500/[0.07] hover:bg-rose-500/[0.13]',
    borderClass: 'border-rose-400/30',
    textClass: 'text-rose-300',
    meaning:
      'Outside current underwriting / age / medical guidelines and unable to sustain commercial retail premiums practically.',
    advisorAction:
      'Politely exclude from the commercial product funnel immediately; signpost public or statutory welfare schemes where relevant.',
    customerOutcome:
      'Excluded from current commercial offering with zero wasted consultation friction.',
    riskIfIgnored:
      'Severe decline ratios, advisor utilisation drag, and negative emotional experience for families.',
  },
  {
    id: 'grey',
    title: 'Not Eligible, Potentially Feasible',
    eligibilityLabel: 'Not Eligible',
    feasibilityLabel: 'Potentially Feasible',
    decision: 'NURTURE / EDUCATE',
    accentHex: '#94A3B8',
    surfaceClass: 'bg-slate-400/[0.07] hover:bg-slate-400/[0.13]',
    borderClass: 'border-slate-400/30',
    textClass: 'text-slate-300',
    meaning:
      'Financially capable and protection-aware, but faces temporary underwriting restrictions, waiting periods, or non-standard documentation gaps.',
    advisorAction:
      'Offer FinEdTech literacy resources, map alternate rider or family-member pathways, and revisit once eligibility conditions clear.',
    customerOutcome:
      'Wait for eligibility resolution or explore alternative compliant protection structures.',
    riskIfIgnored:
      'Wasted underwriting cycles today and lost trust when the customer later becomes eligible.',
  },
];

export interface MatrixPersona {
  id: string;
  name: string;
  role: string;
  initials: string;
  quadrant: 'green' | 'amber' | 'grey' | 'red';
  startX: number; // % in matrix container
  startY: number;
  endX: number;
  endY: number;
  note: string;
}

export const MATRIX_PERSONAS: MatrixPersona[] = [
  {
    id: 'p1',
    name: 'Ananya Deshmukh',
    role: 'Senior Science Teacher · Age 34',
    initials: 'AD',
    quadrant: 'green',
    startX: 28,
    startY: 36,
    endX: 76,
    endY: 22,
    note: 'Dual-income household, two children, clear affordability for ₹10L family floater review.',
  },
  {
    id: 'p2',
    name: 'Rohan Kulkarni',
    role: 'Junior Lab Assistant · Age 25',
    initials: 'RK',
    quadrant: 'amber',
    startX: 46,
    startY: 28,
    endX: 24,
    endY: 24,
    note: 'Soft-eligible by age & health, but servicing an education loan; pushing retail term cover risks lapse.',
  },
  {
    id: 'p3',
    name: 'Meenakshi Iyer',
    role: 'Vice Principal · Age 52',
    initials: 'MI',
    quadrant: 'grey',
    startX: 54,
    startY: 66,
    endX: 74,
    endY: 74,
    note: 'Strong savings capacity, but recent cardiac procedure requires specific underwriting review before standard cover.',
  },
  {
    id: 'p4',
    name: 'Suresh Verma',
    role: 'Temporary Contract Staff · Age 63',
    initials: 'SV',
    quadrant: 'red',
    startX: 40,
    startY: 72,
    endX: 23,
    endY: 77,
    note: 'Outside standard term entry age and cash-constrained; excluded from commercial pitch and guided to state cover.',
  },
  {
    id: 'p5',
    name: 'Priya Nair',
    role: 'Primary Coordinator · Age 39',
    initials: 'PN',
    quadrant: 'green',
    startX: 48,
    startY: 42,
    endX: 68,
    endY: 34,
    note: 'Covered under modest school group mediclaim; feasible candidate for voluntary retail top-up & term review.',
  },
];

/* -------------------------------------------------------------------------- */
/* CHAPTER 07: MONTE CARLO CASE-PROVIDED REFERENCE DATA                       */
/* -------------------------------------------------------------------------- */
export const MONTE_CARLO_REFERENCE = {
  simulations: 20000,
  uncertainInputs: 17,
  prob1000Policies: 51.4,
  prob1500Policies: 0.0,
  medianMonthlyPolicies: 1004,
  p5MonthlyPolicies: 804,
  p95MonthlyPolicies: 1200,
  medianPortfolioLtvCac: 1.39,
  p5LtvCac: 1.19,
  p95LtvCac: 1.60,
  medianSetupAdjustedLtvCac: 1.04,
  monthSixMedianGrowth: 1004,
  decisionRules: {
    minLtvCac: 1.5,
    maxPaybackMonths: 15,
    minUtilisationPct: 85,
  },
};

export interface SensitivityDriver {
  label: string;
  correlation: number;
  direction: 'positive' | 'negative';
  interpretation: string;
}

export const MONTE_CARLO_SENSITIVITY: SensitivityDriver[] = [
  {
    label: 'GuruShield conversion',
    correlation: 0.63,
    direction: 'positive',
    interpretation: 'Strongest positive lever — school-level consultation-to-policy conversion drives return more than any other input.',
  },
  {
    label: 'Advisor cost per call',
    correlation: -0.62,
    direction: 'negative',
    interpretation: 'Nearly equal and opposite force — unscheduled or low-feasibility calls destroy unit contribution.',
  },
  {
    label: 'Bucket conversion',
    correlation: 0.28,
    direction: 'positive',
    interpretation: 'Conversion efficiency across supporting acquisition buckets reinforces monthly policy throughput.',
  },
  {
    label: 'Existing customer conversion',
    correlation: 0.21,
    direction: 'positive',
    interpretation: 'Consent-led Protection Dark Matter reviews lift portfolio return at lower marginal CAC.',
  },
  {
    label: 'GuruShield cost per call',
    correlation: -0.19,
    direction: 'negative',
    interpretation: 'Dedicated channel call costs must stay disciplined via consolidated school scheduling.',
  },
  {
    label: 'Partner revenue share',
    correlation: -0.17,
    direction: 'negative',
    interpretation: 'Excessive school/partner revenue sharing compresses net contribution and pushes payback beyond 15 months.',
  },
];

/* -------------------------------------------------------------------------- */
/* CHAPTER 08: UDISE+ VERIFIED MARKET VALIDATION DATA                         */
/* -------------------------------------------------------------------------- */
export interface ManagementSegment {
  category: string;
  schools2023_24: number;
  shareOfSchoolsPct: number;
  teacherShare2024_25Pct: number;
  color: string;
  description: string;
}

export const UDISE_NATIONAL_SUMMARY = {
  reportYearSchools: 'UDISE+ 2023–24 (Ref. 31 March 2024)',
  reportYearTeachers: 'UDISE+ 2023–24 & 2024–25 Releases',
  totalSchools2023_24: 1471891,
  governmentSchools2023_24: 1017660,
  privateUnaidedSchools2023_24: 331108,
  privateUnaidedSchools2024_25Est: 341689,
  governmentAidedSchools2023_24: 80313,
  otherSchools2023_24: 42810,
  totalTeachers2023_24: 9807600,
  privateUnaidedTeachers2023_24: 3730047,
  totalTeachers2024_25: 10122420,
  privateUnaidedTeacherShare2024_25: 39.1,
  sourceCitation:
    'Ministry of Education, Government of India — UDISE+ 2023–24 & UDISE+ 2024–25 Press Information Bureau (PIB) Releases (2024–2025).',
};

export const UDISE_MANAGEMENT_BREAKDOWN: ManagementSegment[] = [
  {
    category: 'Private Unaided Recognized',
    schools2023_24: 331108,
    shareOfSchoolsPct: 22.5,
    teacherShare2024_25Pct: 39.1,
    color: '#10B981',
    description:
      'GuruShield target universe: independent private schools operating without government salary grants, employing 37.30 lakh teachers in 2023–24 (~39.1% of India’s 1.01 Cr teaching workforce in 2024–25).',
  },
  {
    category: 'Government Schools',
    schools2023_24: 1017660,
    shareOfSchoolsPct: 69.1,
    teacherShare2024_25Pct: 50.9,
    color: '#3B82F6',
    description:
      'State & central government schools (e.g., KVS, NVS, state board public schools), typically governed by statutory medical attendance or state/CGHS healthcare rules.',
  },
  {
    category: 'Government Aided Schools',
    schools2023_24: 80313,
    shareOfSchoolsPct: 5.5,
    teacherShare2024_25Pct: 7.5,
    color: '#64748B',
    description:
      'Privately managed trusts receiving government grant-in-aid for staff salaries and statutory benefit structures. Strictly separated from Private Unaided.',
  },
  {
    category: 'Others (Madrasas & Other Managements)',
    schools2023_24: 42810,
    shareOfSchoolsPct: 2.9,
    teacherShare2024_25Pct: 2.5,
    color: '#334155',
    description:
      'Recognized madrasas and other specialized management codes outside the primary three categories.',
  },
];

export interface IndiaStateProfile {
  id: string;
  name: string;
  shortCode: string;
  tier: 'Tier-1 Priority' | 'High-Density Urban' | 'Emerging Corridor';
  totalNetworkContext: string;
  privateUnaidedEvidence: string;
  keyStructuralInsight: string;
  sourceNote: string;
  // Approximate coordinates on our stylized 520x580 India SVG canvas
  cx: number;
  cy: number;
  radius: number;
}

export const INDIA_STATE_PROFILES: IndiaStateProfile[] = [
  {
    id: 'UP',
    name: 'Uttar Pradesh',
    shortCode: 'UP',
    tier: 'Tier-1 Priority',
    totalNetworkContext: '~2.6 lakh total schools (largest state network in India)',
    privateUnaidedEvidence:
      '8,291 standalone Primary (1–5), 2,470 Upper Primary (6–8), 3,949 Secondary (9–10), plus tens of thousands of multi-grade composite private unaided schools.',
    keyStructuralInsight:
      'Highest absolute footprint of private unaided institutions; requires school-size filtering to focus GuruShield pilots on multi-campus & 50+ staff urban clusters (NCR, Lucknow, Kanpur).',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 245,
    cy: 215,
    radius: 26,
  },
  {
    id: 'MH',
    name: 'Maharashtra',
    shortCode: 'MH',
    tier: 'Tier-1 Priority',
    totalNetworkContext: '~1.1 lakh total schools across urban and semi-urban districts',
    privateUnaidedEvidence:
      '24,173 standalone Primary (1–5), 6,612 Upper Primary (6–8), 843 Secondary (9–10), and 4,475 Higher Secondary (11–12) private unaided schools.',
    keyStructuralInsight:
      'High enrolment density per campus and strong concentration of multi-school trusts in Mumbai, Pune, Thane, and Nagpur — ideal flagship launch geography.',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 162,
    cy: 345,
    radius: 25,
  },
  {
    id: 'KA',
    name: 'Karnataka',
    shortCode: 'KA',
    tier: 'High-Density Urban',
    totalNetworkContext: '~76,000 total schools statewide',
    privateUnaidedEvidence:
      '7,013 standalone Primary (1–5) plus strong composite private unaided structures: 2,441 (Classes 1–8) and 3,366 (Classes 1–10) campuses.',
    keyStructuralInsight:
      'Deep English-medium private unaided density across Bengaluru and Mysuru with strong digital literacy and proximity to Ditto’s advisory hub.',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 175,
    cy: 432,
    radius: 21,
  },
  {
    id: 'TN',
    name: 'Tamil Nadu',
    shortCode: 'TN',
    tier: 'High-Density Urban',
    totalNetworkContext: '~58,000 total schools statewide',
    privateUnaidedEvidence:
      '8,314 standalone Primary (1–5), 4,797 combined Primary-cum-Upper-Primary, and 1,142 Secondary (9–10) private unaided institutions.',
    keyStructuralInsight:
      'Structured private matriculation & CBSE chains across Chennai, Coimbatore, and Madurai with high staff-per-campus ratios and mature administrative MIS.',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 215,
    cy: 478,
    radius: 20,
  },
  {
    id: 'RJ',
    name: 'Rajasthan',
    shortCode: 'RJ',
    tier: 'Tier-1 Priority',
    totalNetworkContext: '~1.1 lakh total schools statewide',
    privateUnaidedEvidence:
      'Extensive budget-private and institutional unaided school networks reported primarily across composite multi-grade management blocks.',
    keyStructuralInsight:
      'Strong private unaided share in Jaipur, Kota, Jodhpur, and Udaipur; clustering around organized school associations reduces onboarding CAC.',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 140,
    cy: 222,
    radius: 22,
  },
  {
    id: 'GJ',
    name: 'Gujarat',
    shortCode: 'GJ',
    tier: 'High-Density Urban',
    totalNetworkContext: 'High urban private unaided penetration across Ahmedabad, Surat, Vadodara',
    privateUnaidedEvidence:
      '5,535 standalone Primary (1–5) and 3,133 composite Classes 1–10 private unaided schools.',
    keyStructuralInsight:
      'Large composite K–10 private campuses enable single-trust outreach covering 40–150+ teaching and non-teaching staff per partnership.',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 105,
    cy: 288,
    radius: 19,
  },
  {
    id: 'TG',
    name: 'Telangana',
    shortCode: 'TG',
    tier: 'High-Density Urban',
    totalNetworkContext: 'Rapidly expanding private urban school belt centered on Hyderabad',
    privateUnaidedEvidence:
      '662 standalone Primary (1–5), 269 Primary-cum-Upper-Primary, and 196 Classes 1–10 composite private unaided schools (among broader composite brackets).',
    keyStructuralInsight:
      'High concentration of multi-branch private school groups in Greater Hyderabad enables low-friction B2B2C campus sessions.',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 225,
    cy: 382,
    radius: 17,
  },
  {
    id: 'AP',
    name: 'Andhra Pradesh',
    shortCode: 'AP',
    tier: 'Emerging Corridor',
    totalNetworkContext: 'Large composite private unaided footprint in Visakhapatnam, Vijayawada, Tirupati',
    privateUnaidedEvidence:
      '991 standalone Primary (1–5), 529 Primary-cum-Upper-Primary, and 282 Classes 1–10 private unaided schools.',
    keyStructuralInsight:
      'Organized residential and day-scholar school chains offer repeatable cohort enrollment windows during annual academic onboarding.',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 238,
    cy: 422,
    radius: 17,
  },
  {
    id: 'MP',
    name: 'Madhya Pradesh',
    shortCode: 'MP',
    tier: 'Emerging Corridor',
    totalNetworkContext: 'Expanding urban private schools in Indore, Bhopal, Jabalpur, Gwalior',
    privateUnaidedEvidence:
      '581 standalone Primary, 78 Secondary, and 68 Higher Secondary standalone private unaided schools alongside composite K–12 institutions.',
    keyStructuralInsight:
      'Secondary launch corridor best accessed after validating metropolitan unit economics in Maharashtra, Karnataka, and NCR.',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 205,
    cy: 286,
    radius: 18,
  },
  {
    id: 'BR',
    name: 'Bihar',
    shortCode: 'BR',
    tier: 'Emerging Corridor',
    totalNetworkContext: 'Growing private urban schools concentrated in Patna and regional centers',
    privateUnaidedEvidence:
      '723 standalone Primary (1–5) plus composite recognized private unaided campuses.',
    keyStructuralInsight:
      'Lower average school staff density makes selective urban CBSE-affiliated schools more feasible than broad statewide outreach.',
    sourceNote: 'UDISE+ 2023–24, Ministry of Education',
    cx: 318,
    cy: 238,
    radius: 16,
  },
];

/* -------------------------------------------------------------------------- */
/* CHAPTER 06: DEFAULT EDITABLE UNIT ECONOMICS ASSUMPTIONS                    */
/* Calibrated so 3-Year Portfolio LTV/CAC = 1.39x & Setup-Adj = 1.04x         */
/* Explicitly labeled as Illustrative Assumptions wherever deck inputs aren't */
/* uploaded directly.                                                         */
/* -------------------------------------------------------------------------- */
export interface UnitEconomicsInputs {
  directCac: number; // ₹ direct marketing/acquisition cost per issued policy
  acquisitionInvestment: number; // ₹ school outreach & activation investment per issued policy
  distributionExpenditure: number; // ₹ partner enablement / ops overhead per issued policy
  advisorCost: number; // ₹ blended advisor consultation cost per issued policy
  netIssueFee: number; // ₹ Year-1 net commission / issue fee per policy
  netRenewalFee: number; // ₹ annual net renewal fee per policy (Years 2 & 3)
  renewalRatePct: number; // % annual renewal persistency
  partnerRevenueSharePct: number; // % of net fees shared with school/programme partner
  setupCostPerPolicy: number; // ₹ amortized Year-1 setup & tech cost per policy
}

export const DEFAULT_UNIT_ECONOMICS: UnitEconomicsInputs = {
  directCac: 2400,
  acquisitionInvestment: 1150,
  distributionExpenditure: 650,
  advisorCost: 1950,
  netIssueFee: 5600,
  netRenewalFee: 2150,
  renewalRatePct: 84,
  partnerRevenueSharePct: 12,
  setupCostPerPolicy: 2070,
};
