import React, { useMemo } from 'react';
import { Text } from '@react-three/drei';
import { PROJECTS } from '@data/projects';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

/**
 * Scene 6: Projects Exhibition Gallery — located off the left hallway door at [-12, 0, -18].
 * Grand curved museum gallery showcasing all 7 verified projects on marble & chrome monoliths.
 */
export function ProjectsRoom({ active = false, activeProjectId, onSelectProject }) {
  const floorMarble = useMemo(() => getMarbleTextures(5, 5), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(8, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group position={[-12, 0, -18]}>
      {active && (
        <pointLight position={[-1.5, 4.6, 0]} intensity={16} distance={20} decay={2} color="#FFF5E4" />
      )}

      {/* Grand Carrara marble gallery floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14.4, 13.4]} />
        <meshStandardMaterial
          map={floorMarble.map}
          roughnessMap={floorMarble.roughnessMap}
          roughness={0.24}
          metalness={0.2}
        />
      </mesh>

      {/* Fluted architectural gallery walls */}
      <mesh position={[-6.4, 3.0, 0]} receiveShadow>
        <boxGeometry args={[0.3, 6.0, 13.4]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} />
      </mesh>
      <mesh position={[0, 3.0, -6.4]} receiveShadow>
        <boxGeometry args={[13.4, 6.0, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>
      <mesh position={[0, 3.0, 6.4]} receiveShadow>
        <boxGeometry args={[13.4, 6.0, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>

      {/* Coffered ceiling & warm museum skylight */}
      <mesh position={[0, 5.9, 0]}>
        <boxGeometry args={[14.4, 0.25, 13.4]} />
        <meshStandardMaterial color="#F2F0EC" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[-1.4, 5.72, 0]}>
        <boxGeometry args={[5.8, 0.06, 6.8]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#FFF0D2" emissiveIntensity={1.3} />
      </mesh>

      {/* Circular brushed-chrome gallery track inlay */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.4, 0.012, 0]}>
        <ringGeometry args={[4.4, 4.54, 64]} />
        <meshStandardMaterial color="#C8CFD9" roughness={0.16} metalness={0.94} />
      </mesh>

      {/* 7 Interactive Architectural Project Monoliths */}
      {PROJECTS.map((project, idx) => {
        const angle = -0.9 + (idx / (PROJECTS.length - 1)) * 1.8;
        const radius = 4.65;
        const x = -0.4 - Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const isActive = activeProjectId === project.id;

        return (
          <group
            key={project.id}
            position={[x, 0, z]}
            rotation={[0, Math.PI / 2 + angle, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectProject?.(project.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            {/* Marble museum plinth */}
            <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.48, 0.52, 0.62]} />
              <meshStandardMaterial map={floorMarble.map} roughness={0.28} metalness={0.22} />
            </mesh>

            {/* Sculpted brushed-chrome outer gallery easel */}
            <mesh position={[0, 1.88, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.4, 2.66, 0.16]} />
              <meshStandardMaterial
                map={brushedMetal.map}
                color={isActive ? '#FFFFFF' : '#D4DAE3'}
                roughness={0.14}
                metalness={0.95}
              />
            </mesh>

            {/* High-contrast inner architectural screen plate */}
            <mesh position={[0, 1.88, 0.09]}>
              <boxGeometry args={[1.26, 2.48, 0.02]} />
              <meshStandardMaterial
                color={isActive ? '#14181F' : '#F8F7F4'}
                roughness={0.26}
                metalness={0.22}
              />
            </mesh>

            {/* Museum picture light bar */}
            <mesh position={[0, 3.26, 0.18]}>
              <boxGeometry args={[0.92, 0.04, 0.06]} />
              <meshStandardMaterial
                color="#FFF8EC"
                emissive="#FFE4B5"
                emissiveIntensity={isActive ? 2.5 : 0.7}
              />
            </mesh>

            <Text
              position={[0, 2.8, 0.115]}
              fontSize={0.12}
              letterSpacing={0.24}
              color={isActive ? '#C5CCD6' : '#6C737F'}
              anchorX="center"
              anchorY="middle"
            >
              {`EXHIBIT ${project.index}`}
            </Text>

            <Text
              position={[0, 2.26, 0.115]}
              fontSize={0.145}
              maxWidth={1.08}
              textAlign="center"
              color={isActive ? '#FFFFFF' : '#141619'}
              anchorX="center"
              anchorY="middle"
            >
              {project.shortTitle.toUpperCase()}
            </Text>

            <Text
              position={[0, 1.66, 0.115]}
              fontSize={0.082}
              maxWidth={1.04}
              textAlign="center"
              color={isActive ? '#D2D7E0' : '#525964'}
              anchorX="center"
              anchorY="middle"
            >
              {project.category}
            </Text>

            <Text
              position={[0, 1.15, 0.115]}
              fontSize={0.078}
              letterSpacing={0.1}
              color={isActive ? '#FFE5B8' : '#2A2F38'}
              anchorX="center"
              anchorY="middle"
            >
              {project.badge}
            </Text>
          </group>
        );
      })}

      <Text
        position={[-6.15, 4.5, 0]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.38}
        letterSpacing={0.24}
        color="#181B20"
        anchorX="center"
        anchorY="middle"
      >
        03 / PROJECT EXHIBITION
      </Text>
    </group>
  );
}
