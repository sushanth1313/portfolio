import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Text } from '@react-three/drei';
import { gsap, DOOR_EASE } from '@animations/gsapConfig';
import {
  getBrushedMetalTextures,
  getMarbleTextures,
} from '@three/textures/architecturalTextures';

/**
 * Physical 3D Architectural Room Double Doors — Warm Ivory (#E8E7E2) satin leaves,
 * subtle brushed-silver detailing, matte-black architectural pull handles, deep charcoal
 * shadow reveals, and coordinated neutral-white interior threshold lighting.
 */
export function RoomDoor({
  index = '01',
  label = 'ABOUT',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  isOpen = false,
  lightColor = '#F4F3EE',
  onSelect,
  reducedMotion = false,
}) {
  const leftHingeRef = useRef(null);
  const rightHingeRef = useRef(null);
  const spillLightRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);
  const satinStone = useMemo(() => getMarbleTextures(1, 2), []);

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
          duration: reducedMotion ? 0.01 : 0.72,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    if (isOpen) {
      swingDoors(1.82, reducedMotion ? 0.01 : 1.08, 10.5);

      if (!reducedMotion) {
        closeTimerRef.current = window.setTimeout(() => {
          if (leftHingeRef.current && rightHingeRef.current) {
            swingDoors(0.0, 1.2, 1.6);
          }
        }, 1750);
      }
    } else if (hovered) {
      swingDoors(0.2, reducedMotion ? 0.01 : 0.4, 3.6);
    } else {
      swingDoors(0.0, reducedMotion ? 0.01 : 0.58, 0);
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
      {/* Neutral-white interior light emerging smoothly as the double doors open */}
      <pointLight
        ref={spillLightRef}
        position={[0, 2.35, -1.0]}
        intensity={0}
        distance={10.5}
        decay={2}
        color={lightColor}
      />

      {/* Brushed-silver architectural floor threshold plate */}
      <mesh position={[0, 0.012, 0.04]} receiveShadow>
        <boxGeometry args={[totalWidth + 0.36, 0.024, 0.44]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#C2C6CE"
          roughness={0.22}
          metalness={0.86}
        />
      </mesh>

      {/* Deep charcoal architectural shadow reveal around frame */}
      <mesh position={[-(totalWidth / 2 + 0.17), height / 2, 0.02]} castShadow>
        <boxGeometry args={[0.08, height + 0.34, 0.46]} />
        <meshStandardMaterial color="#181A1E" roughness={0.44} metalness={0.38} />
      </mesh>
      <mesh position={[totalWidth / 2 + 0.17, height / 2, 0.02]} castShadow>
        <boxGeometry args={[0.08, height + 0.34, 0.46]} />
        <meshStandardMaterial color="#181A1E" roughness={0.44} metalness={0.38} />
      </mesh>

      {/* Subtle brushed-silver surround frame */}
      <mesh position={[-(totalWidth / 2 + 0.08), height / 2, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.15, height + 0.2, 0.4]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#C8CCD4"
          roughness={0.24}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[totalWidth / 2 + 0.08, height / 2, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.15, height + 0.2, 0.4]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#C8CCD4"
          roughness={0.24}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[0, height + 0.1, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[totalWidth + 0.4, 0.18, 0.44]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#C8CCD4"
          roughness={0.24}
          metalness={0.82}
        />
      </mesh>

      {/* Frosted glass architectural transom above the double doors */}
      <mesh position={[0, height + 0.54, 0.05]}>
        <boxGeometry args={[totalWidth + 0.06, 0.68, 0.05]} />
        <meshPhysicalMaterial
          color="#EAE9E4"
          roughness={0.22}
          metalness={0.08}
          transmission={0.28}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh position={[0, height + 0.9, 0.04]}>
        <boxGeometry args={[totalWidth + 0.4, 0.08, 0.4]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#C4C8D0"
          roughness={0.24}
          metalness={0.84}
        />
      </mesh>

      {/* Matte charcoal header plaque centered on the transom */}
      <mesh position={[0, height + 0.54, 0.13]} castShadow>
        <boxGeometry args={[1.98, 0.44, 0.045]} />
        <meshStandardMaterial
          color={hovered || isOpen ? '#121418' : '#1C1E23'}
          roughness={0.34}
          metalness={0.58}
        />
      </mesh>
      <Text
        position={[0, height + 0.63, 0.16]}
        fontSize={0.09}
        letterSpacing={0.28}
        color="#BFC4CC"
        anchorX="center"
        anchorY="middle"
      >
        {`ROOM ${index}`}
      </Text>
      <Text
        position={[0, height + 0.45, 0.16]}
        fontSize={0.148}
        letterSpacing={0.22}
        color="#F4F3EE"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>

      {/* Restrained neutral-white lintel wash */}
      <mesh position={[0, height - 0.01, 0.18]}>
        <boxGeometry args={[totalWidth - 0.08, 0.032, 0.04]} />
        <meshStandardMaterial
          color="#F4F3EE"
          emissive={lightColor}
          emissiveIntensity={hovered || isOpen ? 1.55 : 0.72}
          roughness={0.28}
        />
      </mesh>

      {/* Architectural charcoal & neutral-white side sconces */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * (totalWidth / 2 + 0.46), 2.38, 0.15]}>
          <mesh castShadow>
            <boxGeometry args={[0.09, 1.06, 0.05]} />
            <meshStandardMaterial color="#1C1E23" roughness={0.36} metalness={0.58} />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <boxGeometry args={[0.05, 0.94, 0.04]} />
            <meshStandardMaterial
              color="#F4F3EE"
              emissive={lightColor}
              emissiveIntensity={hovered || isOpen ? 1.45 : 0.75}
            />
          </mesh>
        </group>
      ))}

      {/* Brushed-silver hinge barrels */}
      {[0.72, 2.05, 3.38].map((y) => (
        <React.Fragment key={y}>
          <mesh position={[-totalWidth / 2, y, 0.08]}>
            <cylinderGeometry args={[0.022, 0.022, 0.2, 12]} />
            <meshStandardMaterial color="#B5BAC3" roughness={0.22} metalness={0.88} />
          </mesh>
          <mesh position={[totalWidth / 2, y, 0.08]}>
            <cylinderGeometry args={[0.022, 0.022, 0.2, 12]} />
            <meshStandardMaterial color="#B5BAC3" roughness={0.22} metalness={0.88} />
          </mesh>
        </React.Fragment>
      ))}

      {/* LEFT DOOR LEAF — Warm Ivory White (#E8E7E2) + Matte-Black Handle */}
      <group ref={leftHingeRef} position={[-totalWidth / 2, 0, 0]}>
        <group
          position={[leafWidth / 2, height / 2, 0]}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafWidth - 0.024, height - 0.04, depth]} />
            <meshPhysicalMaterial
              color={hovered ? '#ECEBE6' : '#E8E7E2'}
              roughnessMap={satinStone.roughnessMap}
              roughness={0.38}
              metalness={0.04}
              clearcoat={0.14}
              clearcoatRoughness={0.42}
            />
          </mesh>
          <mesh position={[0, 0, depth / 2 + 0.008]} receiveShadow>
            <boxGeometry args={[leafWidth - 0.28, height - 0.56, 0.014]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#D4D6D9"
              roughness={0.32}
              metalness={0.46}
            />
          </mesh>
          {/* Matte-black architectural vertical handle */}
          <mesh position={[leafWidth / 2 - 0.14, -0.1, depth / 2 + 0.075]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 1.12, 16]} />
            <meshStandardMaterial
              color={hovered ? '#23262B' : '#16181C'}
              roughness={0.42}
              metalness={0.52}
            />
          </mesh>
          {[0.26, -0.46].map((hy) => (
            <mesh
              key={hy}
              position={[leafWidth / 2 - 0.14, hy, depth / 2 + 0.038]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.013, 0.013, 0.07, 10]} />
              <meshStandardMaterial color="#1B1E23" roughness={0.4} metalness={0.56} />
            </mesh>
          ))}
        </group>
      </group>

      {/* RIGHT DOOR LEAF — Warm Ivory White (#E8E7E2) + Matte-Black Handle */}
      <group ref={rightHingeRef} position={[totalWidth / 2, 0, 0]}>
        <group
          position={[-leafWidth / 2, height / 2, 0]}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafWidth - 0.024, height - 0.04, depth]} />
            <meshPhysicalMaterial
              color={hovered ? '#ECEBE6' : '#E8E7E2'}
              roughnessMap={satinStone.roughnessMap}
              roughness={0.38}
              metalness={0.04}
              clearcoat={0.14}
              clearcoatRoughness={0.42}
            />
          </mesh>
          <mesh position={[0, 0, depth / 2 + 0.008]} receiveShadow>
            <boxGeometry args={[leafWidth - 0.28, height - 0.56, 0.014]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#D4D6D9"
              roughness={0.32}
              metalness={0.46}
            />
          </mesh>
          {/* Matte-black architectural vertical handle */}
          <mesh position={[-(leafWidth / 2 - 0.14), -0.1, depth / 2 + 0.075]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 1.12, 16]} />
            <meshStandardMaterial
              color={hovered ? '#23262B' : '#16181C'}
              roughness={0.42}
              metalness={0.52}
            />
          </mesh>
          {[0.26, -0.46].map((hy) => (
            <mesh
              key={hy}
              position={[-(leafWidth / 2 - 0.14), hy, depth / 2 + 0.038]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.013, 0.013, 0.07, 10]} />
              <meshStandardMaterial color="#1B1E23" roughness={0.4} metalness={0.56} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}
