import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

/**
 * Scene 8: Contact Rotunda — sunlit circular architectural sanctuary at [0, 0, -39].
 */
export function ContactRoom({ active = false, reducedMotion = false }) {
  const ringRef = useRef(null);
  const floorMarble = useMemo(() => getMarbleTextures(4, 4), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(12, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  useFrame((_, delta) => {
    if (!active || reducedMotion || !ringRef.current) return;
    ringRef.current.rotation.y += delta * 0.22;
    ringRef.current.rotation.x = Math.sin(Date.now() * 0.0006) * 0.16;
  });

  return (
    <group position={[0, 0, -39]}>
      {active && (
        <pointLight position={[0, 4.6, -1.5]} intensity={16} distance={18} decay={2} color="#FFF4E0" />
      )}

      {/* Circular Carrara marble rotunda floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[7.6, 64]} />
        <meshStandardMaterial
          map={floorMarble.map}
          roughnessMap={floorMarble.roughnessMap}
          roughness={0.24}
          metalness={0.2}
        />
      </mesh>

      {/* Concentric brushed-chrome floor rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[3.1, 3.22, 64]} />
        <meshStandardMaterial color="#C8CFD9" roughness={0.14} metalness={0.96} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[5.2, 5.26, 64]} />
        <meshStandardMaterial color="#232730" roughness={0.28} metalness={0.75} />
      </mesh>

      {/* Curved fluted rotunda wall */}
      <mesh position={[0, 3.0, 0]}>
        <cylinderGeometry args={[7.4, 7.4, 6.0, 48, 1, true, Math.PI * 0.22, Math.PI * 1.56]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} side={2} />
      </mesh>

      {/* Warm sunlit architectural oculus */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5.7, 0]}>
        <circleGeometry args={[3.0, 48]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#FFF0D2" emissiveIntensity={1.4} />
      </mesh>

      {/* Central marble plinth & levitating chrome ring sculpture */}
      <mesh position={[0, 0.38, -2.0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.35, 1.48, 0.76, 48]} />
        <meshStandardMaterial map={floorMarble.map} roughness={0.24} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.78, -2.0]}>
        <cylinderGeometry args={[1.38, 1.38, 0.04, 48]} />
        <meshStandardMaterial color="#1E222A" roughness={0.2} metalness={0.85} />
      </mesh>

      <group ref={ringRef} position={[0, 2.18, -2.0]}>
        <mesh castShadow>
          <torusGeometry args={[0.96, 0.065, 24, 64]} />
          <meshStandardMaterial
            map={brushedMetal.map}
            color="#D8DFE9"
            roughness={0.1}
            metalness={0.98}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.4, 0]}>
          <torusGeometry args={[0.64, 0.038, 20, 48]} />
          <meshStandardMaterial color="#C3CBD7" roughness={0.12} metalness={0.96} />
        </mesh>
      </group>

      <Text
        position={[0, 4.1, -6.8]}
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
