import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldCheck, ScanLine, Lock, ChevronDown, ChevronUp } from 'lucide-react';

type PipelineStage = 1 | 2 | 3;

interface LifeEventTrigger {
  id: string;
  label: string;
  clusterIndex: number;
  reviewPrompt: string;
  nonAssumptionRule: string;
}

const LIFE_EVENTS: LifeEventTrigger[] = [
  {
    id: 'marriage',
    label: 'Marriage',
    clusterIndex: 0,
    reviewPrompt: 'Individual health or term policy may warrant spouse addition or nominee update.',
    nonAssumptionRule: 'Triggers an optional check-in; spouse may already hold independent cover.',
  },
  {
    id: 'childbirth',
    label: 'Childbirth',
    clusterIndex: 1,
    reviewPrompt: 'New dependent creates an opportunity to review family floater sum insured and term duration.',
    nonAssumptionRule: 'Advisor verifies household budget and feasibility before suggesting top-ups.',
  },
  {
    id: 'salary',
    label: 'Salary Changes',
    clusterIndex: 2,
    reviewPrompt: 'Income step-up may shift protection adequacy and make previously deferred plans feasible.',
    nonAssumptionRule: 'Never assumes higher salary automatically requires buying a larger policy.',
  },
  {
    id: 'liabilities',
    label: 'New Financial Responsibilities',
    clusterIndex: 3,
    reviewPrompt: 'Home loan, parent care, or education commitments may change term protection requirements.',
    nonAssumptionRule: 'Assessed collaboratively with customer consent—never flagged automatically as underinsured.',
  },
  {
    id: 'health-shift',
    label: 'Changing Health Coverage',
    clusterIndex: 4,
    reviewPrompt: 'Employer group mediclaim changes or job transitions highlight retail portability needs.',
    nonAssumptionRule: 'Evaluates overlap with existing corporate/school benefits to avoid duplicate spend.',
  },
  {
    id: 'career',
    label: 'Career Transitions',
    clusterIndex: 5,
    reviewPrompt: 'Moving between institutions, leadership roles, or independent work alters benefit continuity.',
    nonAssumptionRule: 'Only proceeds if customer opts in and advisor confirms suitability & affordability.',
  },
];

const FUNNEL_DISTINCTION = [
  {
    step: '01',
    label: 'Existing Customers',
    desc: 'Entire consented Ditto policyholder base.',
    tone: 'text-slate-200',
  },
  {
    step: '02',
    label: 'Potential Opportunities',
    desc: 'Cohort showing life-stage or policy-age review signals.',
    tone: 'text-cyan-300',
  },
  {
    step: '03',
    label: 'Eligible Customers',
    desc: 'Pass underwriting & product guidelines for a review.',
    tone: 'text-blue-300',
  },
  {
    step: '04',
    label: 'Feasible Recommendations',
    desc: 'Advisor-verified affordable, non-duplicative need.',
    tone: 'text-emerald-300',
  },
  {
    step: '05',
    label: 'Actual Conversions',
    desc: 'Customers who voluntarily choose to upgrade or add cover.',
    tone: 'text-white',
  },
];

