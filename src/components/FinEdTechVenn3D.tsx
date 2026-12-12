import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Layers, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

type VennStage = 'separated' | 'fin' | 'ed' | 'tech' | 'converged';

interface SphereInfo {
  id: 'fin' | 'ed' | 'tech';
  code: string;
  title: string;
  colorHex: string;
  textClass: string;
  summary: string;
  roleInStrategy: string;
}

const SPHERES: SphereInfo[] = [
  {
    id: 'fin',
    code: 'FIN',
    title: 'Financial Protection & Insurance Awareness',
    colorHex: '#3B82F6',
    textClass: 'text-blue-300',
    summary:
      'Translating complex health and term insurance mechanics into clear, transparent household protection choices.',
    roleInStrategy:
      'Anchors product suitability, claim-readiness, and long-term renewal persistency.',
  },
  {
    id: 'ed',
    code: 'ED',
    title: 'Education, Learning & Awareness',
    colorHex: '#10B981',
    textClass: 'text-emerald-300',
    summary:
      'Delivering jargon-free workshops, teacher literacy toolkits, and interactive calculators before any product pitch.',
    roleInStrategy:
      'Builds pre-consultation trust so employees self-qualify thoughtfully rather than resisting cold calls.',
  },
  {
    id: 'tech',
    code: 'TECH',
    title: 'Technology, Data & Scalable Distribution',
    colorHex: '#22D3EE',
    textClass: 'text-cyan-300',
    summary:
      'Centralised school scheduling, feasibility routing, digital policy documentation, and structured advisor workflows.',
    roleInStrategy:
      'Keeps advisor cost per call disciplined while scaling repeatable cohort enrollment across hundreds of schools.',
  },
];

// Reusable module-scope math objects (zero GC in render loop)
const _targetPos = new THREE.Vector3();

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

