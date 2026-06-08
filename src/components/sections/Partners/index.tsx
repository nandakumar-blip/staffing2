'use client';

/**
 * Partners — ProveIT Catalysts Homepage
 *
 * Infinite-scroll marquee of partner/vendor logos.
 * Two rows scroll in opposite directions for visual depth.
 * On hover, the marquee pauses so users can read a logo.
 */

import { motion } from 'framer-motion';
import { partners } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import styles from './Partners.module.scss';

export default function Partners() {
  // Duplicate list for seamless infinite loop
  const row1 = [...partners, ...partners];
  const row2 = [...partners].reverse().concat([...partners].reverse());

  return (
    <section className={styles.section} aria-labelledby="partners-heading">
      <div className={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="Technology Partners"
            heading="Authorized Partner with Industry Leaders"
            subtext="We maintain authorized reseller and partner relationships with the world's leading technology vendors — so you get the best products at competitive prices."
            align="center"
          />
        </motion.div>

        {/* Marquee rows */}
        <div className={styles.marqueeWrapper} aria-label="Partner logos" role="list">
          <div className={styles.fadeLeft} aria-hidden="true" />
          <div className={styles.fadeRight} aria-hidden="true" />

          <div className={styles.track}>
            <div className={`${styles.row} ${styles.rowForward}`}>
              {row1.map((partner, i) => (
                <div
                  key={`r1-${i}`}
                  className={styles.logoCard}
                  role="listitem"
                  aria-label={partner.name}
                >
                  <span className={styles.logoText}>{partner.name}</span>
                  {partner.tier && (
                    <span className={`${styles.tier} ${styles[partner.tier]}`}>
                      {partner.tier}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className={`${styles.row} ${styles.rowReverse}`}>
              {row2.map((partner, i) => (
                <div
                  key={`r2-${i}`}
                  className={styles.logoCard}
                  role="listitem"
                  aria-label={partner.name}
                >
                  <span className={styles.logoText}>{partner.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.note} aria-hidden="true">
          Authorized reseller relationships. Partner tiers may vary.
        </div>
      </div>
    </section>
  );
}
