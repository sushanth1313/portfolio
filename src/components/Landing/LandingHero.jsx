import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, FolderKanban, Mail, RotateCcw } from 'lucide-react';
import { gsap } from '@animations/gsapConfig';
import { PROFILE } from '@data/profile';

const OPENING_NAME = 'SUSHANTH'.split('');
const OPENING_PORTFOLIO = 'PORTFOLIO'.split('');
const NAME_LETTERS = 'SUSHANTH'.split('');
const BIO_LINES = [
  "I'm a developer passionate about building intelligent applications,",
  'solving problems and creating meaningful digital experiences.',
];

/**
 * Cinematically Directed Monochrome Creative Developer Homepage:
 * - Preserves exact two-column layout, real high-res photograph, monochrome theme,
 *   oversized SUSHANTH display typography, navigation, and original SUSHANTH -> PORTFOLIO opening.
 * - Coordinated GSAP timeline: dark screen + light sweep -> original title morph ->
 *   drawing architectural grid + moving light streaks -> clip-masked HELLO, I'M ->
 *   3D-perspective SUSHANTH letter stagger + cursor proximity wave -> horizontal role slide
 *   + animated underline -> line-by-line bio -> magnetic/glowing CTAs ->
 *   blur-to-sharp clip-masked real photo reveal with zoom, floating depth & ScrollTrigger.
 */
