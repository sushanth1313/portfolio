import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { WORKING_SKILLS } from '@data/skills';
import { VolumetricLightBeam } from '@three/Effects/VolumetricLightBeam';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

function SkillTotem({ category, idx, x, z, angle, isSelected, onSelect, floorMarble, brushedMetal, reducedMotion }) {
  const groupRef = useRef(null);
  const haloRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetY = isSelected ? 0.14 : hovered ? 0.06 : 0;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        Math.min(1, delta * 6)
      );
    }
    if (haloRef.current && !reducedMotion) {
      haloRef.current.rotation.y += delta * (isSelected ? 0.9 : 0.3);
      haloRef.current.position.y = 3.18 + Math.sin(state.clock.elapsedTime * 1.6 + idx) * 0.05;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[x, 0, z]}
      rotation={[0, -Math.PI / 2 - angle, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(category.id);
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
      {/* Marble plinth base */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.98, 0.6, 0.56]} />
        <meshStandardMaterial map={floorMarble.map} roughness={0.26} metalness={0.24} />
      </mesh>

      {/* Chrome outer monolith frame */}
      <mesh position={[0, 1.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 2.26, 0.14]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color={isSelected || hovered ? '#FFFFFF' : '#D5DBE4'}
          roughness={0.14}
          metalness={0.95}
        />
      </mesh>

      {/* High-contrast inner display plate */}
      <mesh position={[0, 1.72, 0.08]}>
        <boxGeometry args={[0.78, 2.08, 0.02]} />
        <meshStandardMaterial
          color={isSelected ? '#151921' : '#F8F7F4'}
          roughness={0.26}
          metalness={0.22}
        />
      </mesh>

      {/* Active/hover top crown light */}
      <mesh position={[0, 2.87, 0.04]}>
        <boxGeometry args={[0.74, 0.04, 0.08]} />
        <meshStandardMaterial
          color="#FFF8EC"
          emissive={isSelected ? '#CFE4FF' : '#FFE3B3'}
          emissiveIntensity={isSelected ? 2.8 : hovered ? 1.8 : 0.65}
        />
      </mesh>

      {/* Kinetic floating brushed-chrome halo above active totem */}
      {isSelected && (
        <mesh ref={haloRef} position={[0, 3.18, 0]} rotation={[Math.PI / 2.6, 0, 0]}>
          <torusGeometry args={[0.26, 0.02, 16, 40]} />
          <meshStandardMaterial color="#E6ECF5" roughness={0.08} metalness={0.98} />
        </mesh>
      )}

      <Text
        position={[0, 2.4, 0.105]}
        fontSize={0.1}
        letterSpacing={0.18}
        color={isSelected ? '#B8C0CC' : '#6B7280'}
        anchorX="center"
        anchorY="middle"
      >
        {`0${idx + 1}`}
      </Text>
      <Text
        position={[0, 1.98, 0.105]}
        fontSize={0.105}
        maxWidth={0.68}
        textAlign="center"
        color={isSelected ? '#FFFFFF' : '#141619'}
        anchorX="center"
        anchorY="middle"
      >
        {category.title.toUpperCase()}
      </Text>
      <Text
        position={[0, 1.38, 0.105]}
        fontSize={0.072}
        maxWidth={0.68}
        textAlign="center"
        color={isSelected ? '#D8DEE8' : '#4A505A'}
        anchorX="center"
        anchorY="middle"
      >
        {category.items.slice(0, 4).join(' · ')}
      </Text>
    </group>
  );
}

/**
 * Scene 5: Skills Room — located off the right hallway door at [11, 0, -12].
 * Curved marble & brushed-chrome technical exhibition with 7 interactive animated totems.
 */
export function SkillsRoom({ active = false, selectedSkillId, onSelectSkill, reducedMotion = false }) {
  const floorMarble = useMemo(() => getMarbleTextures(4, 4), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(6, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group position={[11, 0, -12]}>
      {active && (
        <>
          <pointLight position={[1.2, 4.6, 0]} intensity={15} distance={19} decay={2} color="#EEF5FF" />
          <VolumetricLightBeam
            position={[1.5, 2.8, 0]}
            topRadius={1.6}
            bottomRadius={2.8}
            height={5.6}
            color="#E4EEFF"
            opacity={0.07}
            reducedMotion={reducedMotion}
          />
        </>
      )}

      {/* Carrara marble floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12.4, 11.4]} />
        <meshStandardMaterial
          map={floorMarble.map}
          roughnessMap={floorMarble.roughnessMap}
          roughness={0.24}
          metalness={0.2}
        />
      </mesh>

      {/* Chrome exhibition arc inlay on floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.012, 0]}>
        <ringGeometry args={[3.8, 3.92, 64]} />
        <meshStandardMaterial color="#C8CFD9" roughness={0.14} metalness={0.96} />
      </mesh>

      {/* Fluted walls */}
      <mesh position={[5.4, 3.1, 0]} receiveShadow>
        <boxGeometry args={[0.3, 6.2, 11.4]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} />
      </mesh>
      <mesh position={[0, 3.1, -5.4]} receiveShadow>
        <boxGeometry args={[11.4, 6.2, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>
      <mesh position={[0, 3.1, 5.4]} receiveShadow>
        <boxGeometry args={[11.4, 6.2, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>

      {/* Coffered ceiling & skylight */}
      <mesh position={[0, 6.1, 0]}>
        <boxGeometry args={[12.4, 0.24, 11.4]} />
        <meshStandardMaterial color="#F2F0EC" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[1.5, 5.94, 0]}>
        <boxGeometry args={[4.6, 0.06, 5.8]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#EBF3FF" emissiveIntensity={1.3} />
      </mesh>

      {/* 7 Clickable Architectural Skill Totems */}
      {WORKING_SKILLS.map((category, idx) => {
        const angle = -0.8 + (idx / (WORKING_SKILLS.length - 1)) * 1.6;
        const radius = 3.95;
        const x = 0.2 + Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const isSelected = selectedSkillId === category.id;

        return (
          <SkillTotem
            key={category.id}
            category={category}
            idx={idx}
            x={x}
            z={z}
            angle={angle}
            isSelected={isSelected}
            onSelect={onSelectSkill}
            floorMarble={floorMarble}
            brushedMetal={brushedMetal}
            reducedMotion={reducedMotion}
          />
        );
      })}

      <Text
        position={[5.15, 4.45, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.36}
        letterSpacing={0.24}
        color="#181B20"
        anchorX="center"
        anchorY="middle"
      >
        02 / TECHNICAL SKILLS
      </Text>
    </group>
  );
}
