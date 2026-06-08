'use client';

/**
 * Services Page — ProveIT Catalysts
 *
 * Detailed breakdown of all service offerings:
 * IT Staffing types, Talent Categories grid, IT Consulting, and Technology Reselling.
 */

import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import Link from 'next/link';
import { servicesOverview, talentCategories } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/sections/CTABanner';
import Badge from '@/components/ui/Badge';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './services.module.scss';

function DynamicIcon({ name, size = 22 }: { name: string; size?: number }) {
  const IconComponent = (Icons as Record<string, React.ComponentType<{ size?: number; 'aria-hidden'?: string }>>)[name];
  if (!IconComponent) return null;
  return <IconComponent size={size} aria-hidden="true" />;
}

const staffingTypes = [
  {
    title: 'Contract Staffing',
    description: 'Deploy vetted IT professionals on flexible contract terms ranging from 3 months to multi-year programs. Ideal for project surges, backfill, and program augmentation.',
    icon: 'Clock',
    benefits: ['No long-term hiring commitment', 'Scale up or down instantly', 'Government-cleared bench available', 'Quick 72-hour mobilization'],
    href: '#contract-staffing',
    id: 'contract-staffing',
  },
  {
    title: 'Permanent Placement',
    description: 'Our executive search practice identifies and delivers top-tier IT professionals for direct-hire, full-time roles. We match culture, not just keywords.',
    icon: 'UserCheck',
    benefits: ['Deep passive candidate network', '90-day replacement guarantee', 'Senior-level expertise', 'Thorough technical screening'],
    href: '#permanent-placement',
    id: 'permanent-placement',
  },
  {
    title: 'Contract-to-Hire',
    description: 'Evaluate candidates in your environment before converting to permanent. Reduce mis-hire risk while maintaining access to top talent during the evaluation period.',
    icon: 'RefreshCw',
    benefits: ['On-the-job evaluation period', 'Seamless conversion process', 'Transparent fee structures', 'Aligned incentives'],
    href: '#contract-to-hire',
    id: 'contract-to-hire',
  },
  {
    title: 'Project-Based Staffing',
    description: 'Assemble a purpose-built team for a defined project scope — from cloud migrations to security assessments — with built-in project leadership.',
    icon: 'Layers',
    benefits: ['Full team delivery', 'Statement-of-work based', 'Built-in PM oversight', 'Defined deliverables'],
    href: '#project-staffing',
    id: 'project-staffing',
  },
];

