import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, FolderKanban, Mail } from 'lucide-react';
import { gsap } from '@animations/gsapConfig';
import { PROFILE } from '@data/profile';

/**
 * STAGE 1 & STAGE 2 — CINEMATIC EDITORIAL HOMEPAGE
 * Choreographed GSAP Master Timeline:
 *  1. Dark obsidian studio atmosphere
 *  2. Narrow volumetric beam of light illuminates the scene
 *  3. Transparent B&W suited portrait emerges via mask reveal + subtle dolly-in
 *  4. Specular silver sheen glides across the black suit
 *  5. Kinetic display typography reveals name line-by-line
 *  6. Professional headline & concise bio emerge with smooth tracking
 *  7. ENTER EXPERIENCE magnetic CTA & recruiter shortcuts appear
 *  8. Multi-layer cursor parallax & dynamic studio rim-light tracking (zero facial distortion)
 */
export function LandingHero({
  onEnterExperience,
  onJumpToProjects,
  onJumpToContact,
  reducedMotion,
}) {
  const rootRef = useRef(null);
  const beamRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const portraitImgRef = useRef(null);
  const suitSheenRef = useRef(null);
  const spotlightRef = useRef(null);
  const backdropGridRef = useRef(null);
  const ctaBtnRef = useRef(null);

  // Master GSAP Cinematic Opening Timeline
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          [
            '.cinema-beam',
            '.cinema-portrait-mask',
            '.kinetic-line',
            '.cinema-eyebrow',
            '.cinema-headline',
            '.cinema-intro',
            '.cinema-actions',
            '.cinema-meta',
          ],
          { clearProps: 'all', opacity: 1 }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Beat 1 & 2: Narrow volumetric beam descends into dark atmosphere
      tl.fromTo(
        beamRef.current,
        { opacity: 0, scaleY: 0.12, transformOrigin: 'top center' },
        { opacity: 1, scaleY: 1, duration: 1.05, ease: 'power3.inOut' },
        0.08
      )
        // Beat 3: Portrait mask reveal + subtle cinematic dolly-in
        .fromTo(
          '.cinema-portrait-mask',
          { clipPath: 'inset(14% 0% 100% 0%)', opacity: 0.15 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.35, ease: 'power3.out' },
          0.32
        )
        .fromTo(
          portraitImgRef.current,
          { scale: 1.09, y: 28, filter: 'brightness(0.45) contrast(1.18)' },
          { scale: 1.0, y: 0, filter: 'brightness(1.02) contrast(1.06)', duration: 1.65, ease: 'power3.out' },
          0.32
        )
        // Beat 4: Fine silver studio sheen sweeps across the black suit
        .fromTo(
          suitSheenRef.current,
          { xPercent: -130, opacity: 0 },
          { xPercent: 140, opacity: 0.55, duration: 1.35, ease: 'power2.inOut' },
          0.95
        )
        .to(suitSheenRef.current, { opacity: 0, duration: 0.4 }, 2.05)
        // Beat 5: Eyebrow + Kinetic typography name reveal
        .fromTo(
          '.cinema-eyebrow',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.68
        )
        .fromTo(
          '.kinetic-line',
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.12, ease: 'power4.out' },
          0.8
        )
        // Beat 6: Professional title & introduction reveal
        .fromTo(
          '.cinema-headline',
          { opacity: 0, y: 16, letterSpacing: '0.18em' },
          { opacity: 1, y: 0, letterSpacing: '0.06em', duration: 0.95 },
          1.12
        )
        .fromTo(
          '.cinema-intro',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.85 },
          1.28
        )
        // Beat 7: ENTER EXPERIENCE CTA & meta strip
        .fromTo(
          '.cinema-actions',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.85 },
          1.42
        )
        .fromTo(
          '.cinema-meta',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.8 },
          1.58
        );
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Multi-layer cursor depth parallax & dynamic studio rim light (zero facial distortion)
  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          x: nx * -22,
          y: ny * -12,
          duration: 0.9,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      if (backdropGridRef.current) {
        gsap.to(backdropGridRef.current, {
          x: nx * 16,
          y: ny * 10,
          duration: 1.1,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          x: nx * 90,
          y: ny * 60,
          duration: 0.85,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [reducedMotion]);

  // Subtle magnetic pull on ENTER EXPERIENCE button
  const handleCtaMove = (e) => {
    if (reducedMotion || !ctaBtnRef.current) return;
    const rect = ctaBtnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    gsap.to(ctaBtnRef.current, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
  };

  const handleCtaLeave = () => {
    if (!ctaBtnRef.current) return;
    gsap.to(ctaBtnRef.current, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
  };

  return (
    <motion.section
      ref={rootRef}
      className="cinema-landing ui-interactive"
      aria-label="Sushanth Upadhya K.N. Cinematic Opening"
      initial={false}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle architectural perspective lines & depth planes */}
      <div ref={backdropGridRef} className="cinema-arch-grid" aria-hidden="true">
        <div className="arch-v-line" style={{ left: '14%' }} />
        <div className="arch-v-line" style={{ left: '48%' }} />
        <div className="arch-v-line" style={{ left: '84%' }} />
        <div className="arch-h-line" style={{ top: '24%' }} />
        <div className="arch-h-line" style={{ bottom: '18%' }} />
      </div>

      {/* Volumetric Studio Light Beam & Cursor-Tracking Rim Spotlight */}
      <div ref={beamRef} className="cinema-beam" aria-hidden="true" />
      <div ref={spotlightRef} className="cinema-spotlight" aria-hidden="true" />

      <div className="cinema-stage">
        {/* Left Editorial Typography & Controls */}
        <div className="cinema-copy">
          <div className="cinema-eyebrow">
            <span className="cinema-index">00 / ARCHITECTURAL EDITION</span>
            <span className="cinema-sep" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          <h1 className="cinema-title" aria-label={PROFILE.name}>
            <span className="kinetic-mask">
              <span className="kinetic-line">{PROFILE.firstName}</span>
            </span>
            <span className="kinetic-mask">
              <span className="kinetic-line cinema-title-italic">{PROFILE.lastName}</span>
            </span>
          </h1>

          <p className="cinema-headline">{PROFILE.headline}</p>

          <p className="cinema-intro">{PROFILE.introduction.short}</p>

          <div className="cinema-actions">
            <button
              ref={ctaBtnRef}
              type="button"
              className="btn-cinema-enter"
              onClick={onEnterExperience}
              onMouseMove={handleCtaMove}
              onMouseLeave={handleCtaLeave}
            >
              <span className="btn-cinema-sheen" aria-hidden="true" />
              <span>ENTER EXPERIENCE</span>
              <ArrowRight size={17} strokeWidth={1.75} />
            </button>

            <div className="cinema-shortcuts">
              <button
                type="button"
                className="btn-cinema-ghost"
                onClick={onJumpToProjects}
              >
                <FolderKanban size={15} />
                <span>View Projects</span>
              </button>
              <a
                className="btn-cinema-ghost"
                href={PROFILE.contact.resumeUrl}
                download="Sushanth_Upadhya_Resume.pdf"
              >
                <Download size={15} />
                <span>Download Resume</span>
              </a>
              <button
                type="button"
                className="btn-cinema-ghost"
                onClick={onJumpToContact}
              >
                <Mail size={15} />
                <span>Contact Me</span>
              </button>
            </div>
          </div>

          <div className="cinema-meta">
            <div>
              <span className="cinema-meta-label">LEADERSHIP</span>
              <span className="cinema-meta-val">Technical Head · Velquorise</span>
            </div>
            <div>
              <span className="cinema-meta-label">HACKATHON</span>
              <span className="cinema-meta-val">CodeStorm 2026 · 2nd Place</span>
            </div>
            <div>
              <span className="cinema-meta-label">SIH</span>
              <span className="cinema-meta-val">Internal Round Qualifier</span>
            </div>
          </div>
        </div>

        {/* Right Dominant Transparent Cutout Portrait standing inside the 3D studio */}
        <div className="cinema-portrait-col">
          <div ref={portraitWrapRef} className="cinema-portrait-wrap">
            {/* Subtle silver floor reflection & studio rim halo behind cutout */}
            <div className="cinema-portrait-rim" aria-hidden="true" />

            <div className="cinema-portrait-mask">
              <img
                ref={portraitImgRef}
                src={PROFILE.portrait.src}
                alt={PROFILE.portrait.alt}
                className="cinema-portrait-img"
                loading="eager"
                decoding="sync"
              />
              {/* Fine studio specular sheen sweeping across the black suit */}
              <div ref={suitSheenRef} className="cinema-suit-sheen" aria-hidden="true" />
            </div>

            <div className="cinema-portrait-floor-fade" aria-hidden="true" />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
