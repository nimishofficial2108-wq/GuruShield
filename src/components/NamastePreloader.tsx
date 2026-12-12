import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Volume2, SkipForward } from 'lucide-react';

interface NamastePreloaderProps {
  visible: boolean;
  onComplete: () => void;
  playVoiceOnMount?: boolean;
}

function playGentleNamasteAudio() {
  // 1. Subtle warm acoustic chime via Web Audio API (zero external assets)
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const freqs = [261.63, 392.0, 523.25]; // Warm C4-G4-C5 resonant chord
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.08);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.055 / (idx + 1), now + idx * 0.08 + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + 2.5);
      });
    }
  } catch {
    // Audio context blocked or unsupported — stay silent cleanly
  }

  // 2. Respectful Hindi "Namaste" voice greeting via Web Speech API if available
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance('नमस्ते');
      utter.lang = 'hi-IN';
      utter.rate = 0.85;
      utter.pitch = 1.0;
      utter.volume = 0.9;
      window.speechSynthesis.speak(utter);
    }
  } catch {
    // Graceful silent fallback
  }
}

export default function NamastePreloader({
  visible,
  onComplete,
  playVoiceOnMount = false,
}: NamastePreloaderProps) {
  const [phase, setPhase] = useState<'bloom' | 'namaste' | 'mandate' | 'exit'>('bloom');

  useEffect(() => {
    if (!visible) return;

    setPhase('bloom');

    if (playVoiceOnMount) {
      const voiceTimer = window.setTimeout(() => {
        playGentleNamasteAudio();
      }, 650);
      // Cleanup handled below
      const t1 = window.setTimeout(() => setPhase('namaste'), 750);
      const t2 = window.setTimeout(() => setPhase('mandate'), 2500);
      const t3 = window.setTimeout(() => setPhase('exit'), 4100);
      const t4 = window.setTimeout(() => onComplete(), 4750);
      return () => {
        window.clearTimeout(voiceTimer);
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
        window.clearTimeout(t4);
      };
    }

    const t1 = window.setTimeout(() => setPhase('namaste'), 750);
    const t2 = window.setTimeout(() => setPhase('mandate'), 2500);
    const t3 = window.setTimeout(() => setPhase('exit'), 4100);
    const t4 = window.setTimeout(() => onComplete(), 4750);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [visible, onComplete, playVoiceOnMount]);

  // Lock page scroll while preloader is active
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  // Subtle deterministic floating light motes
  const motes = [
    { x: '18%', y: '24%', size: 3, delay: 0.2 },
    { x: '82%', y: '28%', size: 2.5, delay: 0.5 },
    { x: '26%', y: '74%', size: 2.5, delay: 0.8 },
    { x: '76%', y: '70%', size: 3, delay: 0.4 },
    { x: '50%', y: '18%', size: 2, delay: 0.9 },
    { x: '34%', y: '44%', size: 2, delay: 0.3 },
    { x: '68%', y: '48%', size: 2.5, delay: 0.7 },
    { x: '42%', y: '82%', size: 2, delay: 0.6 },
  ];

  // 12-petal sacred lotus mandala angles
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="namaste-preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'exit' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Namaste Cinematic Opening"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030712] px-6 text-center"
        >
          {/* Subtle Ambient Radial Dawn Glow */}
          <motion.div
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{
              scale: phase === 'mandate' || phase === 'exit' ? 1.35 : 1,
              opacity: 1,
            }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.13)_0%,rgba(34,211,238,0.14)_30%,rgba(37,99,235,0.08)_55%,rgba(3,7,18,0)_74%)] blur-2xl"
          />

          {/* Floating Warm Light Motes */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {motes.map((m, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: [0, 0.75, 0.25], y: [-6, -24] }}
                transition={{
                  duration: 3.6,
                  delay: m.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ left: m.x, top: m.y, width: m.size, height: m.size }}
                className="absolute rounded-full bg-amber-200/80 shadow-[0_0_12px_rgba(251,191,36,0.65)]"
              />
            ))}
          </div>

          {/* Top Controls: Optional Voice Chime + Skip Intro */}
          <div className="absolute top-5 right-5 z-20 flex items-center gap-2.5 sm:top-7 sm:right-8">
            <button
              type="button"
              onClick={playGentleNamasteAudio}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-amber-300/40 hover:bg-white/[0.09] hover:text-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              title="Hear Namaste greeting"
            >
              <Volume2 className="h-3.5 w-3.5 text-amber-300" />
              <span>नमस्ते</span>
            </button>
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:bg-white/[0.09] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Skip</span>
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Centerpiece Sacred Geometry + Traditional Namaste Hands */}
          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{
                opacity: 1,
                scale: phase === 'mandate' ? 0.92 : 1,
              }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-[210px] w-[210px] items-center justify-center sm:h-[240px] sm:w-[240px]"
            >
              <svg
                viewBox="0 0 240 240"
                className="h-full w-full drop-shadow-[0_0_32px_rgba(34,211,238,0.28)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="preGoldCyan" x1="60" y1="32" x2="180" y2="205" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="50%" stopColor="#67E8F9" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                  <linearGradient id="prePetalGrad" x1="120" y1="20" x2="120" y2="220" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.18" />
                  </linearGradient>
                </defs>

                {/* Rotating Delicate Lotus Mandala Halo */}
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '120px', originY: '120px' }}
                >
                  <motion.circle
                    cx="120"
                    cy="120"
                    r="102"
                    stroke="url(#prePetalGrad)"
                    strokeWidth="0.9"
                    strokeDasharray="3 6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.75 }}
                    transition={{ duration: 1.0 }}
                  />
                  {petals.map((deg, idx) => (
                    <motion.path
                      key={deg}
                      d="M120 26 C129 44, 129 64, 120 76 C111 64, 111 44, 120 26 Z"
                      transform={`rotate(${deg} 120 120)`}
                      stroke="url(#prePetalGrad)"
                      strokeWidth="0.9"
                      fill="#FCD34D"
                      fillOpacity="0.03"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.72 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.08 + idx * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  ))}
                </motion.g>

                {/* Inner Sanctuary Circle */}
                <motion.circle
                  cx="120"
                  cy="120"
                  r="64"
                  fill="#050C1F"
                  fillOpacity="0.72"
                  stroke="url(#preGoldCyan)"
                  strokeWidth="1.2"
                  strokeOpacity="0.5"
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.15 }}
                />

                {/* Traditional Anjali Mudra (Folded Namaste Hands) Coming Together */}
                {/* Left Palm coming gently from left */}
                <motion.g
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 1.15, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.path
                    d="M120 62 C113 78, 101 98, 94 123 C91 135, 97 148, 108 156 L120 163"
                    stroke="url(#preGoldCyan)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {/* Left thumb & finger detail */}
                  <motion.path
                    d="M114 96 C105 110, 101 124, 108 140"
                    stroke="#BAE6FD"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.85 }}
                    transition={{ duration: 0.85, delay: 0.75 }}
                  />
                  <motion.path
                    d="M108 156 L99 167"
                    stroke="#34D399"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 1.05 }}
                  />
                </motion.g>

                {/* Right Palm coming gently from right */}
                <motion.g
                  initial={{ x: 12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 1.15, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.path
                    d="M120 62 C127 78, 139 98, 146 123 C149 135, 143 148, 132 156 L120 163"
                    stroke="url(#preGoldCyan)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {/* Right thumb & finger detail */}
                  <motion.path
                    d="M126 96 C135 110, 139 124, 132 140"
                    stroke="#BAE6FD"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.85 }}
                    transition={{ duration: 0.85, delay: 0.75 }}
                  />
                  <motion.path
                    d="M132 156 L141 167"
                    stroke="#34D399"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 1.05 }}
                  />
                </motion.g>

                {/* Center Palm Seam & Sacred Radiance Crown */}
                <motion.path
                  d="M120 62 L120 163"
                  stroke="#FEF08A"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 0.9, delay: 0.8 }}
                />
                {/* Wrist Cuff Chevron */}
                <motion.path
                  d="M99 167 L120 176 L141 167"
                  stroke="#34D399"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.7, delay: 1.1 }}
                />
                {/* Rising Warm Dawn Rays above Fingertips */}
                <motion.g
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 0.95, y: 0 }}
                  transition={{ duration: 0.7, delay: 1.15 }}
                >
                  <line x1="120" y1="44" x2="120" y2="52" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" />
                  <line x1="103" y1="49" x2="108" y2="55" stroke="#67E8F9" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="137" y1="49" x2="132" y2="55" stroke="#67E8F9" strokeWidth="1.5" strokeLinecap="round" />
                </motion.g>
              </svg>
            </motion.div>

            {/* Calligraphic Devanagari Namaste & Transitioning Mandate */}
            <div className="mt-4 min-h-[155px] flex flex-col items-center justify-start">
              <motion.div
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{
                  opacity: phase === 'bloom' ? 0 : 1,
                  y: phase === 'bloom' ? 20 : 0,
                  filter: phase === 'bloom' ? 'blur(8px)' : 'blur(0px)',
                }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                className="font-devanagari text-6xl font-bold tracking-normal sm:text-7xl lg:text-8xl"
              >
                <span className="bg-gradient-to-b from-amber-100 via-white to-cyan-300 bg-clip-text text-transparent">
                  नमस्ते।
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{
                  opacity: phase === 'bloom' ? 0 : 1,
                  scaleX: phase === 'bloom' ? 0 : 1,
                }}
                transition={{ duration: 0.75, delay: 0.2 }}
                className="my-4 h-px w-36 bg-gradient-to-r from-transparent via-amber-200/70 to-transparent"
              />

              <AnimatePresence mode="wait">
                {phase !== 'mandate' && phase !== 'exit' ? (
                  <motion.p
                    key="welcome-line"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: phase === 'namaste' ? 1 : 0, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.55 }}
                    className="text-sm font-medium tracking-[0.18em] text-cyan-200/90 uppercase"
                  >
                    GuruShield × Ditto
                  </motion.p>
                ) : (
                  <motion.div
                    key="mandate-line"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-xl"
                  >
                    <p className="text-base font-semibold tracking-tight text-white sm:text-xl">
                      Protecting People. Empowering Growth. Building Sustainable Distribution.
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      Existing Customers <span aria-hidden="true">·</span> New Customers{' '}
                      <span aria-hidden="true">·</span> Sustainable Growth
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Minimal Hairline Progress Indicator at Bottom */}
          <div className="absolute bottom-8 left-1/2 w-[min(280px,68vw)] -translate-x-1/2">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 4.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-gradient-to-r from-amber-200 via-cyan-400 to-emerald-400"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
