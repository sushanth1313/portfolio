import React, { useMemo } from 'react';
import { ArchitecturalDoubleDoors } from '@three/Doors/ArchitecturalDoubleDoors';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

/**
 * Monumental White Carrara Marble & Brushed Chrome Architectural Entrance Facade.
 */
export function EntranceFacade({ doorsOpen, onOpenDoors, reducedMotion }) {
  const plazaMarble = useMemo(() => getMarbleTextures(6, 4), []);
  const flutedWall = useMemo(() => getFlutedWallTextures(6, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group position={[0, 0, 0]}>
      {/* Carrara marble exterior plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 7.5]} receiveShadow>
        <planeGeometry args={[30, 14]} />
        <meshStandardMaterial
          map={plazaMarble.map}
          roughnessMap={plazaMarble.roughnessMap}
          roughness={0.28}
          metalness={0.14}
        />
      </mesh>

      {/* Recessed warm entrance approach light channels */}
      {[-1.85, 1.85].map((x) => (
        <mesh key={x} position={[x, 0.012, 6.4]}>
          <boxGeometry args={[0.045, 0.012, 8.6]} />
          <meshStandardMaterial
            color="#FFF5E4"
            emissive="#FFE4B8"
            emissiveIntensity={1.2}
          />
        </mesh>
      ))}

      {/* Fluted architectural marble facade walls */}
      <mesh position={[-5.6, 3.4, 2]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 6.8, 0.56]} />
        <meshStandardMaterial map={flutedWall.map} roughness={0.44} metalness={0.08} />
      </mesh>
      <mesh position={[5.6, 3.4, 2]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 6.8, 0.56]} />
        <meshStandardMaterial map={flutedWall.map} roughness={0.44} metalness={0.08} />
      </mesh>

      {/* Upper facade frieze lintel */}
      <mesh position={[0, 6.05, 2]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 1.5, 0.58]} />
        <meshStandardMaterial color="#F7F6F3" roughness={0.38} metalness={0.1} />
      </mesh>

      {/* Brushed silver monumental columns */}
      {[-6.2, -3.9, -2.35, 2.35, 3.9, 6.2].map((x) => (
        <group key={x} position={[x, 3.4, 2.45]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.32, 6.8, 0.34]} />
            <meshStandardMaterial color="#F4F3F0" roughness={0.32} metalness={0.14} />
          </mesh>
          <mesh position={[0, 0, 0.18]}>
            <boxGeometry args={[0.05, 6.8, 0.03]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#C8CFD9"
              roughness={0.16}
              metalness={0.94}
            />
          </mesh>
        </group>
      ))}

      {/* Overhanging cantilevered gallery canopy */}
      <mesh position={[0, 6.85, 4.1]} castShadow receiveShadow>
        <boxGeometry args={[19, 0.34, 4.6]} />
        <meshStandardMaterial color="#F5F4F1" roughness={0.34} metalness={0.14} />
      </mesh>
      <mesh position={[0, 6.72, 6.42]}>
        <boxGeometry args={[19, 0.1, 0.08]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#1D2128"
          roughness={0.22}
          metalness={0.85}
        />
      </mesh>

      {/* Physical Animated Double Doors */}
      <ArchitecturalDoubleDoors
        isOpen={doorsOpen}
        onClick={onOpenDoors}
        reducedMotion={reducedMotion}
        position={[0, 0, 2]}
      />
    </group>
  );
}
