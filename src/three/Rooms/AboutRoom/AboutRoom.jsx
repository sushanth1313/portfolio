import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

/**
 * Scene 4: About Room — architectural white marble & brushed-chrome sanctuary at [-11, 0, -6].
 * Serves as the live 3D architectural environment behind the balanced two-column About Stage
 * (so the prominent portrait and About Me panel never collide at any screen resolution).
 */
export function AboutRoom({ active = false, reducedMotion = false }) {
  const sculptureRef = useRef(null);

  const floorMarble = useMemo(() => getMarbleTextures(4, 4), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(6, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  useFrame((state, delta) => {
    if (!active || reducedMotion || !sculptureRef.current) return;
    sculptureRef.current.rotation.y += delta * 0.22;
    sculptureRef.current.position.y = 2.0 + Math.sin(state.clock.elapsedTime * 1.1) * 0.06;
  });

  return (
    <group position={[-11, 0, -6]}>
      {active && (
        <pointLight position={[-1.4, 4.4, 0]} intensity={16} distance={18} decay={2} color="#FFF3DF" />
      )}

      {/* Carrara marble floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12.4, 11]} />
        <meshStandardMaterial
          map={floorMarble.map}
          roughnessMap={floorMarble.roughnessMap}
          roughness={0.24}
          metalness={0.18}
        />
      </mesh>

      {/* Chrome architectural floor inlay ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-3.2, 0.012, 0]}>
        <ringGeometry args={[2.1, 2.2, 64]} />
        <meshStandardMaterial color="#C8CFD9" roughness={0.14} metalness={0.96} />
      </mesh>

      {/* Fluted architectural gallery walls */}
      <mesh position={[-5.2, 2.9, 0]} receiveShadow>
        <boxGeometry args={[0.3, 5.8, 11]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} />
      </mesh>
      <mesh position={[0, 2.9, -5.2]} receiveShadow>
        <boxGeometry args={[11.4, 5.8, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>
      <mesh position={[0, 2.9, 5.2]} receiveShadow>
        <boxGeometry args={[11.4, 5.8, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>

      {/* Coffered ceiling & warm skylight */}
      <mesh position={[0, 5.7, 0]}>
        <boxGeometry args={[12.4, 0.24, 11]} />
        <meshStandardMaterial color="#F2F0EC" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[-1.8, 5.54, 0]}>
        <boxGeometry args={[4.8, 0.06, 4.8]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#FFF0D2" emissiveIntensity={1.3} />
      </mesh>

      {/* Centered Sculptural Marble Plinth & Floating Chrome Geometric Centerpiece */}
      <mesh position={[-3.4, 0.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.15, 1.25, 0.8, 48]} />
        <meshStandardMaterial map={floorMarble.map} roughness={0.25} metalness={0.22} />
      </mesh>
      <mesh position={[-3.4, 0.82, 0]}>
        <cylinderGeometry args={[1.18, 1.18, 0.04, 48]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#CFD5DF"
          roughness={0.14}
          metalness={0.96}
        />
      </mesh>

      <group ref={sculptureRef} position={[-3.4, 2.0, 0]}>
        <mesh castShadow>
          <octahedronGeometry args={[0.64, 0]} />
          <meshStandardMaterial color="#D8DFE9" roughness={0.1} metalness={0.98} />
        </mesh>
        <mesh rotation={[Math.PI / 4, 0, Math.PI / 4]}>
          <torusGeometry args={[0.98, 0.026, 16, 48]} />
          <meshStandardMaterial color="#B8C0CC" roughness={0.14} metalness={0.96} />
        </mesh>
      </group>

      {/* Engraved Architectural Wall Header */}
      <Text
        position={[-4.98, 4.35, 0]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.36}
        letterSpacing={0.26}
        color="#181B20"
        anchorX="center"
        anchorY="middle"
      >
        01 / ABOUT ME
      </Text>
    </group>
  );
}
