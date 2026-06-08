'use client';

/**
 * useScrollAnimation — ProveIT Catalysts
 *
 * Returns Framer Motion viewport animation variants for use with
 * `motion` elements. Provides consistent "fade in up" animations
 * triggered when elements enter the viewport.
 *
 * Usage:
 *   const { fadeInUp, staggerContainer } = useScrollAnimation();
 *   <motion.div variants={staggerContainer} initial="hidden" whileInView="visible">
 *     <motion.p variants={fadeInUp}>Content</motion.p>
 *   </motion.div>
 */

export function useScrollAnimation() {
  /** Basic fade in from below */
  const fadeInUp = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  /** Fade in from above */
  const fadeInDown = {
    hidden: { opacity: 0, y: -24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  /** Fade in from left */
  const fadeInLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  /** Fade in from right */
  const fadeInRight = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  /** Scale up with fade */
  const scaleIn = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
    },
  };

  /** Container that staggers its children */
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  /** Faster stagger for tighter lists */
  const staggerFast = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.05,
      },
    },
  };

  /** Viewport settings: trigger animation when 20% of element is visible */
  const viewport = { once: true, margin: '-80px' };

  return {
    fadeInUp,
    fadeInDown,
    fadeInLeft,
    fadeInRight,
    scaleIn,
    staggerContainer,
    staggerFast,
    viewport,
  };
}
