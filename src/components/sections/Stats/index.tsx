'use client';

/**
 * Stats — ProveIT Catalysts
 *
 * Animated count-up stats section displayed on a contrasting surface.
 * Numbers animate from 0 to their target value when the section enters the viewport.
 * Uses the useCounter hook + useInView from framer-motion.
 */

import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useCounter } from '@/hooks/useCounter';
import { statsContent } from '@/config/content';
import type { Stat } from '@/types';
import styles from './Stats.module.scss';

function StatItem({ stat, enabled }: { stat: Stat; enabled: boolean }) {
  const numericValue = parseInt(stat.value.replace(/\D/g, ''), 10);
  const count = useCounter(numericValue, 2000, enabled);

  return (
    <motion.div
      className={styles.statItem}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className={styles.statNumber} aria-live="polite">
        {stat.prefix}
        {enabled ? count.toLocaleString() : 0}
        {stat.suffix}
      </div>
      <div className={styles.statLabel}>{stat.label}</div>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className={styles.section} aria-label="Key statistics">
      <div className={styles.inner}>
        {statsContent.map((stat) => (
          <StatItem key={stat.label} stat={stat} enabled={isInView} />
        ))}
      </div>
    </section>
  );
}
