'use client';

/**
 * ContractsShowcase — ProveIT Catalysts Homepage
 *
 * Teaser of awarded government and commercial contracts with filtering tabs.
 * Each contract card shows agency, type badge, value, duration, and skill tags.
 * Links to the full /contracts page.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Building2, DollarSign, Clock } from 'lucide-react';
import Link from 'next/link';
import { contracts } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './ContractsShowcase.module.scss';
import type { Contract } from '@/types';

type FilterType = 'All' | 'Federal' | 'State' | 'Commercial';

const BADGE_COLOR_MAP: Record<Contract['type'], 'blue' | 'amber' | 'green'> = {
  Federal: 'blue',
  State: 'amber',
  Commercial: 'green',
};

export default function ContractsShowcase() {
  const [filter, setFilter] = useState<FilterType>('All');
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();

  const filters: FilterType[] = ['All', 'Federal', 'State', 'Commercial'];

  const filtered =
    filter === 'All' ? contracts.slice(0, 4) : contracts.filter((c) => c.type === filter).slice(0, 4);

  return (
    <section className={styles.section} aria-labelledby="contracts-heading">
      <div className={styles.inner}>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className={styles.headerRow}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              eyebrow="Track Record"
              heading="Proven Contract Performance"
              subtext="We have delivered technology talent on mission-critical programs for federal agencies, state governments, and leading commercial organizations."
            />
          </motion.div>

          <motion.div variants={fadeInUp} className={styles.filterGroup} role="group" aria-label="Filter by contract type">
            {filters.map((f) => (
              <button
                key={f}
                className={`${styles.filterBtn} ${filter === f ? styles.filterBtnActive : ''}`}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
              >
                {f}
              </button>
            ))}
          </motion.div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className={styles.grid}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((contract) => (
              <article key={contract.title} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.agencyInfo}>
                    <div className={styles.agencyIcon} aria-hidden="true">
                      <Building2 size={18} />
                    </div>
                    <div>
                      <p className={styles.agencyName}>{contract.agency}</p>
                      <div className={styles.cardMeta}>
                        <Badge color={BADGE_COLOR_MAP[contract.type]}>{contract.type}</Badge>
                        <span className={styles.metaYear}>{contract.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <h3 className={styles.cardTitle}>{contract.title}</h3>
                <p className={styles.cardDesc}>{contract.description}</p>

                <div className={styles.cardStats}>
                  {contract.value && (
                    <div className={styles.statItem}>
                      <DollarSign size={14} aria-hidden="true" />
                      <span>{contract.value}</span>
                    </div>
                  )}
                  {contract.duration && (
                    <div className={styles.statItem}>
                      <Clock size={14} aria-hidden="true" />
                      <span>{contract.duration}</span>
                    </div>
                  )}
                </div>

                {contract.skills && (
                  <div className={styles.skills} aria-label="Skills used">
                    {contract.skills.slice(0, 4).map((skill) => (
                      <span key={skill} className={styles.skillTag}>{skill}</span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          className={styles.viewAll}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ delay: 0.3 }}
        >
          <Link href="/contracts" className={styles.viewAllLink}>
            View All Contracts & Case Studies
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
