import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Text } from '@react-three/drei';
import { gsap, DOOR_EASE } from '@animations/gsapConfig';
import { getBrushedMetalTextures } from '@three/textures/architecturalTextures';

/**
 * Physical 3D Architectural Double Doors for every Hallway Room.
 * Choreography:
 * - Hover: cracks both leaves open softly with warm/cool interior light spill and gleaming handles.
 * - Click / Enter Room: swings both leaves wide (±102°) as camera passes through, then
 *   smoothly closes behind the camera once inside for physical architectural immersion.
 */
export function RoomDoor({
  index = '01',
  label = 'ABOUT',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  isOpen = false,
  lightColor = '#FFE7C2',
  onSelect,
  reducedMotion = false,
}) {
  const leftHingeRef = useRef(null);
  const rightHingeRef = useRef(null);
  const spillLightRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useEffect(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!leftHingeRef.current || !rightHingeRef.current) return;

    const swingDoors = (targetAngle, duration, lightIntensity) => {
      gsap.to(leftHingeRef.current.rotation, {
        y: -targetAngle,
        duration,
        ease: DOOR_EASE,
        overwrite: 'auto',
      });
      gsap.to(rightHingeRef.current.rotation, {
        y: targetAngle,
        duration,
        ease: DOOR_EASE,
        overwrite: 'auto',
      });
      if (spillLightRef.current) {
        gsap.to(spillLightRef.current, {
          intensity: lightIntensity,
          duration: reducedMotion ? 0.01 : 0.65,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    if (isOpen) {
      // Swing wide open as camera approaches and passes through the doorway
      swingDoors(1.82, reducedMotion ? 0.01 : 1.0, 13.5);

      // Once camera is safely inside the room, close the double doors smoothly behind it
      if (!reducedMotion) {
        closeTimerRef.current = window.setTimeout(() => {
          if (leftHingeRef.current && rightHingeRef.current) {
            swingDoors(0.0, 1.15, 2.2);
          }
        }, 1750);
      }
    } else if (hovered) {
      swingDoors(0.22, reducedMotion ? 0.01 : 0.38, 4.8);
    } else {
      swingDoors(0.0, reducedMotion ? 0.01 : 0.55, 0);
    }

    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [isOpen, hovered, reducedMotion]);

  const totalWidth = 2.54;
  const leafWidth = totalWidth / 2;
  const height = 3.92;
  const depth = 0.14;

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setHovered(true);
  };
  const handlePointerOut = () => setHovered(false);
  const handleClick = (e) => {
    e.stopPropagation();
    onSelect?.();
  };

  return (
    <group position={position} rotation={rotation}>
      {/* Room-tinted light emerging through the doorway as the double doors swing open */}
      <pointLight
        ref={spillLightRef}
        position={[0, 2.35, -1.0]}
        intensity={0}
        distance={10.5}
        decay={2}
        color={lightColor}
      />

      {/* Brushed-chrome architectural floor threshold plate */}
      <mesh position={[0, 0.012, 0.04]}>
        <boxGeometry args={[totalWidth + 0.36, 0.024, 0.44]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#C8CFD9"
          roughness={0.14}
          metalness={0.96}
        />
      </mesh>

      {/* Deep obsidian architectural shadow reveal */}
      <mesh position={[-(totalWidth / 2 + 0.17), height / 2, 0.02]}>
        <boxGeometry args={[0.08, height + 0.34, 0.46]} />
        <meshStandardMaterial color="#181B22" roughness={0.32} metalness={0.7} />
      </mesh>
      <mesh position={[totalWidth / 2 + 0.17, height / 2, 0.02]}>
        <boxGeometry args={[0.08, height + 0.34, 0.46]} />
        <meshStandardMaterial color="#181B22" roughness={0.32} metalness={0.7} />
      </mesh>

      {/* Brushed-chrome architectural surround frame */}
      <mesh position={[-(totalWidth / 2 + 0.08), height / 2, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.15, height + 0.2, 0.4]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#D2D8E2"
          roughness={0.16}
          metalness={0.94}
        />
      </mesh>
      <mesh position={[totalWidth / 2 + 0.08, height / 2, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.15, height + 0.2, 0.4]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#D2D8E2"
          roughness={0.16}
          metalness={0.94}
        />
      </mesh>
      <mesh position={[0, height + 0.1, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[totalWidth + 0.4, 0.18, 0.44]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#D2D8E2"
          roughness={0.16}
          metalness={0.94}
        />
      </mesh>

      {/* Frosted glass architectural transom light above the double doors */}
      <mesh position={[0, height + 0.54, 0.05]}>
        <boxGeometry args={[totalWidth + 0.06, 0.68, 0.05]} />
        <meshPhysicalMaterial
          color="#EEF2F7"
          roughness={0.16}
          metalness={0.12}
          transmission={0.32}
          transparent
          opacity={0.82}
        />
      </mesh>
      <mesh position={[0, height + 0.9, 0.04]}>
        <boxGeometry args={[totalWidth + 0.4, 0.08, 0.4]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#CFD5DF"
          roughness={0.16}
          metalness={0.94}
        />
      </mesh>

      {/* Metallic Header Plaque centered on the transom */}
      <mesh position={[0, height + 0.54, 0.13]}>
        <boxGeometry args={[1.98, 0.44, 0.045]} />
        <meshStandardMaterial
          color={hovered || isOpen ? '#0F1218' : '#1E222B'}
          roughness={0.18}
          metalness={0.86}
        />
      </mesh>
      <Text
        position={[0, height + 0.63, 0.16]}
        fontSize={0.09}
        letterSpacing={0.28}
        color="#C4CBD6"
        anchorX="center"
        anchorY="middle"
      >
        {`ROOM ${index}`}
      </Text>
      <Text
        position={[0, height + 0.45, 0.16]}
        fontSize={0.148}
        letterSpacing={0.22}
        color="#FFFFFF"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>

      {/* Overhead warm/cool architectural lintel light bar */}
      <mesh position={[0, height - 0.01, 0.18]}>
        <boxGeometry args={[totalWidth - 0.08, 0.036, 0.04]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive={lightColor}
          emissiveIntensity={hovered || isOpen ? 2.9 : 1.15}
        />
      </mesh>

      {/* Side wall architectural sconces flanking each room entrance */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * (totalWidth / 2 + 0.46), 2.38, 0.15]}>
          <mesh>
            <boxGeometry args={[0.09, 1.06, 0.05]} />
            <meshStandardMaterial color="#1F242D" roughness={0.24} metalness={0.85} />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <boxGeometry args={[0.05, 0.94, 0.04]} />
            <meshStandardMaterial
              color="#FFFBF2"
              emissive={lightColor}
              emissiveIntensity={hovered || isOpen ? 2.4 : 1.15}
            />
          </mesh>
        </group>
      ))}

      {/* Physical Hinge Barrels */}
      {[0.72, 2.05, 3.38].map((y) => (
        <React.Fragment key={y}>
          <mesh position={[-totalWidth / 2, y, 0.08]}>
            <cylinderGeometry args={[0.022, 0.022, 0.2, 12]} />
            <meshStandardMaterial color="#B8C0CC" roughness={0.14} metalness={0.96} />
          </mesh>
          <mesh position={[totalWidth / 2, y, 0.08]}>
            <cylinderGeometry args={[0.022, 0.022, 0.2, 12]} />
            <meshStandardMaterial color="#B8C0CC" roughness={0.14} metalness={0.96} />
          </mesh>
        </React.Fragment>
      ))}

      {/* LEFT DOOR LEAF — hinged at x = -totalWidth / 2 */}
      <group ref={leftHingeRef} position={[-totalWidth / 2, 0, 0]}>
        <group
          position={[leafWidth / 2, height / 2, 0]}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafWidth - 0.024, height - 0.04, depth]} />
            <meshStandardMaterial
              color={hovered ? '#FFFFFF' : '#F6F5F2'}
              roughness={0.25}
              metalness={0.16}
            />
          </mesh>
          <mesh position={[0, 0, depth / 2 + 0.008]}>
            <boxGeometry args={[leafWidth - 0.28, height - 0.56, 0.014]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#E4E7EE"
              roughness={0.22}
              metalness={0.64}
            />
          </mesh>
          {/* Sculpted vertical chrome handle */}
          <mesh position={[leafWidth / 2 - 0.14, -0.1, depth / 2 + 0.075]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 1.12, 16]} />
            <meshStandardMaterial
              color={hovered ? '#FFFFFF' : '#CCD3DD'}
              emissive={hovered ? lightColor : '#000000'}
              emissiveIntensity={hovered ? 0.35 : 0}
              roughness={0.08}
              metalness={0.98}
            />
          </mesh>
          {[0.26, -0.46].map((hy) => (
            <mesh
              key={hy}
              position={[leafWidth / 2 - 0.14, hy, depth / 2 + 0.038]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.013, 0.013, 0.07, 10]} />
              <meshStandardMaterial color="#B4BCC8" roughness={0.14} metalness={0.95} />
            </mesh>
          ))}
        </group>
      </group>

      {/* RIGHT DOOR LEAF — hinged at x = +totalWidth / 2 */}
      <group ref={rightHingeRef} position={[totalWidth / 2, 0, 0]}>
        <group
          position={[-leafWidth / 2, height / 2, 0]}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafWidth - 0.024, height - 0.04, depth]} />
            <meshStandardMaterial
              color={hovered ? '#FFFFFF' : '#F6F5F2'}
              roughness={0.25}
              metalness={0.16}
            />
          </mesh>
          <mesh position={[0, 0, depth / 2 + 0.008]}>
            <boxGeometry args={[leafWidth - 0.28, height - 0.56, 0.014]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#E4E7EE"
              roughness={0.22}
              metalness={0.64}
            />
          </mesh>
          {/* Sculpted vertical chrome handle */}
          <mesh position={[-(leafWidth / 2 - 0.14), -0.1, depth / 2 + 0.075]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 1.12, 16]} />
            <meshStandardMaterial
              color={hovered ? '#FFFFFF' : '#CCD3DD'}
              emissive={hovered ? lightColor : '#000000'}
              emissiveIntensity={hovered ? 0.35 : 0}
              roughness={0.08}
              metalness={0.98}
            />
          </mesh>
          {[0.26, -0.46].map((hy) => (
            <mesh
              key={hy}
              position={[-(leafWidth / 2 - 0.14), hy, depth / 2 + 0.038]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.013, 0.013, 0.07, 10]} />
              <meshStandardMaterial color="#B4BCC8" roughness={0.14} metalness={0.95} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
