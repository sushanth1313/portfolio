import React, { lazy, memo, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { ArchitecturalLighting } from '@three/Lighting/ArchitecturalLighting';
import { CameraRig } from '@three/Camera/CameraRig';
import { EntranceFacade } from '@three/Entrance/EntranceFacade';
import { MainHallway } from '@three/Hallway/MainHallway';

// Lazy-load heavy 3D room modules so only the active/approached rooms download & mount
const loadAboutRoom = () =>
  import('@three/Rooms/AboutRoom/AboutRoom').then((m) => ({ default: m.AboutRoom }));
const loadSkillsRoom = () =>
  import('@three/Rooms/SkillsRoom/SkillsRoom').then((m) => ({ default: m.SkillsRoom }));
const loadProjectsRoom = () =>
  import('@three/Rooms/ProjectsRoom/ProjectsRoom').then((m) => ({ default: m.ProjectsRoom }));
const loadAchievementsRoom = () =>
  import('@three/Rooms/AchievementsRoom/AchievementsRoom').then((m) => ({
    default: m.AchievementsRoom,
  }));
const loadContactRoom = () =>
  import('@three/Rooms/ContactRoom/ContactRoom').then((m) => ({ default: m.ContactRoom }));

const AboutRoom = lazy(loadAboutRoom);
const SkillsRoom = lazy(loadSkillsRoom);
const ProjectsRoom = lazy(loadProjectsRoom);
const AchievementsRoom = lazy(loadAchievementsRoom);
const ContactRoom = lazy(loadContactRoom);

const NEXT_ROOM_PRELOADER = {
  entrance: loadAboutRoom,
  hallway: loadAboutRoom,
  about: loadSkillsRoom,
  skills: loadProjectsRoom,
  projects: loadAchievementsRoom,
  achievements: loadContactRoom,
};

export const ArchitecturalScene = memo(function ArchitecturalScene({
  activeScene,
  doorsOpen,
  hallwayProgress,
  selectedSkillId,
  activeProjectId,
  onOpenEntranceDoors,
  onSelectRoom,
  onSelectSkill,
  onSelectProject,
  reducedMotion,
  webGLSupported,
  isMobile,
}) {
  const dpr = useMemo(() => (isMobile ? [1, 1.35] : [1, 1.75]), [isMobile]);
  const glConfig = useMemo(
    () => ({
      antialias: !isMobile,
      powerPreference: 'high-performance',
      toneMapping: THREE.ACESFilmicToneMapping,
      toneMappingExposure: 0.9,
    }),
    [isMobile]
  );
  const cameraConfig = useMemo(
    () => ({ fov: isMobile ? 52 : 42, near: 0.1, far: 145, position: [0, 2.25, 9.6] }),
    [isMobile]
  );

  // Track which rooms have been visited/approached so desktop keeps them warm & cached
  const [loadedRooms, setLoadedRooms] = useState(() => new Set());
  const preloadDoneRef = useRef(new Set());

  const shouldMountRoom = useMemo(() => {
    const map = {
      about:
        activeScene === 'about' ||
        (activeScene === 'hallway' && hallwayProgress < 0.42),
      skills:
        activeScene === 'skills' ||
        (activeScene === 'hallway' && hallwayProgress >= 0.08 && hallwayProgress <= 0.65),
      projects:
        activeScene === 'projects' ||
        (activeScene === 'hallway' && hallwayProgress >= 0.30 && hallwayProgress <= 0.85),
      achievements:
        activeScene === 'achievements' ||
        (activeScene === 'hallway' && hallwayProgress >= 0.52 && hallwayProgress <= 1.0),
      contact:
        activeScene === 'contact' ||
        (activeScene === 'hallway' && hallwayProgress >= 0.72),
    };
    return map;
  }, [activeScene, hallwayProgress]);

  useEffect(() => {
    const activeEntries = Object.entries(shouldMountRoom)
      .filter(([, mount]) => mount)
      .map(([id]) => id);
    if (activeEntries.length === 0) return;

    setLoadedRooms((prev) => {
      let changed = false;
      const next = new Set(prev);
      for (const id of activeEntries) {
        if (!next.has(id)) {
          next.add(id);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [shouldMountRoom]);

  // Preload the next room's JS chunk during the current room's visit for seamless transitions
  useEffect(() => {
    const preload = NEXT_ROOM_PRELOADER[activeScene];
    if (!preload || preloadDoneRef.current.has(activeScene)) return;
    preloadDoneRef.current.add(activeScene);
    const run = () => preload();
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(run, 400);
    return () => window.clearTimeout(timer);
  }, [activeScene]);

  const showRoom = (id) =>
    isMobile ? shouldMountRoom[id] : shouldMountRoom[id] || loadedRooms.has(id);

  if (!webGLSupported) {
    return (
      <div
        className="canvas-layer"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, #FFFFFF 0%, #ECEAE6 62%, #DFDDD8 100%)',
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="canvas-layer" aria-label="Interactive 3D architectural portfolio building">
      <Canvas
        frameloop={activeScene === 'landing' ? 'never' : 'always'}
        shadows={!isMobile}
        dpr={dpr}
        camera={cameraConfig}
        gl={glConfig}
      >
        <Suspense fallback={null}>
          <ArchitecturalLighting />
          <CameraRig
            activeScene={activeScene}
            hallwayProgress={hallwayProgress}
            selectedSkillId={selectedSkillId}
            activeProjectId={activeProjectId}
            reducedMotion={reducedMotion}
          />

          {/* Scene 2: Marble & Chrome Entrance with Physical Double Doors */}
          <EntranceFacade
            doorsOpen={doorsOpen}
            onOpenDoors={onOpenEntranceDoors}
            reducedMotion={reducedMotion}
          />

          {/* Scene 3: Reflective Marble Hallway & 5 Physical Interactive Double Doors */}
          <MainHallway
            activeScene={activeScene}
            onSelectRoom={onSelectRoom}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />

          {/* Scenes 4–8: Lazily Loaded & Progressively Mounted 3D Architectural Rooms */}
          {showRoom('about') && (
            <AboutRoom active={activeScene === 'about'} reducedMotion={reducedMotion} />
          )}
          {showRoom('skills') && (
            <SkillsRoom
              active={activeScene === 'skills'}
              selectedSkillId={selectedSkillId}
              onSelectSkill={onSelectSkill}
              reducedMotion={reducedMotion}
            />
          )}
          {showRoom('projects') && (
            <ProjectsRoom
              active={activeScene === 'projects'}
              activeProjectId={activeProjectId}
              onSelectProject={onSelectProject}
              reducedMotion={reducedMotion}
            />
          )}
          {showRoom('achievements') && (
            <AchievementsRoom
              active={activeScene === 'achievements'}
              reducedMotion={reducedMotion}
            />
          )}
          {showRoom('contact') && (
            <ContactRoom active={activeScene === 'contact'} reducedMotion={reducedMotion} />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
});

export default ArchitecturalScene;
