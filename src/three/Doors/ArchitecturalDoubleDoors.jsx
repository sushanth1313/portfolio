import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Text } from '@react-three/drei';
import { gsap, DOOR_EASE } from '@animations/gsapConfig';
import {
  getBrushedMetalTextures,
  getMarbleTextures,
} from '@three/textures/architecturalTextures';

/**
 * Luxury Architectural Double Doors — Warm Ivory (#E8E7E2) satin finish, subtle brushed-silver
 * perimeter detailing, elegant matte-black architectural pull handles, deep charcoal shadow reveals,
 * and coordinated neutral-white interior illumination as the doors glide open.
 */
export function ArchitecturalDoubleDoors({
  isOpen = false,
  onClick,
  reducedMotion = false,
  position = [0, 0, 2],
}) {
  const leftPivotRef = useRef(null);
  const rightPivotRef = useRef(null);
  const interiorLightRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);
  const satinStone = useMemo(() => getMarbleTextures(1, 2), []);

  useEffect(() => {
    document.body.style.cursor = hovered && !isOpen ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, isOpen]);

  useEffect(() => {
    if (!leftPivotRef.current || !rightPivotRef.current) return;
    const targetAngle = isOpen ? 1.88 : hovered ? 0.14 : 0;
    const duration = reducedMotion ? 0.01 : isOpen ? 1.45 : 0.42;

    gsap.to(leftPivotRef.current.rotation, {
      y: -targetAngle,
      duration,
      ease: DOOR_EASE,
      overwrite: 'auto',
    });
    gsap.to(rightPivotRef.current.rotation, {
      y: targetAngle,
      duration,
      ease: DOOR_EASE,
      overwrite: 'auto',
    });
    if (interiorLightRef.current) {
      gsap.to(interiorLightRef.current, {
        intensity: isOpen ? 16.5 : hovered ? 4.5 : 0,
        duration: reducedMotion ? 0.01 : 1.05,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  }, [isOpen, hovered, reducedMotion]);

  const doorHeight = 4.55;
  const leafWidth = 1.72;
  const leafDepth = 0.16;

  return (
    <group position={position}>
      {/* Neutral-white architectural light spilling smoothly as doors open */}
      <pointLight
        ref={interiorLightRef}
        position={[0, 2.85, -1.35]}
        intensity={0}
        distance={16}
        decay={2}
        color="#F6F5F1"
      />

      {/* Deep charcoal architectural outer shadow reveal */}
      <mesh position={[-1.92, doorHeight / 2 + 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, doorHeight + 0.35, 0.56]} />
        <meshStandardMaterial color="#1A1C20" roughness={0.44} metalness={0.38} />
      </mesh>
      <mesh position={[1.92, doorHeight / 2 + 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, doorHeight + 0.35, 0.56]} />
        <meshStandardMaterial color="#1A1C20" roughness={0.44} metalness={0.38} />
      </mesh>

      {/* Subtle brushed-silver inner portal jambs & header */}
      <mesh position={[-1.8, doorHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, doorHeight + 0.22, 0.48]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#C9CDD4"
          roughness={0.26}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[1.8, doorHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, doorHeight + 0.22, 0.48]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#C9CDD4"
          roughness={0.26}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[0, doorHeight + 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.98, 0.24, 0.54]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#C4C8CF"
          roughness={0.24}
          metalness={0.84}
        />
      </mesh>

      {/* Restrained neutral-white architectural lintel wash (no blinding glow) */}
      <mesh position={[0, doorHeight + 0.01, 0.22]}>
        <boxGeometry args={[3.48, 0.032, 0.05]} />
        <meshStandardMaterial
          color="#F4F3EE"
          emissive="#F4F3EE"
          emissiveIntensity={isOpen ? 1.45 : hovered ? 1.05 : 0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Soft frosted glass architectural transom */}
      <mesh position={[0, doorHeight + 0.68, 0]}>
        <boxGeometry args={[3.48, 0.8, 0.06]} />
        <meshPhysicalMaterial
          color="#ECEBE6"
          roughness={0.24}
          metalness={0.06}
          transmission={0.55}
          thickness={0.14}
          transparent
          opacity={0.76}
        />
      </mesh>

      {/* Brushed-silver & charcoal threshold plate */}
      <mesh position={[0, 0.018, 0]} receiveShadow>
        <boxGeometry args={[3.72, 0.036, 0.66]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#BFC4CC"
          roughness={0.24}
          metalness={0.84}
        />
      </mesh>

      {/* Brushed-silver architectural hinge barrels */}
      {[0.75, 2.25, 3.85].map((y) => (
        <React.Fragment key={y}>
          <mesh position={[-1.72, y, 0.09]}>
            <cylinderGeometry args={[0.026, 0.026, 0.22, 16]} />
            <meshStandardMaterial color="#B4B9C2" roughness={0.22} metalness={0.88} />
          </mesh>
          <mesh position={[1.72, y, 0.09]}>
            <cylinderGeometry args={[0.026, 0.026, 0.22, 16]} />
            <meshStandardMaterial color="#B4B9C2" roughness={0.22} metalness={0.88} />
          </mesh>
        </React.Fragment>
      ))}

      {/* LEFT DOOR LEAF — Warm Ivory White (#E8E7E2) satin finish + Matte-Black Pull Handle */}
      <group ref={leftPivotRef} position={[-1.72, 0, 0]}>
        <group
          position={[leafWidth / 2, doorHeight / 2, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onClick={(e) => {
            e.stopPropagation();
            onClick?.();
          }}
        >
          {/* Satin warm ivory architectural door slab (#E8E7E2) with subtle surface texture */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafWidth - 0.03, doorHeight - 0.04, leafDepth]} />
            <meshPhysicalMaterial
              color="#E8E7E2"
              roughnessMap={satinStone.roughnessMap}
              roughness={0.38}
              metalness={0.04}
              clearcoat={0.14}
              clearcoatRoughness={0.42}
            />
          </mesh>
          {/* Subtle brushed-silver recessed perimeter trim */}
          <mesh position={[0, 0, leafDepth / 2 + 0.008]} receiveShadow>
            <boxGeometry args={[leafWidth - 0.34, doorHeight - 0.56, 0.014]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#D4D6D9"
              roughness={0.32}
              metalness={0.46}
            />
          </mesh>
          {/* Charcoal vertical architectural vision slit */}
          <mesh position={[-0.25, 0.1, leafDepth / 2 + 0.018]}>
            <boxGeometry args={[0.14, doorHeight - 1.2, 0.01]} />
            <meshStandardMaterial color="#1F2227" roughness={0.2} metalness={0.68} />
          </mesh>
          {/* Elegant Matte-Black Vertical Pull Bar (front & rear) */}
          <mesh position={[leafWidth / 2 - 0.2, -0.05, leafDepth / 2 + 0.08]} castShadow>
            <cylinderGeometry args={[0.026, 0.026, 1.55, 20]} />
            <meshStandardMaterial
              color={hovered ? '#23262B' : '#16181C'}
              roughness={0.42}
              metalness={0.52}
            />
          </mesh>
          <mesh position={[leafWidth / 2 - 0.2, -0.05, -(leafDepth / 2 + 0.08)]} castShadow>
            <cylinderGeometry args={[0.026, 0.026, 1.55, 20]} />
            <meshStandardMaterial color="#16181C" roughness={0.42} metalness={0.52} />
          </mesh>
          {[0.52, -0.62].map((hy) => (
            <mesh
              key={hy}
              position={[leafWidth / 2 - 0.2, hy, leafDepth / 2 + 0.04]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.016, 0.016, 0.08, 12]} />
              <meshStandardMaterial color="#1B1E23" roughness={0.4} metalness={0.56} />
            </mesh>
          ))}
        </group>
      </group>

      {/* RIGHT DOOR LEAF — Warm Ivory White (#E8E7E2) satin finish + Matte-Black Pull Handle */}
      <group ref={rightPivotRef} position={[1.72, 0, 0]}>
        <group
          position={[-leafWidth / 2, doorHeight / 2, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onClick={(e) => {
            e.stopPropagation();
            onClick?.();
          }}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafWidth - 0.03, doorHeight - 0.04, leafDepth]} />
            <meshPhysicalMaterial
              color="#E8E7E2"
              roughnessMap={satinStone.roughnessMap}
              roughness={0.38}
              metalness={0.04}
              clearcoat={0.14}
              clearcoatRoughness={0.42}
            />
          </mesh>
          <mesh position={[0, 0, leafDepth / 2 + 0.008]} receiveShadow>
            <boxGeometry args={[leafWidth - 0.34, doorHeight - 0.56, 0.014]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#D4D6D9"
              roughness={0.32}
              metalness={0.46}
            />
          </mesh>
          <mesh position={[0.25, 0.1, leafDepth / 2 + 0.018]}>
            <boxGeometry args={[0.14, doorHeight - 1.2, 0.01]} />
            <meshStandardMaterial color="#1F2227" roughness={0.2} metalness={0.68} />
          </mesh>
          <mesh position={[-(leafWidth / 2 - 0.2), -0.05, leafDepth / 2 + 0.08]} castShadow>
            <cylinderGeometry args={[0.026, 0.026, 1.55, 20]} />
            <meshStandardMaterial
              color={hovered ? '#23262B' : '#16181C'}
              roughness={0.42}
              metalness={0.52}
            />
          </mesh>
          <mesh position={[-(leafWidth / 2 - 0.2), -0.05, -(leafDepth / 2 + 0.08)]} castShadow>
            <cylinderGeometry args={[0.026, 0.026, 1.55, 20]} />
            <meshStandardMaterial color="#16181C" roughness={0.42} metalness={0.52} />
          </mesh>
          {[0.52, -0.62].map((hy) => (
            <mesh
              key={hy}
              position={[-(leafWidth / 2 - 0.2), hy, leafDepth / 2 + 0.04]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.016, 0.016, 0.08, 12]} />
              <meshStandardMaterial color="#1B1E23" roughness={0.4} metalness={0.56} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Architectural Engraved Frieze */}
      <Text
        position={[0, doorHeight + 1.32, 0.28]}
        fontSize={0.23}
        letterSpacing={0.28}
        color="#181A1E"
        anchorX="center"
        anchorY="middle"
      >
        SUSHANTH UPADHYA K N
      </Text>
    </group>
  );
}
