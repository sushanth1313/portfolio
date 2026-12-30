import React, { memo, useMemo } from 'react';
import { MeshReflectorMaterial, Sparkles } from '@react-three/drei';
import { RoomDoor } from '@three/Doors/RoomDoor';
import { VolumetricLightBeam } from '@three/Effects/VolumetricLightBeam';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

const HALLWAY_DOORS = [
  { id: 'about', index: '01', label: 'ABOUT', position: [-3.54, 0, -6], rotation: [0, Math.PI / 2, 0], lightColor: '#F6F5F1' },
  { id: 'skills', index: '02', label: 'SKILLS', position: [3.54, 0, -12], rotation: [0, -Math.PI / 2, 0], lightColor: '#F3F4F6' },
  { id: 'projects', index: '03', label: 'PROJECTS', position: [-3.54, 0, -18], rotation: [0, Math.PI / 2, 0], lightColor: '#F6F5F1' },
  { id: 'achievements', index: '04', label: 'ACHIEVEMENTS', position: [3.54, 0, -24], rotation: [0, -Math.PI / 2, 0], lightColor: '#F4F3EE' },
  { id: 'contact', index: '05', label: 'CONTACT', position: [0, 0, -31.75], rotation: [0, 0, 0], lightColor: '#F6F5F1' },
];

const RIB_Z = [-1, -3.6, -9, -15, -21, -27, -30.4];
const SKYLIGHT_Z = [-2.3, -8.5, -14.5, -20.5, -26.5];
const WALL_NICHES = [
  { x: 3.52, z: -6, rotY: -Math.PI / 2, shape: 'octa' },
  { x: -3.52, z: -12, rotY: Math.PI / 2, shape: 'torus' },
  { x: 3.52, z: -18, rotY: -Math.PI / 2, shape: 'ico' },
  { x: -3.52, z: -24, rotY: Math.PI / 2, shape: 'torus' },
];

/**
 * Luxury Architectural Gallery Corridor — Preserved 6.4m layout upgraded with
 * warm ivory white (#E8E7E2), soft architectural grey (#D2D1CB), refined charcoal
 * (#1C1E22), subtle reflective marble flooring, and calm neutral-white daylighting.
 */
