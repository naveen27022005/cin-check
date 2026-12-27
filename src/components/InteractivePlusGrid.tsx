import { useEffect, useRef } from 'react';

/**
 * Reusable ambient background with a soft lavender-to-peach radial glow and a
 * two-layer repeating plus-sign (+) grid. On pointer-capable devices (respecting
 * prefers-reduced-motion), moving the cursor smoothly reveals a tinted gradient
 * spotlight layer without triggering React re-renders.
 */
export function InteractivePlusGrid() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlightEl = spotlightRef.current;
    if (!spotlightEl || typeof window === 'undefined') return;

    const noHoverQuery = window.matchMedia('(hover: none)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (noHoverQuery.matches || reducedMotionQuery.matches) return;

    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;
    let isVisible = false;

    const flushPosition = () => {
      rafId = null;
      spotlightEl.style.setProperty('--mouse-x', `${latestX}px`);
      spotlightEl.style.setProperty('--mouse-y', `${latestY}px`);
      if (!isVisible) {
        isVisible = true;
        spotlightEl.style.opacity = '1';
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flushPosition);
      }
    };

    const handleMouseEnter = () => {
      if (latestX !== 0 || latestY !== 0) {
        isVisible = true;
        spotlightEl.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      spotlightEl.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleMouseLeave);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-surface"
    >
      {/* Ambient lavender (top-left) to warm peach/blush (top-right) glow blending to white */}
      <div className="ambient-hero-glow absolute inset-0" />

      {/* Base layer: always-visible faint light-grey plus-sign (+) grid */}
      <div className="plus-grid-base absolute inset-0" />

      {/* Spotlight layer: cursor-revealed lavender-to-peach gradient plus-sign (+) grid */}
      <div
        ref={spotlightRef}
        className="plus-grid-spotlight absolute inset-0"
      >
        <div className="plus-grid-spotlight-tint absolute inset-0" />
      </div>
    </div>
  );
}
