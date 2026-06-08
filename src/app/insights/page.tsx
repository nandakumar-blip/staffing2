'use client';

/**
 * Insights Page — ProveIT Catalysts
 *
 * Full blog/insights listing with category filter.
 * Each post card links to a dynamic slug route (add /insights/[slug]/page.tsx for full articles).
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { insightPosts } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import CTABanner from '@/components/sections/CTABanner';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './insights.module.scss';

const CATEGORIES = ['All', ...Array.from(new Set(insightPosts.map((p) => p.category)))];

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();

  const filtered = activeCategory === 'All' ? insightPosts : insightPosts.filter((p) => p.category === activeCategory);
  const [featured, ...rest] = filtered;

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className={styles.eyebrow}>Insights & Resources</motion.p>
            <motion.h1 variants={fadeInUp} className={styles.headline}>Technology & Talent Intelligence</motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroSub}>
              Expert perspectives on IT hiring, cleared staffing, cloud technology, and the forces shaping the technology workforce.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          {/* Category filter */}
          <div className={styles.filterRow} role="group" aria-label="Filter by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ''}`}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {/* Featured post */}
              {featured && (
                <article className={styles.featured} aria-label={featured.title}>
                  <div className={styles.featuredContent}>
                    <div className={styles.featuredMeta}>
                      <Badge color="blue">{featured.category}</Badge>
                      <span className={styles.postDate}>{featured.date}</span>
                      <span className={styles.separator}>·</span>
                      <Clock size={12} aria-hidden="true" />
                      <span className={styles.readTime}>{featured.readTime}</span>
                    </div>
                    <h2 className={styles.featuredTitle}>
                      <Link href={`/insights/${featured.slug}`} className={styles.titleLink}>{featured.title}</Link>
                    </h2>
                    <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
                    <Link href={`/insights/${featured.slug}`} className={styles.readMore}>
                      Read Article <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )}

              {/* Grid of other posts */}
              <motion.div
                className={styles.grid}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {rest.map((post) => (
                  <motion.article key={post.slug} className={styles.card} variants={fadeInUp} aria-label={post.title}>
                    <div className={styles.cardMeta}>
                      <Badge color="gray">{post.category}</Badge>
                      <span className={styles.postDate}>{post.date}</span>
                    </div>
                    <h3 className={styles.cardTitle}>
                      <Link href={`/insights/${post.slug}`} className={styles.titleLink}>{post.title}</Link>
                    </h3>
                    <p className={styles.cardExcerpt}>{post.excerpt}</p>
                    <div className={styles.cardFooter}>
                      <div className={styles.readMeta}>
                        <Clock size={12} aria-hidden="true" />
                        <span>{post.readTime}</span>
                      </div>
                      <Link href={`/insights/${post.slug}`} className={styles.readMore}>
                        Read <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <CTABanner
        heading="Stay Ahead of the Talent Market."
        subtext="Subscribe to the ProveIT Catalysts newsletter for monthly insights on IT hiring trends, clearance updates, and workforce strategies."
        primaryLabel="Request Talent"
        primaryHref="/for-clients"
        secondaryLabel="Contact Our Team"
        secondaryHref="/contact"
      />
    </>
  );
}
