import React, { useMemo } from 'react';
import { MeshReflectorMaterial, Sparkles } from '@react-three/drei';
import { RoomDoor } from '@three/Doors/RoomDoor';
import { VolumetricLightBeam } from '@three/Effects/VolumetricLightBeam';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

const HALLWAY_DOORS = [
  { id: 'about', index: '01', label: 'ABOUT', position: [-3.54, 0, -6], rotation: [0, Math.PI / 2, 0], lightColor: '#FFE8C2' },
  { id: 'skills', index: '02', label: 'SKILLS', position: [3.54, 0, -12], rotation: [0, -Math.PI / 2, 0], lightColor: '#DCEBFF' },
  { id: 'projects', index: '03', label: 'PROJECTS', position: [-3.54, 0, -18], rotation: [0, Math.PI / 2, 0], lightColor: '#FFF1D4' },
  { id: 'achievements', index: '04', label: 'ACHIEVEMENTS', position: [3.54, 0, -24], rotation: [0, -Math.PI / 2, 0], lightColor: '#FFE6BE' },
  { id: 'contact', index: '05', label: 'CONTACT', position: [0, 0, -31.75], rotation: [0, 0, 0], lightColor: '#FFF4DE' },
];

const RIB_Z = [-1, -3.6, -9, -15, -21, -27, -30.4];
const SKYLIGHT_Z = [-2.3, -8.5, -14.5, -20.5, -26.5];
// Recessed illuminated architectural glass vitrines opposite each door
const WALL_NICHES = [
  { x: 3.52, z: -6, rotY: -Math.PI / 2, shape: 'octa' },
  { x: -3.52, z: -12, rotY: Math.PI / 2, shape: 'torus' },
  { x: 3.52, z: -18, rotY: -Math.PI / 2, shape: 'ico' },
  { x: -3.52, z: -24, rotY: Math.PI / 2, shape: 'torus' },
];

/**
 * Luxury Architectural Gallery Corridor with tall 6.4m ceilings, reflective Carrara marble floor,
 * volumetric skylight shafts, fluted walls, illuminated glass-and-chrome wall vitrines opposite
 * every doorway, brushed-chrome datum rails, and 5 physical double doors.
 */
