import React, { useMemo } from 'react';
import { Text } from '@react-three/drei';
import { WORKING_SKILLS } from '@data/skills';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

/**
 * Scene 5: Skills Room — located off the right hallway door at [11, 0, -12].
 * Curved marble & brushed-chrome technical exhibition with 7 clickable totems.
 */
export function SkillsRoom({ active = false, selectedSkillId, onSelectSkill }) {
  const floorMarble = useMemo(() => getMarbleTextures(4, 4), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(6, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group position={[11, 0, -12]}>
      {active && (
        <pointLight position={[1.2, 4.4, 0]} intensity={14} distance={18} decay={2} color="#FFF4E0" />
      )}

      {/* Carrara marble floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12.4, 11.4]} />
        <meshStandardMaterial
          map={floorMarble.map}
          roughnessMap={floorMarble.roughnessMap}
          roughness={0.26}
          metalness={0.18}
        />
      </mesh>

      {/* Chrome exhibition arc inlay on floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.012, 0]}>
        <ringGeometry args={[3.8, 3.92, 64]} />
        <meshStandardMaterial color="#C8CFD9" roughness={0.16} metalness={0.94} />
      </mesh>

      {/* Fluted walls */}
      <mesh position={[5.4, 2.9, 0]} receiveShadow>
        <boxGeometry args={[0.3, 5.8, 11.4]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} />
      </mesh>
      <mesh position={[0, 2.9, -5.4]} receiveShadow>
        <boxGeometry args={[11.4, 5.8, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>
      <mesh position={[0, 2.9, 5.4]} receiveShadow>
        <boxGeometry args={[11.4, 5.8, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>

      {/* Coffered ceiling & warm skylight */}
      <mesh position={[0, 5.7, 0]}>
        <boxGeometry args={[12.4, 0.24, 11.4]} />
        <meshStandardMaterial color="#F2F0EC" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[1.5, 5.54, 0]}>
        <boxGeometry args={[4.4, 0.06, 5.6]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#FFF0D2" emissiveIntensity={1.25} />
      </mesh>

      {/* 7 Clickable Architectural Skill Totems */}
      {WORKING_SKILLS.map((category, idx) => {
        const angle = -0.8 + (idx / (WORKING_SKILLS.length - 1)) * 1.6;
        const radius = 3.95;
        const x = 0.2 + Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const isSelected = selectedSkillId === category.id;

        return (
          <group
            key={category.id}
            position={[x, 0, z]}
            rotation={[0, -Math.PI / 2 - angle, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectSkill?.(category.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            {/* Marble plinth base */}
            <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.98, 0.6, 0.56]} />
              <meshStandardMaterial map={floorMarble.map} roughness={0.28} metalness={0.24} />
            </mesh>

            {/* Chrome outer monolith frame */}
            <mesh position={[0, 1.72, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.9, 2.24, 0.14]} />
              <meshStandardMaterial
                map={brushedMetal.map}
                color={isSelected ? '#FFFFFF' : '#D5DBE4'}
                roughness={0.16}
                metalness={0.94}
              />
            </mesh>

            {/* High-contrast inner display plate */}
            <mesh position={[0, 1.72, 0.08]}>
              <boxGeometry args={[0.78, 2.08, 0.02]} />
              <meshStandardMaterial
                color={isSelected ? '#171B22' : '#F8F7F4'}
                roughness={0.28}
                metalness={0.2}
              />
            </mesh>

            {/* Warm active top crown light */}
            <mesh position={[0, 2.86, 0.04]}>
              <boxGeometry args={[0.72, 0.04, 0.08]} />
              <meshStandardMaterial
                color="#FFF8EC"
                emissive="#FFE3B3"
                emissiveIntensity={isSelected ? 2.4 : 0.6}
              />
            </mesh>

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
      })}

      <Text
        position={[5.15, 4.25, 0]}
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
