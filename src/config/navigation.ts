/**
 * Navigation configuration for the ProveIT Catalysts website.
 * Defines the main menu items with optional mega-menu children.
 * Edit here to add/remove pages or update link labels without touching component code.
 */

import type { NavItem } from '@/types';

export const mainNav: NavItem[] = [
  {
    label: 'Services',
    href: '/services',
    children: [
      {
        label: 'IT Contract Staffing',
        href: '/services#contract-staffing',
        description: 'Flexible short- and long-term IT talent for your projects',
      },
      {
        label: 'Permanent Placement',
        href: '/services#permanent-placement',
        description: 'Direct-hire recruitment for full-time technology roles',
      },
      {
        label: 'Contract-to-Hire',
        href: '/services#contract-to-hire',
        description: 'Trial-to-permanent engagements that reduce hiring risk',
      },
      {
        label: 'IT Consulting',
        href: '/services#consulting',
        description: 'Strategic technology advisory and solution architecture',
      },
      {
        label: 'Technology Reselling',
        href: '/services#reselling',
        description: 'Authorized vendor partner for leading technology products',
      },
    ],
  },
  {
    label: 'Contracts & Wins',
    href: '/contracts',
    children: [
      {
        label: 'Government Contracts',
        href: '/contracts#government',
        description: 'Federal and state agency staffing awards',
      },
      {
        label: 'Commercial Success Stories',
        href: '/contracts#commercial',
        description: 'Private-sector placements and outcomes',
      },
      {
        label: 'Case Studies',
        href: '/contracts#case-studies',
        description: 'Detailed project overviews and measurable impact',
      },
    ],
  },
  {
    label: 'For Clients',
    href: '/for-clients',
    children: [
      {
        label: 'Request Talent',
        href: '/for-clients#request-talent',
        description: 'Submit a staffing requirement and get matched fast',
      },
      {
        label: 'How It Works',
        href: '/for-clients#how-it-works',
        description: 'Our proven talent-matching process explained',
      },
      {
        label: 'Talent Categories',
        href: '/for-clients#talent-categories',
        description: 'Browse our deep talent pools by specialization',
      },
    ],
  },
  {
    label: 'For Candidates',
    href: '/for-candidates',
    children: [
      {
        label: 'Browse Opportunities',
        href: '/for-candidates#jobs',
        description: 'Active contract and permanent IT roles',
      },
      {
        label: 'Submit Your Resume',
        href: '/for-candidates#submit',
        description: 'Join our talent network for exclusive opportunities',
      },
      {
        label: 'Candidate Resources',
        href: '/for-candidates#resources',
        description: 'Interview tips, clearance guides, and career advice',
      },
    ],
  },
  {
    label: 'Partnerships',
    href: '/partnerships',
    children: [
      {
        label: 'Vendor Partners',
        href: '/partnerships#vendors',
        description: 'Authorized reseller relationships with top technology brands',
      },
      {
        label: 'Become a Partner',
        href: '/partnerships#join',
        description: 'Explore teaming and partnership opportunities',
      },
    ],
  },
  {
    label: 'About',
    href: '/about',
    children: [
      {
        label: 'Our Story',
        href: '/about#story',
        description: 'Who we are and what drives us',
      },
      {
        label: 'Leadership',
        href: '/about#leadership',
        description: 'Meet the team behind ProveIT Catalysts',
      },
      {
        label: 'DUNS & Certifications',
        href: '/about#certifications',
        description: 'SAM.gov registration, NAICS codes, and business certifications',
      },
    ],
  },
  {
    label: 'Insights',
    href: '/insights',
  },
];

export const footerNav = {
  services: [
    { label: 'IT Contract Staffing', href: '/services#contract-staffing' },
    { label: 'Permanent Placement', href: '/services#permanent-placement' },
    { label: 'Contract-to-Hire', href: '/services#contract-to-hire' },
    { label: 'IT Consulting', href: '/services#consulting' },
    { label: 'Technology Reselling', href: '/services#reselling' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contracts & Wins', href: '/contracts' },
    { label: 'Partnerships', href: '/partnerships' },
    { label: 'Insights', href: '/insights' },
  ],
  connect: [
    { label: 'Request Talent', href: '/for-clients' },
    { label: 'Submit Resume', href: '/for-candidates' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Get a Quote', href: '/contact#quote' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};
