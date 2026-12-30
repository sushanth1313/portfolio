import React, { useEffect, useRef, useState } from 'react';

/**
 * Refined Monochrome Editorial Cursor Follower (desktop fine-pointer only).
 * Provides subtle ring expansion on interactive controls and understated studio
 * framing feedback over the editorial portrait.
 */
export function MagneticCursor({ reducedMotion = false }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine)').matches && window.innerWidth > 900;
    setEnabled(fine);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        dotRef.current.style.opacity = '1';
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onOver = (e) => {
      const interactive = e.target?.closest?.('a, button, [role="button"], .project-pill, .skill-tab');
      const portrait = e.target?.closest?.('.hero-real-photo-stage');
      if (ringRef.current) {
        ringRef.current.classList.toggle('is-active', Boolean(interactive));
        ringRef.current.classList.toggle('is-portrait', !interactive && Boolean(portrait));
      }
      if (dotRef.current) {
        dotRef.current.classList.toggle('is-active', Boolean(interactive));
      }
    };

    const onDown = () => {
      if (ringRef.current) ringRef.current.classList.add('is-pressed');
    };

    const onUp = () => {
      if (ringRef.current) ringRef.current.classList.remove('is-pressed');
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        ringX = mouseX;
        ringY = mouseY;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        }
        rafId = null;
        return;
      }
      ringX += dx * 0.16;
      ringY += dy * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="arch-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="arch-cursor-dot" aria-hidden="true" />
    </>
  );
}
