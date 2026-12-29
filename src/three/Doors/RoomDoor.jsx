import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Text } from '@react-three/drei';
import { gsap, DOOR_EASE } from '@animations/gsapConfig';
import { getBrushedMetalTextures } from '@three/textures/architecturalTextures';

/**
 * Interactive Physical 3D Hallway Room Door with recessed dark reveal,
 * brushed-chrome frame, warm architectural sconce, hinge pivot, and dynamic light spill on open.
 */
export function RoomDoor({
  index = '01',
  label = 'ABOUT',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  isOpen = false,
  onSelect,
  reducedMotion = false,
}) {
  const hingeRef = useRef(null);
  const spillLightRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useEffect(() => {
    if (!hingeRef.current) return;
    const targetY = isOpen ? -1.62 : hovered ? -0.28 : 0;
    const duration = reducedMotion ? 0.01 : isOpen ? 1.05 : 0.36;

    gsap.to(hingeRef.current.rotation, {
      y: targetY,
      duration,
      ease: DOOR_EASE,
    });

    if (spillLightRef.current) {
      gsap.to(spillLightRef.current, {
        intensity: isOpen ? 8.5 : hovered ? 3.2 : 0,
        duration: reducedMotion ? 0.01 : 0.55,
        ease: 'power2.out',
      });
    }
  }, [isOpen, hovered, reducedMotion]);

  const width = 2.05;
  const height = 3.7;
  const depth = 0.14;

  return (
    <group position={position} rotation={rotation}>
      {/* Warm light spilling out of the room as the door opens or cracks on hover */}
      <pointLight
        ref={spillLightRef}
        position={[0, 2.2, -0.8]}
        intensity={0}
        distance={8}
        decay={2}
        color="#FFE7C2"
      />

      {/* Deep dark charcoal doorway shadow reveal */}
      <mesh position={[-(width / 2 + 0.16), height / 2, 0.02]}>
        <boxGeometry args={[0.08, height + 0.28, 0.42]} />
        <meshStandardMaterial color="#1F232A" roughness={0.35} metalness={0.65} />
      </mesh>
      <mesh position={[width / 2 + 0.16, height / 2, 0.02]}>
        <boxGeometry args={[0.08, height + 0.28, 0.42]} />
        <meshStandardMaterial color="#1F232A" roughness={0.35} metalness={0.65} />
      </mesh>

      {/* Brushed-chrome architectural surround */}
      <mesh position={[-(width / 2 + 0.08), height / 2, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.14, height + 0.18, 0.36]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#CFD5DF"
          roughness={0.18}
          metalness={0.92}
        />
      </mesh>
      <mesh position={[width / 2 + 0.08, height / 2, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.14, height + 0.18, 0.36]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#CFD5DF"
          roughness={0.18}
          metalness={0.92}
        />
      </mesh>
      <mesh position={[0, height + 0.1, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.38, 0.18, 0.4]} />
        <meshStandardMaterial
          map={brushedMetal.map}
          color="#CFD5DF"
          roughness={0.18}
          metalness={0.92}
        />
      </mesh>

      {/* Warm architectural overhead cove light */}
      <mesh position={[0, height - 0.01, 0.16]}>
        <boxGeometry args={[width - 0.08, 0.032, 0.04]} />
        <meshStandardMaterial
          color="#FFF7EA"
          emissive="#FFE3B3"
          emissiveIntensity={hovered || isOpen ? 2.6 : 0.95}
        />
      </mesh>

      {/* Side architectural brushed-steel wall sconce */}
      <mesh position={[width / 2 + 0.42, 2.35, 0.16]}>
        <boxGeometry args={[0.07, 0.85, 0.07]} />
        <meshStandardMaterial
          color="#FFF8EC"
          emissive="#FFE6BC"
          emissiveIntensity={hovered ? 2.2 : 1.1}
        />
      </mesh>

      {/* Hinged Physical Door Leaf */}
      <group ref={hingeRef} position={[-width / 2, 0, 0]}>
        <group
          position={[width / 2, height / 2, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.();
          }}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[width - 0.04, height - 0.04, depth]} />
            <meshStandardMaterial
              color={hovered ? '#FFFFFF' : '#F6F5F2'}
              roughness={0.28}
              metalness={0.14}
            />
          </mesh>

          <mesh position={[0, 0, depth / 2 + 0.008]}>
            <boxGeometry args={[width - 0.4, height - 0.62, 0.014]} />
            <meshStandardMaterial
              map={brushedMetal.map}
              color="#E4E7EE"
              roughness={0.24}
              metalness={0.55}
            />
          </mesh>

          <mesh position={[0, 0.56, depth / 2 + 0.02]}>
            <boxGeometry args={[1.28, 0.56, 0.018]} />
            <meshStandardMaterial
              color={hovered ? '#14171D' : '#22262E'}
              roughness={0.22}
              metalness={0.78}
            />
          </mesh>

          <mesh position={[width / 2 - 0.25, -0.15, depth / 2 + 0.075]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 1.0, 18]} />
            <meshStandardMaterial
              color={hovered ? '#FFFFFF' : '#C8CFD9'}
              roughness={0.1}
              metalness={0.98}
            />
          </mesh>
          {[0.2, -0.5].map((hy) => (
            <mesh
              key={hy}
              position={[width / 2 - 0.25, hy, depth / 2 + 0.036]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.014, 0.014, 0.07, 12]} />
              <meshStandardMaterial color="#B5BDC8" roughness={0.16} metalness={0.94} />
            </mesh>
          ))}

          <Text
            position={[0, 0.7, depth / 2 + 0.035]}
            fontSize={0.11}
            letterSpacing={0.26}
            color="#C4CBD6"
            anchorX="center"
            anchorY="middle"
          >
            {`ROOM ${index}`}
          </Text>
          <Text
            position={[0, 0.46, depth / 2 + 0.035]}
            fontSize={0.17}
            letterSpacing={0.18}
            color="#FFFFFF"
            anchorX="center"
            anchorY="middle"
          >
            {label}
          </Text>
        </group>
      </group>
    </group>
  );
}
