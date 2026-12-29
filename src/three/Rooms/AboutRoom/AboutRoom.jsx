import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, useTexture } from '@react-three/drei';
import { gsap } from '@animations/gsapConfig';
import { PROFILE } from '@data/profile';
import {
  getMarbleTextures,
  getFlutedWallTextures,
  getBrushedMetalTextures,
} from '@three/textures/architecturalTextures';

/**
 * Scene 4: About Room — located off the left hallway door at [-11, 0, -6].
 * Camera looks along -X:
 *  - Local +Z (z = +1.85) is SCREEN LEFT  -> Sushanth's prominent museum-lit 3D portrait easel
 *  - Local -Z (z = -2.2)  is SCREEN RIGHT -> Right-side glassmorphic About Me panel (ZERO collision)
 */
export function AboutRoom({ active = false, reducedMotion = false }) {
  const sculptureRef = useRef(null);
  const portraitGroupRef = useRef(null);
  const pictureLightRef = useRef(null);
  const sheenRef = useRef(null);
  const spotLightRef = useRef(null);

  const portraitTex = useTexture(PROFILE.portrait.src);

  const floorMarble = useMemo(() => getMarbleTextures(4, 4), []);
  const wallFluted = useMemo(() => getFlutedWallTextures(6, 2), []);
  const brushedMetal = useMemo(() => getBrushedMetalTextures(), []);

  // Choreographed About Room portrait reveal & light sweep when entering the chamber
  useEffect(() => {
    if (!active) return;

    if (reducedMotion) {
      if (portraitGroupRef.current) portraitGroupRef.current.position.y = 0;
      if (spotLightRef.current) spotLightRef.current.intensity = 16;
      return;
    }

    const tl = gsap.timeline();

    if (portraitGroupRef.current) {
      tl.fromTo(
        portraitGroupRef.current.position,
        { y: -0.22 },
        { y: 0, duration: 1.05, ease: 'power3.out' },
        0.2
      );
    }

    if (spotLightRef.current) {
      tl.fromTo(
        spotLightRef.current,
        { intensity: 2 },
        { intensity: 18, duration: 1.15, ease: 'power2.out' },
        0.25
      );
    }

    if (pictureLightRef.current) {
      tl.fromTo(
        pictureLightRef.current.material,
        { emissiveIntensity: 0.4 },
        { emissiveIntensity: 2.6, duration: 0.9, ease: 'power2.out' },
        0.35
      );
    }

    if (sheenRef.current) {
      tl.fromTo(
        sheenRef.current.position,
        { x: -1.1 },
        { x: 1.1, duration: 1.1, ease: 'power2.inOut' },
        0.55
      ).fromTo(
        sheenRef.current.material,
        { opacity: 0 },
        { opacity: 0.28, duration: 0.4, yoyo: true, repeat: 1, ease: 'sine.inOut' },
        0.55
      );
    }

    return () => tl.kill();
  }, [active, reducedMotion]);

  useFrame((state, delta) => {
    if (!active || reducedMotion) return;
    if (sculptureRef.current) {
      sculptureRef.current.rotation.y += delta * 0.2;
      sculptureRef.current.position.y = 1.85 + Math.sin(state.clock.elapsedTime * 1.1) * 0.05;
    }
  });

  return (
    <group position={[-11, 0, -6]}>
      {/* Warm local museum illumination */}
      <pointLight
        ref={spotLightRef}
        position={[-1.4, 4.1, 1.8]}
        intensity={active ? 16 : 0}
        distance={16}
        decay={2}
        color="#FFF5E4"
      />

      {/* Carrara marble chamber floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12.4, 11]} />
        <meshStandardMaterial
          map={floorMarble.map}
          roughnessMap={floorMarble.roughnessMap}
          roughness={0.25}
          metalness={0.16}
        />
      </mesh>

      {/* Fluted architectural gallery walls */}
      <mesh position={[-5.2, 2.9, 0]} receiveShadow>
        <boxGeometry args={[0.3, 5.8, 11]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.46} metalness={0.06} />
      </mesh>
      <mesh position={[0, 2.9, -5.2]} receiveShadow>
        <boxGeometry args={[11.4, 5.8, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>
      <mesh position={[0, 2.9, 5.2]} receiveShadow>
        <boxGeometry args={[11.4, 5.8, 0.3]} />
        <meshStandardMaterial map={wallFluted.map} roughness={0.48} metalness={0.06} />
      </mesh>

      {/* Coffered ceiling & warm skylight */}
      <mesh position={[0, 5.7, 0]}>
        <boxGeometry args={[12.4, 0.24, 11]} />
        <meshStandardMaterial color="#F2F0EC" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh position={[-1.5, 5.54, 0.4]}>
        <boxGeometry args={[4.4, 0.06, 4.2]} />
        <meshStandardMaterial color="#FFFDF8" emissive="#FFF0D2" emissiveIntensity={1.25} />
      </mesh>

      {/* PROMINENT 3D MUSEUM-FRAMED PORTRAIT ON SCREEN LEFT (z = +1.85) — ZERO PANEL COLLISION */}
      <group
        ref={portraitGroupRef}
        position={[-2.95, 0, 1.85]}
        rotation={[0, Math.PI / 2 + 0.22, 0]}
      >
        {/* Sculpted Carrara marble pedestal */}
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.32, 0.68, 0.72]} />
          <meshStandardMaterial map={floorMarble.map} roughness={0.26} metalness={0.2} />
        </mesh>
        {/* Chrome plinth collar trim */}
        <mesh position={[0, 0.69, 0]}>
          <boxGeometry args={[2.36, 0.035, 0.76]} />
          <meshStandardMaterial
            map={brushedMetal.map}
            color="#CFD5DF"
            roughness={0.14}
            metalness={0.96}
          />
        </mesh>

        {/* Outer brushed-chrome gallery frame */}
        <mesh position={[0, 2.08, -0.02]} castShadow>
          <boxGeometry args={[2.24, 2.66, 0.12]} />
          <meshStandardMaterial
            map={brushedMetal.map}
            color="#D4DAE3"
            roughness={0.14}
            metalness={0.95}
          />
        </mesh>

        {/* Deep obsidian architectural backdrop behind transparent B&W suited cutout */}
        <mesh position={[0, 2.08, 0.052]}>
          <boxGeometry args={[2.06, 2.48, 0.02]} />
          <meshStandardMaterial color="#0D0F14" roughness={0.38} metalness={0.22} />
        </mesh>

        {/* Sushanth's actual high-res black-and-white suited portrait */}
        <mesh position={[0, 2.06, 0.072]}>
          <planeGeometry args={[1.98, 2.34]} />
          <meshStandardMaterial
            map={portraitTex}
            transparent
            alphaTest={0.05}
            roughness={0.3}
            metalness={0.06}
          />
        </mesh>

        {/* Subtle animated specular light-sweep plane */}
        <mesh ref={sheenRef} position={[-1.1, 2.06, 0.085]} rotation={[0, 0, -0.22]}>
          <planeGeometry args={[0.45, 2.5]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* Museum picture light bar */}
        <mesh ref={pictureLightRef} position={[0, 3.5, 0.24]}>
          <boxGeometry args={[1.25, 0.045, 0.06]} />
          <meshStandardMaterial color="#FFF8EC" emissive="#FFE4B5" emissiveIntensity={2.2} />
        </mesh>

        {/* Brushed nameplate on pedestal */}
        <Text
          position={[0, 0.38, 0.38]}
          fontSize={0.1}
          letterSpacing={0.2}
          color="#1A1E24"
          anchorX="center"
          anchorY="middle"
        >
          SUSHANTH UPADHYA K.N.
        </Text>
      </group>

      {/* Architectural Chrome Sculpture positioned in background right-depth */}
      <mesh position={[-3.7, 0.35, -2.55]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.7, 1.4]} />
        <meshStandardMaterial map={floorMarble.map} roughness={0.28} metalness={0.22} />
      </mesh>
      <group ref={sculptureRef} position={[-3.7, 1.85, -2.55]}>
        <mesh castShadow>
          <octahedronGeometry args={[0.56, 0]} />
          <meshStandardMaterial color="#D6DCE6" roughness={0.12} metalness={0.96} />
        </mesh>
        <mesh rotation={[Math.PI / 4, 0, Math.PI / 4]}>
          <torusGeometry args={[0.84, 0.024, 16, 48]} />
          <meshStandardMaterial color="#B8C0CC" roughness={0.14} metalness={0.96} />
        </mesh>
      </group>

      {/* Wall Engraved Heading */}
      <Text
        position={[-4.98, 4.3, 1.4]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.34}
        letterSpacing={0.24}
        color="#181B20"
        anchorX="center"
        anchorY="middle"
      >
        01 / ABOUT ME
      </Text>
    </group>
  );
}
