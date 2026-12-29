import React, { useMemo } from 'react';
import { Text } from '@react-three/drei';
import { ACHIEVEMENTS } from '@data/achievements';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

/**
 * Scene 7: Achievements Hall of Honor — located off the right hallway door at [11, 0, -24].
 */
export function AchievementsRoom({ active = false }) {
  const floorMarble = useMemo(() => getMarbleTextures(4, 4), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(6, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group position={[11, 0, -24]}>
      {active && (
        <pointLight position={[1.4, 4.4, 0]} intensity={14} distance={18} decay={2} color="#FFF4E0" />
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
        <boxGeometry args={[4.4, 0.06, 5.2]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#FFF0D2" emissiveIntensity={1.25} />
      </mesh>

      {/* 5 Tiered Marble & Brushed-Chrome Achievement Pedestals */}
      {ACHIEVEMENTS.map((item, idx) => {
        const z = -3.4 + idx * 1.7;
        const height = idx === 0 ? 1.65 : idx === 1 ? 1.5 : 1.35;

        return (
          <group key={item.id} position={[2.6, 0, z]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.18, height, 0.7]} />
              <meshStandardMaterial map={floorMarble.map} roughness={0.26} metalness={0.24} />
            </mesh>
            {/* Dark metallic crown cap */}
            <mesh position={[0, height + 0.03, 0]}>
              <boxGeometry args={[1.22, 0.06, 0.74]} />
              <meshStandardMaterial color="#1E222A" roughness={0.22} metalness={0.82} />
            </mesh>
            {/* Sculpted brushed-chrome crest */}
            <mesh position={[0, height + 0.44, 0]} castShadow>
              <boxGeometry args={[0.38, 0.62, 0.1]} />
              <meshStandardMaterial
                map={brushedMetal.map}
                color="#D4DAE3"
                roughness={0.12}
                metalness={0.96}
              />
            </mesh>
            <Text
              position={[0, height - 0.28, 0.37]}
              fontSize={0.105}
              maxWidth={1.0}
              textAlign="center"
              color="#141619"
              anchorX="center"
              anchorY="middle"
            >
              {item.title.toUpperCase()}
            </Text>
            <Text
              position={[0, height - 0.56, 0.37]}
              fontSize={0.075}
              maxWidth={1.0}
              textAlign="center"
              color="#525964"
              anchorX="center"
              anchorY="middle"
            >
              {item.highlight}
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
        04 / ACHIEVEMENTS
      </Text>
    </group>
  );
}
