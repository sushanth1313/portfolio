import React, { useMemo } from 'react';
import { MeshReflectorMaterial, Sparkles } from '@react-three/drei';
import { RoomDoor } from '@three/Doors/RoomDoor';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

const HALLWAY_DOORS = [
  { id: 'about', index: '01', label: 'ABOUT', position: [-3.54, 0, -6], rotation: [0, Math.PI / 2, 0] },
  { id: 'skills', index: '02', label: 'SKILLS', position: [3.54, 0, -12], rotation: [0, -Math.PI / 2, 0] },
  { id: 'projects', index: '03', label: 'PROJECTS', position: [-3.54, 0, -18], rotation: [0, Math.PI / 2, 0] },
  { id: 'achievements', index: '04', label: 'ACHIEVEMENTS', position: [3.54, 0, -24], rotation: [0, -Math.PI / 2, 0] },
  { id: 'contact', index: '05', label: 'CONTACT', position: [0, 0, -31.75], rotation: [0, 0, 0] },
];

const RIB_Z = [-1, -4, -9, -15, -21, -27, -30.5];
const SKYLIGHT_Z = [-2.5, -8.5, -14.5, -20.5, -26.5];

/**
 * Luxury Architectural Corridor with reflective white Carrara marble floor,
 * fluted walls, coffered skylight ribs, subtle architectural dust motes, and 5 physical doors.
 */
export function MainHallway({ activeScene, onSelectRoom, reducedMotion, isMobile = false }) {
  const floorMarble = useMemo(() => getMarbleTextures(3, 14), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(16, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  return (
    <group>
      {/* Ultra-subtle sunlit atmospheric dust motes inside corridor skylights */}
      {!reducedMotion && !isMobile && (
        <Sparkles
          count={26}
          scale={[5.2, 4.2, 28]}
          position={[0, 2.8, -15]}
          size={1.4}
          speed={0.18}
          opacity={0.28}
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
            mixStrength={0.42}
            roughness={0.22}
            depthScale={0.5}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.25}
            color="#F5F4F1"
            metalness={0.18}
            mirror={0.35}
          />
        )}
      </mesh>

      {/* Brushed Chrome & Dark Graphite Floor Perspective Inlays */}
      {[-1.55, 1.55].map((x) => (
        <mesh key={x} position={[x, 0.008, -15]}>
          <boxGeometry args={[0.045, 0.008, 33.4]} />
          <meshStandardMaterial
            map={brushedMetal.map}
            color="#C4CBD6"
            roughness={0.16}
            metalness={0.95}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.006, -15]}>
        <boxGeometry args={[0.025, 0.006, 32.8]} />
        <meshStandardMaterial color="#252932" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Left & Right Fluted Architectural Corridor Walls */}
      <mesh position={[-3.72, 2.9, -15]} receiveShadow>
        <boxGeometry args={[0.3, 5.8, 34.4]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>
      <mesh position={[3.72, 2.9, -15]} receiveShadow>
        <boxGeometry args={[0.3, 5.8, 34.4]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>

      {/* Terminal End Wall */}
      <mesh position={[0, 2.9, -32.15]} receiveShadow>
        <boxGeometry args={[7.8, 5.8, 0.35]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} />
      </mesh>

      {/* Dark Graphite & Chrome Floor Skirting Boards */}
      {[-3.55, 3.55].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.09, -15]}>
            <boxGeometry args={[0.05, 0.18, 34.2]} />
            <meshStandardMaterial color="#232730" roughness={0.3} metalness={0.72} />
          </mesh>
          <mesh position={[x, 0.2, -15]}>
            <boxGeometry args={[0.06, 0.025, 34.2]} />
            <meshStandardMaterial color="#CFD5DF" roughness={0.16} metalness={0.94} />
          </mesh>
        </group>
      ))}

      {/* Coffered Ceiling Deck */}
      <mesh position={[0, 5.8, -15]}>
        <boxGeometry args={[7.8, 0.28, 34.6]} />
        <meshStandardMaterial color="#F2F0EC" roughness={0.42} metalness={0.1} />
      </mesh>

      {/* Sculptural Ceiling Arches / Ribs & Wall Pilasters */}
      {RIB_Z.map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-3.48, 2.9, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.24, 5.8, 0.32]} />
            <meshStandardMaterial color="#ECEAE6" roughness={0.36} metalness={0.14} />
          </mesh>
          <mesh position={[3.48, 2.9, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.24, 5.8, 0.32]} />
            <meshStandardMaterial color="#ECEAE6" roughness={0.36} metalness={0.14} />
          </mesh>
          <mesh position={[0, 5.52, 0]} castShadow>
            <boxGeometry args={[7.1, 0.32, 0.32]} />
            <meshStandardMaterial color="#ECEAE6" roughness={0.36} metalness={0.14} />
          </mesh>
          <mesh position={[0, 5.34, 0]}>
            <boxGeometry args={[6.9, 0.03, 0.12]} />
            <meshStandardMaterial color="#C8CFD9" roughness={0.16} metalness={0.94} />
          </mesh>
        </group>
      ))}

      {/* Warm Architectural Skylight Diffuser Bays */}
      {SKYLIGHT_Z.map((z) => (
        <group key={z} position={[0, 5.64, z]}>
          <mesh>
            <boxGeometry args={[3.6, 0.06, 3.2]} />
            <meshStandardMaterial
              color="#FFFDF8"
              emissive="#FFF1D6"
              emissiveIntensity={1.25}
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}

      {/* Five Interactive Physical 3D Doors */}
      {HALLWAY_DOORS.map((door) => (
        <RoomDoor
          key={door.id}
          index={door.index}
          label={door.label}
          position={door.position}
          rotation={door.rotation}
          isOpen={activeScene === door.id}
          onSelect={() => onSelectRoom(door.id)}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
