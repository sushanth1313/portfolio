import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles, Text } from '@react-three/drei';
import { VolumetricLightBeam } from '@three/Effects/VolumetricLightBeam';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

const PILASTER_ANGLES = [-1.85, -1.25, -0.62, 0, 0.62, 1.25, 1.85];

/**
 * Scene 8: Contact Rotunda — monumental circular architectural sanctuary at [0, 0, -39].
 * Features sunlit volumetric oculus shaft, colonnade pilasters, and triple counter-rotating chrome gyroscope.
 */
export function ContactRoom({ active = false, reducedMotion = false }) {
  const outerRingRef = useRef(null);
  const midRingRef = useRef(null);
  const coreRef = useRef(null);
  const floorMarble = useMemo(() => getMarbleTextures(4, 4), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(12, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  useFrame((state, delta) => {
    if (!active || reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += delta * 0.24;
      outerRingRef.current.rotation.x = Math.sin(t * 0.55) * 0.18;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y -= delta * 0.36;
      midRingRef.current.rotation.z += delta * 0.2;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.5;
      coreRef.current.position.y = 2.24 + Math.sin(t * 1.1) * 0.06;
    }
  });

  return (
    <group position={[0, 0, -39]}>
      {active && (
        <>
          <pointLight position={[0, 5.2, -1.8]} intensity={18} distance={20} decay={2} color="#FFF4E0" />
          <VolumetricLightBeam
            position={[0, 3.1, -2.0]}
            topRadius={2.4}
            bottomRadius={3.4}
            height={6.2}
            color="#FFF3DB"
            opacity={0.095}
            reducedMotion={reducedMotion}
          />
          {!reducedMotion && (
            <Sparkles
              count={28}
              scale={[7.2, 4.8, 7.2]}
              position={[0, 2.8, -1.8]}
              size={1.6}
              speed={0.18}
              opacity={0.34}
              color="#FFF4DF"
            />
          )}
        </>
      )}

      {/* Circular Carrara marble rotunda floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[7.8, 64]} />
        <meshStandardMaterial
          map={floorMarble.map}
          roughnessMap={floorMarble.roughnessMap}
          roughness={0.22}
          metalness={0.22}
        />
      </mesh>

      {/* Concentric brushed-chrome & obsidian floor rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[3.1, 3.24, 64]} />
        <meshStandardMaterial color="#CFD5DF" roughness={0.12} metalness={0.96} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[5.2, 5.28, 64]} />
        <meshStandardMaterial color="#20242D" roughness={0.26} metalness={0.78} />
      </mesh>

      {/* Curved fluted rotunda wall */}
      <mesh position={[0, 3.2, 0]}>
        <cylinderGeometry args={[7.5, 7.5, 6.4, 48, 1, true, Math.PI * 0.22, Math.PI * 1.56]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.44} metalness={0.06} side={2} />
      </mesh>

      {/* Architectural rotunda colonnade pilasters */}
      {PILASTER_ANGLES.map((angle, idx) => {
        const r = 7.15;
        const px = Math.sin(angle) * r;
        const pz = -Math.cos(angle) * r;
        return (
          <group key={idx} position={[px, 3.2, pz]} rotation={[0, -angle, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.34, 6.4, 0.34]} />
              <meshStandardMaterial color="#ECEAE6" roughness={0.32} metalness={0.16} />
            </mesh>
            <mesh position={[0, 0, 0.18]}>
              <boxGeometry args={[0.04, 6.1, 0.03]} />
              <meshStandardMaterial color="#CFD5DF" roughness={0.12} metalness={0.96} />
            </mesh>
          </group>
        );
      })}

      {/* Warm sunlit architectural oculus */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 6.15, -2.0]}>
        <circleGeometry args={[3.1, 48]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#FFF0D2" emissiveIntensity={1.55} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 6.12, -2.0]}>
        <ringGeometry args={[3.1, 3.28, 48]} />
        <meshStandardMaterial color="#C8CFD9" roughness={0.14} metalness={0.96} />
      </mesh>

      {/* Central marble plinth & triple counter-rotating brushed-chrome armillary sculpture */}
      <mesh position={[0, 0.4, -2.0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.38, 1.52, 0.8, 48]} />
        <meshStandardMaterial map={floorMarble.map} roughness={0.22} metalness={0.26} />
      </mesh>
      <mesh position={[0, 0.82, -2.0]}>
        <cylinderGeometry args={[1.42, 1.42, 0.045, 48]} />
        <meshStandardMaterial color="#1A1E26" roughness={0.18} metalness={0.88} />
      </mesh>

      <group position={[0, 2.24, -2.0]}>
        <group ref={outerRingRef}>
          <mesh castShadow>
            <torusGeometry args={[1.04, 0.062, 24, 64]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#DCE3EC"
              roughness={0.08}
              metalness={0.98}
            />
          </mesh>
        </group>
        <group ref={midRingRef}>
          <mesh rotation={[Math.PI / 2, 0.45, 0]} castShadow>
            <torusGeometry args={[0.72, 0.04, 20, 48]} />
            <meshStandardMaterial color="#C8D0DC" roughness={0.1} metalness={0.96} />
          </mesh>
        </group>
      </group>

      <mesh ref={coreRef} position={[0, 2.24, -2.0]} castShadow>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.06} metalness={1.0} />
      </mesh>

      <Text
        position={[0, 4.4, -6.8]}
        fontSize={0.38}
        letterSpacing={0.28}
        color="#181B20"
        anchorX="center"
        anchorY="middle"
      >
        05 / CONTACT
      </Text>
    </group>
  );
}
