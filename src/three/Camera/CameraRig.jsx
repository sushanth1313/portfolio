import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap, ARCHITECTURAL_EASE } from '@animations/gsapConfig';
import { PROJECTS } from '@data/projects';

const SCENE_PRESETS = {
  landing: { pos: [0, 2.2, 9.6], look: [0, 2.1, 2.0] },
  entrance: { pos: [0, 1.92, 5.9], look: [0, 2.05, 0.0] },
  hallway: { pos: [0, 1.85, -0.8], look: [0, 1.8, -16] },
  // Framed so the 3D portrait at local z = +1.85 sits cleanly in the LEFT half of the viewport
  about: { pos: [-6.65, 1.92, -5.85], look: [-12.6, 1.96, -5.65] },
  skills: { pos: [7.2, 1.85, -12.0], look: [12.8, 1.85, -12.0] },
  projects: { pos: [-7.4, 1.9, -18.0], look: [-13.2, 1.9, -18.0] },
  achievements: { pos: [7.2, 1.85, -24.0], look: [12.8, 1.8, -24.0] },
  contact: { pos: [0, 1.9, -34.2], look: [0, 1.85, -41.0] },
};

export function CameraRig({
  activeScene = 'landing',
  hallwayProgress = 0,
  activeProjectId = null,
  reducedMotion = false,
}) {
  const { camera } = useThree();
  const basePosRef = useRef(new THREE.Vector3(0, 2.2, 9.6));
  const lookTargetRef = useRef(new THREE.Vector3(0, 2.1, 2.0));
  const desiredLookRef = useRef(new THREE.Vector3(0, 2.1, 2.0));
  const mouseRef = useRef({ x: 0, y: 0 });
  const tweenRef = useRef(null);
  const fovTweenRef = useRef(null);

  useEffect(() => {
    const onMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  // Coordinated GSAP camera dolly + subtle cinema-lens FOV breath on room transitions
  useEffect(() => {
    const preset = SCENE_PRESETS[activeScene] || SCENE_PRESETS.landing;
    const duration = reducedMotion ? 0.01 : activeScene === 'hallway' ? 1.4 : 1.2;

    if (tweenRef.current) tweenRef.current.kill();
    if (fovTweenRef.current) fovTweenRef.current.kill();

    const targetZ =
      activeScene === 'hallway' ? -0.8 - hallwayProgress * 27.2 : preset.pos[2];

    tweenRef.current = gsap.to(basePosRef.current, {
      x: preset.pos[0],
      y: preset.pos[1],
      z: targetZ,
      duration,
      ease: ARCHITECTURAL_EASE,
    });

    if (!reducedMotion && camera.isPerspectiveCamera && activeScene !== 'landing') {
      const baseFov = window.innerWidth <= 768 ? 52 : 42;
      fovTweenRef.current = gsap
        .timeline()
        .to(camera, {
          fov: baseFov + 3.2,
          duration: duration * 0.42,
          ease: 'power2.out',
          onUpdate: () => camera.updateProjectionMatrix(),
        })
        .to(camera, {
          fov: baseFov,
          duration: duration * 0.58,
          ease: 'power3.out',
          onUpdate: () => camera.updateProjectionMatrix(),
        });
    }

    desiredLookRef.current.set(
      preset.look[0],
      preset.look[1],
      activeScene === 'hallway' ? targetZ - 12 : preset.look[2]
    );
  }, [activeScene, camera, reducedMotion]);

  // Smooth pan toward selected project monolith inside ProjectsRoom
  useEffect(() => {
    if (activeScene !== 'projects' || !activeProjectId) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeProjectId);
    if (idx === -1) return;
    const angle = -0.9 + (idx / (PROJECTS.length - 1)) * 1.8;
    const radius = 4.65;
    const targetX = -12 - 0.4 - Math.cos(angle) * radius;
    const targetZ = -18 + Math.sin(angle) * radius;
    desiredLookRef.current.set(targetX, 1.9, targetZ);
  }, [activeScene, activeProjectId]);

  useFrame((state, delta) => {
    const damp = Math.min(1, delta * 4.6);
    const t = state.clock.elapsedTime;

    // Subtle organic cinema-camera micro-breathing (disabled in reduced-motion)
    const breathY = reducedMotion ? 0 : Math.sin(t * 0.75) * 0.025;
    const breathX = reducedMotion ? 0 : Math.cos(t * 0.52) * 0.018;

    if (activeScene === 'hallway') {
      const targetZ = -0.8 - hallwayProgress * 27.2;
      basePosRef.current.z = THREE.MathUtils.lerp(basePosRef.current.z, targetZ, damp);
      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        basePosRef.current.x + breathX + (reducedMotion ? 0 : mouseRef.current.x * 0.28),
        damp
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        basePosRef.current.y + breathY,
        damp
      );
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, basePosRef.current.z, damp);

      desiredLookRef.current.set(
        reducedMotion ? 0 : mouseRef.current.x * 0.6,
        1.82 - (reducedMotion ? 0 : mouseRef.current.y * 0.14),
        camera.position.z - 12
      );
    } else {
      const parallaxScale = reducedMotion || activeScene === 'landing' ? 0 : 0.16;
      camera.position.x = THREE.MathUtils.lerp(
        camera.position.x,
        basePosRef.current.x + breathX + mouseRef.current.x * parallaxScale,
        damp
      );
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        basePosRef.current.y + breathY - mouseRef.current.y * (parallaxScale * 0.55),
        damp
      );
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, basePosRef.current.z, damp);
    }

    lookTargetRef.current.lerp(desiredLookRef.current, damp);
    camera.lookAt(lookTargetRef.current);
  });

  return null;
}
