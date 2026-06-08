'use client';

/**
 * About Page — ProveIT Catalysts
 *
 * Company story, core values, certifications/NAICS codes, and team section.
 */

import { motion } from 'framer-motion';
import { CheckCircle, Award, Target, Heart, Zap } from 'lucide-react';
import { aboutContent } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import CTABanner from '@/components/sections/CTABanner';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './about.module.scss';

const VALUE_ICONS = [Target, Zap, Heart, Award];

export default function AboutPage() {
  const { staggerContainer, fadeInUp, fadeInLeft, fadeInRight, viewport } = useScrollAnimation();

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className={styles.eyebrow}>Who We Are</motion.p>
            <motion.h1 variants={fadeInUp} className={styles.headline}>Built to Bridge the IT Talent Gap</motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroSub}>
              ProveIT Catalysts LLC was founded by technology professionals who understand both sides of the IT talent equation — and are committed to closing the gap with precision and integrity.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className={styles.section} id="story" aria-labelledby="story-heading">
        <div className={styles.storyInner}>
          <motion.div variants={fadeInLeft} initial="hidden" whileInView="visible" viewport={viewport}>
            <SectionHeader eyebrow="Our Story" heading={aboutContent.story.headline} headingAs="h2" />
            <div className={styles.storyText}>
              {aboutContent.story.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </motion.div>
          <motion.div
            className={styles.storyVisual}
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            aria-hidden="true"
          >
            {[
              { value: '500+', label: 'Professionals Placed' },
              { value: '98%', label: 'Client Satisfaction' },
              { value: '15+', label: 'Years Combined Experience' },
              { value: '50+', label: 'Technology Partners' },
            ].map((s) => (
              <div key={s.label} className={styles.storyStat}>
                <span className={styles.storyStatValue}>{s.value}</span>
                <span className={styles.storyStatLabel}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.sectionAlt} aria-labelledby="values-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader eyebrow="Our Principles" heading="The Values That Guide Every Decision" align="center" headingAs="h2" />
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.valuesGrid}>
              {aboutContent.values.map((val, i) => {
                const Icon = VALUE_ICONS[i];
                return (
                  <div key={val.title} className={styles.valueCard}>
                    <div className={styles.valueIcon} aria-hidden="true"><Icon size={24} /></div>
                    <h3 className={styles.valueTitle}>{val.title}</h3>
                    <p className={styles.valueDesc}>{val.description}</p>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className={styles.section} id="certifications" aria-labelledby="certs-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader
                eyebrow="Business Certifications"
                heading="SAM.gov Registered & Certified Small Business"
                subtext="ProveIT Catalysts LLC maintains all required federal registrations and certifications to support government contracting and procurement."
                headingAs="h2"
              />
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.certGrid}>
              {aboutContent.certifications.map((cert) => (
                <div key={cert} className={styles.certCard}>
                  <CheckCircle size={18} className={styles.certCheck} aria-hidden="true" />
                  <span className={styles.certText}>{cert}</span>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.naicsBox}>
              <h3 className={styles.naicsTitle}>NAICS Codes</h3>
              <div className={styles.naicsList}>
                {[
                  { code: '541512', desc: 'Computer Systems Design Services' },
                  { code: '541511', desc: 'Custom Computer Programming Services' },
                  { code: '541519', desc: 'Other Computer Related Services' },
                  { code: '541330', desc: 'Engineering Services' },
                  { code: '561320', desc: 'Temporary Staffing Services' },
                ].map((n) => (
                  <div key={n.code} className={styles.naicsItem}>
                    <span className={styles.naicsCode}>{n.code}</span>
                    <span className={styles.naicsDesc}>{n.desc}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <CTABanner
        heading="Let's Build Something Together."
        subtext="Whether you're looking for IT talent or your next career move — ProveIT Catalysts is ready to help."
        primaryLabel="Request Talent"
        primaryHref="/for-clients"
        secondaryLabel="Submit Your Resume"
        secondaryHref="/for-candidates"
      />
    </>
  );
}
