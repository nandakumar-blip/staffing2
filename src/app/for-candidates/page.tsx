'use client';

/**
 * For Candidates Page — ProveIT Catalysts
 *
 * Resume submission form, active job listings, and candidate resources.
 * Static job listings from the content config — connect to an ATS for live data.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, DollarSign, Shield, ChevronDown, ChevronUp, ArrowRight, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { jobListings } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import SubmitResumeForm from '@/components/forms/SubmitResumeForm';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './for-candidates.module.scss';

const TYPE_COLOR = { 'Contract': 'blue', 'Permanent': 'green', 'Contract-to-Hire': 'amber' } as const;

function JobCard({ job }: { job: typeof jobListings[0] }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className={styles.jobCard} aria-label={job.title}>
      <div className={styles.jobHeader}>
        <div className={styles.jobInfo}>
          <h3 className={styles.jobTitle}>{job.title}</h3>
          <div className={styles.jobMeta}>
            <span className={styles.metaItem}><MapPin size={12} aria-hidden="true" />{job.location}</span>
            {job.rate && <span className={styles.metaItem}><DollarSign size={12} aria-hidden="true" />{job.rate}</span>}
            {job.duration && <span className={styles.metaItem}><Clock size={12} aria-hidden="true" />{job.duration}</span>}
            {job.clearance && <span className={`${styles.metaItem} ${styles.clearanceTag}`}><Shield size={12} aria-hidden="true" />{job.clearance}</span>}
          </div>
        </div>
        <div className={styles.jobBadges}>
          <Badge color={TYPE_COLOR[job.type] || 'blue'}>{job.type}</Badge>
          <span className={styles.postedDate}>{job.posted}</span>
        </div>
      </div>
      <div className={styles.jobSkills}>
        {job.skills.map((s) => <span key={s} className={styles.skillTag}>{s}</span>)}
      </div>
      {expanded && (
        <motion.p
          className={styles.jobDesc}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {job.description}
        </motion.p>
      )}
      <div className={styles.jobFooter}>
        <button className={styles.expandBtn} onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
          {expanded ? <><ChevronUp size={14} aria-hidden="true" />Less</>  : <><ChevronDown size={14} aria-hidden="true" />Details</>}
        </button>
        <Link href="/for-candidates#submit" className={styles.applyBtn}>
          Apply Now <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function ForCandidatesPage() {
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className={styles.eyebrow}>For IT Professionals</motion.p>
            <motion.h1 variants={fadeInUp} className={styles.headline}>Advance Your IT Career</motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroSub}>
              Join our talent network to access exclusive contract and permanent IT opportunities at federal agencies, defense contractors, and enterprise organizations.
            </motion.p>
            <motion.div variants={fadeInUp} className={styles.heroProps}>
              {['Exclusive Opportunities', 'Cleared Role Specialists', 'Competitive Compensation', 'Dedicated Advocate'].map((p) => (
                <div key={p} className={styles.heroProp}><CheckCircle size={14} aria-hidden="true" /><span>{p}</span></div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Job Listings */}
      <section className={styles.section} id="jobs" aria-labelledby="jobs-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader eyebrow="Open Opportunities" heading="Active IT Roles" subtext="Browse our current contract and permanent openings. New roles are added weekly — submit your resume to be considered for all matching positions." />
            </motion.div>
          </motion.div>
          <div className={styles.jobGrid}>
            {jobListings.map((job) => <JobCard key={job.id} job={job} />)}
          </div>
        </div>
      </section>

      {/* Submit Resume */}
      <section className={styles.sectionAlt} id="submit" aria-labelledby="resume-heading">
        <div className={styles.resumeInner}>
          <div className={styles.resumeLeft}>
            <SectionHeader
              eyebrow="Join Our Network"
              heading="Submit Your Resume"
              subtext="Even if you don't see an exact match today, submit your profile and we'll keep you top-of-mind when the right role opens up."
              headingAs="h2"
            />
            <div className={styles.whyJoin}>
              <h3 className={styles.whyTitle}>Why Join the ProveIT Talent Network?</h3>
              {['Access to roles not posted publicly', 'Recruiter who advocates for your rate', 'Federal, state, and commercial opportunities', 'Career coaching and interview preparation', 'Clearance guidance and sponsorship support'].map((b) => (
                <div key={b} className={styles.whyItem}><CheckCircle size={14} aria-hidden="true" /><span>{b}</span></div>
              ))}
            </div>
          </div>
          <div className={styles.resumeFormCard}>
            <SubmitResumeForm />
          </div>
        </div>
      </section>

      {/* Candidate Resources */}
      <section className={styles.section} id="resources" aria-labelledby="resources-heading">
        <div className={styles.inner}>
          <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={staggerContainer}>
            <motion.div variants={fadeInUp}>
              <SectionHeader eyebrow="Candidate Resources" heading="Prepare for Your Next Role" align="center" headingAs="h2" />
            </motion.div>
            <motion.div variants={fadeInUp} className={styles.resourceGrid}>
              {[
                { emoji: '📋', title: 'Federal Contracting 101', desc: 'Understand how government IT contracting works — clearances, contract vehicles, and what to expect.' },
                { emoji: '🛡️', title: 'Security Clearance Guide', desc: 'Demystify the clearance process: timelines, what\'s assessed, reciprocity, and how to maintain active status.' },
                { emoji: '💼', title: 'Rate Negotiation Tips', desc: 'Know your market value. How to negotiate contract rates for IT consulting, cleared positions, and senior roles.' },
                { emoji: '☁️', title: 'In-Demand Cloud Skills', desc: 'The certifications and hands-on skills most requested by federal and commercial clients right now.' },
              ].map((r) => (
                <div key={r.title} className={styles.resourceCard}>
                  <span className={styles.resourceEmoji}>{r.emoji}</span>
                  <h3 className={styles.resourceTitle}>{r.title}</h3>
                  <p className={styles.resourceDesc}>{r.desc}</p>
                  <Link href="/insights" className={styles.resourceLink}>Read More <ArrowRight size={12} aria-hidden="true" /></Link>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
