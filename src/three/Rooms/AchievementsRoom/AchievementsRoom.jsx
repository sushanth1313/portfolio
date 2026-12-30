import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { ACHIEVEMENTS } from '@data/achievements';
import { VolumetricLightBeam } from '@three/Effects/VolumetricLightBeam';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

function AwardCrest({ idx, height, brushedMetal, reducedMotion }) {
  const crestRef = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion || !crestRef.current) return;
    crestRef.current.rotation.y += delta * 0.45;
    crestRef.current.position.y = height + 0.48 + Math.sin(state.clock.elapsedTime * 1.3 + idx) * 0.04;
  });

  return (
    <group ref={crestRef} position={[0, height + 0.48, 0]}>
      <mesh castShadow>
        {idx === 0 && <octahedronGeometry args={[0.26, 0]} />}
        {idx === 1 && <icosahedronGeometry args={[0.24, 0]} />}
        {idx === 2 && <torusGeometry args={[0.22, 0.055, 16, 40]} />}
        {idx >= 3 && <dodecahedronGeometry args={[0.23, 0]} />}
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#DCE3EC"
          roughness={0.08}
          metalness={0.98}
        />
      </mesh>
    </group>
  );
}

/**
 * Scene 7: Achievements Hall of Honor — located off the right hallway door at [11, 0, -24].
 * Symmetrical gallery showcasing the 4 verified achievements on marble & chrome pedestals.
 */
export function AchievementsRoom({ active = false, reducedMotion = false }) {
  const floorMarble = useMemo(() => getMarbleTextures(4, 4), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(6, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group position={[11, 0, -24]}>
      {active && (
        <>
          <pointLight position={[1.4, 4.6, 0]} intensity={15} distance={19} decay={2} color="#FFF4E0" />
          <VolumetricLightBeam
            position={[1.8, 2.9, 0]}
            topRadius={1.6}
            bottomRadius={2.8}
            height={5.8}
            color="#FFF2D6"
            opacity={0.075}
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

      {/* Coffered ceiling & warm skylight */}
      <mesh position={[0, 6.1, 0]}>
        <boxGeometry args={[12.4, 0.24, 11.4]} />
        <meshStandardMaterial color="#F2F0EC" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[1.5, 5.94, 0]}>
        <boxGeometry args={[4.4, 0.06, 5.4]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#FFF0D2" emissiveIntensity={1.3} />
      </mesh>

      {/* 4 Symmetrically Placed Marble & Brushed-Chrome Achievement Pedestals */}
      {ACHIEVEMENTS.map((item, idx) => {
        const count = ACHIEVEMENTS.length;
        const spacing = 2.05;
        const z = -((count - 1) * spacing) / 2 + idx * spacing;
        const height = idx === 0 ? 1.66 : idx === 1 ? 1.54 : 1.42;

        return (
          <group key={item.id} position={[2.6, 0, z]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.28, height, 0.74]} />
              <meshStandardMaterial map={floorMarble.map} roughness={0.24} metalness={0.24} />
            </mesh>
            {/* Dark metallic crown cap */}
            <mesh position={[0, height + 0.03, 0]}>
              <boxGeometry args={[1.32, 0.06, 0.78]} />
              <meshStandardMaterial color="#1B1F27" roughness={0.2} metalness={0.86} />
            </mesh>
            {/* Floating rotating brushed-chrome award sculpture */}
            <AwardCrest
              idx={idx}
              height={height}
              brushedMetal={brushedMetal}
              reducedMotion={reducedMotion}
            />
            <Text
              position={[0, height - 0.3, 0.39]}
              fontSize={0.102}
              maxWidth={1.08}
              textAlign="center"
              color="#141619"
              anchorX="center"
              anchorY="middle"
            >
              {item.title.toUpperCase()}
            </Text>
            <Text
              position={[0, height - 0.62, 0.39]}
              fontSize={0.075}
              maxWidth={1.08}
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
        position={[5.15, 4.45, 0]}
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
