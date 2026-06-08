'use client';

/**
 * Contact / Request Quote Page — ProveIT Catalysts
 *
 * Multi-step form with company info panel on the left and contact form on the right.
 * Validated with Zod + React Hook Form.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, Loader2, CheckCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import SectionHeader from '@/components/ui/SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './contact.module.scss';

const schema = z.object({
  firstName: z.string().min(2, 'First name required'),
  lastName:  z.string().min(2, 'Last name required'),
  email:     z.string().email('Valid email required'),
  phone:     z.string().optional(),
  company:   z.string().optional(),
  subject:   z.enum(['talent-request', 'quote', 'consulting', 'partnership', 'general'], { errorMap: () => ({ message: 'Please select a subject' }) }),
  message:   z.string().min(20, 'Please include at least 20 characters'),
});

type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    console.log('Contact form:', data);
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p variants={fadeInUp} className={styles.eyebrow}>Get in Touch</motion.p>
            <motion.h1 variants={fadeInUp} className={styles.headline}>Let's Talk About Your IT Needs</motion.h1>
            <motion.p variants={fadeInUp} className={styles.heroSub}>
              Whether you need IT talent, a technology partner, or strategic consulting — our team responds within one business day.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Main contact section */}
      <section className={styles.section} id="contact" aria-labelledby="contact-heading">
        <div className={styles.mainInner}>
          {/* Info panel */}
          <motion.div
            className={styles.infoPanel}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader eyebrow="Contact ProveIT Catalysts" heading="Reach Out to Our Team" headingAs="h2" />

            <div className={styles.contactDetails}>
              <a href={`mailto:${siteConfig.contact.email}`} className={styles.contactItem}>
                <div className={styles.contactIcon}><Mail size={18} aria-hidden="true" /></div>
                <div>
                  <p className={styles.contactItemLabel}>Email</p>
                  <p className={styles.contactItemValue}>{siteConfig.contact.email}</p>
                </div>
              </a>
              <a href={`tel:${siteConfig.contact.phone}`} className={styles.contactItem}>
                <div className={styles.contactIcon}><Phone size={18} aria-hidden="true" /></div>
                <div>
                  <p className={styles.contactItemLabel}>Phone</p>
                  <p className={styles.contactItemValue}>{siteConfig.contact.phone}</p>
                </div>
              </a>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><MapPin size={18} aria-hidden="true" /></div>
                <div>
                  <p className={styles.contactItemLabel}>Office</p>
                  <p className={styles.contactItemValue}>
                    {siteConfig.contact.address}<br />
                    {siteConfig.contact.city}, {siteConfig.contact.state} {siteConfig.contact.zip}
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.quickLinks}>
              <p className={styles.quickLinksTitle}>Quick Actions</p>
              <a href="/for-clients" className={styles.quickLink}>
                <ArrowRight size={14} aria-hidden="true" />Request Talent
              </a>
              <a href="/for-candidates" className={styles.quickLink}>
                <ArrowRight size={14} aria-hidden="true" />Submit Your Resume
              </a>
              <a href="/partnerships" className={styles.quickLink}>
                <ArrowRight size={14} aria-hidden="true" />Partner With Us
              </a>
            </div>

            <div className={styles.responseTime}>
              <div className={styles.responseDot} aria-hidden="true" />
              <p>We respond to all inquiries within <strong>1 business day</strong>.</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className={styles.formPanel}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {submitted ? (
              <div className={styles.success} role="alert">
                <CheckCircle size={48} className={styles.successIcon} aria-hidden="true" />
                <h3 className={styles.successTitle}>Message Sent!</h3>
                <p className={styles.successText}>Thank you for reaching out. A member of the ProveIT Catalysts team will contact you shortly.</p>
                <button onClick={() => { setSubmitted(false); reset(); }} className={styles.resetBtn}>Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate aria-label="Contact form" id="quote">
                <h2 className={styles.formTitle}>Send Us a Message</h2>

                <div className={styles.grid2}>
                  <div className={styles.field}>
                    <label htmlFor="c-fname" className={styles.label}>First Name <span>*</span></label>
                    <input id="c-fname" type="text" className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`} {...register('firstName')} autoComplete="given-name" />
                    {errors.firstName && <p className={styles.error} role="alert">{errors.firstName.message}</p>}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="c-lname" className={styles.label}>Last Name <span>*</span></label>
                    <input id="c-lname" type="text" className={`${styles.input} ${errors.lastName ? styles.inputError : ''}`} {...register('lastName')} autoComplete="family-name" />
                    {errors.lastName && <p className={styles.error} role="alert">{errors.lastName.message}</p>}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="c-email" className={styles.label}>Email <span>*</span></label>
                    <input id="c-email" type="email" className={`${styles.input} ${errors.email ? styles.inputError : ''}`} {...register('email')} autoComplete="email" />
                    {errors.email && <p className={styles.error} role="alert">{errors.email.message}</p>}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="c-phone" className={styles.label}>Phone</label>
                    <input id="c-phone" type="tel" className={styles.input} {...register('phone')} autoComplete="tel" />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="c-company" className={styles.label}>Company / Organization</label>
                  <input id="c-company" type="text" className={styles.input} {...register('company')} autoComplete="organization" />
                </div>

                <div className={styles.field}>
                  <label htmlFor="c-subject" className={styles.label}>What can we help with? <span>*</span></label>
                  <select id="c-subject" className={`${styles.select} ${errors.subject ? styles.inputError : ''}`} {...register('subject')}>
                    <option value="">Select a subject...</option>
                    <option value="talent-request">IT Talent Request</option>
                    <option value="quote">Request a Quote</option>
                    <option value="consulting">IT Consulting Inquiry</option>
                    <option value="partnership">Partnership / Teaming</option>
                    <option value="general">General Inquiry</option>
                  </select>
                  {errors.subject && <p className={styles.error} role="alert">{errors.subject.message}</p>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="c-message" className={styles.label}>Message <span>*</span></label>
                  <textarea id="c-message" rows={6} className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`} {...register('message')} placeholder="Tell us about your needs, timeline, and any relevant details..." />
                  {errors.message && <p className={styles.error} role="alert">{errors.message.message}</p>}
                </div>

                <button type="submit" className={styles.submitBtn} disabled={loading} aria-busy={loading}>
                  {loading ? <><Loader2 size={18} className={styles.spinner} aria-hidden="true" />Sending...</> : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