export const MainHallway = memo(function MainHallway({ activeScene, onSelectRoom, reducedMotion, isMobile = false }) {
  const floorMarble = useMemo(() => getMarbleTextures(3, 14), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(16, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group>
      {!reducedMotion && !isMobile && (
        <Sparkles
          count={26}
          scale={[5.2, 4.8, 29]}
          position={[0, 3.0, -15]}
          size={1.25}
          speed={0.14}
          opacity={0.22}
          color="#F5F4EF"
        />
      )}

      {/* Subtle Reflective Honed Marble Gallery Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -15]} receiveShadow>
        <planeGeometry args={[7.4, 34.4]} />
        {isMobile ? (
          <meshStandardMaterial
            map={floorMarble.map}
            roughnessMap={floorMarble.roughnessMap}
            color="#DDDCD6"
            roughness={0.26}
            metalness={0.18}
          />
        ) : (
          <MeshReflectorMaterial
            map={floorMarble.map}
            roughnessMap={floorMarble.roughnessMap}
            blur={[280, 90]}
            resolution={512}
            mixBlur={0.88}
            mixStrength={0.5}
            roughness={0.24}
            depthScale={0.55}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.25}
            color="#DDDCD6"
            metalness={0.16}
            mirror={0.42}
          />
        )}
      </mesh>

      {/* Brushed-Silver & Deep Charcoal Floor Perspective Inlays */}
      {[-1.58, 1.58].map((x) => (
        <mesh key={x} position={[x, 0.008, -15]} receiveShadow>
          <boxGeometry args={[0.048, 0.008, 33.4]} />
          <meshStandardMaterial
            map={brushedMetal.map}
            color="#BFC4CC"
            roughness={0.2}
            metalness={0.88}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.006, -15]}>
        <boxGeometry args={[0.03, 0.006, 32.8]} />
        <meshStandardMaterial color="#1D1F24" roughness={0.36} metalness={0.54} />
      </mesh>

      {/* Tall 6.4m Warm Ivory Fluted Architectural Corridor Walls */}
      <mesh position={[-3.72, 3.2, -15]} receiveShadow>
        <boxGeometry args={[0.3, 6.4, 34.4]} />
        <meshStandardMaterial
          map={wallFluted.map}
          color="#E5E4DE"
          roughness={0.52}
          metalness={0.04}
        />
      </mesh>
      <mesh position={[3.72, 3.2, -15]} receiveShadow>
        <boxGeometry args={[0.3, 6.4, 34.4]} />
        <meshStandardMaterial
          map={wallFluted.map}
          color="#E5E4DE"
          roughness={0.52}
          metalness={0.04}
        />
      </mesh>

      {/* Terminal End Wall */}
      <mesh position={[0, 3.2, -32.15]} receiveShadow>
        <boxGeometry args={[7.8, 6.4, 0.35]} />
        <meshStandardMaterial
          map={wallFluted.map}
          color="#E2E1DB"
          roughness={0.5}
          metalness={0.04}
        />
      </mesh>

      {/* Charcoal Base Skirting & Brushed-Silver Horizontal Datum Rails */}
      {[-3.55, 3.55].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.09, -15]} receiveShadow>
            <boxGeometry args={[0.05, 0.18, 34.2]} />
            <meshStandardMaterial color="#1A1C20" roughness={0.38} metalness={0.48} />
          </mesh>
          <mesh position={[x, 0.2, -15]}>
            <boxGeometry args={[0.06, 0.026, 34.2]} />
            <meshStandardMaterial color="#C4C8D0" roughness={0.22} metalness={0.86} />
          </mesh>
          <mesh position={[x, 5.05, -15]}>
            <boxGeometry args={[0.05, 0.036, 34.2]} />
            <meshStandardMaterial color="#C0C5CD" roughness={0.22} metalness={0.86} />
          </mesh>
        </group>
      ))}

      {/* Sculptural Glass-and-Silver Wall Vitrines with Charcoal Architectural Backing */}
      {WALL_NICHES.map((niche, idx) => (
        <group key={idx} position={[niche.x, 2.32, niche.z]} rotation={[0, niche.rotY, 0]}>
          {/* Outer brushed-silver bezel */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.18, 2.95, 0.06]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#C8CCD4"
              roughness={0.24}
              metalness={0.84}
            />
          </mesh>
          {/* Deep charcoal architectural backing for rich contrast */}
          <mesh position={[0, 0, 0.035]} receiveShadow>
            <boxGeometry args={[1.98, 2.75, 0.03]} />
            <meshStandardMaterial color="#24272C" roughness={0.46} metalness={0.18} />
          </mesh>
          {/* Neutral-white top cove wash */}
          <mesh position={[0, 1.31, 0.075]}>
            <boxGeometry args={[1.72, 0.034, 0.04]} />
            <meshStandardMaterial color="#F6F5F1" emissive="#F4F3EE" emissiveIntensity={1.15} />
          </mesh>
          {/* Honed ivory stone plinth */}
          <mesh position={[0, -0.82, 0.14]} castShadow receiveShadow>
            <boxGeometry args={[0.72, 0.72, 0.24]} />
            <meshStandardMaterial
              map={floorMarble.map}
              color="#E4E3DD"
              roughness={0.32}
              metalness={0.12}
            />
          </mesh>
          {/* Brushed-silver architectural geometric sculpture */}
          <mesh position={[0, -0.04, 0.16]} rotation={[0.45, 0.65, 0]} castShadow>
            {niche.shape === 'octa' && <octahedronGeometry args={[0.3, 0]} />}
            {niche.shape === 'torus' && <torusGeometry args={[0.26, 0.05, 16, 40]} />}
            {niche.shape === 'ico' && <icosahedronGeometry args={[0.28, 0]} />}
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#CFD4DC"
              roughness={0.16}
              metalness={0.92}
            />
          </mesh>
          {/* Subtle glass vitrine pane */}
          <mesh position={[0, 0, 0.27]}>
            <planeGeometry args={[1.94, 2.7]} />
            <meshPhysicalMaterial
              color="#F4F3EE"
              roughness={0.1}
              metalness={0.1}
              transparent
              opacity={0.11}
            />
          </mesh>
        </group>
      ))}

      {/* Soft-Grey Coffered Ceiling Deck */}
      <mesh position={[0, 6.4, -15]}>
        <boxGeometry args={[7.8, 0.28, 34.6]} />
        <meshStandardMaterial color="#D8D7D1" roughness={0.48} metalness={0.06} />
      </mesh>

      {/* Soft-Grey Sculptural Ceiling Ribs & Wall Pilasters */}
      {RIB_Z.map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-3.48, 3.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.26, 6.4, 0.34]} />
            <meshStandardMaterial color="#D2D1CB" roughness={0.44} metalness={0.08} />
          </mesh>
          <mesh position={[3.48, 3.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.26, 6.4, 0.34]} />
            <meshStandardMaterial color="#D2D1CB" roughness={0.44} metalness={0.08} />
          </mesh>
          <mesh position={[0, 6.1, 0]} castShadow>
            <boxGeometry args={[7.1, 0.36, 0.34]} />
            <meshStandardMaterial color="#D2D1CB" roughness={0.44} metalness={0.08} />
          </mesh>
          <mesh position={[0, 5.9, 0]}>
            <boxGeometry args={[6.9, 0.032, 0.12]} />
            <meshStandardMaterial color="#BFC4CC" roughness={0.22} metalness={0.86} />
          </mesh>
        </group>
      ))}

      {/* Restrained Neutral-White Skylight Diffusers + Subtle Daylight Shafts */}
      {SKYLIGHT_Z.map((z, idx) => (
        <group key={z} position={[0, 6.24, z]}>
          <mesh>
            <boxGeometry args={[3.7, 0.06, 3.3]} />
            <meshStandardMaterial
              color="#F5F4F0"
              emissive="#F3F2ED"
              emissiveIntensity={0.92}
              roughness={0.26}
            />
          </mesh>
          {!isMobile && idx % 2 === 0 && (
            <VolumetricLightBeam
              position={[0, -3.1, 0]}
              topRadius={1.35}
              bottomRadius={2.35}
              height={6.1}
              color="#F6F5F1"
              opacity={0.055}
              reducedMotion={reducedMotion}
            />
          )}
        </group>
      ))}

      {/* Five Interactive Warm-Ivory Physical 3D Double Doors */}
      {HALLWAY_DOORS.map((door) => (
        <RoomDoor
          key={door.id}
          index={door.index}
          label={door.label}
          position={door.position}
          rotation={door.rotation}
          lightColor={door.lightColor}
          isOpen={activeScene === door.id}
          onSelect={() => onSelectRoom(door.id)}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
});