export default function ServicesPage() {
  const { staggerContainer, fadeInUp, fadeInLeft, fadeInRight, viewport } = useScrollAnimation();

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Services hero">
        <div className={styles.heroInner}>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p variants={fadeInUp} className={styles.eyebrow}>
              What We Offer
            </motion.p>
            <motion.h1 variants={fadeInUp} className={styles.heroHeadline}>
              End-to-End IT Workforce Solutions
            </motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroSub}>
              From rapid contract staffing to strategic IT consulting and technology procurement — ProveIT Catalysts is your trusted workforce and technology partner.
            </motion.p>
            <motion.div variants={fadeInUp} className={styles.heroCtas}>
              <Link href="/for-clients" className={styles.heroCta1}>
                Request Talent <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/contact" className={styles.heroCta2}>
                Get a Quote
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Staffing Types ────────────────────────────────── */}
      <section className={styles.section} aria-labelledby="staffing-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader
                eyebrow="IT Staffing Models"
                heading="The Right Engagement for Every Need"
                subtext="No two client situations are alike. We offer four flexible staffing models so you can access the talent you need, the way you need it."
                align="center"
              />
            </motion.div>
          </motion.div>

          <div className={styles.staffingGrid}>
            {staffingTypes.map((type, i) => (
              <motion.div
                key={type.title}
                id={type.id}
                className={styles.staffingCard}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className={styles.staffingIcon}>
                  <DynamicIcon name={type.icon} />
                </div>
                <h2 className={styles.staffingTitle}>{type.title}</h2>
                <p className={styles.staffingDesc}>{type.description}</p>
                <ul className={styles.benefitList}>
                  {type.benefits.map((b) => (
                    <li key={b} className={styles.benefitItem}>
                      <CheckCircle size={14} className={styles.checkIcon} aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Talent Categories ─────────────────────────────── */}
      <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="talent-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader
                eyebrow="Talent Specializations"
                heading="Deep Expertise Across Technology Domains"
                subtext="Our talent network spans every major IT discipline, with particular depth in government-cleared professionals and emerging cloud and security skill sets."
                align="center"
              />
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.talentGrid}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {talentCategories.map((cat) => (
              <motion.div key={cat.title} className={styles.talentCard} variants={fadeInUp}>
                <div className={styles.talentIcon}>
                  <DynamicIcon name={cat.icon} size={20} />
                </div>
                <h3 className={styles.talentTitle}>{cat.title}</h3>
                <div className={styles.skillTags}>
                  {cat.skills.map((skill) => (
                    <span key={skill} className={styles.skillTag}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Consulting ────────────────────────────────────── */}
      <section id="consulting" className={styles.section} aria-labelledby="consulting-heading">
        <div className={styles.inner}>
          <div className={styles.consultingLayout}>
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              <SectionHeader
                eyebrow="IT Consulting"
                heading="Strategic Technology Advisory"
                subtext="Beyond staffing, our consulting practice delivers hands-on advisory for complex technology challenges — from cloud strategy to cybersecurity architecture."
              />
              <div className={styles.consultingServices}>
                {[
                  'Cloud Migration Strategy & Execution',
                  'Zero Trust Security Architecture',
                  'Digital Transformation Roadmapping',
                  'Technology Stack Assessment & Optimization',
                  'DevSecOps Pipeline Implementation',
                  'IT Governance & Compliance (NIST, FedRAMP, CMMC)',
                  'Enterprise Architecture Review',
                  'Vendor Selection & RFP Support',
                ].map((s) => (
                  <div key={s} className={styles.consultingItem}>
                    <CheckCircle size={15} aria-hidden="true" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className={styles.consultingCta}>
                Start a Consulting Engagement <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div
              className={styles.consultingVisual}
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              aria-hidden="true"
            >
              <div className={styles.consultingBadge}>
                <span className={styles.badgeValue}>15+</span>
                <span className={styles.badgeLabel}>Years Combined Consulting Experience</span>
              </div>
              <div className={styles.consultingBadge}>
                <span className={styles.badgeValue}>100%</span>
                <span className={styles.badgeLabel}>Vendor-Neutral Recommendations</span>
              </div>
              <div className={styles.consultingBadge}>
                <span className={styles.badgeValue}>50+</span>
                <span className={styles.badgeLabel}>Technology Engagements Delivered</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Reselling ─────────────────────────────────────── */}
      <section id="reselling" className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="reselling-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader
                eyebrow="Technology Reselling"
                heading="Authorized Partner for Leading Technology Vendors"
                subtext="As an authorized reseller, we help you procure the hardware, software, and cloud services your mission demands — at competitive pricing with expert support."
                align="center"
              />
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.resellerGrid}>
              {['Microsoft', 'Amazon Web Services', 'Cisco', 'Palo Alto Networks', 'ServiceNow', 'Dell Technologies'].map((vendor) => (
                <div key={vendor} className={styles.resellerCard}>
                  <span className={styles.resellerName}>{vendor}</span>
                  <Badge color="blue">Authorized</Badge>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.resellerCta}>
              <Link href="/partnerships" className={styles.resellerLink}>
                View All Technology Partners <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <CTABanner
        heading="Ready to Get Started?"
        subtext="Tell us what you need — IT talent, technology guidance, or product procurement — and we'll respond within one business day."
        primaryLabel="Request Talent"
        primaryHref="/for-clients"
        secondaryLabel="Contact Our Team"
        secondaryHref="/contact"
      />
    </>
  );
}
