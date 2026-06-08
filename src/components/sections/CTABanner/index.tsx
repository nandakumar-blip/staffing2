'use client';

/**
 * CTABanner — ProveIT Catalysts Homepage
 *
 * Full-width final call-to-action section with gradient background.
 * Two action buttons: "Request Talent" and "Submit Resume".
 * Used at the bottom of the homepage and optionally on other pages.
 */

import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import Link from 'next/link';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './CTABanner.module.scss';

interface CTABannerProps {
  heading?: string;
  subtext?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTABanner({
  heading = "Your Next IT Professional Is Waiting.",
  subtext = "Whether you need cleared engineers for a federal program or top-tier developers for your enterprise platform — ProveIT Catalysts delivers talent that moves your mission forward.",
  primaryLabel = "Request Talent",
  primaryHref = "/for-clients",
  secondaryLabel = "Submit Your Resume",
  secondaryHref = "/for-candidates",
}: CTABannerProps) {
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();

  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgPattern} />
      </div>

      <div className={styles.inner}>
        <motion.div
          className={styles.content}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div variants={fadeInUp} className={styles.icon} aria-hidden="true">
            <Users size={32} />
          </motion.div>

          <motion.h2 variants={fadeInUp} className={styles.heading} id="cta-heading">
            {heading}
          </motion.h2>

          <motion.p variants={fadeInUp} className={styles.subtext}>
            {subtext}
          </motion.p>

          <motion.div variants={fadeInUp} className={styles.buttons}>
            <Link href={primaryHref} className={styles.btnPrimary}>
              {primaryLabel}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href={secondaryHref} className={styles.btnSecondary}>
              {secondaryLabel}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
