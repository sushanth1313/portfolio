import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Text } from '@react-three/drei';
import { gsap, DOOR_EASE } from '@animations/gsapConfig';
import { getBrushedMetalTextures } from '@three/textures/architecturalTextures';

/**
 * Monumental Physical 3D Architectural Double Doors.
 * Real hinge pivot groups, dark architectural shadow reveals, brushed silver panels,
 * frosted glass vision strips, and sculpted vertical chrome pull bars.
 */
export function ArchitecturalDoubleDoors({
  isOpen = false,
  onClick,
  reducedMotion = false,
  position = [0, 0, 2],
}) {
  const leftPivotRef = useRef(null);
  const rightPivotRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  useEffect(() => {
    document.body.style.cursor = hovered && !isOpen ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, isOpen]);

  useEffect(() => {
    if (!leftPivotRef.current || !rightPivotRef.current) return;
    const targetAngle = isOpen ? 1.88 : hovered ? 0.14 : 0;
    const duration = reducedMotion ? 0.01 : isOpen ? 1.35 : 0.4;

    gsap.to(leftPivotRef.current.rotation, {
      y: -targetAngle,
      duration,
      ease: DOOR_EASE,
    });
    gsap.to(rightPivotRef.current.rotation, {
      y: targetAngle,
      duration,
      ease: DOOR_EASE,
    });
  }, [isOpen, hovered, reducedMotion]);

  const doorHeight = 4.55;
  const leafWidth = 1.72;
  const leafDepth = 0.16;

  return (
    <group position={position}>
      {/* Dark graphite architectural outer reveal */}
      <mesh position={[-1.92, doorHeight / 2 + 0.05, 0]} castShadow>
        <boxGeometry args={[0.14, doorHeight + 0.35, 0.56]} />
        <meshStandardMaterial color="#1F232A" roughness={0.35} metalness={0.65} />
      </mesh>
      <mesh position={[1.92, doorHeight / 2 + 0.05, 0]} castShadow>
        <boxGeometry args={[0.14, doorHeight + 0.35, 0.56]} />
        <meshStandardMaterial color="#1F232A" roughness={0.35} metalness={0.65} />
      </mesh>

      {/* Brushed silver inner portal jambs & header */}
      <mesh position={[-1.8, doorHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, doorHeight + 0.22, 0.48]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#D8DDE6"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
      <mesh position={[1.8, doorHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, doorHeight + 0.22, 0.48]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#D8DDE6"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
      <mesh position={[0, doorHeight + 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.98, 0.24, 0.54]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#CFD5DF"
          roughness={0.18}
          metalness={0.92}
        />
      </mesh>

      {/* Warm architectural lintel glow bar */}
      <mesh position={[0, doorHeight + 0.01, 0.22]}>
        <boxGeometry args={[3.48, 0.035, 0.05]} />
        <meshStandardMaterial
          color="#FFF7E8"
          emissive="#FFE7BE"
          emissiveIntensity={isOpen ? 2.4 : hovered ? 1.8 : 1.1}
        />
      </mesh>

      {/* Frosted glass architectural transom */}
      <mesh position={[0, doorHeight + 0.68, 0]}>
        <boxGeometry args={[3.48, 0.8, 0.06]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          roughness={0.18}
          metalness={0.08}
          transmission={0.68}
          thickness={0.15}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Polished chrome floor threshold */}
      <mesh position={[0, 0.018, 0]} receiveShadow>
        <boxGeometry args={[3.72, 0.036, 0.66]} />
        <meshStandardMaterial color="#C8CFD9" roughness={0.16} metalness={0.94} />
      </mesh>

      {/* Physical Hinge Barrels (Left & Right) */}
      {[0.75, 2.25, 3.85].map((y) => (
        <React.Fragment key={y}>
          <mesh position={[-1.72, y, 0.09]}>
            <cylinderGeometry args={[0.026, 0.026, 0.22, 16]} />
            <meshStandardMaterial color="#B5BDC8" roughness={0.14} metalness={0.96} />
          </mesh>
          <mesh position={[1.72, y, 0.09]}>
            <cylinderGeometry args={[0.026, 0.026, 0.22, 16]} />
            <meshStandardMaterial color="#B5BDC8" roughness={0.14} metalness={0.96} />
          </mesh>
        </React.Fragment>
      ))}

      {/* LEFT DOOR LEAF — hinged at x = -1.72 */}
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
          {/* Satin warm-white architectural door slab */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafWidth - 0.03, doorHeight - 0.04, leafDepth]} />
            <meshStandardMaterial color="#F7F6F3" roughness={0.26} metalness={0.14} />
          </mesh>
          {/* Sculpted chrome perimeter inlay */}
          <mesh position={[0, 0, leafDepth / 2 + 0.008]}>
            <boxGeometry args={[leafWidth - 0.34, doorHeight - 0.56, 0.014]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#E2E6EC"
              roughness={0.24}
              metalness={0.62}
            />
          </mesh>
          {/* Frosted vertical glass slit */}
          <mesh position={[-0.25, 0.1, leafDepth / 2 + 0.018]}>
            <boxGeometry args={[0.14, doorHeight - 1.2, 0.01]} />
            <meshStandardMaterial color="#2A2F38" roughness={0.12} metalness={0.85} />
          </mesh>
          {/* Tall Sculpted Chrome Vertical Pull Bar */}
          <mesh position={[leafWidth / 2 - 0.2, -0.05, leafDepth / 2 + 0.08]} castShadow>
            <cylinderGeometry args={[0.026, 0.026, 1.55, 20]} />
            <meshStandardMaterial
              color={hovered ? '#FFFFFF' : '#CBD2DC'}
              roughness={0.1}
              metalness={0.98}
            />
          </mesh>
          <mesh position={[leafWidth / 2 - 0.2, -0.05, -(leafDepth / 2 + 0.08)]} castShadow>
            <cylinderGeometry args={[0.026, 0.026, 1.55, 20]} />
            <meshStandardMaterial color="#CBD2DC" roughness={0.1} metalness={0.98} />
          </mesh>
          {[0.52, -0.62].map((hy) => (
            <mesh
              key={hy}
              position={[leafWidth / 2 - 0.2, hy, leafDepth / 2 + 0.04]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.016, 0.016, 0.08, 12]} />
              <meshStandardMaterial color="#B0B8C4" roughness={0.16} metalness={0.95} />
            </mesh>
          ))}
        </group>
      </group>

      {/* RIGHT DOOR LEAF — hinged at x = +1.72 */}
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
            <meshStandardMaterial color="#F7F6F3" roughness={0.26} metalness={0.14} />
          </mesh>
          <mesh position={[0, 0, leafDepth / 2 + 0.008]}>
            <boxGeometry args={[leafWidth - 0.34, doorHeight - 0.56, 0.014]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#E2E6EC"
              roughness={0.24}
              metalness={0.62}
            />
          </mesh>
          <mesh position={[0.25, 0.1, leafDepth / 2 + 0.018]}>
            <boxGeometry args={[0.14, doorHeight - 1.2, 0.01]} />
            <meshStandardMaterial color="#2A2F38" roughness={0.12} metalness={0.85} />
          </mesh>
          <mesh position={[-(leafWidth / 2 - 0.2), -0.05, leafDepth / 2 + 0.08]} castShadow>
            <cylinderGeometry args={[0.026, 0.026, 1.55, 20]} />
            <meshStandardMaterial
              color={hovered ? '#FFFFFF' : '#CBD2DC'}
              roughness={0.1}
              metalness={0.98}
            />
          </mesh>
          <mesh position={[-(leafWidth / 2 - 0.2), -0.05, -(leafDepth / 2 + 0.08)]} castShadow>
            <cylinderGeometry args={[0.026, 0.026, 1.55, 20]} />
            <meshStandardMaterial color="#CBD2DC" roughness={0.1} metalness={0.98} />
          </mesh>
          {[0.52, -0.62].map((hy) => (
            <mesh
              key={hy}
              position={[-(leafWidth / 2 - 0.2), hy, leafDepth / 2 + 0.04]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.016, 0.016, 0.08, 12]} />
              <meshStandardMaterial color="#B0B8C4" roughness={0.16} metalness={0.95} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Architectural Engraved Frieze */}
      <Text
        position={[0, doorHeight + 1.32, 0.28]}
        fontSize={0.23}
        letterSpacing={0.28}
        color="#181B20"
        anchorX="center"
        anchorY="middle"
      >
        SUSHANTH UPADHYA K.N.
      </Text>
    </group>
  );
}
