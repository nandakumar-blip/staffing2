'use client';

/**
 * useCounter — ProveIT Catalysts
 *
 * Animates a number from 0 to a target value over a given duration.
 * Used by the Stats section to create the count-up effect on scroll.
 *
 * Usage:
 *   const count = useCounter(500, 2000, isInView);
 *   // Returns the animated number (0 → 500 over 2 seconds)
 */

import { useState, useEffect, useRef } from 'react';

export function useCounter(
  target: number,
  duration: number = 2000,
  enabled: boolean = true,
): number {
  const [count, setCount] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    // Easing function: ease-out cubic
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOut(progress);

      setCount(Math.round(easedProgress * target));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      startTimeRef.current = null;
    };
  }, [target, duration, enabled]);

  return count;
}
