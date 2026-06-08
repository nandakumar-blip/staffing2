'use client';

/**
 * For Clients Page — ProveIT Catalysts
 *
 * "Request Talent" page with the talent request form, "How It Works" process,
 * and talent category cards for clients to browse specializations.
 */

import { motion } from 'framer-motion';
import { CheckCircle, Clock, Search, FileCheck, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { talentCategories } from '@/config/content';
import * as Icons from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import RequestTalentForm from '@/components/forms/RequestTalentForm';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './for-clients.module.scss';

function DynamicIcon({ name, size = 20 }: { name: string; size?: number }) {
  const I = (Icons as Record<string, React.ComponentType<{ size?: number; 'aria-hidden'?: string }>>)[name];
  if (!I) return null;
  return <I size={size} aria-hidden="true" />;
}

const PROCESS_STEPS = [
  { icon: <FileCheck size={24} />, step: '01', title: 'Submit Your Requirement', desc: 'Fill out the talent request form with role details, skills, timeline, and any clearance requirements.' },
  { icon: <Search size={24} />, step: '02', title: 'We Search & Screen', desc: 'Our team activates our talent network and screens candidates against your specific technical and cultural requirements.' },
  { icon: <Users size={24} />, step: '03', title: 'Receive Curated Submissions', desc: 'Within 72 hours you receive a shortlist of pre-screened, qualified candidates — not a stack of unvetted resumes.' },
  { icon: <CheckCircle size={24} />, step: '04', title: 'Interview & Select', desc: 'You interview your shortlist, select your candidate, and we handle onboarding. It\'s that simple.' },
];

export default function ForClientsPage() {
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className={styles.eyebrow}>For Hiring Organizations</motion.p>
            <motion.h1 variants={fadeInUp} className={styles.headline}>Request Elite IT Talent</motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroSub}>
              Tell us what you need and we'll have qualified, pre-screened candidates in front of you within 72 hours. Government-cleared professionals available.
            </motion.p>
            <motion.div variants={fadeInUp} className={styles.heroProps}>
              {['72-Hour Turnaround', 'Pre-Screened Candidates', 'Government-Cleared Bench', '90-Day Guarantee'].map((p) => (
                <div key={p} className={styles.heroProp}>
                  <CheckCircle size={14} aria-hidden="true" />
                  <span>{p}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Form + Process */}
      <section className={styles.mainSection} id="request-talent" aria-labelledby="form-heading">
        <div className={styles.mainInner}>
          {/* Form column */}
          <div className={styles.formColumn}>
            <h2 id="form-heading" className={styles.formHeading}>Submit a Talent Requirement</h2>
            <p className={styles.formSub}>Complete the form below and a dedicated recruiter will contact you within one business day.</p>
            <div className={styles.formCard}>
              <RequestTalentForm />
            </div>
          </div>

          {/* Process column */}
          <div className={styles.processColumn}>
            <SectionHeader
              eyebrow="How It Works"
              heading="From Requirement to Hire — Fast"
              subtext="Our streamlined process removes the friction from IT talent acquisition so you can focus on your mission."
              headingAs="h2"
            />

            <div className={styles.processList} id="how-it-works">
              {PROCESS_STEPS.map((step) => (
                <div key={step.step} className={styles.processItem}>
                  <div className={styles.processStep} aria-hidden="true">
                    <div className={styles.processIcon}>{step.icon}</div>
                    <div className={styles.processStepNum}>{step.step}</div>
                  </div>
                  <div>
                    <h3 className={styles.processTitle}>{step.title}</h3>
                    <p className={styles.processDesc}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* SLA commitment card */}
            <div className={styles.slaCard}>
              <Clock size={24} className={styles.slaIcon} aria-hidden="true" />
              <div>
                <p className={styles.slaTitle}>Our 72-Hour Commitment</p>
                <p className={styles.slaDesc}>We commit to delivering your first candidate submissions within 72 business hours of receiving a complete requirement. If we can't meet this window, we'll tell you upfront.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Talent Categories */}
      <section className={styles.talentSection} id="talent-categories" aria-labelledby="talent-cats-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader
                eyebrow="Our Talent Pools"
                heading="Deep Expertise Across Technology Domains"
                subtext="Browse our specialization areas. Don't see exactly what you need? Contact us — our network extends beyond these categories."
                align="center"
                headingAs="h2"
              />
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.catGrid}>
              {talentCategories.map((cat) => (
                <div key={cat.title} className={styles.catCard}>
                  <div className={styles.catIcon}>
                    <DynamicIcon name={cat.icon} />
                  </div>
                  <h3 className={styles.catTitle}>{cat.title}</h3>
                  <div className={styles.catSkills}>
                    {cat.skills.slice(0, 5).map((s) => (
                      <span key={s} className={styles.catSkillTag}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.catCta}>
              <Link href="/for-clients#request-talent" className={styles.catCtaLink}>
                Request from Any Category <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
