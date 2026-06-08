'use client';

/**
 * Contracts & Wins Page — ProveIT Catalysts
 *
 * Full listing of awarded contracts with detailed case study cards.
 * Filterable by contract type: Federal, State, Commercial.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, DollarSign, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { contracts } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import CTABanner from '@/components/sections/CTABanner';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './contracts.module.scss';
import type { Contract } from '@/types';

type FilterType = 'All' | 'Federal' | 'State' | 'Commercial';

const BADGE_COLOR: Record<Contract['type'], 'blue' | 'amber' | 'green'> = {
  Federal: 'blue',
  State: 'amber',
  Commercial: 'green',
};

export default function ContractsPage() {
  const [filter, setFilter] = useState<FilterType>('All');
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();
  const filters: FilterType[] = ['All', 'Federal', 'State', 'Commercial'];

  const filtered = filter === 'All' ? contracts : contracts.filter((c) => c.type === filter);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className={styles.eyebrow}>Our Track Record</motion.p>
            <motion.h1 variants={fadeInUp} className={styles.headline}>
              Contracts & Success Stories
            </motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroSub}>
              A verified track record of delivering IT talent and technology solutions on government and commercial contracts — on time, within budget, and beyond expectation.
            </motion.p>
            <motion.div variants={fadeInUp} className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>$15M+</span>
                <span className={styles.heroStatLabel}>Total Contract Value Supported</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>50+</span>
                <span className={styles.heroStatLabel}>Contracts Awarded</span>
              </div>
              <div className={styles.heroStat}>
                <span className={styles.heroStatValue}>100%</span>
                <span className={styles.heroStatLabel}>On-Time Delivery</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Filter + Grid ─────────────────────────────────── */}
      <section className={styles.section} aria-labelledby="contracts-list">
        <div className={styles.inner}>
          <motion.div className={styles.filterBar} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <span className={styles.filterLabel}>Filter by type:</span>
            <div role="group" aria-label="Filter contracts by type" className={styles.filterGroup}>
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
            </div>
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
              {filtered.map((contract, i) => (
                <motion.article
                  key={contract.title}
                  className={styles.card}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  aria-label={`${contract.type} contract: ${contract.title}`}
                >
                  {/* Card top */}
                  <div className={styles.cardTop}>
                    <div className={styles.agencyRow}>
                      <div className={styles.agencyIcon} aria-hidden="true">
                        <Building2 size={18} />
                      </div>
                      <div>
                        <p className={styles.agencyName}>{contract.agency}</p>
                        <div className={styles.cardMeta}>
                          <Badge color={BADGE_COLOR[contract.type]}>{contract.type}</Badge>
                          <span className={styles.metaYear}>{contract.year}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <h2 className={styles.cardTitle}>{contract.title}</h2>
                  <p className={styles.cardDesc}>{contract.description}</p>

                  {/* Contract stats */}
                  <div className={styles.cardStats}>
                    {contract.value && (
                      <div className={styles.statChip}>
                        <DollarSign size={13} aria-hidden="true" />
                        <span>{contract.value}</span>
                      </div>
                    )}
                    {contract.duration && (
                      <div className={styles.statChip}>
                        <Clock size={13} aria-hidden="true" />
                        <span>{contract.duration}</span>
                      </div>
                    )}
                    <div className={styles.statChip}>
                      <CheckCircle size={13} aria-hidden="true" className={styles.greenIcon} />
                      <span>Delivered</span>
                    </div>
                  </div>

                  {/* Skills */}
                  {contract.skills && (
                    <div className={styles.skills}>
                      {contract.skills.map((skill) => (
                        <span key={skill} className={styles.skillTag}>{skill}</span>
                      ))}
                    </div>
                  )}
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className={styles.empty}>
              <p>No contracts found for this filter. <button onClick={() => setFilter('All')} className={styles.resetBtn}>View All</button></p>
            </div>
          )}
        </div>
      </section>

      {/* ── Capabilities Summary ──────────────────────────── */}
      <section className={styles.sectionAlt} aria-labelledby="capabilities-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader
                eyebrow="Our Capabilities"
                heading="Why Agencies & Organizations Choose ProveIT Catalysts"
                align="center"
              />
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.capGrid}>
              {[
                { icon: '⚡', title: '72-Hour Mobilization', desc: 'From requirement to qualified candidate submissions in 72 hours or less.' },
                { icon: '🛡️', title: 'Cleared Talent Pool', desc: 'Active Secret, TS, and TS/SCI cleared professionals maintained on our bench.' },
                { icon: '🏛️', title: 'Government Vehicle Ready', desc: 'Experienced with GSA Schedules, SEWP, CIO-SP3, and other contract vehicles.' },
                { icon: '✅', title: 'Quality Guarantee', desc: '90-day candidate replacement guarantee on all permanent placements.' },
              ].map((cap) => (
                <div key={cap.title} className={styles.capCard}>
                  <span className={styles.capIcon}>{cap.icon}</span>
                  <h3 className={styles.capTitle}>{cap.title}</h3>
                  <p className={styles.capDesc}>{cap.desc}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <CTABanner
        heading="Ready to Work with a Proven Partner?"
        subtext="Contact our team to discuss how ProveIT Catalysts can support your next IT program or talent requirement."
        primaryLabel="Request Talent"
        primaryHref="/for-clients"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
