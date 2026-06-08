/**
 * Global TypeScript types and interfaces for ProveIT Catalysts website.
 * Centralizes all shared types to ensure consistency across components and pages.
 */

/* ─── Theme ──────────────────────────────────────────────────── */
export type Theme = 'default' | 'dark' | 'green';

/* ─── Navigation ─────────────────────────────────────────────── */
export interface NavChild {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

/* ─── Content Building Blocks ────────────────────────────────── */
export interface Stat {
  value: string;
  label: string;
  suffix?: string;
  prefix?: string;
}

export interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  href: string;
  features?: string[];
}

export interface TalentCategory {
  title: string;
  skills: string[];
  icon: string;
}

export interface Partner {
  name: string;
  logo?: string; // path to logo image
  tier?: 'gold' | 'silver' | 'bronze';
}

export interface Contract {
  agency: string;
  title: string;
  description: string;
  year: string;
  type: 'Federal' | 'State' | 'Commercial';
  value?: string;
  duration?: string;
  skills?: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  title: string;
  company: string;
  avatar?: string;
}

export interface InsightPost {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  slug: string;
  image?: string;
}

export interface JobListing {
  id: string;
  title: string;
  location: string;
  type: 'Contract' | 'Permanent' | 'Contract-to-Hire';
  duration?: string;
  rate?: string;
  skills: string[];
  posted: string;
  description: string;
  clearance?: string;
}

export interface VendorProduct {
  vendor: string;
  products: string[];
  description: string;
  logo?: string;
  certifications?: string[];
}

/* ─── Form Types ─────────────────────────────────────────────── */
export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

export interface RequestTalentFormData {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  jobTitle: string;
  engagementType: 'contract' | 'permanent' | 'contract-to-hire' | 'project';
  startDate: string;
  duration?: string;
  location: string;
  remote: 'onsite' | 'remote' | 'hybrid';
  skills: string;
  clearanceRequired: boolean;
  budget?: string;
  description: string;
}

export interface SubmitResumeFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  linkedIn?: string;
  preferredRole: string;
  engagementType: 'contract' | 'permanent' | 'contract-to-hire' | 'any';
  location: string;
  remote: 'onsite' | 'remote' | 'hybrid' | 'any';
  clearance?: string;
  skills: string;
  yearsExperience: string;
  message?: string;
}

/* ─── Component Props Helpers ────────────────────────────────── */
export interface WithClassName {
  className?: string;
}

export interface WithChildren {
  children: React.ReactNode;
}

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';
