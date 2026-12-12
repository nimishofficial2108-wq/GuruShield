import { ExternalLink, Building2, ShieldCheck, FileSearch, Landmark } from 'lucide-react';

export default function RealWorldPrecedents() {
  return (
    <section
      id="precedents"
      className="relative border-t border-white/[0.08] bg-[#040814] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-cyan-300">
            Chapter 09 <span aria-hidden="true">·</span> Pillar Alignment: New Customers & Sustainable Growth
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            This model has real-world precedents.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Institutional employee welfare and group health protection already exist across India’s education sector. Below we separate <strong className="text-white">externally verified institutional disclosures</strong> from <strong className="text-white">potential distribution scale</strong>—with zero invented partnerships or fabricated premiums.
          </p>
        </div>

        {/* Two Primary Precedent Spotlights */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Example 1: Podar Education Network */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0B152C]/85 p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-blue-300">
                  <Building2 className="h-4 w-4" />
                  Precedent 01 · Potential Multi-Campus Distribution Partner
                </span>
                <span className="text-slate-400">Est. 1927</span>
              </div>

              <h3 className="mt-3 text-2xl font-bold text-white">
                Podar Education Network
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Managed under Anandilal Podar Trust · Pan-India Private School Network
              </p>

              {/* Verified Scale Strip */}
              <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-white/[0.07] bg-[#050B1A] p-4">
                <div>
                  <p className="text-[11px] text-slate-400">Owned + Partner</p>
                  <p className="mt-1 font-mono-data text-lg font-bold text-white">~300</p>
                  <p className="text-[10px] text-slate-400">~165 owned · ~135 partner</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Students</p>
                  <p className="mt-1 font-mono-data text-lg font-bold text-cyan-300">2.75L+</p>
                  <p className="text-[10px] text-slate-400">Annual enrolment</p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-400">Staff Workforce</p>
                  <p className="mt-1 font-mono-data text-lg font-bold text-emerald-300">7,600+</p>
                  <p className="text-[10px] text-slate-400">Teaching & admin</p>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
                <p>
                  <strong className="text-white">Why Podar Matters Strategically:</strong> Demonstrates the extraordinary B2B2C concentration available inside India’s organized private school trusts—over 7,600+ educators and administrative employees reachable through centralized institutional governance rather than 7,600 cold retail leads.
                </p>
                <p>
                  <strong className="text-white">Public Welfare Signals:</strong> Employee-reported listings and network materials note medical/health support, statutory PF/gratuity, and structured educator training programmes; however, formal group health insurer terms and annual premium expenditure are <strong className="text-white">not publicly disclosed</strong> in audited filings.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-4">
              <div className="rounded-lg border border-amber-400/25 bg-amber-500/[0.06] px-3.5 py-2.5 text-xs text-amber-200">
                <strong>Integrity Safeguard:</strong> Podar Education Network has <strong>not</strong> partnered with Ditto or implemented GuruShield. Presented strictly as a verified example of potential multi-campus distribution scale—not as proof of an existing public insurance contract.
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span>Source: Podar Education Network official disclosures (2024–25)</span>
                <a
                  href="https://www.podareducation.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-cyan-300 hover:text-cyan-200"
                >
                  podareducation.org
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </article>

          {/* Example 2: Verified Documented Educational Institution — IISc Bengaluru */}
          <article className="flex flex-col justify-between rounded-2xl border border-emerald-400/25 bg-[#0B152C]/85 p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  Precedent 02 · Documented Institutional Health Cover + Voluntary Top-Up
                </span>
                <span className="text-slate-400">Public Circulars</span>
              </div>

              <h3 className="mt-3 text-2xl font-bold text-white">
                Indian Institute of Science (IISc), Bengaluru
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Publicly Documented Group Health Insurance & Voluntary Employee Top-Up Architecture
              </p>

              {/* Structured Fact Grid */}
              <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-white/[0.07] bg-[#050B1A] p-4 sm:grid-cols-2 text-xs">
                <div>
                  <dt className="text-slate-400">Publicly Documented Insurers</dt>
                  <dd className="mt-1 font-semibold text-white">
                    The New India Assurance Co. Ltd. (regular staff & pensioners) · National Insurance Co. Ltd. (project staff & students)
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Base Sum Insured + Voluntary Top-Up</dt>
                  <dd className="mt-1 font-semibold text-emerald-300">
                    ₹5,00,000 family floater + ₹5,00,000 critical ailment buffer; employee-funded top-ups up to ₹25,00,000
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Project Staff / Student Tier</dt>
                  <dd className="mt-1 font-semibold text-cyan-200">
                    ₹3,00,000 base health cover + ₹3,00,000 personal accident cover
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Covered Headcount & Annual Expenditure</dt>
                  <dd className="mt-1 text-amber-200">
                    Not publicly disaggregated in standalone circulars (explicitly undisclosed — never estimated or fabricated)
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                <strong className="text-white">Why This Precedent Validates GuruShield:</strong> Proves the exact two-layer architecture inside Indian educational institutions—an employer-administered base group health policy paired with <strong className="text-white">voluntary employee-funded top-ups</strong> for families seeking deeper protection.
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-4">
              {/* Primary-Source Military Education Society Due Diligence Note */}
              <div className="rounded-lg border border-white/10 bg-[#050B1A] px-3.5 py-2.5 text-xs leading-relaxed text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-300">
                  <FileSearch className="h-3.5 w-3.5" />
                  Due Diligence Note on Military Education Societies:
                </span>{' '}
                We also reviewed public filings for military-affiliated education trusts (e.g., Central Hindu Military Education Society, Nashik via <em>bhonsala.in</em>, and Army Welfare Education Society). While audited institutional establishment accounts are published, specific employee group mediclaim sums insured, insurers, and per-employee annual premiums are kept in internal HR contracts rather than consolidated public reports—so we exclude unverified figures.
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span>Source: IISc Bengaluru CHSS & Group Health Insurance Circulars (2023–2025)</span>
                <a
                  href="https://iisc.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-cyan-300 hover:text-cyan-200"
                >
                  iisc.ac.in
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Broader Regulatory & Industry Evidence */}
        <div className="mt-8 rounded-2xl border border-white/[0.09] bg-[#081226] p-6 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
            <Landmark className="h-4 w-4" />
            Broader Regulatory & Industry Evidence (Cited)
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-white/[0.07] bg-[#050B1A] p-5">
              <h4 className="text-sm font-bold text-white">
                IRDAI Group Health Insurance Framework
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Under IRDAI group insurance guidelines, formal schools and educational trusts qualify as master policyholders for Group Mediclaim (GMC)—enabling Day-1 Pre-Existing Disease (PED) waivers, maternity riders, and ₹2L–₹10L family floaters across progressive private schools.
              </p>
              <p className="mt-3 text-[11px] text-slate-500">
                Sources: IRDAI Group Health Regulations · ICICI Lombard / Ditto Policy Guides (2024–25)
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.07] bg-[#050B1A] p-5">
              <h4 className="text-sm font-bold text-white">
                Dedicated Educator Products (National Teacher Suraksha)
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Public-sector general insurer National Insurance Company Ltd. has specifically structured the <em>National Teacher Suraksha Policy</em> combining 24×7 Personal Accident, Critical Illness riders, and teacher professional liability—demonstrating insurer appetite for educator cohorts.
              </p>
              <p className="mt-3 text-[11px] text-slate-500">
                Source: National Insurance Company Ltd. (nic.co.in, Product Disclosure)
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.07] bg-[#050B1A] p-5">
              <h4 className="text-sm font-bold text-white">
                The Employer-to-Retail Portability Gap
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Even where progressive schools offer employer-funded group cover, institutional policies terminate when an educator switches schools or retires—creating a legitimate, non-pushy advisory reason for teachers to evaluate portable voluntary retail health or super top-up protection.
              </p>
              <p className="mt-3 text-[11px] text-slate-500">
                Source: Ditto Insurance Advisory Documentation (joinditto.in, 2024–25)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
