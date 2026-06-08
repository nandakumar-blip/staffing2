/**
 * Site-wide metadata and company information for ProveIT Catalysts LLC.
 * Edit this file to update branding, contact info, and SEO metadata
 * without touching component code.
 */

export const siteConfig = {
  /* ─── Company Identity ─────────────────────────────────── */
  name: 'ProveIT Catalysts LLC',
  shortName: 'ProveIT Catalysts',
  tagline: 'Connecting Elite IT Talent with Mission-Critical Opportunities',
  description:
    'ProveIT Catalysts LLC is a premier IT staffing and consulting firm specializing in government and commercial talent acquisition, IT consulting, and technology solutions.',

  /* ─── Contact & Location ───────────────────────────────── */
  contact: {
    email: 'info@proveitcatalysts.com',
    phone: '+1 (703) 555-0192',
    address: '1800 Diagonal Road, Suite 600',
    city: 'Alexandria',
    state: 'VA',
    zip: '22314',
    country: 'USA',
  },

  /* ─── Social Media ─────────────────────────────────────── */
  social: {
    linkedin: 'https://linkedin.com/company/proveit-catalysts',
    twitter: 'https://twitter.com/proveitcatalyst',
    github: '',
  },

  /* ─── SEO Defaults ─────────────────────────────────────── */
  seo: {
    titleTemplate: '%s | ProveIT Catalysts LLC',
    defaultTitle: 'ProveIT Catalysts LLC — Premier IT Staffing & Consulting',
    defaultDescription:
      'ProveIT Catalysts LLC delivers elite IT talent and consulting solutions for federal, state, and commercial clients. Government-cleared staffing, DevOps, Cloud, Cybersecurity, and more.',
    ogImage: '/images/og-default.jpg',
    twitterCard: 'summary_large_image' as const,
    keywords: [
      'IT staffing',
      'government IT staffing',
      'federal contract staffing',
      'IT consulting',
      'cybersecurity staffing',
      'cloud engineers',
      'DevOps staffing',
      'talent acquisition',
      'technology reselling',
      'Virginia IT staffing',
    ],
  },

  /* ─── Branding ─────────────────────────────────────────── */
  brand: {
    logo: '/images/logo.svg',
    logoLight: '/images/logo-light.svg',
    favicon: '/favicon.ico',
    primaryColor: '#00338D',
    accentColor: '#0091DA',
  },
} as const;
