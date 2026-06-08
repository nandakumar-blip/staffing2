'use client';

/**
 * ServicesOverview — ProveIT Catalysts Homepage
 *
 * Grid of service cards, each with an icon, title, description, bullet features,
 * and a "Learn more" link. Cards animate in with a staggered fade-up on scroll.
 */

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import Link from 'next/link';
import { servicesOverview } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './ServicesOverview.module.scss';

// Dynamically resolve Lucide icon by name
function DynamicIcon({ name }: { name: string }) {
  const IconComponent = (Icons as Record<string, React.ComponentType<{ size?: number; 'aria-hidden'?: string }>>)[name];
  if (!IconComponent) return null;
  return <IconComponent size={24} aria-hidden="true" />;
}

export default function ServicesOverview() {
  const { fadeInUp, staggerContainer, viewport } = useScrollAnimation();

  return (
    <section className={styles.section} aria-labelledby="services-heading">
      <div className={styles.inner}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              eyebrow="What We Do"
              heading="Comprehensive IT Staffing & Consulting Solutions"
              subtext="From rapid contract deployments to permanent placements and strategic technology advisory — we are your end-to-end IT workforce partner."
              align="center"
              headingAs="h2"
            />
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {servicesOverview.map((service) => (
            <motion.article
              key={service.title}
              className={styles.card}
              variants={fadeInUp}
              aria-label={service.title}
            >
              <div className={styles.cardIcon} aria-hidden="true">
                <DynamicIcon name={service.icon} />
              </div>

              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>

              {service.features && (
                <ul className={styles.featureList} aria-label={`${service.title} features`}>
                  {service.features.map((f) => (
                    <li key={f} className={styles.featureItem}>
                      <span className={styles.featureDot} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              <Link href={service.href} className={styles.learnMore}>
                Learn more
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className={styles.bottomCta}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link href="/services" className={styles.viewAll}>
            View All Services
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
