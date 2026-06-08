'use client';

/**
 * RequestTalentForm — ProveIT Catalysts
 *
 * Multi-field form for clients to submit a staffing requirement.
 * Uses React Hook Form for state management and Zod for validation.
 * Submissions display a success state — connect to your backend API as needed.
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle, Loader2 } from 'lucide-react';
import styles from './RequestTalentForm.module.scss';

const schema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  contactName: z.string().min(2, 'Your name is required'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  jobTitle: z.string().min(2, 'Job title / role is required'),
  engagementType: z.enum(['contract', 'permanent', 'contract-to-hire', 'project'], { errorMap: () => ({ message: 'Select an engagement type' }) }),
  startDate: z.string().min(1, 'Estimated start date is required'),
  location: z.string().min(2, 'Work location is required'),
  remote: z.enum(['onsite', 'remote', 'hybrid']),
  skills: z.string().min(3, 'Please describe the skills needed'),
  clearanceRequired: z.boolean(),
  budget: z.string().optional(),
  description: z.string().min(20, 'Please provide at least a brief description (20+ characters)'),
});

type FormData = z.infer<typeof schema>;

export default function RequestTalentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    // Simulate API call — replace with your endpoint
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Talent request submitted:', data);
    setIsLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.success} role="alert">
        <CheckCircle size={48} className={styles.successIcon} aria-hidden="true" />
        <h3 className={styles.successTitle}>Request Received!</h3>
        <p className={styles.successText}>
          Thank you for submitting your talent requirement. A member of our team will contact you within one business day to discuss your needs.
        </p>
        <button onClick={() => { setSubmitted(false); reset(); }} className={styles.resetBtn}>
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate aria-label="Request talent form">
      <div className={styles.grid2}>
        <div className={styles.field}>
          <label htmlFor="companyName" className={styles.label}>Company Name <span aria-hidden="true">*</span></label>
          <input id="companyName" type="text" className={`${styles.input} ${errors.companyName ? styles.inputError : ''}`} {...register('companyName')} autoComplete="organization" />
          {errors.companyName && <p className={styles.error} role="alert">{errors.companyName.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="contactName" className={styles.label}>Your Name <span aria-hidden="true">*</span></label>
          <input id="contactName" type="text" className={`${styles.input} ${errors.contactName ? styles.inputError : ''}`} {...register('contactName')} autoComplete="name" />
          {errors.contactName && <p className={styles.error} role="alert">{errors.contactName.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>Email Address <span aria-hidden="true">*</span></label>
          <input id="email" type="email" className={`${styles.input} ${errors.email ? styles.inputError : ''}`} {...register('email')} autoComplete="email" />
          {errors.email && <p className={styles.error} role="alert">{errors.email.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="phone" className={styles.label}>Phone Number <span aria-hidden="true">*</span></label>
          <input id="phone" type="tel" className={`${styles.input} ${errors.phone ? styles.inputError : ''}`} {...register('phone')} autoComplete="tel" />
          {errors.phone && <p className={styles.error} role="alert">{errors.phone.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="jobTitle" className={styles.label}>Role / Job Title <span aria-hidden="true">*</span></label>
          <input id="jobTitle" type="text" className={`${styles.input} ${errors.jobTitle ? styles.inputError : ''}`} {...register('jobTitle')} placeholder="e.g. Senior DevOps Engineer" />
          {errors.jobTitle && <p className={styles.error} role="alert">{errors.jobTitle.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="engagementType" className={styles.label}>Engagement Type <span aria-hidden="true">*</span></label>
          <select id="engagementType" className={`${styles.select} ${errors.engagementType ? styles.inputError : ''}`} {...register('engagementType')}>
            <option value="">Select type...</option>
            <option value="contract">Contract / Staff Augmentation</option>
            <option value="permanent">Permanent Placement</option>
            <option value="contract-to-hire">Contract-to-Hire</option>
            <option value="project">Project-Based Team</option>
          </select>
          {errors.engagementType && <p className={styles.error} role="alert">{errors.engagementType.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="startDate" className={styles.label}>Estimated Start Date <span aria-hidden="true">*</span></label>
          <input id="startDate" type="date" className={`${styles.input} ${errors.startDate ? styles.inputError : ''}`} {...register('startDate')} />
          {errors.startDate && <p className={styles.error} role="alert">{errors.startDate.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="location" className={styles.label}>Work Location <span aria-hidden="true">*</span></label>
          <input id="location" type="text" className={`${styles.input} ${errors.location ? styles.inputError : ''}`} {...register('location')} placeholder="City, State or ZIP" />
          {errors.location && <p className={styles.error} role="alert">{errors.location.message}</p>}
        </div>
      </div>

      {/* Full-width fields */}
      <div className={styles.field}>
        <label className={styles.label}>Work Arrangement <span aria-hidden="true">*</span></label>
        <div className={styles.radioGroup} role="group" aria-label="Work arrangement">
          {(['onsite', 'remote', 'hybrid'] as const).map((v) => (
            <label key={v} className={styles.radioLabel}>
              <input type="radio" value={v} {...register('remote')} className={styles.radioInput} />
              <span>{v.charAt(0).toUpperCase() + v.slice(1)}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="skills" className={styles.label}>Required Skills & Technologies <span aria-hidden="true">*</span></label>
        <textarea id="skills" rows={3} className={`${styles.textarea} ${errors.skills ? styles.inputError : ''}`} {...register('skills')} placeholder="e.g. Python, AWS, Kubernetes, Active Secret clearance..." />
        {errors.skills && <p className={styles.error} role="alert">{errors.skills.message}</p>}
      </div>

      <div className={styles.grid2}>
        <div className={styles.field}>
          <label htmlFor="budget" className={styles.label}>Budget / Rate Range (optional)</label>
          <input id="budget" type="text" className={styles.input} {...register('budget')} placeholder="e.g. $120–$145/hr or $180K/yr" />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Clearance Required?</label>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" {...register('clearanceRequired')} className={styles.checkbox} />
            <span>Yes, security clearance is required</span>
          </label>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="description" className={styles.label}>Role Description / Additional Context <span aria-hidden="true">*</span></label>
        <textarea id="description" rows={5} className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`} {...register('description')} placeholder="Describe the role, project context, must-have experience, and anything else that will help us find the right candidates..." />
        {errors.description && <p className={styles.error} role="alert">{errors.description.message}</p>}
      </div>

      <button type="submit" className={styles.submitBtn} disabled={isLoading} aria-busy={isLoading}>
        {isLoading ? (
          <>
            <Loader2 size={18} className={styles.spinner} aria-hidden="true" />
            Submitting...
          </>
        ) : (
          'Submit Talent Request'
        )}
      </button>

      <p className={styles.privacyNote}>
        We respect your privacy. Your information is used solely to process your request.
      </p>
    </form>
  );
}
