import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

/**
 * Warm luxury architectural gallery lighting with high-contrast liquid-chrome reflections,
 * subtle atmospheric perspective fog, and balanced key/fill contrast.
 */
export function ArchitecturalLighting() {
  return (
    <>
      <color attach="background" args={['#E9E7E2']} />
      <fog attach="fog" args={['#E9E7E2', 26, 74]} />

      <hemisphereLight args={['#FFFDF9', '#BFC5CE', 0.62]} />

      {/* Primary warm architectural daylight key */}
      <directionalLight
        position={[11, 20, 12]}
        intensity={1.65}
        color="#FFF7EB"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.00035}
      />

      {/* Cool silver counter-fill for razor-sharp chrome & marble edge separation */}
      <directionalLight position={[-14, 9, -14]} intensity={0.62} color="#D4E0F2" />

      {/* Warm interior atrium pools along the corridor axis */}
      <pointLight position={[0, 4.8, -4]} intensity={13} distance={19} decay={2} color="#FFF3DF" />
      <pointLight position={[0, 4.8, -16]} intensity={13} distance={20} decay={2} color="#FFF5E6" />
      <pointLight position={[0, 4.8, -28]} intensity={13} distance={20} decay={2} color="#FFF3DF" />

      {/* High-contrast studio architectural reflection environment for realistic chrome & glass */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.4}
          position={[0, 11, 4]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[18, 12, 1]}
          color="#FFFBF2"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[-10, 4.5, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[16, 4.5, 1]}
          color="#DAE4F2"
        />
        <Lightformer
          form="rect"
          intensity={2.1}
          position={[10, 4.5, -6]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[16, 4.5, 1]}
          color="#F7EFE2"
        />
        {/* Crisp dark architectural contrast strips so chrome surfaces show liquid speculars */}
        <Lightformer
          form="rect"
          intensity={0.35}
          position={[0, 2, -14]}
          scale={[14, 5, 1]}
          color="#141820"
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          position={[0, 9, -10]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={6}
          color="#FFFFFF"
        />
      </Environment>
    </>
  );
}
