import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from '@components/Navigation/Navbar';
import { LandingHero } from '@components/Landing/LandingHero';
import { ErrorBoundary } from '@components/UI/ErrorBoundary';
import { MagneticCursor } from '@components/UI/MagneticCursor';
import { WORKING_SKILLS } from '@data/skills';
import { PROJECTS } from '@data/projects';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { useWebGLSupport } from '@hooks/useWebGLSupport';
import { useIsMobile } from '@hooks/useIsMobile';

// Lazy-load 3D WebGL scene and room/hallway UI so initial JS bundle stays minimal
const loadArchitecturalScene = () => import('@three/Scene/ArchitecturalScene');
const ArchitecturalScene = lazy(loadArchitecturalScene);
const HallwayHUD = lazy(() =>
  import('@components/UI/HallwayHUD').then((m) => ({ default: m.HallwayHUD }))
);
const RoomPanels = lazy(() =>
  import('@components/UI/RoomPanels').then((m) => ({ default: m.RoomPanels }))
);

const ROOM_HALLWAY_PROGRESS = {
  about: 0.16,
  skills: 0.38,
  projects: 0.6,
  achievements: 0.82,
  contact: 1.0,
};

export default function App() {
  const reducedMotion = useReducedMotion();
  const webGLSupported = useWebGLSupport();
  const isMobile = useIsMobile();

  const [activeScene, setActiveScene] = useState('landing');
  const [introComplete, setIntroComplete] = useState(false);
  const [hasPlayedIntro, setHasPlayedIntro] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [bridgeKey, setBridgeKey] = useState(0);
  const [hallwayProgress, setHallwayProgress] = useState(0);
  const [selectedSkillId, setSelectedSkillId] = useState(WORKING_SKILLS[0].id);
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);
  const [sceneReady, setSceneReady] = useState(false);

  const timersRef = useRef([]);
  const touchStartYRef = useRef(null);

  const preloadScene = useCallback(() => {
    setSceneReady(true);
    loadArchitecturalScene();
  }, []);

  // Defer 3D WebGL canvas mount until browser idle after initial homepage & portrait paint
  useEffect(() => {
    if (sceneReady) return;
    const trigger = () => setSceneReady(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(trigger, { timeout: 1400 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(trigger, 900);
    return () => window.clearTimeout(timer);
  }, [sceneReady]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  /**
   * Coordinated Entrance Sequence:
   * 1. Landing fades away, camera dollies toward the closed marble & chrome double doors
   * 2. Physical double doors swing wide open on their hinges
   * 3. Camera glides physically through the open doorway into the reflective marble hallway
   */
  const handleEnterExperience = useCallback(() => {
    clearTimers();
    setSceneReady(true);
    setIntroComplete(true);
    setActiveScene('entrance');
    setDoorsOpen(false);
    setHallwayProgress(0);

    if (reducedMotion) {
      setDoorsOpen(true);
      setActiveScene('hallway');
      return;
    }

    const t1 = window.setTimeout(() => {
      setDoorsOpen(true);
    }, 520);

    const t2 = window.setTimeout(() => {
      setActiveScene('hallway');
    }, 1820);

    timersRef.current = [t1, t2];
  }, [reducedMotion]);

  // Direct navigation from Navbar or 3D Doors
  const handleNavigate = useCallback((sceneId) => {
    clearTimers();
    if (sceneId === 'landing') {
      setDoorsOpen(false);
      setHallwayProgress(0);
      setActiveScene('landing');
      return;
    }
    if (activeScene === 'landing' && !reducedMotion) setBridgeKey((k) => k + 1);
    setSceneReady(true);
    setIntroComplete(true);
    setDoorsOpen(true);
    if (ROOM_HALLWAY_PROGRESS[sceneId] !== undefined) {
      setHallwayProgress(ROOM_HALLWAY_PROGRESS[sceneId]);
    }
    setActiveScene(sceneId);
  }, [activeScene, reducedMotion]);

  // Scroll wheel, touch-drag & keyboard locomotion down the architectural hallway
  useEffect(() => {
    if (activeScene !== 'hallway') return;

    const handleWheel = (e) => {
      e.preventDefault();
      setHallwayProgress((prev) =>
        Math.min(1, Math.max(0, prev + e.deltaY * 0.0006))
      );
    };

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const delta = touchStartYRef.current - currentY;
      touchStartYRef.current = currentY;
      setHallwayProgress((prev) =>
        Math.min(1, Math.max(0, prev + delta * 0.0018))
      );
    };

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        setHallwayProgress((prev) => Math.min(1, prev + 0.08));
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        setHallwayProgress((prev) => Math.max(0, prev - 0.08));
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeScene]);

  // Escape key returns from a room back to the hallway
  useEffect(() => {
    const onEscape = (e) => {
      if (
        e.key === 'Escape' &&
        ['about', 'skills', 'projects', 'achievements', 'contact'].includes(activeScene)
      ) {
        setActiveScene('hallway');
      }
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [activeScene]);

  return (
    <ErrorBoundary>
      <div className="app-shell">
        <MagneticCursor reducedMotion={reducedMotion} />
        {bridgeKey > 0 && (
          <div key={`bridge-${bridgeKey}`} className="cinema-bridge-veil" aria-hidden="true" />
        )}

        {sceneReady && (
          <Suspense fallback={null}>
            <ArchitecturalScene
              activeScene={activeScene}
              doorsOpen={doorsOpen}
              hallwayProgress={hallwayProgress}
              selectedSkillId={selectedSkillId}
              activeProjectId={activeProjectId}
              onOpenEntranceDoors={handleEnterExperience}
              onSelectRoom={handleNavigate}
              onSelectSkill={setSelectedSkillId}
              onSelectProject={setActiveProjectId}
              reducedMotion={reducedMotion}
              webGLSupported={webGLSupported}
              isMobile={isMobile}
            />
          </Suspense>
        )}

        <Navbar
          activeScene={activeScene}
          onNavigate={handleNavigate}
          onPreloadScene={preloadScene}
          visible={activeScene !== 'landing' || introComplete || reducedMotion}
          reducedMotion={reducedMotion}
        />

        <main className="ui-layer">
          <AnimatePresence mode="wait">
            {activeScene === 'landing' && (
              <LandingHero
                key="landing-hero"
                onEnterExperience={handleEnterExperience}
                onPreloadScene={preloadScene}
                onJumpToProjects={() => handleNavigate('projects')}
                onJumpToContact={() => handleNavigate('contact')}
                skipInitialIntro={hasPlayedIntro}
                onIntroComplete={(done) => {
                  setIntroComplete(done);
                  if (done) setHasPlayedIntro(true);
                }}
                reducedMotion={reducedMotion}
              />
            )}

            {(activeScene === 'entrance' || activeScene === 'hallway') && (
              <Suspense key="hallway-hud-suspense" fallback={null}>
                <HallwayHUD
                  key="hallway-hud"
                  activeScene={activeScene}
                  hallwayProgress={hallwayProgress}
                  onSetProgress={setHallwayProgress}
                  onSelectRoom={handleNavigate}
                  onReturnEntrance={() => handleNavigate('landing')}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            )}

            {['about', 'skills', 'projects', 'achievements', 'contact'].includes(
              activeScene
            ) && (
              <Suspense key={`room-suspense-${activeScene}`} fallback={null}>
                <RoomPanels
                  key={`room-${activeScene}`}
                  activeScene={activeScene}
                  selectedSkillId={selectedSkillId}
                  onSelectSkill={setSelectedSkillId}
                  activeProjectId={activeProjectId}
                  onSelectProject={setActiveProjectId}
                  onBackToHallway={() => setActiveScene('hallway')}
                  onReturnEntrance={() => handleNavigate('landing')}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            )}
          </AnimatePresence>
        </main>
      </div>
    </ErrorBoundary>
  );
}
