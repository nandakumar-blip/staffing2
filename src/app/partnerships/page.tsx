'use client';

/**
 * Partnerships Page — ProveIT Catalysts
 *
 * Vendor partner showcase with authorized reseller status,
 * product lists, certifications, and a "Become a Partner" inquiry form.
 */

import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { vendorProducts } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import CTABanner from '@/components/sections/CTABanner';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './partnerships.module.scss';

export default function PartnershipsPage() {
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className={styles.eyebrow}>Technology Partners</motion.p>
            <motion.h1 variants={fadeInUp} className={styles.headline}>Authorized Reseller Partnerships</motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroSub}>
              ProveIT Catalysts maintains authorized reseller and partner relationships with leading technology vendors — so you can procure the right products with expert support and competitive pricing.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className={styles.section} id="vendors" aria-labelledby="vendors-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader
                eyebrow="Our Vendor Partners"
                heading="Authorized Access to Leading Technology Platforms"
                subtext="Each partnership is maintained with active authorization, ensuring you receive genuine products, official support, and partner pricing."
                align="center"
              />
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.vendorGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {vendorProducts.map((vendor) => (
              <motion.article key={vendor.vendor} className={styles.vendorCard} variants={fadeInUp}>
                <div className={styles.vendorHeader}>
                  <div className={styles.vendorLogoPlaceholder} aria-hidden="true">
                    {vendor.vendor.charAt(0)}
                  </div>
                  <div>
                    <h2 className={styles.vendorName}>{vendor.vendor}</h2>
                    <Badge color="blue">Authorized Partner</Badge>
                  </div>
                </div>

                <p className={styles.vendorDesc}>{vendor.description}</p>

                <div className={styles.productList}>
                  <h3 className={styles.productListTitle}>Available Products & Services</h3>
                  <div className={styles.productTags}>
                    {vendor.products.map((p) => (
                      <span key={p} className={styles.productTag}>{p}</span>
                    ))}
                  </div>
                </div>

                {vendor.certifications && (
                  <div className={styles.certsList}>
                    {vendor.certifications.map((cert) => (
                      <div key={cert} className={styles.certItem}>
                        <CheckCircle size={13} aria-hidden="true" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                )}

                <Link href="/contact" className={styles.vendorCta}>
                  Inquire About {vendor.vendor}
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Teaming section */}
      <section className={styles.sectionAlt} id="join" aria-labelledby="teaming-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader
                eyebrow="Teaming Opportunities"
                heading="Partner With ProveIT Catalysts"
                subtext="We actively seek teaming arrangements with other small businesses, prime contractors, and technology companies to expand our reach and capabilities."
                align="center"
              />
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.teamingGrid}>
              {[
                { icon: '🤝', title: 'Prime/Sub Teaming', desc: 'We partner as prime or subcontractor on federal and state IT contracts, bringing staffing depth and technology expertise.' },
                { icon: '💼', title: 'Referral Partnerships', desc: 'Refer clients or candidates to ProveIT Catalysts and earn a referral fee. Simple agreements, transparent payouts.' },
                { icon: '🔧', title: 'Technology Integration', desc: 'Technology vendors can engage us to provide staffing for implementations and deployments of their platforms.' },
                { icon: '📋', title: 'Contract Vehicle Sharing', desc: 'We actively seek access to task-order contract vehicles and are open to sharing our bench with partner firms.' },
              ].map((t) => (
                <div key={t.title} className={styles.teamingCard}>
                  <span className={styles.teamingEmoji}>{t.icon}</span>
                  <h3 className={styles.teamingTitle}>{t.title}</h3>
                  <p className={styles.teamingDesc}>{t.desc}</p>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.teamingCta}>
              <Link href="/contact" className={styles.teamingBtn}>
                Explore Partnership Opportunities <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <CTABanner
        heading="Need a Technology Product or Partner?"
        subtext="Contact us to discuss authorized procurement, vendor partnerships, or teaming arrangements."
        primaryLabel="Contact Our Team"
        primaryHref="/contact"
        secondaryLabel="View Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
