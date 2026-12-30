import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { ArchitecturalLighting } from '@three/Lighting/ArchitecturalLighting';
import { CameraRig } from '@three/Camera/CameraRig';
import { EntranceFacade } from '@three/Entrance/EntranceFacade';
import { MainHallway } from '@three/Hallway/MainHallway';
import { AboutRoom } from '@three/Rooms/AboutRoom/AboutRoom';
import { SkillsRoom } from '@three/Rooms/SkillsRoom/SkillsRoom';
import { ProjectsRoom } from '@three/Rooms/ProjectsRoom/ProjectsRoom';
import { AchievementsRoom } from '@three/Rooms/AchievementsRoom/AchievementsRoom';
import { ContactRoom } from '@three/Rooms/ContactRoom/ContactRoom';

export function ArchitecturalScene({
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
  const dpr = useMemo(() => (isMobile ? [1, 1.35] : [1, 2]), [isMobile]);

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
        shadows={!isMobile}
        dpr={dpr}
        camera={{ fov: isMobile ? 52 : 42, near: 0.1, far: 145, position: [0, 2.25, 9.6] }}
        gl={{
          antialias: !isMobile,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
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

          {/* Scenes 4–8: Designed 3D Architectural Rooms */}
          <AboutRoom active={activeScene === 'about'} reducedMotion={reducedMotion} />
          <SkillsRoom
            active={activeScene === 'skills'}
            selectedSkillId={selectedSkillId}
            onSelectSkill={onSelectSkill}
            reducedMotion={reducedMotion}
          />
          <ProjectsRoom
            active={activeScene === 'projects'}
            activeProjectId={activeProjectId}
            onSelectProject={onSelectProject}
            reducedMotion={reducedMotion}
          />
          <AchievementsRoom active={activeScene === 'achievements'} reducedMotion={reducedMotion} />
          <ContactRoom active={activeScene === 'contact'} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}
