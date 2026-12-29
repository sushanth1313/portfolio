import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

/**
 * Warm luxury architectural gallery lighting with high-contrast chrome reflections
 * and subtle architectural depth fog.
 */
export function ArchitecturalLighting() {
  return (
    <>
      <color attach="background" args={['#EAE8E4']} />
      <fog attach="fog" args={['#EAE8E4', 24, 68]} />

      <hemisphereLight args={['#FFFDF9', '#C9CDD4', 0.65]} />

      {/* Primary warm architectural daylight key */}
      <directionalLight
        position={[10, 18, 12]}
        intensity={1.55}
        color="#FFF7EC"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={55}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0004}
      />

      {/* Cool silver counter-fill for crisp metallic contrast */}
      <directionalLight position={[-12, 8, -14]} intensity={0.55} color="#D8E2F0" />

      {/* Warm interior atrium glow visible as the double doors swing open */}
      <pointLight position={[0, 4.2, -4]} intensity={12} distance={18} decay={2} color="#FFF3E0" />
      <pointLight position={[0, 4.2, -16]} intensity={12} distance={20} decay={2} color="#FFF5E6" />
      <pointLight position={[0, 4.2, -28]} intensity={12} distance={20} decay={2} color="#FFF3E0" />

      {/* Studio architectural reflection environment for realistic chrome & brushed silver */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.0}
          position={[0, 10, 4]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[16, 10, 1]}
          color="#FFFBF2"
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          position={[-10, 4, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[14, 5, 1]}
          color="#DCE4F0"
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          position={[10, 4, -6]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[14, 5, 1]}
          color="#F5EDE2"
        />
        <Lightformer
          form="rect"
          intensity={0.5}
          position={[0, 2, -12]}
          scale={[12, 4, 1]}
          color="#262A32"
        />
      </Environment>
    </>
  );
}
