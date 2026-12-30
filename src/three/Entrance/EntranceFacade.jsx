import React, { memo, useMemo } from 'react';
import { ArchitecturalDoubleDoors } from '@three/Doors/ArchitecturalDoubleDoors';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

/**
 * Luxury Warm Ivory, Soft Grey & Charcoal Architectural Entrance Facade.
 * Preserves exact facade geometry and double-door portal while elevating finishes and shadows.
 */
export const EntranceFacade = memo(function EntranceFacade({ doorsOpen, onOpenDoors, reducedMotion }) {
  const plazaMarble = useMemo(() => getMarbleTextures(6, 4), []);
  const flutedWall = useMemo(() => getFlutedWallTextures(6, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group position={[0, 0, 0]}>
      {/* Honed architectural stone exterior plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 7.5]} receiveShadow>
        <planeGeometry args={[30, 14]} />
        <meshStandardMaterial
          map={plazaMarble.map}
          roughnessMap={plazaMarble.roughnessMap}
          color="#DBD9D3"
          roughness={0.3}
          metalness={0.12}
        />
      </mesh>

      {/* Subtle neutral-white recessed approach channels */}
      {[-1.85, 1.85].map((x) => (
        <mesh key={x} position={[x, 0.012, 6.4]}>
          <boxGeometry args={[0.042, 0.012, 8.6]} />
          <meshStandardMaterial
            color="#F4F3EE"
            emissive="#F0EFEA"
            emissiveIntensity={0.85}
          />
        </mesh>
      ))}

      {/* Warm ivory fluted architectural facade walls */}
      <mesh position={[-5.6, 3.4, 2]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 6.8, 0.56]} />
        <meshStandardMaterial
          map={flutedWall.map}
          color="#E4E3DD"
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>
      <mesh position={[5.6, 3.4, 2]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 6.8, 0.56]} />
        <meshStandardMaterial
          map={flutedWall.map}
          color="#E4E3DD"
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>

      {/* Soft-grey upper facade frieze lintel */}
      <mesh position={[0, 6.05, 2]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 1.5, 0.58]} />
        <meshStandardMaterial color="#D8D7D1" roughness={0.44} metalness={0.08} />
      </mesh>

      {/* Soft-grey & brushed-silver monumental columns */}
      {[-6.2, -3.9, -2.35, 2.35, 3.9, 6.2].map((x) => (
        <group key={x} position={[x, 3.4, 2.45]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.32, 6.8, 0.34]} />
            <meshStandardMaterial color="#D5D4CE" roughness={0.38} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0, 0.18]}>
            <boxGeometry args={[0.05, 6.8, 0.03]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#C2C6CE"
              roughness={0.22}
              metalness={0.86}
            />
          </mesh>
        </group>
      ))}

      {/* Overhanging cantilevered gallery canopy with charcoal architectural edge */}
      <mesh position={[0, 6.85, 4.1]} castShadow receiveShadow>
        <boxGeometry args={[19, 0.34, 4.6]} />
        <meshStandardMaterial color="#D9D8D2" roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[0, 6.72, 6.42]} castShadow>
        <boxGeometry args={[19, 0.1, 0.08]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#1A1C20"
          roughness={0.34}
          metalness={0.62}
        />
      </mesh>

      {/* Physical Animated Warm Ivory Double Doors */}
      <ArchitecturalDoubleDoors
        isOpen={doorsOpen}
        onClick={onOpenDoors}
        reducedMotion={reducedMotion}
        position={[0, 0, 2]}
      />
    </group>
  );
});
