'use client';

/**
 * InsightsTeaser — ProveIT Catalysts Homepage
 *
 * Shows the three most recent insight articles as horizontal cards.
 * Each card has category badge, title, excerpt, read time, and date.
 * Links to /insights for the full resource hub.
 */

import { motion } from 'framer-motion';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import Link from 'next/link';
import { insightPosts } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './InsightsTeaser.module.scss';

export default function InsightsTeaser() {
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();
  const featured = insightPosts[0];
  const secondary = insightPosts.slice(1, 4);

  return (
    <section className={styles.section} aria-labelledby="insights-heading">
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
              eyebrow="Insights & Resources"
              heading="Technology & Talent Intelligence"
              subtext="Expert perspectives on IT hiring trends, cleared staffing, cloud computing, and the forces shaping the technology workforce."
            />
          </motion.div>
          <motion.div variants={fadeInUp}>
            <Link href="/insights" className={styles.viewAll}>
              All Insights
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>

        <div className={styles.layout}>
          {/* Featured article */}
          <motion.article
            className={styles.featured}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.featuredContent}>
              <div className={styles.featuredMeta}>
                <Badge color="blue">{featured.category}</Badge>
                <span className={styles.metaDate}>{featured.date}</span>
              </div>
              <h3 className={styles.featuredTitle}>
                <Link href={`/insights/${featured.slug}`} className={styles.titleLink}>
                  {featured.title}
                </Link>
              </h3>
              <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
              <div className={styles.readMore}>
                <Clock size={13} aria-hidden="true" />
                <span>{featured.readTime}</span>
                <Link href={`/insights/${featured.slug}`} className={styles.readLink}>
                  Read Article
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.article>

          {/* Secondary articles */}
          <motion.div
            className={styles.secondaryList}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {secondary.map((post) => (
              <motion.article key={post.slug} className={styles.postCard} variants={fadeInUp}>
                <div className={styles.postMeta}>
                  <Badge color="gray">{post.category}</Badge>
                  <span className={styles.metaDate}>{post.date}</span>
                </div>
                <h3 className={styles.postTitle}>
                  <Link href={`/insights/${post.slug}`} className={styles.titleLink}>
                    {post.title}
                  </Link>
                </h3>
                <div className={styles.postFooter}>
                  <Clock size={12} aria-hidden="true" />
                  <span className={styles.readTime}>{post.readTime}</span>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
