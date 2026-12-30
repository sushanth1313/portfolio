import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '@animations/gsapConfig';

/**
 * Monochrome Architectural Curtain Preloader.
 * Sweeps a razor-thin silver hairline across an obsidian curtain, then lifts smoothly
 * to unveil the dark-studio homepage portrait without blocking interaction.
 */
export function Preloader({ reducedMotion = false }) {
  const [done, setDone] = useState(reducedMotion);
  const curtainRef = useRef(null);
  const barRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || done) return;

    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.36, ease: 'power3.out' }
    )
      .fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.58, ease: 'power2.inOut' },
        '-=0.14'
      )
      .to(
        curtainRef.current,
        {
          yPercent: -100,
          duration: 0.68,
          ease: 'power4.inOut',
        },
        '+=0.08'
      );

    return () => tl.kill();
  }, [reducedMotion, done]);

  if (done) return null;

  return (
    <div ref={curtainRef} className="arch-preloader" aria-hidden="true">
      <div className="arch-preloader-inner">
        <div ref={textRef} className="arch-preloader-title">
          <span className="arch-preloader-mono">SU</span>
          <span className="arch-preloader-name">SUSHANTH UPADHYA K N</span>
          <span className="arch-preloader-sub">ARCHITECTURAL 3D PORTFOLIO</span>
        </div>
        <div className="arch-preloader-track">
          <div ref={barRef} className="arch-preloader-bar" />
        </div>
      </div>
    </div>
  );
}