export function MainHallway({ activeScene, onSelectRoom, reducedMotion, isMobile = false }) {
  const floorMarble = useMemo(() => getMarbleTextures(3, 14), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(16, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group>
      {!reducedMotion && !isMobile && (
        <Sparkles
          count={32}
          scale={[5.2, 4.8, 29]}
          position={[0, 3.0, -15]}
          size={1.45}
          speed={0.16}
          opacity={0.3}
          color="#FFF3DC"
        />
      )}

      {/* Reflective Carrara Marble Gallery Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -15]} receiveShadow>
        <planeGeometry args={[7.4, 34.4]} />
        {isMobile ? (
          <meshStandardMaterial
            map={floorMarble.map}
            roughnessMap={floorMarble.roughnessMap}
            roughness={0.22}
            metalness={0.25}
          />
        ) : (
          <MeshReflectorMaterial
            map={floorMarble.map}
            roughnessMap={floorMarble.roughnessMap}
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.85}
            mixStrength={0.46}
            roughness={0.2}
            depthScale={0.5}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.25}
            color="#F5F4F1"
            metalness={0.2}
            mirror={0.38}
          />
        )}
      </mesh>

      {/* Brushed Chrome & Dark Graphite Floor Perspective Inlays */}
      {[-1.58, 1.58].map((x) => (
        <mesh key={x} position={[x, 0.008, -15]}>
          <boxGeometry args={[0.048, 0.008, 33.4]} />
          <meshStandardMaterial
            map={brushedMetal.map}
            color="#C4CBD6"
            roughness={0.14}
            metalness={0.96}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.006, -15]}>
        <boxGeometry args={[0.028, 0.006, 32.8]} />
        <meshStandardMaterial color="#252932" roughness={0.28} metalness={0.72} />
      </mesh>

      {/* Tall 6.4m Left & Right Fluted Architectural Corridor Walls */}
      <mesh position={[-3.72, 3.2, -15]} receiveShadow>
        <boxGeometry args={[0.3, 6.4, 34.4]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} />
      </mesh>
      <mesh position={[3.72, 3.2, -15]} receiveShadow>
        <boxGeometry args={[0.3, 6.4, 34.4]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} />
      </mesh>

      {/* Terminal End Wall */}
      <mesh position={[0, 3.2, -32.15]} receiveShadow>
        <boxGeometry args={[7.8, 6.4, 0.35]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.44} metalness={0.06} />
      </mesh>

      {/* Dark Graphite Skirting & Dual Horizontal Chrome Datum Rails */}
      {[-3.55, 3.55].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.09, -15]}>
            <boxGeometry args={[0.05, 0.18, 34.2]} />
            <meshStandardMaterial color="#20242D" roughness={0.28} metalness={0.74} />
          </mesh>
          <mesh position={[x, 0.2, -15]}>
            <boxGeometry args={[0.06, 0.026, 34.2]} />
            <meshStandardMaterial color="#CFD5DF" roughness={0.14} metalness={0.95} />
          </mesh>
          <mesh position={[x, 5.05, -15]}>
            <boxGeometry args={[0.05, 0.036, 34.2]} />
            <meshStandardMaterial color="#C8CFD9" roughness={0.14} metalness={0.95} />
          </mesh>
        </group>
      ))}

      {/* Sculptural Glass-and-Chrome Wall Vitrines opposite each door */}
      {WALL_NICHES.map((niche, idx) => (
        <group key={idx} position={[niche.x, 2.32, niche.z]} rotation={[0, niche.rotY, 0]}>
          {/* Outer brushed-chrome bezel */}
          <mesh>
            <boxGeometry args={[2.18, 2.95, 0.06]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#D4DAE3"
              roughness={0.16}
              metalness={0.94}
            />
          </mesh>
          {/* Deep architectural slate backing */}
          <mesh position={[0, 0, 0.035]}>
            <boxGeometry args={[1.98, 2.75, 0.03]} />
            <meshStandardMaterial color="#ECEAE5" roughness={0.36} metalness={0.12} />
          </mesh>
          {/* Top cove LED wash */}
          <mesh position={[0, 1.31, 0.075]}>
            <boxGeometry args={[1.72, 0.038, 0.04]} />
            <meshStandardMaterial color="#FFF8EC" emissive="#FFE5BA" emissiveIntensity={1.8} />
          </mesh>
          {/* Miniature marble & chrome architectural sculpture plinth */}
          <mesh position={[0, -0.82, 0.14]} castShadow>
            <boxGeometry args={[0.72, 0.72, 0.24]} />
            <meshStandardMaterial map={floorMarble.map} roughness={0.26} metalness={0.22} />
          </mesh>
          <mesh position={[0, -0.04, 0.16]} rotation={[0.45, 0.65, 0]} castShadow>
            {niche.shape === 'octa' && <octahedronGeometry args={[0.3, 0]} />}
            {niche.shape === 'torus' && <torusGeometry args={[0.26, 0.05, 16, 40]} />}
            {niche.shape === 'ico' && <icosahedronGeometry args={[0.28, 0]} />}
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#D8DFE9"
              roughness={0.1}
              metalness={0.98}
            />
          </mesh>
          {/* Subtle glass vitrine pane */}
          <mesh position={[0, 0, 0.27]}>
            <planeGeometry args={[1.94, 2.7]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              roughness={0.08}
              metalness={0.12}
              transparent
              opacity={0.14}
            />
          </mesh>
        </group>
      ))}

      {/* Tall Coffered Ceiling Deck */}
      <mesh position={[0, 6.4, -15]}>
        <boxGeometry args={[7.8, 0.28, 34.6]} />
        <meshStandardMaterial color="#F2F0EC" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Sculptural Ceiling Arches / Ribs & Wall Pilasters */}
      {RIB_Z.map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-3.48, 3.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.26, 6.4, 0.34]} />
            <meshStandardMaterial color="#ECEAE6" roughness={0.34} metalness={0.14} />
          </mesh>
          <mesh position={[3.48, 3.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.26, 6.4, 0.34]} />
            <meshStandardMaterial color="#ECEAE6" roughness={0.34} metalness={0.14} />
          </mesh>
          <mesh position={[0, 6.1, 0]} castShadow>
            <boxGeometry args={[7.1, 0.36, 0.34]} />
            <meshStandardMaterial color="#ECEAE6" roughness={0.34} metalness={0.14} />
          </mesh>
          <mesh position={[0, 5.9, 0]}>
            <boxGeometry args={[6.9, 0.035, 0.12]} />
            <meshStandardMaterial color="#C8CFD9" roughness={0.14} metalness={0.95} />
          </mesh>
        </group>
      ))}

      {/* Warm Architectural Skylight Diffuser Bays + Volumetric Daylight Shafts */}
      {SKYLIGHT_Z.map((z, idx) => (
        <group key={z} position={[0, 6.24, z]}>
          <mesh>
            <boxGeometry args={[3.7, 0.06, 3.3]} />
            <meshStandardMaterial
              color="#FFFDF8"
              emissive="#FFF1D6"
              emissiveIntensity={1.35}
              roughness={0.2}
            />
          </mesh>
          {!isMobile && idx % 2 === 0 && (
            <VolumetricLightBeam
              position={[0, -3.1, 0]}
              topRadius={1.35}
              bottomRadius={2.35}
              height={6.1}
              color="#FFF3DB"
              opacity={0.075}
              reducedMotion={reducedMotion}
            />
          )}
        </group>
      ))}

      {/* Five Interactive Physical 3D Double Doors */}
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
}