// Reusable math objects (zero GC in loop)
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function DarkMatterScene3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<PipelineStage>(2);
  const [consentVerified, setConsentVerified] = useState<boolean>(true);
  const [selectedEventId, setSelectedEventId] = useState<string>('childbirth');
  const [dockOpen, setDockOpen] = useState<boolean>(true);

  const stateRef = useRef({ stage, consentVerified, selectedCluster: 1 });
  const selectedEvent =
    LIFE_EVENTS.find((e) => e.id === selectedEventId) ?? LIFE_EVENTS[0];
  stateRef.current = {
    stage,
    consentVerified,
    selectedCluster: selectedEvent.clusterIndex,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || 720, container.clientHeight || 440);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020612, 0.055);

    const camera = new THREE.PerspectiveCamera(
      48,
      (container.clientWidth || 720) / (container.clientHeight || 440),
      0.1,
      100
    );
    camera.position.set(0, 3.8, 10.5);
    camera.lookAt(0, 0, 0);

    const hemi = new THREE.HemisphereLight(0x67e8f9, 0x040814, 0.8);
    scene.add(hemi);

    // 320 Existing Customer Star Nodes via InstancedMesh
    const COUNT = 320;
    const starGeo = new THREE.SphereGeometry(0.085, 10, 10);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const instancedStars = new THREE.InstancedMesh(starGeo, starMat, COUNT);
    instancedStars.frustumCulled = false;

    interface StarMeta {
      x: number;
      y: number;
      z: number;
      angle: number;
      radius: number;
      cluster: number;
      hasSignal: boolean;
      isFeasible: boolean;
      baseScale: number;
    }

    const stars: StarMeta[] = [];
    for (let i = 0; i < COUNT; i++) {
      // Deterministic spiral galaxy distribution
      const seed1 = ((i * 137.508) % 360) * (Math.PI / 180);
      const radius = 1.4 + Math.sqrt((i + 1) / COUNT) * 6.0;
      const y = (((i * 29) % 100) / 100 - 0.5) * 2.1;
      const x = Math.cos(seed1) * radius;
      const z = Math.sin(seed1) * radius;
      const cluster = i % 6;
      const hasSignal = i % 4 === 0; // ~25% show a potential review signal
      const isFeasible = hasSignal && i % 12 === 0; // ~8% advisor-verified feasible

      stars.push({
        x,
        y,
        z,
        angle: ((Math.atan2(z, x) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2),
        radius,
        cluster,
        hasSignal,
        isFeasible,
        baseScale: 0.7 + ((i * 17) % 10) * 0.06,
      });

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(stars[i].baseScale);
      _dummy.updateMatrix();
      instancedStars.setMatrixAt(i, _dummy.matrix);
      instancedStars.setColorAt(i, _color.setHex(0x334155));
    }
    instancedStars.instanceMatrix.needsUpdate = true;
    if (instancedStars.instanceColor) instancedStars.instanceColor.needsUpdate = true;
    scene.add(instancedStars);

    // Composite 3-part Volumetric Radar Scanner Assembly
    const scannerGroup = new THREE.Group();
    const outerRingGeo = new THREE.RingGeometry(7.25, 7.35, 96);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = -Math.PI / 2;
    scannerGroup.add(outerRing);

    const midRingGeo = new THREE.RingGeometry(4.2, 4.25, 72);
    const midRingMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    const midRing = new THREE.Mesh(midRingGeo, midRingMat);
    midRing.rotation.x = -Math.PI / 2;
    scannerGroup.add(midRing);

    // Sweeping radar wedge sector
    const wedgeGeo = new THREE.CircleGeometry(7.3, 40, 0, Math.PI * 0.24);
    const wedgeMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const wedgeMesh = new THREE.Mesh(wedgeGeo, wedgeMat);
    wedgeMesh.rotation.x = -Math.PI / 2;
    scannerGroup.add(wedgeMesh);

    scene.add(scannerGroup);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 8);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      if (isVisible) {
        const { stage: st, consentVerified: consented, selectedCluster } = stateRef.current;

        // Sweep angle advances smoothly when stage >= 2 and consent is active
        const sweepActive = consented && st >= 2;
        if (sweepActive) {
          wedgeMesh.rotation.z -= delta * 0.95;
        }
        wedgeMat.opacity = sweepActive ? 0.16 : 0.03;

        const sweepAngle =
          (((-wedgeMesh.rotation.z) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

        // Gently orbit camera for spatial depth
        camera.position.x = Math.sin(elapsed * 0.14) * 1.4;
        camera.lookAt(0, 0, 0);

        for (let i = 0; i < COUNT; i++) {
          const s = stars[i];
          let hex = 0x2b3b55; // dim hidden dark-matter customer
          let scale = s.baseScale;

          if (!consented || st === 1) {
            // Stage 1: Raw anonymized base, faint uniform points
            hex = s.cluster === selectedCluster ? 0x475569 : 0x26354d;
            scale = s.baseScale * 0.9;
          } else if (st === 2) {
            // Stage 2: Scanning reveals potential protection review signals
            const angleDiff = Math.abs(
              Math.atan2(Math.sin(s.angle - sweepAngle), Math.cos(s.angle - sweepAngle))
            );
            const scannedBoost = angleDiff < 0.55;
            if (s.hasSignal && s.cluster === selectedCluster) {
              hex = 0x22d3ee; // Electric Cyan spotlight for chosen life-event
              scale = s.baseScale * (scannedBoost ? 1.95 : 1.55);
            } else if (s.hasSignal) {
              hex = scannedBoost ? 0x67e8f9 : 0x3b82f6;
              scale = s.baseScale * (scannedBoost ? 1.5 : 1.15);
            } else {
              hex = 0x24334c;
              scale = s.baseScale * 0.8;
            }
          } else {
            // Stage 3: Advisor-led Suitability & Feasibility Filter
            if (s.isFeasible) {
              hex = s.cluster === selectedCluster ? 0x34d399 : 0x10b981; // Verified feasible
              scale = s.baseScale * (s.cluster === selectedCluster ? 2.1 : 1.65);
            } else if (s.hasSignal) {
              hex = 0x475569; // Filtered out / deferred until feasible
              scale = s.baseScale * 0.9;
            } else {
              hex = 0x1e293b;
              scale = s.baseScale * 0.72;
            }
          }

          _dummy.position.set(s.x, s.y + Math.sin(elapsed * 0.6 + i) * 0.04, s.z);
          _dummy.scale.setScalar(scale);
          _dummy.updateMatrix();
          instancedStars.setMatrixAt(i, _dummy.matrix);
          instancedStars.setColorAt(i, _color.setHex(hex));
        }

        instancedStars.instanceMatrix.needsUpdate = true;
        if (instancedStars.instanceColor) instancedStars.instanceColor.needsUpdate = true;

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      io.disconnect();
      window.removeEventListener('resize', handleResize);
      starGeo.dispose();
      starMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      midRingGeo.dispose();
      midRingMat.dispose();
      wedgeGeo.dispose();
      wedgeMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="dark-matter"
      className="relative border-t border-white/[0.08] bg-[#020612] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-cyan-300">
              Chapter 05 <span aria-hidden="true">·</span> Pillar Alignment: Existing Customers & Sustainable Growth
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Protection Dark Matter — Existing Customer Opportunity
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Beneath Ditto’s active policyholder base sits unseen protection drift. Life changes silently outgrow old policies—creating a high-trust, consent-first opportunity for timely protection reviews without assuming anyone is automatically underinsured.
            </p>
          </div>

          {/* Consent & Privacy Layer Toggle */}
          <button
            type="button"
            onClick={() => setConsentVerified((v) => !v)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors ${
              consentVerified
                ? 'border-emerald-400/45 bg-emerald-500/14 text-emerald-200'
                : 'border-amber-400/45 bg-amber-500/14 text-amber-200'
            }`}
          >
            {consentVerified ? (
              <>
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Consent & Privacy Layer: Verified Opt-In
              </>
            ) : (
              <>
                <Lock className="h-4 w-4 text-amber-400" />
                Consent Paused (Scan Blocked)
              </>
            )}
          </button>
        </div>

        {/* 3D Deep-Space Constellation Scanner Viewport */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#030816]">
          <div className="pointer-events-none absolute left-5 top-5 z-10 max-w-lg">
            <p className="text-xs font-semibold text-cyan-300">
              {!consentVerified
                ? 'Privacy Gate Locked — Zero Scanning Without Explicit Customer Consent'
                : stage === 1
                ? 'Stage 1 · Existing Customer Base (Unscanned Policyholder Field)'
                : stage === 2
                ? `Stage 2 · Radar Scan Highlighting Potential Review Signals (${selectedEvent.label})`
                : 'Stage 3 · Advisor-Led Suitability & Feasibility Assessment (Verified Emerald Cohort)'}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              320 illustrative customer nodes · Cyan = Potential Review Signal · Emerald = Advisor-Verified Feasible
            </p>
          </div>

          <div
            ref={mountRef}
            className="h-[420px] w-full sm:h-[470px]"
            aria-label="Three-dimensional space-inspired starfield visualizing existing customer protection review signals"
          />

          {/* Collapsible Bottom Control Dock (Zero backdrop-filter over WebGL) */}
          <div className="absolute bottom-4 left-1/2 z-10 w-[min(900px,92%)] -translate-x-1/2">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setDockOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/15 bg-[#081228]/96 px-3.5 py-1 text-[11px] font-medium text-slate-300 hover:text-white"
              >
                {dockOpen ? (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" />
                    Hide Scanner Controls
                  </>
                ) : (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" />
                    Show Scanner Controls
                  </>
                )}
              </button>
            </div>

            {dockOpen && (
              <div className="rounded-xl border border-white/15 bg-[#081228]/96 px-4 py-3.5 shadow-2xl">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: 1 as PipelineStage, label: '1. Existing Customer Data' },
                        { id: 2 as PipelineStage, label: '2. Potential Gap Identified' },
                        { id: 3 as PipelineStage, label: '3. Suitability & Feasibility' },
                      ]
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setStage(s.id)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                          stage === s.id
                            ? 'bg-cyan-400 text-[#040814]'
                            : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <ScanLine className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span>
                      {consentVerified
                        ? 'DPDP-aligned consent active'
                        : 'Enable consent to run review scan'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 6 Life-Event Protection Review Triggers */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-slate-400">
              Select a Life-Stage Trigger to Inspect Review Logic
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {LIFE_EVENTS.map((ev) => {
                const active = ev.id === selectedEventId;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => {
                      setSelectedEventId(ev.id);
                      if (stage === 1) setStage(2);
                    }}
                    className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'border-cyan-400/50 bg-cyan-500/15 text-white'
                        : 'border-white/[0.08] bg-[#091226] text-slate-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {ev.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-white/[0.09] bg-[#091226] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">{selectedEvent.label}</h3>
              <span className="text-xs text-cyan-300">Review Prompt</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
              {selectedEvent.reviewPrompt}
            </p>
            <p className="mt-3 border-t border-white/[0.07] pt-3 text-xs leading-relaxed text-slate-400">
              <strong className="text-emerald-300">Non-Assumption Safeguard:</strong>{' '}
              {selectedEvent.nonAssumptionRule}
            </p>
          </div>
        </div>

        {/* Non-Interchangeable 5-Stage Funnel Distinction */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#071022]/90 p-6">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="text-sm font-bold text-white">
              Strict Funnel Hygiene — Five Non-Interchangeable Categories
            </h3>
            <span className="text-xs text-slate-400">
              Never equate existing customers or potential review signals with actual conversions
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
            {FUNNEL_DISTINCTION.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/[0.07] bg-[#040917] p-4"
              >
                <span className="font-mono-data text-[11px] text-slate-500">{item.step}</span>
                <p className={`mt-1 text-sm font-bold ${item.tone}`}>{item.label}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
