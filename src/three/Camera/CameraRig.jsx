import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap } from '@animations/gsapConfig';
import { PROJECTS } from '@data/projects';
import { WORKING_SKILLS } from '@data/skills';

const SCENE_PRESETS = {
  landing: { pos: [0, 2.25, 9.6], look: [0, 2.1, 2.0] },
  entrance: { pos: [0, 1.92, 5.8], look: [0, 2.05, 0.0] },
  hallway: { pos: [0, 1.88, -0.8], look: [0, 1.85, -16] },
  about: {
    approach: [0, 1.9, -6.0],
    approachLook: [-4.0, 1.95, -6.0],
    pos: [-6.8, 1.94, -6.0],
    look: [-12.6, 1.92, -6.0],
  },
  skills: {
    approach: [0, 1.9, -12.0],
    approachLook: [4.0, 1.95, -12.0],
    pos: [7.1, 1.9, -12.0],
    look: [13.0, 1.85, -12.0],
  },
  projects: {
    approach: [0, 1.9, -18.0],
    approachLook: [-4.0, 1.95, -18.0],
    pos: [-7.4, 1.94, -18.0],
    look: [-13.4, 1.92, -18.0],
  },
  achievements: {
    approach: [0, 1.9, -24.0],
    approachLook: [4.0, 1.95, -24.0],
    pos: [7.1, 1.9, -24.0],
    look: [13.0, 1.82, -24.0],
  },
  contact: {
    approach: [0, 1.92, -28.0],
    approachLook: [0, 2.0, -33.5],
    pos: [0, 2.02, -34.0],
    look: [0, 1.95, -41.2],
  },
};

const ROOM_IDS = ['about', 'skills', 'projects', 'achievements', 'contact'];

