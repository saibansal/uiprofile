'use client';

import { useEffect, useRef } from 'react';

export default function Background() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const onPointerMove = (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <>
      <div className="progress" id="progress" aria-hidden="true"></div>
      <div className="aurora" aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div className="grid-bg" aria-hidden="true"></div>
      <div className="grain" aria-hidden="true"></div>
      <div className="cursor-glow" ref={glowRef} aria-hidden="true"></div>
    </>
  );
}