export default function FinEdTechVenn3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<VennStage>('converged');
  const [convergence, setConvergence] = useState<number>(1);
  const [dockOpen, setDockOpen] = useState<boolean>(true);
  const [webglReady, setWebglReady] = useState<boolean>(true);

  const stageRef = useRef<VennStage>(stage);
  const convergenceRef = useRef<number>(convergence);
  stageRef.current = stage;
  convergenceRef.current = convergence;

  const handleStageSelect = (next: VennStage) => {
    setStage(next);
    if (next === 'separated') setConvergence(0);
    else if (next === 'converged') setConvergence(1);
    else setConvergence(0.35);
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
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || 720, container.clientHeight || 460);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050b1a, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 720) / (container.clientHeight || 460),
      0.1,
      100
    );
    camera.position.set(0, 0.9, 9.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.26;
    controls.maxPolarAngle = Math.PI * 0.72;

    // Balanced warm/cool studio 3-point rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x061024, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.8);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.2);
    rimLight.position.set(-7, -3, -6);
    scene.add(rimLight);

    // Build 3 Composite Multi-Part Spheres (FIN, ED, TECH)
    const buildSphereUnit = (hexColor: number) => {
      const group = new THREE.Group();

      // 1. Primary translucent physical glass sphere
      const outerGeo = new THREE.SphereGeometry(1.72, 42, 32);
      const outerMat = new THREE.MeshPhysicalMaterial({
        color: hexColor,
        roughness: 0.14,
        metalness: 0.08,
        transmission: isSoftwareGl ? 0 : 0.62,
        transparent: true,
        opacity: isSoftwareGl ? 0.34 : 0.42,
        ior: 1.45,
        thickness: 0.9,
        clearcoat: 1.0,
        depthWrite: false,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      outerMesh.renderOrder = 2;
      group.add(outerMesh);

      // 2. Secondary structural geodesic wireframe lattice
      const latticeGeo = new THREE.IcosahedronGeometry(1.42, 1);
      const latticeMat = new THREE.MeshStandardMaterial({
        color: hexColor,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
        roughness: 0.45,
        metalness: 0.3,
      });
      const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
      group.add(latticeMesh);

      // 3. Brushed metallic orbital ring accent
      const ringGeo = new THREE.TorusGeometry(1.88, 0.028, 14, 72);
      const ringMat = new THREE.MeshStandardMaterial({
        color: hexColor,
        metalness: 0.88,
        roughness: 0.18,
        emissive: hexColor,
        emissiveIntensity: 0.35,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI * 0.42;
      group.add(ringMesh);

      // 4. Luminous inner kernel
      const coreGeo = new THREE.OctahedronGeometry(0.32, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: hexColor,
        emissiveIntensity: 1.35,
        roughness: 0.2,
        metalness: 0.4,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      group.add(coreMesh);

      return { group, outerMesh, latticeMesh, ringMesh, coreMesh, outerMat };
    };

    const finUnit = buildSphereUnit(0x3b82f6); // Royal Blue
    const edUnit = buildSphereUnit(0x10b981);  // Emerald Green
    const techUnit = buildSphereUnit(0x22d3ee); // Electric Cyan

    const vennRoot = new THREE.Group();
    vennRoot.add(finUnit.group, edUnit.group, techUnit.group);

    // Central Illuminated Intersection Core (FinEdTech)
    const coreGroup = new THREE.Group();
    const crystalGeo = new THREE.OctahedronGeometry(0.56, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.6,
      metalness: 0.75,
      roughness: 0.12,
      transparent: true,
      opacity: 0.95,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    coreGroup.add(crystalMesh);

    const haloGeo = new THREE.TorusGeometry(0.86, 0.022, 12, 64);
    const haloMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.2,
      metalness: 0.9,
      roughness: 0.15,
    });
    const haloMeshA = new THREE.Mesh(haloGeo, haloMat);
    const haloMeshB = new THREE.Mesh(haloGeo, haloMat);
    haloMeshB.rotation.x = Math.PI / 2;
    coreGroup.add(haloMeshA, haloMeshB);

    const centerPointLight = new THREE.PointLight(0x38bdf8, 2.5, 8);
    coreGroup.add(centerPointLight);
    vennRoot.add(coreGroup);

    // Subtle ground grid plane beneath for spatial grounding
    const floorRingGeo = new THREE.RingGeometry(2.6, 4.3, 64);
    const floorRingMat = new THREE.MeshBasicMaterial({
      color: 0x1e3a5f,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -2.45;
    scene.add(floorRing);

    scene.add(vennRoot);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Track visibility so off-screen WebGL never burns CPU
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
      const h = container.clientHeight || 460;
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
        const c = convergenceRef.current;
        const activeStage = stageRef.current;

        // Triangle vertex distance shrinks smoothly as convergence approaches 1
        const spread = THREE.MathUtils.lerp(2.75, 0.96, c);
        const angleFin = Math.PI / 2;
        const angleEd = Math.PI / 2 + (Math.PI * 2) / 3;
        const angleTech = Math.PI / 2 + (Math.PI * 4) / 3;

        const units = [
          { unit: finUnit, id: 'fin', angle: angleFin, zBias: 0.15 },
          { unit: edUnit, id: 'ed', angle: angleEd, zBias: -0.1 },
          { unit: techUnit, id: 'tech', angle: angleTech, zBias: 0.08 },
        ];

        for (const item of units) {
          const isFocused = activeStage === item.id;
          const localSpread = isFocused ? spread * 0.55 : spread;
          _targetPos.set(
            Math.cos(item.angle) * localSpread,
            Math.sin(item.angle) * localSpread * 0.85,
            isFocused ? 1.15 : item.zBias
          );
          item.unit.group.position.x = THREE.MathUtils.damp(
            item.unit.group.position.x,
            _targetPos.x,
            5.5,
            delta
          );
          item.unit.group.position.y = THREE.MathUtils.damp(
            item.unit.group.position.y,
            _targetPos.y,
            5.5,
            delta
          );
          item.unit.group.position.z = THREE.MathUtils.damp(
            item.unit.group.position.z,
            _targetPos.z,
            5.5,
            delta
          );

          const targetScale = isFocused ? 1.14 : activeStage === 'converged' || activeStage === 'separated' ? 1.0 : 0.84;
          const nextScale = THREE.MathUtils.damp(item.unit.group.scale.x, targetScale, 6, delta);
          item.unit.group.scale.setScalar(nextScale);

          item.unit.latticeMesh.rotation.y += delta * 0.25;
          item.unit.ringMesh.rotation.z += delta * 0.35;
          item.unit.coreMesh.rotation.x += delta * 0.6;
        }

        // Central intersection crystal scales & illuminates with convergence
        const coreScaleTarget = c > 0.45 ? THREE.MathUtils.mapLinear(c, 0.45, 1, 0.15, 1.05) : 0.001;
        const s = THREE.MathUtils.damp(coreGroup.scale.x, coreScaleTarget, 5, delta);
        coreGroup.scale.setScalar(s);
        crystalMesh.rotation.y = elapsed * 0.7;
        crystalMesh.rotation.x = Math.sin(elapsed * 0.5) * 0.35;
        haloMeshA.rotation.z = elapsed * 0.55;
        haloMeshB.rotation.y = -elapsed * 0.45;
        centerPointLight.intensity = THREE.MathUtils.lerp(0.2, 3.2, c);

        // Gentle breathing sway of whole assembly
        vennRoot.rotation.y = Math.sin(elapsed * 0.28) * 0.16;

        controls.update();
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      io.disconnect();
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material?.dispose();
        }
      });
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  const activeInfo = SPHERES.find((s) => s.id === stage);

  return (
    <section
      id="finedtech"
      className="relative border-t border-white/[0.08] bg-[#040918] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-cyan-300">
            Chapter 03 <span aria-hidden="true">·</span> Pillar Alignment: New Customers & Sustainable Growth
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            FinEdTech — The Three-Dimensional Intersection
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            GuruShield is not an isolated campus sales drive. It sits at the deliberate convergence of financial protection expertise, structured education, and scalable distribution technology.
          </p>
        </div>

        {/* Full-Width 3D Viewport with Collapsible Bottom Dock (Zero Side Occlusion & Zero Backdrop-Filter Over WebGL) */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#050B1A]">
          {/* Subtle Top-Left Legend */}
          <div className="pointer-events-none absolute left-5 top-5 z-10 max-w-md">
            <p className="text-xs font-semibold text-cyan-300">
              Interactive 3D Venn Viewport · Drag to orbit
            </p>
            <p className="mt-1 text-sm font-bold text-white">
              {stage === 'converged'
                ? 'FINEDTECH = Protection Discovery + Education + Technology-enabled Distribution'
                : stage === 'separated'
                ? 'Three Independent Disciplines Prior to Integration'
                : `${activeInfo?.code} — ${activeInfo?.title}`}
            </p>
          </div>

          {/* Dedicated Isolated WebGL Canvas Container */}
          <div
            ref={mountRef}
            className="h-[460px] w-full sm:h-[520px]"
            aria-label="Three-dimensional interactive Venn diagram of FIN, ED, and TECH spheres converging into FinEdTech"
          />

          {/* Non-WebGL Graceful Fallback */}
          {!webglReady && (
            <div className="flex h-[460px] items-center justify-center p-8 text-center text-sm text-slate-300">
              FIN (Royal Blue) + ED (Emerald Green) + TECH (Electric Cyan) converge into FinEdTech: Protection Discovery + Education + Technology-enabled Distribution.
            </div>
          )}

          {/* Unified Collapsible Bottom Control Dock (solid rgba, NO backdrop-blur over WebGL) */}
          <div className="absolute bottom-4 left-1/2 z-10 w-[min(860px,92%)] -translate-x-1/2">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setDockOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-white/15 bg-[#09132A]/95 px-3.5 py-1 text-[11px] font-medium text-slate-300 hover:text-white"
              >
                {dockOpen ? (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" />
                    Hide Controls
                  </>
                ) : (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" />
                    Show Controls
                  </>
                )}
              </button>
            </div>

            {dockOpen && (
              <div className="rounded-xl border border-white/15 bg-[#09132A]/96 px-4 py-3.5 shadow-2xl">
                <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
                  {/* Stage Selector Buttons */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: 'separated', label: 'Separate' },
                        { id: 'fin', label: '01. FIN' },
                        { id: 'ed', label: '02. ED' },
                        { id: 'tech', label: '03. TECH' },
                        { id: 'converged', label: 'FinEdTech Core' },
                      ] as { id: VennStage; label: string }[]
                    ).map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => handleStageSelect(btn.id)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          stage === btn.id
                            ? 'bg-cyan-400 text-[#040814]'
                            : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>

                  {/* Continuous Convergence Slider */}
                  <div className="flex items-center gap-3 md:min-w-[230px]">
                    <label
                      htmlFor="venn-convergence"
                      className="text-xs font-medium text-slate-300 whitespace-nowrap"
                    >
                      Convergence
                    </label>
                    <input
                      id="venn-convergence"
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(convergence * 100)}
                      onChange={(e) => {
                        const val = Number(e.target.value) / 100;
                        setConvergence(val);
                        if (val >= 0.85) setStage('converged');
                        else if (val <= 0.15) setStage('separated');
                      }}
                      className="strategy-slider flex-1"
                    />
                    <span className="font-mono-data w-10 text-right text-xs text-cyan-300">
                      {Math.round(convergence * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Central Convergence Thesis Banner */}
        <div className="mt-8 rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-blue-500/[0.08] via-cyan-500/[0.10] to-emerald-500/[0.08] p-6 sm:p-7">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                <Sparkles className="h-4 w-4" />
                Central Intersection Formula
              </div>
              <p className="mt-2 text-lg font-bold text-white sm:text-xl">
                FINEDTECH = Protection Discovery + Education + Technology-enabled Distribution.
              </p>
            </div>
            <div className="text-xs text-slate-300 md:max-w-sm">
              Education lowers defensive friction, financial advisory safeguards suitability, and technology scales cohort discovery profitably.
            </div>
          </div>
        </div>

        {/* 3 Spheres Strategic Breakdown */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SPHERES.map((sphere) => {
            const highlighted = stage === sphere.id || stage === 'converged';
            return (
              <button
                key={sphere.id}
                type="button"
                onClick={() => handleStageSelect(sphere.id)}
                className={`rounded-2xl border p-6 text-left transition-all ${
                  highlighted
                    ? 'border-white/20 bg-[#0B152C]/90'
                    : 'border-white/[0.07] bg-[#081022]/70 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono-data text-sm font-bold ${sphere.textClass}`}>
                    {sphere.code}
                  </span>
                  <Layers className="h-4 w-4 text-slate-500" />
                </div>
                <h3 className="mt-3 text-base font-bold text-white">{sphere.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{sphere.summary}</p>
                <div className="mt-4 border-t border-white/[0.07] pt-3.5 text-xs text-slate-400">
                  <strong className="text-slate-200">Strategic Role:</strong> {sphere.roleInStrategy}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