export function CameraRig({
  activeScene = 'landing',
  hallwayProgress = 0,
  selectedSkillId = null,
  activeProjectId = null,
  reducedMotion = false,
}) {
  const { camera } = useThree();
  const basePosRef = useRef(new THREE.Vector3(0, 2.25, 9.6));
  const lookTargetRef = useRef(new THREE.Vector3(0, 2.1, 2.0));
  const desiredLookRef = useRef(new THREE.Vector3(0, 2.1, 2.0));
  const mouseRef = useRef({ x: 0, y: 0 });
  const tlRef = useRef(null);
  const prevSceneRef = useRef('landing');

  useEffect(() => {
    const onMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  /**
   * 3-Beat Architectural Cinema Camera Choreography:
   * - Beat 1: Glide along marble corridor to doorway axis & turn smoothly toward the double doors
   * - Beat 2: Dolly straight through the opening double doors with subtle cinema-lens FOV breath
   * - Beat 3: Settle into composed room framing with organic parallax & zero wall-clipping
   */
  useEffect(() => {
    const preset = SCENE_PRESETS[activeScene] || SCENE_PRESETS.landing;
    const prevScene = prevSceneRef.current;
    prevSceneRef.current = activeScene;

    if (tlRef.current) tlRef.current.kill();

    if (reducedMotion) {
      const targetZ =
        activeScene === 'hallway' ? -0.8 - hallwayProgress * 27.2 : preset.pos[2];
      basePosRef.current.set(preset.pos[0], preset.pos[1], targetZ);
      desiredLookRef.current.set(
        preset.look[0],
        preset.look[1],
        activeScene === 'hallway' ? targetZ - 12 : preset.look[2]
      );
      return;
    }

    const tl = gsap.timeline();
    const baseFov = window.innerWidth <= 768 ? 52 : 42;

    if (ROOM_IDS.includes(activeScene) && preset.approach) {
      const fromAnotherRoom = ROOM_IDS.includes(prevScene) && prevScene !== activeScene;
      if (fromAnotherRoom) {
        const prevPreset = SCENE_PRESETS[prevScene];
        tl.to(basePosRef.current, {
          x: 0,
          y: 1.9,
          z: prevPreset.approach[2],
          duration: 0.45,
          ease: 'power2.inOut',
        });
      }

      // Beat 1: Approach the double doors in the corridor and frame the chrome handles
      tl.to(
        basePosRef.current,
        {
          x: preset.approach[0],
          y: preset.approach[1],
          z: preset.approach[2],
          duration: 0.65,
          ease: 'power3.inOut',
        },
        fromAnotherRoom ? '>-0.08' : 0
      ).to(
        desiredLookRef.current,
        {
          x: preset.approachLook[0],
          y: preset.approachLook[1],
          z: preset.approachLook[2],
          duration: 0.58,
          ease: 'power2.out',
        },
        '<'
      );

      // Beat 2: Dolly straight through the swinging double doors into the room
      tl.to(
        basePosRef.current,
        {
          x: preset.pos[0],
          y: preset.pos[1],
          z: preset.pos[2],
          duration: 1.0,
          ease: 'power3.out',
        },
        '>-0.06'
      ).to(
        desiredLookRef.current,
        {
          x: preset.look[0],
          y: preset.look[1],
          z: preset.look[2],
          duration: 1.0,
          ease: 'power3.out',
        },
        '<'
      );

      // Cinema-lens FOV breath as the camera crosses the doorway threshold
      if (camera.isPerspectiveCamera) {
        const settleFov = activeScene === 'contact' ? baseFov + 3 : baseFov;
        tl.to(
          camera,
          {
            fov: baseFov + 3.4,
            duration: 0.48,
            ease: 'power2.out',
            onUpdate: () => camera.updateProjectionMatrix(),
          },
          '-=0.9'
        ).to(
          camera,
          {
            fov: settleFov,
            duration: 0.6,
            ease: 'power3.out',
            onUpdate: () => camera.updateProjectionMatrix(),
          },
          '>-0.1'
        );
      }
    } else {
      const targetZ =
        activeScene === 'hallway' ? -0.8 - hallwayProgress * 27.2 : preset.pos[2];

      tl.to(basePosRef.current, {
        x: preset.pos[0],
        y: preset.pos[1],
        z: targetZ,
        duration: activeScene === 'hallway' ? 1.25 : 1.05,
        ease: 'power3.inOut',
      }).to(
        desiredLookRef.current,
        {
          x: preset.look[0],
          y: preset.look[1],
          z: activeScene === 'hallway' ? targetZ - 12 : preset.look[2],
          duration: activeScene === 'hallway' ? 1.15 : 1.0,
          ease: 'power3.inOut',
        },
        '<'
      );

      if (camera.isPerspectiveCamera) {
        tl.to(
          camera,
          {
            fov: baseFov,
            duration: 0.7,
            ease: 'power2.out',
            onUpdate: () => camera.updateProjectionMatrix(),
          },
          '<'
        );
      }
    }

    tlRef.current = tl;
    return () => tl.kill();
  }, [activeScene, camera, reducedMotion]);

  // Smooth cinematic camera arc + pan toward selected project monolith inside ProjectsRoom
  useEffect(() => {
    if (activeScene !== 'projects' || !activeProjectId) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeProjectId);
    if (idx === -1) return;
    const angle = -0.9 + (idx / (PROJECTS.length - 1)) * 1.8;
    const radius = 4.65;
    const targetX = -12 - 0.4 - Math.cos(angle) * radius;
    const targetZ = -18 + Math.sin(angle) * radius;

    const lookTween = gsap.to(desiredLookRef.current, {
      x: targetX,
      y: 1.94,
      z: targetZ,
      duration: reducedMotion ? 0.01 : 0.85,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    const posTween = gsap.to(basePosRef.current, {
      x: -7.4 - Math.abs(Math.sin(angle)) * 0.45,
      y: 1.94,
      z: -18 + Math.sin(angle) * 1.15,
      duration: reducedMotion ? 0.01 : 0.9,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    return () => {
      lookTween.kill();
      posTween.kill();
    };
  }, [activeScene, activeProjectId, reducedMotion]);

  // Smooth lookAt pan toward selected 3D skill structure inside SkillsRoom
  useEffect(() => {
    if (activeScene !== 'skills' || !selectedSkillId) return;
    const idx = WORKING_SKILLS.findIndex((s) => s.id === selectedSkillId);
    if (idx === -1) return;
    const angle = -0.8 + (idx / (WORKING_SKILLS.length - 1)) * 1.6;
    const radius = 3.95;
    const targetX = 11 + 0.2 + Math.cos(angle) * radius;
    const targetZ = -12 + Math.sin(angle) * radius;

    const lookTween = gsap.to(desiredLookRef.current, {
      x: targetX,
      y: 1.88,
      z: targetZ,
      duration: reducedMotion ? 0.01 : 0.78,
      ease: 'power3.out',
      overwrite: 'auto',
    });
    return () => lookTween.kill();
  }, [activeScene, selectedSkillId, reducedMotion]);

  useFrame((state, delta) => {
    const damp = Math.min(1, delta * 5.0);
    const t = state.clock.elapsedTime;

    const breathY = reducedMotion ? 0 : Math.sin(t * 0.65) * 0.016;
    const breathX = reducedMotion ? 0 : Math.cos(t * 0.45) * 0.014;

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
        reducedMotion ? 0 : mouseRef.current.x * 0.58,
        1.85 - (reducedMotion ? 0 : mouseRef.current.y * 0.14),
        camera.position.z - 12
      );
    } else {
      const parallaxScale = reducedMotion || activeScene === 'landing' ? 0 : 0.14;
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