export function LandingHero({
  onEnterExperience,
  onPreloadScene,
  onJumpToProjects,
  onJumpToContact,
  onIntroComplete,
  skipInitialIntro = false,
  reducedMotion = false,
}) {
  const scrollContainerRef = useRef(null);
  const heroViewportRef = useRef(null);
  const introSectionRef = useRef(null);
  const introRevealMaskRef = useRef(null);

  // Original Cinematic Opening Sequence Refs
  const openingStageRef = useRef(null);
  const openingSweepRef = useRef(null);
  const openingGlowRef = useRef(null);
  const openingMarkRef = useRef(null);
  const openingNameCharsRef = useRef([]);
  const openingPortfolioCharsRef = useRef([]);
  const openingSubRef = useRef(null);

  // Animated Background Atmosphere Refs
  const archGridRef = useRef(null);
  const gridVLinesRef = useRef([]);
  const gridHLinesRef = useRef([]);
  const dustCanvasRef = useRef(null);
  const studioBackdropRef = useRef(null);
  const lightStreaksRef = useRef(null);
  const editorialMetaRef = useRef([]);

  // Homepage Hero Text Refs
  const heroSplitRef = useRef(null);
  const heroCopyColRef = useRef(null);
  const helloRef = useRef(null);
  const nameHeadingRef = useRef(null);
  const nameCharsRef = useRef([]);
  const rolePartsRef = useRef([]);
  const roleUnderlineRef = useRef(null);
  const bioLinesRef = useRef([]);
  const ctaBtnsRef = useRef([]);
  const scrollCueRef = useRef(null);

  // Full-Size Animated Real Photograph Refs
  const photoStageRef = useRef(null);
  const photoDepthRef = useRef(null);
  const photoFloatRef = useRef(null);
  const photoShadowRef = useRef(null);
  const photoMaskRef = useRef(null);
  const photoImgRef = useRef(null);
  const photoLightSweepRef = useRef(null);
  const photoBorderLinesRef = useRef([]);

  const tlRef = useRef(null);
  const ambientTweensRef = useRef([]);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  const [introDone, setIntroDone] = useState(skipInitialIntro || reducedMotion);

  const clearAmbientTweens = useCallback(() => {
    ambientTweensRef.current.forEach((tw) => tw?.kill?.());
    ambientTweensRef.current = [];
  }, []);

  const startLivingAmbientMotion = useCallback(() => {
    clearAmbientTweens();
    if (reducedMotion) return;

    // 1. Slow cinematic breathing zoom on the real photograph
    if (photoImgRef.current) {
      ambientTweensRef.current.push(
        gsap.to(photoImgRef.current, {
          scale: 1.035,
          duration: 8.5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      );
    }

    // 2. Gentle continuous floating depth movement on the portrait container
    if (photoFloatRef.current) {
      ambientTweensRef.current.push(
        gsap.to(photoFloatRef.current, {
          y: -8,
          duration: 4.4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      );
    }

    // 3. Slow-moving radial studio light pulse & drift behind the portrait
    if (studioBackdropRef.current) {
      ambientTweensRef.current.push(
        gsap.to(studioBackdropRef.current, {
          scale: 1.09,
          opacity: 0.82,
          duration: 6.2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      );
    }

    // 4. Periodic subtle directional light sweep across the photograph
    if (photoLightSweepRef.current) {
      ambientTweensRef.current.push(
        gsap.fromTo(
          photoLightSweepRef.current,
          { xPercent: -75, opacity: 0.12 },
          {
            xPercent: 75,
            opacity: 0.28,
            duration: 5.8,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          }
        )
      );
    }
  }, [clearAmbientTweens, reducedMotion]);

  const finishImmediately = useCallback(() => {
    if (tlRef.current) tlRef.current.kill();
    clearAmbientTweens();
    setIntroDone(true);
    onIntroComplete?.(true);

    if (openingStageRef.current) {
      gsap.set(openingStageRef.current, { opacity: 0, display: 'none', pointerEvents: 'none' });
    }
    if (archGridRef.current) gsap.set(archGridRef.current, { opacity: 1 });
    gsap.set(gridVLinesRef.current.filter(Boolean), { scaleY: 1, opacity: 1 });
    gsap.set(gridHLinesRef.current.filter(Boolean), { scaleX: 1, opacity: 1 });
    if (studioBackdropRef.current) gsap.set(studioBackdropRef.current, { opacity: 1, scale: 1 });
    if (lightStreaksRef.current) gsap.set(lightStreaksRef.current, { opacity: 1 });
    gsap.set(editorialMetaRef.current.filter(Boolean), { opacity: 1, y: 0 });
    if (heroSplitRef.current) gsap.set(heroSplitRef.current, { opacity: 1 });

    if (photoMaskRef.current) {
      gsap.set(photoMaskRef.current, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
    }
    if (photoImgRef.current) {
      gsap.set(photoImgRef.current, {
        scale: 1,
        y: 0,
        opacity: 1,
        filter: 'grayscale(100%) contrast(1.14) brightness(1.04) blur(0px)',
      });
    }
    if (photoFloatRef.current) gsap.set(photoFloatRef.current, { y: 0 });
    if (photoShadowRef.current) gsap.set(photoShadowRef.current, { opacity: 0.46, scale: 1 });
    gsap.set(photoBorderLinesRef.current.filter(Boolean), { scaleX: 1, scaleY: 1, opacity: 0.34 });

    if (helloRef.current) {
      gsap.set(helloRef.current, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 });
    }
    gsap.set(nameCharsRef.current.filter(Boolean), {
      opacity: 1,
      yPercent: 0,
      rotateX: 0,
      z: 0,
    });
    gsap.set(rolePartsRef.current.filter(Boolean), { opacity: 1, x: 0 });
    if (roleUnderlineRef.current) gsap.set(roleUnderlineRef.current, { scaleX: 1, opacity: 1 });
    gsap.set(bioLinesRef.current.filter(Boolean), { opacity: 1, yPercent: 0 });
    gsap.set(ctaBtnsRef.current.filter(Boolean), { opacity: 1, y: 0, scale: 1 });
    if (scrollCueRef.current) gsap.set(scrollCueRef.current, { opacity: 1, y: 0 });
    startLivingAmbientMotion();
  }, [clearAmbientTweens, onIntroComplete, startLivingAmbientMotion]);

  const runSequence = useCallback(() => {
    if (tlRef.current) tlRef.current.kill();
    clearAmbientTweens();
    setIntroDone(false);
    onIntroComplete?.(false);

    const tl = gsap.timeline();
    const openNameEls = openingNameCharsRef.current.filter(Boolean);
    const openPortEls = openingPortfolioCharsRef.current.filter(Boolean);
    const metaEls = editorialMetaRef.current.filter(Boolean);
    const roleEls = rolePartsRef.current.filter(Boolean);
    const vLines = gridVLinesRef.current.filter(Boolean);
    const hLines = gridHLinesRef.current.filter(Boolean);
    const borderLines = photoBorderLinesRef.current.filter(Boolean);

    // Reset Original Opening Stage (Starts completely dark)
    gsap.set(openingStageRef.current, {
      display: 'flex',
      opacity: 1,
      scale: 1,
      pointerEvents: 'auto',
    });
    gsap.set(openingSweepRef.current, { xPercent: -120, opacity: 0 });
    gsap.set(openingGlowRef.current, { opacity: 0, scale: 0.65 });
    gsap.set(openingMarkRef.current, { opacity: 0, scale: 0.5, rotation: 0, x: 0 });
    gsap.set(openNameEls, {
      opacity: 0,
      y: 26,
      skewX: -22,
      scaleY: 1.28,
      filter: 'blur(8px)',
    });
    gsap.set(openPortEls, {
      opacity: 0,
      y: -20,
      skewX: 24,
      scaleY: 1.3,
      filter: 'blur(10px)',
    });
    gsap.set(openingSubRef.current, { opacity: 0, y: 12, letterSpacing: '0.42em' });

    // Reset Animated Background Elements
    gsap.set(archGridRef.current, { opacity: 1 });
    gsap.set(vLines, { scaleY: 0, opacity: 0, transformOrigin: 'top center' });
    gsap.set(hLines, { scaleX: 0, opacity: 0, transformOrigin: 'left center' });
    gsap.set(studioBackdropRef.current, { opacity: 0, scale: 0.82 });
    gsap.set(lightStreaksRef.current, { opacity: 0 });
    gsap.set(metaEls, { opacity: 0, y: 10 });

    // Reset Hero Elements
    gsap.set(heroSplitRef.current, { opacity: 0 });
    gsap.set(photoFloatRef.current, { y: 0 });
    gsap.set(photoMaskRef.current, { clipPath: 'inset(100% 5% 0% 5%)', opacity: 0 });
    gsap.set(photoImgRef.current, {
      scale: 1.13,
      y: 26,
      opacity: 0.15,
      filter: 'grayscale(100%) contrast(1.26) brightness(0.28) blur(14px)',
    });
    gsap.set(photoShadowRef.current, { opacity: 0, scale: 1.08 });
    gsap.set(photoLightSweepRef.current, { opacity: 0, xPercent: -80 });
    gsap.set(borderLines, { scaleX: 0, scaleY: 0, opacity: 0 });

    gsap.set(helloRef.current, { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0, y: 12 });
    gsap.set(nameCharsRef.current.filter(Boolean), {
      opacity: 0,
      yPercent: 118,
      rotateX: -68,
      z: -36,
      transformOrigin: '50% 100% -20px',
    });
    gsap.set(roleEls, { opacity: 0, x: -34 });
    gsap.set(roleUnderlineRef.current, { scaleX: 0, opacity: 0, transformOrigin: 'left center' });
    gsap.set(bioLinesRef.current.filter(Boolean), { opacity: 0, yPercent: 115 });
    gsap.set(ctaBtnsRef.current.filter(Boolean), { opacity: 0, y: 24, scale: 0.96 });
    gsap.set(scrollCueRef.current, { opacity: 0, y: 12 });

    // ── PHASE 1 (0.00s – 0.78s): Pure black -> subtle light sweep -> glowing "!" mark ──
    tl.to(
      openingSweepRef.current,
      { xPercent: 120, opacity: 0.42, duration: 0.95, ease: 'power2.inOut' },
      0.06
    )
      .to(
        openingGlowRef.current,
        { opacity: 1, scale: 1, duration: 0.52, ease: 'power2.out' },
        0.16
      )
      .to(
        openingMarkRef.current,
        { opacity: 1, scale: 1, duration: 0.44, ease: 'power3.out' },
        0.2
      )
      .to(
        openingMarkRef.current,
        { rotation: 36, scale: 0.72, opacity: 0, duration: 0.32, ease: 'power2.in' },
        0.78
      )

      // ── PHASE 2 (0.86s – 3.25s): Original SUSHANTH -> PORTFOLIO cinematic title morph ──
      .to(
        openNameEls,
        {
          opacity: 1,
          y: 0,
          skewX: 0,
          scaleY: 1,
          filter: 'blur(0px)',
          duration: 0.44,
          stagger: 0.06,
          ease: 'power4.out',
        },
        0.86
      )
      .to(
        openNameEls,
        {
          skewX: 16,
          x: (i) => (i % 2 === 0 ? -4 : 4),
          filter: 'blur(3px)',
          duration: 0.12,
          stagger: 0.018,
          ease: 'power2.in',
        },
        1.98
      )
      .to(
        openNameEls,
        {
          opacity: 0,
          y: 18,
          skewX: -20,
          filter: 'blur(8px)',
          duration: 0.26,
          stagger: 0.04,
          ease: 'power3.in',
        },
        2.06
      )
      .to(
        openPortEls,
        {
          opacity: 1,
          y: 0,
          skewX: 0,
          scaleY: 1,
          filter: 'blur(0px)',
          duration: 0.44,
          stagger: 0.046,
          ease: 'power4.out',
        },
        2.12
      )
      .to(
        openingSubRef.current,
        { opacity: 1, y: 0, letterSpacing: '0.28em', duration: 0.52, ease: 'power3.out' },
        2.6
      )

      // ── PHASE 3 (3.30s – 3.95s): Transition into Animated Architectural Hero Stage ──
      .to(
        openingStageRef.current,
        {
          opacity: 0,
          scale: 1.05,
          duration: 0.62,
          ease: 'power3.inOut',
          onComplete: () => {
            if (openingStageRef.current) {
              gsap.set(openingStageRef.current, { display: 'none', pointerEvents: 'none' });
            }
          },
        },
        3.3
      )
      .to(heroSplitRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 3.48)
      // Animated fine architectural grid lines draw themselves in
      .to(
        vLines,
        { scaleY: 1, opacity: 1, duration: 1.25, stagger: 0.14, ease: 'power3.out' },
        3.52
      )
      .to(
        hLines,
        { scaleX: 1, opacity: 1, duration: 1.15, stagger: 0.16, ease: 'power3.out' },
        3.62
      )
      .to(
        studioBackdropRef.current,
        { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' },
        3.58
      )
      .to(lightStreaksRef.current, { opacity: 1, duration: 1.3, ease: 'power2.out' }, 3.72)

      // ── PHASE 4: Coordinated Left-Column Typography Choreography ──
      // HELLO, I'M smooth clipping-mask reveal
      .to(
        helloRef.current,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          y: 0,
          duration: 0.78,
          ease: 'power3.out',
        },
        3.78
      )
      // SUSHANTH character-by-character 3D perspective entrance
      .to(
        nameCharsRef.current.filter(Boolean),
        {
          opacity: 1,
          yPercent: 0,
          rotateX: 0,
          z: 0,
          duration: 0.88,
          stagger: 0.058,
          ease: 'power4.out',
        },
        4.04
      )
      // FULL STACK DEVELOPER & AI/ML ENTHUSIAST horizontal slide
      .to(
        roleEls,
        {
          opacity: 1,
          x: 0,
          duration: 0.72,
          stagger: 0.11,
          ease: 'power3.out',
        },
        4.62
      )
      // Refined animated underline drawing beneath the professional role
      .to(
        roleUnderlineRef.current,
        { scaleX: 1, opacity: 1, duration: 0.82, ease: 'power3.inOut' },
        4.84
      )
      // Introduction paragraph line-by-line reveal
      .to(
        bioLinesRef.current.filter(Boolean),
        {
          opacity: 1,
          yPercent: 0,
          duration: 0.72,
          stagger: 0.16,
          ease: 'power3.out',
        },
        5.04
      )
      // CTA buttons staggered entrance
      .to(
        ctaBtnsRef.current.filter(Boolean),
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
          stagger: 0.14,
          ease: 'power3.out',
        },
        5.38
      )

      // ── PHASE 5: Real Photograph Cinematic Mask + 1.13->1.0 Zoom + Blur-to-Sharp Reveal ──
      .to(
        photoMaskRef.current,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.55,
          ease: 'power4.out',
        },
        3.92
      )
      .to(
        photoImgRef.current,
        {
          scale: 1,
          y: 0,
          opacity: 1,
          filter: 'grayscale(100%) contrast(1.14) brightness(1.04) blur(0px)',
          duration: 1.95,
          ease: 'power3.out',
          onComplete: startLivingAmbientMotion,
        },
        3.92
      )
      .to(
        photoShadowRef.current,
        { opacity: 0.46, scale: 1, duration: 1.65, ease: 'power3.out' },
        4.1
      )
      .to(
        borderLines,
        { scaleX: 1, scaleY: 1, opacity: 0.34, duration: 0.95, stagger: 0.1, ease: 'power3.out' },
        4.55
      )
      .to(
        photoLightSweepRef.current,
        { opacity: 0.38, xPercent: 55, duration: 1.75, ease: 'power2.inOut' },
        4.35
      )
      .to(
        metaEls,
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.09, ease: 'power2.out' },
        5.48
      )
      .call(
        () => {
          setIntroDone(true);
          onIntroComplete?.(true);
        },
        null,
        5.82
      )
      .to(
        scrollCueRef.current,
        { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
        5.92
      );

    tlRef.current = tl;
  }, [clearAmbientTweens, onIntroComplete, startLivingAmbientMotion]);

  useEffect(() => {
    if (skipInitialIntro || reducedMotion) {
      finishImmediately();
      return;
    }
    runSequence();
    return () => {
      if (tlRef.current) tlRef.current.kill();
      clearAmbientTweens();
    };
  }, [skipInitialIntro, reducedMotion, finishImmediately, runSequence, clearAmbientTweens]);

  // GSAP ScrollTrigger: portrait scroll scale/motion, hero text transition, lighting shift & clip-mask next section
  useEffect(() => {
    if (reducedMotion || !scrollContainerRef.current) return;
    const scroller = scrollContainerRef.current;

    const ctx = gsap.context(() => {
      if (heroCopyColRef.current && heroViewportRef.current) {
        gsap.to(heroCopyColRef.current, {
          y: -52,
          opacity: 0.28,
          ease: 'none',
          scrollTrigger: {
            trigger: heroViewportRef.current,
            scroller,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.55,
          },
        });
      }

      if (studioBackdropRef.current && heroViewportRef.current) {
        gsap.to(studioBackdropRef.current, {
          y: 72,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: heroViewportRef.current,
            scroller,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }

      // Next section reveals via smooth clipping-mask transition
      if (introRevealMaskRef.current && introSectionRef.current) {
        gsap.fromTo(
          introRevealMaskRef.current,
          { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.25, y: 38 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: introSectionRef.current,
              scroller,
              start: 'top 84%',
              end: 'top 38%',
              scrub: 0.6,
            },
          }
        );
      }
    }, scrollContainerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Lightweight 2D Canvas fine floating dust motes (desktop & light mobile)
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const canvas = dustCanvasRef.current;
    if (!canvas) return;
    const isSmall = window.innerWidth <= 768;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = isSmall ? 14 : 32;
    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.65 + Math.random() * 1.2,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.08 - Math.random() * 0.18,
      alpha: 0.14 + Math.random() * 0.26,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = null;
    let t = 0;
    const renderDust = () => {
      rafId = window.requestAnimationFrame(renderDust);
      if (document.hidden) return;
      t += 0.013;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx + Math.sin(t + m.phase) * 0.08;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const twinkle = 0.7 + 0.3 * Math.sin(t * 1.7 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(238, 242, 248, ${(m.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(renderDust);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Optimised pointer-driven 3D parallax, directional lighting & scroll-linked portrait movement
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = null;

    const updateTransforms = () => {
      rafId = window.requestAnimationFrame(updateTransforms);
      const cur = pointerCurrentRef.current;
      const tgt = pointerTargetRef.current;
      cur.x += (tgt.x - cur.x) * 0.065;
      cur.y += (tgt.y - cur.y) * 0.065;

      const sp = scrollProgressRef.current;
      const scrollYOffset = sp * 66;
      const scrollScale = 1 + sp * 0.07;

      if (photoDepthRef.current) {
        photoDepthRef.current.style.transform = `translate3d(${cur.x * 18}px, ${
          cur.y * 11 - scrollYOffset
        }px, 0) rotateY(${cur.x * 5.2}deg) rotateX(${-cur.y * 3.6}deg) scale(${scrollScale})`;
      }
      if (photoShadowRef.current) {
        photoShadowRef.current.style.transform = `translate3d(${-cur.x * 26}px, ${
          -cur.y * 15 + 14 - scrollYOffset * 0.6
        }px, -48px) scale(${1.02 + sp * 0.04})`;
      }
      if (archGridRef.current) {
        archGridRef.current.style.transform = `translate3d(${cur.x * -8}px, ${cur.y * -5}px, 0)`;
      }
      if (photoLightSweepRef.current) {
        photoLightSweepRef.current.style.background = `linear-gradient(${
          112 + cur.x * 16
        }deg, rgba(255,255,255,0) 22%, rgba(255,255,255,0.25) ${
          50 + cur.x * 13
        }%, rgba(255,255,255,0) 78%)`;
      }
    };

    rafId = window.requestAnimationFrame(updateTransforms);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handlePointerMove = useCallback((e) => {
    pointerTargetRef.current = {
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    };
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerTargetRef.current = { x: 0, y: 0 };
  }, []);

  const handleScroll = useCallback((e) => {
    const el = e.currentTarget;
    const vh = Math.max(1, window.innerHeight);
    scrollProgressRef.current = Math.min(1, Math.max(0, el.scrollTop / vh));
  }, []);

  // Interactive proximity wave across SUSHANTH characters when cursor passes over
  const handleNamePointerMove = useCallback(
    (e) => {
      if (reducedMotion || window.innerWidth <= 900 || !introDone) return;
      const chars = nameCharsRef.current.filter(Boolean);
      const pointerX = e.clientX;
      chars.forEach((charEl) => {
        const rect = charEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const dist = Math.abs(pointerX - centerX);
        const influence = Math.max(0, 1 - dist / 150);
        gsap.to(charEl, {
          y: -influence * 9,
          scale: 1 + influence * 0.055,
          rotateY: ((pointerX - centerX) / 150) * -10 * influence,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });
    },
    [reducedMotion, introDone]
  );

  const handleNamePointerLeave = useCallback(() => {
    const chars = nameCharsRef.current.filter(Boolean);
    gsap.to(chars, {
      y: 0,
      scale: 1,
      rotateY: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.6)',
      overwrite: 'auto',
    });
  }, []);

  // Magnetic hover pull for CTA buttons
  const handleMagneticMove = useCallback(
    (e) => {
      if (reducedMotion || window.innerWidth <= 900) return;
      const btn = e.currentTarget;
      const rect = btn.getBoundingClientRect();
      const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 8;
      const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 5;
      gsap.to(btn, { x: dx, y: dy, duration: 0.26, ease: 'power2.out', overwrite: 'auto' });
    },
    [reducedMotion]
  );

  const handleMagneticLeave = useCallback((e) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.48,
      ease: 'elastic.out(1, 0.55)',
      overwrite: 'auto',
    });
  }, []);

  const scrollToIntro = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTo({ top: window.innerHeight * 0.94, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <motion.div
      ref={scrollContainerRef}
      className="ref-landing-scroll ui-interactive"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onScroll={handleScroll}
      initial={false}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Sushanth Upadhya K N Personal Portfolio"
    >
      {/* ORIGINAL CINEMATIC OPENING SEQUENCE (Dark -> Light Sweep -> "!" -> SUSHANTH -> PORTFOLIO) */}
      <div ref={openingStageRef} className="opening-stage" aria-hidden={introDone}>
        <div ref={openingSweepRef} className="opening-light-sweep" />
        <div ref={openingGlowRef} className="opening-center-glow" />

        <div ref={openingMarkRef} className="opening-center-mark">
          <span className="opening-mark-bar" />
          <span className="opening-mark-dot" />
        </div>

        <div className="opening-title-wrap">
          <div className="opening-title-row opening-title-name" aria-label="SUSHANTH">
            {OPENING_NAME.map((ch, idx) => (
              <span
                key={`open-name-${idx}`}
                ref={(el) => {
                  openingNameCharsRef.current[idx] = el;
                }}
                className="opening-char"
              >
                {ch}
              </span>
            ))}
          </div>

          <div className="opening-title-row opening-title-portfolio" aria-label="PORTFOLIO">
            {OPENING_PORTFOLIO.map((ch, idx) => (
              <span
                key={`open-port-${idx}`}
                ref={(el) => {
                  openingPortfolioCharsRef.current[idx] = el;
                }}
                className="opening-char"
              >
                {ch}
              </span>
            ))}
          </div>

          <p ref={openingSubRef} className="opening-sub">
            FULL STACK DEVELOPER · AI/ML ENTHUSIAST
          </p>
        </div>
      </div>

      {/* HERO SECTION: Cinematically Animated Two-Column Monochrome Portfolio */}
      <section ref={heroViewportRef} className="hero-split-viewport hero-photo-viewport">
        {/* Animated Fine Architectural Grid Lines */}
        <div ref={archGridRef} className="hero-arch-grid" aria-hidden="true">
          <span
            ref={(el) => {
              gridVLinesRef.current[0] = el;
            }}
            className="hero-grid-v hero-grid-v-1"
          />
          <span
            ref={(el) => {
              gridVLinesRef.current[1] = el;
            }}
            className="hero-grid-v hero-grid-v-2"
          />
          <span
            ref={(el) => {
              gridVLinesRef.current[2] = el;
            }}
            className="hero-grid-v hero-grid-v-3"
          />
          <span
            ref={(el) => {
              gridHLinesRef.current[0] = el;
            }}
            className="hero-grid-h hero-grid-h-1"
          />
          <span
            ref={(el) => {
              gridHLinesRef.current[1] = el;
            }}
            className="hero-grid-h hero-grid-h-2"
          />
          <span className="hero-grid-tick hero-grid-tick-tl">+</span>
          <span className="hero-grid-tick hero-grid-tick-tr">+</span>
          <span className="hero-grid-tick hero-grid-tick-bl">+</span>
        </div>

        {/* Soft Moving Diagonal Light Streaks across Black Background */}
        {!reducedMotion && (
          <div ref={lightStreaksRef} className="hero-light-streaks" aria-hidden="true">
            <span className="hero-streak hero-streak-1" />
            <span className="hero-streak hero-streak-2" />
          </div>
        )}

        {/* Fine Floating Ambient Dust Motes (2D Canvas, zero WebGL overhead) */}
        {!reducedMotion && (
          <canvas ref={dustCanvasRef} className="hero-dust-canvas" aria-hidden="true" />
        )}

        {/* Subtle Cinema Film Grain */}
        <div className="hero-film-grain" aria-hidden="true" />

        {/* Small Editorial Margin Labels & Numbering */}
        <span
          ref={(el) => {
            editorialMetaRef.current[0] = el;
          }}
          className="hero-editorial-index"
          aria-hidden="true"
        >
          01 / PORTFOLIO
        </span>
        <span
          ref={(el) => {
            editorialMetaRef.current[1] = el;
          }}
          className="hero-editorial-rail-left"
          aria-hidden="true"
        >
          MYSURU, IN · EDITION 2026
        </span>
        <span
          ref={(el) => {
            editorialMetaRef.current[2] = el;
          }}
          className="hero-editorial-rail-right"
          aria-hidden="true"
        >
          FIG. 01 — PORTRAIT
        </span>

        <div ref={heroSplitRef} className="hero-split-grid hero-photo-grid">
          {/* LEFT COLUMN: Interactive Typography & Staggered Personal Introduction */}
          <div ref={heroCopyColRef} className="hero-copy-col">
            <p ref={helloRef} className="hero-hello hero-hello-editorial">
              <span className="hero-hello-index">01</span>
              <span className="hero-hello-dash" aria-hidden="true" />
              <span>HELLO, I&apos;M</span>
            </p>

            <h1
              ref={nameHeadingRef}
              className="hero-name hero-name-editorial hero-name-3d"
              aria-label="Sushanth"
              onMouseMove={handleNamePointerMove}
              onMouseLeave={handleNamePointerLeave}
            >
              {NAME_LETTERS.map((ch, idx) => (
                <span key={idx} className="hero-name-mask">
                  <span
                    ref={(el) => {
                      nameCharsRef.current[idx] = el;
                    }}
                    className="hero-name-char"
                  >
                    {ch}
                  </span>
                </span>
              ))}
            </h1>

            <div className="hero-role-block">
              <div className="hero-roles hero-roles-editorial">
                <span
                  ref={(el) => {
                    rolePartsRef.current[0] = el;
                  }}
                  className="hero-role-primary"
                >
                  FULL STACK DEVELOPER
                </span>
                <span
                  ref={(el) => {
                    rolePartsRef.current[1] = el;
                  }}
                  className="hero-role-divider"
                  aria-hidden="true"
                />
                <span
                  ref={(el) => {
                    rolePartsRef.current[2] = el;
                  }}
                  className="hero-role-secondary"
                >
                  AI/ML ENTHUSIAST
                </span>
              </div>
              <span ref={roleUnderlineRef} className="hero-role-underline" aria-hidden="true" />
            </div>

            <div className="hero-bio hero-bio-editorial">
              {BIO_LINES.map((line, idx) => (
                <span key={idx} className="hero-bio-line-mask">
                  <span
                    ref={(el) => {
                      bioLinesRef.current[idx] = el;
                    }}
                    className="hero-bio-line"
                  >
                    {line}
                  </span>
                </span>
              ))}
            </div>

            <div className="hero-cta-group">
              <button
                ref={(el) => {
                  ctaBtnsRef.current[0] = el;
                }}
                type="button"
                className="hero-btn-primary hero-btn-magnetic hero-btn-explore"
                onClick={onEnterExperience}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                <span className="hero-btn-sheen" aria-hidden="true" />
                <span className="hero-btn-text">EXPLORE MY WORK</span>
                <ArrowRight size={15} className="hero-btn-arrow" />
              </button>

              <button
                ref={(el) => {
                  ctaBtnsRef.current[1] = el;
                }}
                type="button"
                className="hero-btn-secondary hero-btn-magnetic hero-btn-contact"
                onClick={onJumpToContact}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                <Mail size={14} className="hero-btn-mail-icon" />
                <span className="hero-btn-text">GET IN TOUCH</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Living Full-Height High-Resolution Real Photograph */}
          <div className="hero-portrait-col hero-photo-col">
            <div ref={photoStageRef} className="hero-real-photo-stage">
              {/* Slow-moving radial studio light behind portrait */}
              <div
                ref={studioBackdropRef}
                className="hero-portrait-studio-key"
                aria-hidden="true"
              />

              {/* Animated hairline editorial border lines framing the portrait */}
              <span
                ref={(el) => {
                  photoBorderLinesRef.current[0] = el;
                }}
                className="hero-photo-border-top"
                aria-hidden="true"
              />
              <span
                ref={(el) => {
                  photoBorderLinesRef.current[1] = el;
                }}
                className="hero-photo-border-left"
                aria-hidden="true"
              />
              <span
                ref={(el) => {
                  photoBorderLinesRef.current[2] = el;
                }}
                className="hero-photo-border-right"
                aria-hidden="true"
              />

              {/* Deeper parallax shadow layer for 3D depth */}
              <img
                ref={photoShadowRef}
                src={PROFILE.portrait.webp}
                alt=""
                aria-hidden="true"
                width={PROFILE.portrait.width}
                height={PROFILE.portrait.height}
                className="hero-real-photo-shadow"
                decoding="async"
              />

              {/* Mouse-parallax 3D container -> continuous float container -> clip-path mask -> real photo */}
              <div ref={photoDepthRef} className="hero-real-photo-depth">
                <div ref={photoFloatRef} className="hero-real-photo-float">
                  <div ref={photoMaskRef} className="hero-real-photo-mask">
                    <picture>
                      <source type="image/webp" srcSet={PROFILE.portrait.webp} />
                      <source type="image/avif" srcSet={PROFILE.portrait.avif} />
                      <img
                        ref={photoImgRef}
                        src={PROFILE.portrait.fallback}
                        alt={PROFILE.portrait.alt}
                        width={PROFILE.portrait.width}
                        height={PROFILE.portrait.height}
                        className="hero-real-photo-img"
                        decoding="async"
                        fetchPriority="high"
                      />
                    </picture>
                    <div
                      ref={photoLightSweepRef}
                      className="hero-real-photo-sweep"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              {/* Clean bottom floor fade into #000000 */}
              <div className="hero-real-photo-vignette" aria-hidden="true" />
            </div>
          </div>
        </div>

        {!introDone ? (
          <button
            type="button"
            className="ref-skip-btn"
            onClick={finishImmediately}
          >
            Skip Intro
          </button>
        ) : (
          <>
            <button
              ref={scrollCueRef}
              type="button"
              className="ref-scroll-cue hero-scroll-editorial"
              onClick={scrollToIntro}
              aria-label="Scroll to overview section"
            >
              <span className="hero-scroll-label">SCROLL</span>
              <span className="hero-scroll-track" aria-hidden="true">
                <span className="hero-scroll-drop" />
              </span>
            </button>

            {!reducedMotion && (
              <button
                type="button"
                className="ref-skip-btn"
                onClick={runSequence}
                title="Replay opening sequence"
              >
                <RotateCcw size={12} />
                <span>Replay</span>
              </button>
            )}
          </>
        )}
      </section>

      {/* EDITORIAL INTRO SECTION (Clip-Path Scroll Reveal) */}
      <section
        ref={introSectionRef}
        className="ref-intro-section"
        aria-label="Engineering Overview"
      >
        <div className="ref-intro-divider" aria-hidden="true" />

        <div ref={introRevealMaskRef} className="ref-intro-grid">
          <div className="ref-intro-left">
            <span className="ref-intro-kicker">02 / ABOUT ME</span>
            <h2 className="ref-intro-heading">Intro</h2>
          </div>

          <div className="ref-intro-right">
            <div className="ref-intro-card">
              <p className="ref-intro-copy">{PROFILE.introduction.paragraphs[0]}</p>
              <p className="ref-intro-copy ref-intro-copy-muted">
                {PROFILE.introduction.paragraphs[1]}
              </p>

              <div className="ref-intro-metrics">
                <div>
                  <span className="ref-metric-kicker">EDUCATION</span>
                  <span className="ref-metric-val">B.E. ISE · CGPA {PROFILE.education.cgpa}</span>
                </div>
                <div>
                  <span className="ref-metric-kicker">LEADERSHIP</span>
                  <span className="ref-metric-val">Technical Head · Velquorise</span>
                </div>
                <div>
                  <span className="ref-metric-kicker">HACKATHON</span>
                  <span className="ref-metric-val">CodeStorm 2026 · 2nd Place</span>
                </div>
              </div>

              <div className="ref-intro-actions">
                <button
                  type="button"
                  className="ref-btn-primary"
                  onClick={onEnterExperience}
                >
                  <span>Enter 3D Building</span>
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className="ref-btn-ghost"
                  onClick={onJumpToProjects}
                >
                  <FolderKanban size={14} />
                  <span>View Projects</span>
                </button>
                <a
                  className="ref-btn-ghost"
                  href={PROFILE.contact.resumeUrl}
                  download="Sushanth_Upadhya_Resume.pdf"
                >
                  <Download size={14} />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  className="ref-btn-ghost"
                  onClick={onJumpToContact}
                >
                  <Mail size={14} />
                  <span>Contact Me</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
