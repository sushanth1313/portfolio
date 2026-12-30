import React, { memo, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    // Soft Fresnel edge fade so cylinder edges dissolve naturally
    float fresnel = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.85);

    // Smooth vertical attenuation from skylight source (top = 1.0) down to marble floor (bottom = 0.0)
    float verticalFade = smoothstep(0.0, 0.72, vUv.y) * smoothstep(1.0, 0.86, vUv.y);

    // Subtle slow atmospheric light-shaft shimmer
    float shimmer = 0.88 + 0.12 * sin(vUv.x * 18.8495 + uTime * 0.45) * cos(vUv.y * 6.283 + uTime * 0.25);

    float alpha = fresnel * verticalFade * shimmer * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

/**
 * Lightweight custom GLSL volumetric architectural skylight shaft.
 * Additive blending, zero depth-write, negligible GPU overhead.
 */
export const VolumetricLightBeam = memo(function VolumetricLightBeam({
  position = [0, 3.0, 0],
  topRadius = 1.2,
  bottomRadius = 2.4,
  height = 5.6,
  color = '#FFF3DC',
  opacity = 0.095,
  reducedMotion = false,
}) {
  const matRef = useRef(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    }),
    [color, opacity]
  );

  useFrame((_, delta) => {
    if (reducedMotion || !matRef.current) return;
    matRef.current.uniforms.uTime.value += delta;
  });

  return (
    <mesh position={position} raycast={() => null}>
      <cylinderGeometry args={[topRadius, bottomRadius, height, 28, 1, true]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
});
