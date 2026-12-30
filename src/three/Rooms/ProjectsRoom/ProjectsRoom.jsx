import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECTS } from '@data/projects';
import { VolumetricLightBeam } from '@three/Effects/VolumetricLightBeam';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

function ProjectMonolith({ project, x, z, angle, isActive, onSelect, floorMarble, brushedMetal }) {
  const groupRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetY = isActive ? 0.16 : hovered ? 0.07 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      Math.min(1, delta * 5.5)
    );
  });

  return (
    <group
      ref={groupRef}
      position={[x, 0, z]}
      rotation={[0, Math.PI / 2 + angle, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(project.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Marble museum plinth */}
      <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.52, 0.64]} />
        <meshStandardMaterial map={floorMarble.map} roughness={0.26} metalness={0.22} />
      </mesh>

      {/* Sculpted brushed-chrome outer gallery easel */}
      <mesh position={[0, 1.88, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.42, 2.68, 0.16]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color={isActive || hovered ? '#FFFFFF' : '#D4DAE3'}
          roughness={0.12}
          metalness={0.96}
        />
      </mesh>

      {/* High-contrast inner architectural screen plate */}
      <mesh position={[0, 1.88, 0.09]}>
        <boxGeometry args={[1.26, 2.48, 0.02]} />
        <meshStandardMaterial
          color={isActive ? '#12161D' : '#F8F7F4'}
          roughness={0.24}
          metalness={0.22}
        />
      </mesh>

      {/* Subtle glass overlay for museum showcase reflection */}
      <mesh position={[0, 1.88, 0.105]}>
        <planeGeometry args={[1.24, 2.46]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          roughness={0.08}
          metalness={0.1}
          transparent
          opacity={isActive ? 0.09 : 0.06}
        />
      </mesh>

      {/* Museum picture light bar */}
      <mesh position={[0, 3.28, 0.18]}>
        <boxGeometry args={[0.96, 0.042, 0.06]} />
        <meshStandardMaterial
          color="#FFF8EC"
          emissive="#FFE4B5"
          emissiveIntensity={isActive ? 2.8 : hovered ? 1.8 : 0.75}
        />
      </mesh>

      <Text
        position={[0, 2.8, 0.12]}
        fontSize={0.12}
        letterSpacing={0.24}
        color={isActive ? '#C5CCD6' : '#6C737F'}
        anchorX="center"
        anchorY="middle"
      >
        {`EXHIBIT ${project.index}`}
      </Text>

      <Text
        position={[0, 2.26, 0.12]}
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
        position={[0, 1.66, 0.12]}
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
        position={[0, 1.15, 0.12]}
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
}

/**
 * Scene 6: Projects Exhibition Gallery — located off the left hallway door at [-12, 0, -18].
 * Grand curved museum gallery showcasing all 7 verified projects on animated marble & chrome monoliths.
 */
export function ProjectsRoom({ active = false, activeProjectId, onSelectProject, reducedMotion = false }) {
  const floorMarble = useMemo(() => getMarbleTextures(5, 5), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(8, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group position={[-12, 0, -18]}>
      {active && (
        <>
          <pointLight position={[-1.5, 4.8, 0]} intensity={17} distance={21} decay={2} color="#FFF5E4" />
          <VolumetricLightBeam
            position={[-1.4, 3.0, 0]}
            topRadius={2.0}
            bottomRadius={3.4}
            height={6.0}
            color="#FFF3DC"
            opacity={0.075}
            reducedMotion={reducedMotion}
          />
        </>
      )}

      {/* Grand Carrara marble gallery floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14.4, 13.4]} />
        <meshStandardMaterial
          map={floorMarble.map}
          roughnessMap={floorMarble.roughnessMap}
          roughness={0.22}
          metalness={0.22}
        />
      </mesh>

      {/* Fluted architectural gallery walls */}
      <mesh position={[-6.4, 3.2, 0]} receiveShadow>
        <boxGeometry args={[0.3, 6.4, 13.4]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} />
      </mesh>
      <mesh position={[0, 3.2, -6.4]} receiveShadow>
        <boxGeometry args={[13.4, 6.4, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>
      <mesh position={[0, 3.2, 6.4]} receiveShadow>
        <boxGeometry args={[13.4, 6.4, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>

      {/* Coffered ceiling & warm museum skylight */}
      <mesh position={[0, 6.3, 0]}>
        <boxGeometry args={[14.4, 0.25, 13.4]} />
        <meshStandardMaterial color="#F2F0EC" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[-1.4, 6.12, 0]}>
        <boxGeometry args={[5.8, 0.06, 6.8]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#FFF0D2" emissiveIntensity={1.35} />
      </mesh>

      {/* Circular brushed-chrome gallery track inlay */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.4, 0.012, 0]}>
        <ringGeometry args={[4.4, 4.54, 64]} />
        <meshStandardMaterial color="#C8CFD9" roughness={0.14} metalness={0.96} />
      </mesh>

      {/* 7 Interactive Architectural Project Monoliths */}
      {PROJECTS.map((project, idx) => {
        const angle = -0.9 + (idx / (PROJECTS.length - 1)) * 1.8;
        const radius = 4.65;
        const x = -0.4 - Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const isActive = activeProjectId === project.id;

        return (
          <ProjectMonolith
            key={project.id}
            project={project}
            x={x}
            z={z}
            angle={angle}
            isActive={isActive}
            onSelect={onSelectProject}
            floorMarble={floorMarble}
            brushedMetal={brushedMetal}
          />
        );
      })}

      <Text
        position={[-6.15, 4.7, 0]}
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
