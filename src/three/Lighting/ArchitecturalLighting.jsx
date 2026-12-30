import React, { memo } from 'react';
import { Environment, Lightformer } from '@react-three/drei';

/**
 * Calibrated Neutral-White Architectural Lighting — crisp frame shadows, grounded ambient
 * occlusion contrast, subtle stone/silver reflections, and zero washed-out white clipping.
 */
export const ArchitecturalLighting = memo(function ArchitecturalLighting() {
  return (
    <>
      <color attach="background" args={['#CFCFC9']} />
      <fog attach="fog" args={['#CFCFC9', 18, 56]} />

      {/* Restrained neutral sky / charcoal ground bounce for rich architectural ambient occlusion */}
      <hemisphereLight args={['#F3F2EE', '#5E626A', 0.34]} />

      {/* Sculpted neutral-white architectural daylight key with crisp 2048px shadows */}
      <directionalLight
        position={[11, 20, 12]}
        intensity={1.26}
        color="#FAF9F5"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0002}
        shadow-normalBias={0.025}
      />

      {/* Subtle architectural counter-fill for clean door reveal & silver edge definition */}
      <directionalLight position={[-14, 9, -14]} intensity={0.38} color="#DCE0E6" />

      {/* Balanced neutral-white atrium pools along the corridor axis */}
      <pointLight position={[0, 5.1, -4]} intensity={6.2} distance={16} decay={2} color="#F6F5F1" />
      <pointLight position={[0, 5.1, -16]} intensity={6.2} distance={17} decay={2} color="#F6F5F1" />
      <pointLight position={[0, 5.1, -28]} intensity={6.2} distance={17} decay={2} color="#F6F5F1" />

      {/* High-contrast neutral studio reflection map for honed marble, ivory satin & brushed silver */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[0, 11, 4]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[16, 10, 1]}
          color="#F7F6F2"
        />
        <Lightformer
          form="rect"
          intensity={1.55}
          position={[-10, 4.5, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[14, 4, 1]}
          color="#E4E6EA"
        />
        <Lightformer
          form="rect"
          intensity={1.45}
          position={[10, 4.5, -6]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[14, 4, 1]}
          color="#EAE9E4"
        />
        {/* Deep charcoal contrast bands for crisp metallic & satin depth */}
        <Lightformer
          form="rect"
          intensity={0.18}
          position={[0, 1.8, -14]}
          scale={[16, 6, 1]}
          color="#121418"
        />
        <Lightformer
          form="ring"
          intensity={1.55}
          position={[0, 9.5, -10]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={5.5}
          color="#F8F7F4"
        />
      </Environment>
    </>
  );
});
