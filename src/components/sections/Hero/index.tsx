'use client';

/**
 * Hero — ProveIT Catalysts Homepage
 *
 * Full-viewport hero section with:
 * - Gradient background overlay on a professional imagery background
 * - Animated headline, subheadline, and two CTA buttons
 * - Three quick-stat pills at the bottom
 * - Diagonal bottom clip for visual flow into the next section
 *
 * Framer Motion handles the staggered entrance animations.
 */

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { heroContent } from '@/config/content';
import styles from './Hero.module.scss';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <section className={styles.hero} aria-label="Hero">
      {/* Background */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgGradient} />
        <div className={styles.bgPattern} />
      </div>

      {/* Floating orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      <div className={styles.inner}>
        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className={styles.eyebrow}>
            <CheckCircle size={14} aria-hidden="true" />
            {heroContent.eyebrow}
          </motion.div>

          {/* Headline */}
          <motion.h1 variants={itemVariants} className={styles.headline}>
            {heroContent.headline.split('\n').map((line, i) => (
              <span key={i} className={i === 1 ? styles.accentLine : ''}>
                {line}
                {i < heroContent.headline.split('\n').length - 1 && <br />}
              </span>
            ))}
          </motion.h1>

          {/* Subheadline */}
          <motion.p variants={itemVariants} className={styles.sub}>
            {heroContent.subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className={styles.ctas}>
            <Link href={heroContent.cta1.href} className={styles.ctaPrimary}>
              {heroContent.cta1.label}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href={heroContent.cta2.href} className={styles.ctaSecondary}>
              {heroContent.cta2.label}
            </Link>
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={itemVariants} className={styles.statsRow}>
            {heroContent.stats.map((stat) => (
              <div key={stat.label} className={styles.statPill}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Decorative right panel */}
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          aria-hidden="true"
        >
          <div className={styles.card1}>
            <div className={styles.cardIcon}>⚡</div>
            <div>
              <p className={styles.cardTitle}>72-Hour Talent Match</p>
              <p className={styles.cardSub}>Vetted candidates in 3 days</p>
            </div>
          </div>
          <div className={styles.card2}>
            <div className={styles.cardIcon}>🛡️</div>
            <div>
              <p className={styles.cardTitle}>Cleared Professionals</p>
              <p className={styles.cardSub}>Secret & TS/SCI on file</p>
            </div>
          </div>
          <div className={styles.card3}>
            <div className={styles.cardIcon}>🏛️</div>
            <div>
              <p className={styles.cardTitle}>Government Proven</p>
              <p className={styles.cardSub}>Federal & state contracts</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Diagonal clip bottom */}
      <div className={styles.clip} aria-hidden="true" />
    </section>
  );
}
