'use client';

/**
 * SubmitResumeForm — ProveIT Catalysts
 *
 * Form for candidates to join the ProveIT talent network.
 * Validated with Zod + React Hook Form. Simulated submission — wire up to your ATS or API.
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle, Loader2 } from 'lucide-react';
import styles from '../../forms/RequestTalentForm/RequestTalentForm.module.scss';

const schema = z.object({
  firstName:       z.string().min(2, 'First name is required'),
  lastName:        z.string().min(2, 'Last name is required'),
  email:           z.string().email('Valid email required'),
  phone:           z.string().min(10, 'Valid phone number required'),
  linkedIn:        z.string().url('Enter a valid LinkedIn URL').optional().or(z.literal('')),
  preferredRole:   z.string().min(2, 'Preferred role is required'),
  engagementType:  z.enum(['contract', 'permanent', 'contract-to-hire', 'any']),
  location:        z.string().min(2, 'Location is required'),
  remote:          z.enum(['onsite', 'remote', 'hybrid', 'any']),
  clearance:       z.string().optional(),
  skills:          z.string().min(5, 'Please list your key skills'),
  yearsExperience: z.string().min(1, 'Years of experience is required'),
  message:         z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function SubmitResumeForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    console.log('Resume submitted:', data);
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.success} role="alert">
        <CheckCircle size={48} className={styles.successIcon} aria-hidden="true" />
        <h3 className={styles.successTitle}>Profile Received!</h3>
        <p className={styles.successText}>You're now in our talent network. A recruiter will reach out when we have a matching opportunity.</p>
        <button onClick={() => { setSubmitted(false); reset(); }} className={styles.resetBtn}>Submit Another Profile</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate aria-label="Submit resume form">
      <div className={styles.grid2}>
        <div className={styles.field}>
          <label htmlFor="firstName" className={styles.label}>First Name <span>*</span></label>
          <input id="firstName" type="text" className={`${styles.input} ${errors.firstName ? styles.inputError : ''}`} {...register('firstName')} autoComplete="given-name" />
          {errors.firstName && <p className={styles.error} role="alert">{errors.firstName.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="lastName" className={styles.label}>Last Name <span>*</span></label>
          <input id="lastName" type="text" className={`${styles.input} ${errors.lastName ? styles.inputError : ''}`} {...register('lastName')} autoComplete="family-name" />
          {errors.lastName && <p className={styles.error} role="alert">{errors.lastName.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="r-email" className={styles.label}>Email <span>*</span></label>
          <input id="r-email" type="email" className={`${styles.input} ${errors.email ? styles.inputError : ''}`} {...register('email')} autoComplete="email" />
          {errors.email && <p className={styles.error} role="alert">{errors.email.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="r-phone" className={styles.label}>Phone <span>*</span></label>
          <input id="r-phone" type="tel" className={`${styles.input} ${errors.phone ? styles.inputError : ''}`} {...register('phone')} autoComplete="tel" />
          {errors.phone && <p className={styles.error} role="alert">{errors.phone.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="preferredRole" className={styles.label}>Preferred Role / Title <span>*</span></label>
          <input id="preferredRole" type="text" className={`${styles.input} ${errors.preferredRole ? styles.inputError : ''}`} {...register('preferredRole')} placeholder="e.g. Senior Cloud Engineer" />
          {errors.preferredRole && <p className={styles.error} role="alert">{errors.preferredRole.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="yearsExp" className={styles.label}>Years of Experience <span>*</span></label>
          <select id="yearsExp" className={`${styles.select} ${errors.yearsExperience ? styles.inputError : ''}`} {...register('yearsExperience')}>
            <option value="">Select...</option>
            <option value="0-2">0–2 years</option>
            <option value="3-5">3–5 years</option>
            <option value="6-9">6–9 years</option>
            <option value="10+">10+ years</option>
          </select>
          {errors.yearsExperience && <p className={styles.error} role="alert">{errors.yearsExperience.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="engType" className={styles.label}>Preferred Engagement <span>*</span></label>
          <select id="engType" className={`${styles.select} ${errors.engagementType ? styles.inputError : ''}`} {...register('engagementType')}>
            <option value="">Select...</option>
            <option value="contract">Contract</option>
            <option value="permanent">Permanent</option>
            <option value="contract-to-hire">Contract-to-Hire</option>
            <option value="any">Open to All</option>
          </select>
          {errors.engagementType && <p className={styles.error} role="alert">{errors.engagementType.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="r-location" className={styles.label}>Location <span>*</span></label>
          <input id="r-location" type="text" className={`${styles.input} ${errors.location ? styles.inputError : ''}`} {...register('location')} placeholder="City, State" />
          {errors.location && <p className={styles.error} role="alert">{errors.location.message}</p>}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="clearance" className={styles.label}>Active Security Clearance (if any)</label>
        <select id="clearance" className={styles.select} {...register('clearance')}>
          <option value="">None / Not applicable</option>
          <option value="public-trust">Public Trust</option>
          <option value="secret">Secret</option>
          <option value="top-secret">Top Secret</option>
          <option value="ts-sci">TS/SCI</option>
          <option value="ts-sci-poly">TS/SCI with Polygraph</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="r-skills" className={styles.label}>Key Skills & Technologies <span>*</span></label>
        <textarea id="r-skills" rows={3} className={`${styles.textarea} ${errors.skills ? styles.inputError : ''}`} {...register('skills')} placeholder="e.g. Python, Kubernetes, AWS, CI/CD, NIST RMF..." />
        {errors.skills && <p className={styles.error} role="alert">{errors.skills.message}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="r-linkedin" className={styles.label}>LinkedIn Profile URL (optional)</label>
        <input id="r-linkedin" type="url" className={`${styles.input} ${errors.linkedIn ? styles.inputError : ''}`} {...register('linkedIn')} placeholder="https://linkedin.com/in/yourprofile" />
        {errors.linkedIn && <p className={styles.error} role="alert">{errors.linkedIn.message}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="r-message" className={styles.label}>Anything else you'd like us to know?</label>
        <textarea id="r-message" rows={3} className={styles.textarea} {...register('message')} placeholder="Target rate, availability date, relocation preferences..." />
      </div>

      <button type="submit" className={styles.submitBtn} disabled={loading} aria-busy={loading}>
        {loading ? <><Loader2 size={18} className={styles.spinner} aria-hidden="true" />Submitting...</> : 'Join Our Talent Network'}
      </button>
      <p className={styles.privacyNote}>Your information is kept confidential and never shared without your consent.</p>
    </form>
  );
}
