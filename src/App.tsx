import { useCallback, useEffect, useMemo, useState } from 'react';
import { CHAPTERS, PillarId } from './data/strategyData';
import Navbar from './components/Navbar';
import NamastePreloader from './components/NamastePreloader';
import NamasteHero from './components/NamasteHero';
import EligibilityMatrix from './components/EligibilityMatrix';
import GuruShieldStory from './components/GuruShieldStory';
import FinEdTechVenn3D from './components/FinEdTechVenn3D';
import NanoNetwork from './components/NanoNetwork';
import DarkMatterScene3D from './components/DarkMatterScene3D';
import UnitEconomics from './components/UnitEconomics';
import MonteCarloDashboard from './components/MonteCarloDashboard';
import IndiaMarketMap from './components/IndiaMarketMap';
import RealWorldPrecedents from './components/RealWorldPrecedents';
import TimeAndMoney from './components/TimeAndMoney';
import ClosingConvergence from './components/ClosingConvergence';

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>('opening');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showPreloader, setShowPreloader] = useState<boolean>(true);
  const [playVoiceOnReplay, setPlayVoiceOnReplay] = useState<boolean>(false);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
    setPlayVoiceOnReplay(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPlayVoiceOnReplay(true);
    setShowPreloader(true);
  }, []);

  // Scroll spy illuminating active chapter & corresponding permanent strategic pillar(s)
  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Choose the most visible intersecting chapter near the viewport center
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -48% 0px',
        threshold: [0.05, 0.2, 0.45, 0.7],
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll > 0) {
          setScrollProgress(window.scrollY / maxScroll);
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const activePillars: PillarId[] = useMemo(() => {
    const found = CHAPTERS.find((c) => c.id === activeChapterId);
    return found ? found.pillars : ['existing', 'new', 'sustainable'];
  }, [activeChapterId]);

  return (
    <div className="min-h-screen bg-[#040814] text-slate-100">
      <NamastePreloader
        visible={showPreloader}
        onComplete={handlePreloaderComplete}
        playVoiceOnMount={playVoiceOnReplay}
      />

      <Navbar
        activeChapterId={activeChapterId}
        activePillars={activePillars}
        scrollProgress={scrollProgress}
      />

      <main>
        <NamasteHero onReplayIntro={handleReplayIntro} />
        <EligibilityMatrix />
        <GuruShieldStory />
        <FinEdTechVenn3D />
        <NanoNetwork />
        <DarkMatterScene3D />
        <UnitEconomics />
        <MonteCarloDashboard />
        <IndiaMarketMap />
        <RealWorldPrecedents />
        <TimeAndMoney />
        <ClosingConvergence />
      </main>
    </div>
  );
}
