/**
 * Central content configuration for ProveIT Catalysts website.
 * All copy, stats, service descriptions, testimonials, etc. live here.
 * Edit this file to update website content without touching component JSX.
 */

import type {
  Stat,
  ServiceCard,
  TalentCategory,
  Partner,
  Contract,
  Testimonial,
  InsightPost,
  JobListing,
  VendorProduct,
} from '@/types';

/* ─── Hero ───────────────────────────────────────────────────── */
export const heroContent = {
  eyebrow: 'Government & Commercial IT Staffing',
  headline: 'Elite IT Talent,\nDelivered with Precision.',
  subheadline:
    'ProveIT Catalysts LLC connects federal agencies and enterprise organizations with cleared, credentialed technology professionals — fast, reliable, and mission-ready.',
  cta1: { label: 'Request Talent', href: '/for-clients' },
  cta2: { label: 'Get a Quote', href: '/contact#quote' },
  stats: [
    { value: '500+', label: 'Successful Placements' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '72h', label: 'Average Time-to-Submit' },
  ],
};

/* ─── Stats Section ──────────────────────────────────────────── */
export const statsContent: Stat[] = [
  { value: '500', label: 'Professionals Placed', suffix: '+' },
  { value: '98', label: 'Client Satisfaction Rate', suffix: '%' },
  { value: '72', label: 'Avg. Hours to First Submit', suffix: 'h' },
  { value: '50', label: 'Technology Partners', suffix: '+' },
];

/* ─── Services Overview ──────────────────────────────────────── */
export const servicesOverview: ServiceCard[] = [
  {
    icon: 'Users',
    title: 'IT Contract Staffing',
    description:
      'Rapidly deploy vetted IT professionals on flexible contract terms — from weeks to multi-year programs — with no long-term hiring commitment.',
    href: '/services#contract-staffing',
    features: ['Government-cleared candidates', 'Rapid mobilization', 'Flexible terms'],
  },
  {
    icon: 'UserCheck',
    title: 'Permanent Placement',
    description:
      'Our executive search practice identifies and recruits top-tier technology talent for direct-hire, full-time roles across all seniority levels.',
    href: '/services#permanent-placement',
    features: ['Deep talent network', '90-day guarantee', 'Cultural fit focus'],
  },
  {
    icon: 'RefreshCw',
    title: 'Contract-to-Hire',
    description:
      'Reduce hiring risk with a try-before-you-hire model — evaluate candidates on the job before converting to permanent employees.',
    href: '/services#contract-to-hire',
    features: ['Risk-free evaluation', 'Seamless conversion', 'Pre-vetted talent'],
  },
  {
    icon: 'Briefcase',
    title: 'IT Consulting',
    description:
      'Strategic technology advisory services — from digital transformation roadmaps and cloud migration strategy to cybersecurity assessments.',
    href: '/services#consulting',
    features: ['Architecture advisory', 'Process optimization', 'Vendor-agnostic guidance'],
  },
  {
    icon: 'ShoppingCart',
    title: 'Technology Reselling',
    description:
      'As an authorized reseller for leading technology vendors, we help you procure the right hardware, software, and cloud licenses at competitive prices.',
    href: '/services#reselling',
    features: ['Authorized partner pricing', 'License management', 'Procurement support'],
  },
  {
    icon: 'Shield',
    title: 'Cleared Staffing',
    description:
      'Specialized recruitment for positions requiring active Secret, Top Secret, and TS/SCI clearances — supporting mission-critical federal programs.',
    href: '/services#cleared-staffing',
    features: ['Active clearances on file', 'TS/SCI eligible', 'Polygraph available'],
  },
];

/* ─── Talent Categories ──────────────────────────────────────── */
export const talentCategories: TalentCategory[] = [
  {
    title: 'DevOps & Cloud',
    icon: 'Cloud',
    skills: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD', 'Jenkins'],
  },
  {
    title: 'Cybersecurity',
    icon: 'Shield',
    skills: [
      'SOC Analysis',
      'Penetration Testing',
      'NIST/RMF',
      'Zero Trust',
      'SIEM',
      'IAM',
      'Incident Response',
    ],
  },
  {
    title: 'Software Development',
    icon: 'Code',
    skills: [
      'Python',
      'Java',
      '.NET/C#',
      'React/Angular',
      'Node.js',
      'Microservices',
      'REST APIs',
      'Agile/Scrum',
    ],
  },
  {
    title: 'Data & AI',
    icon: 'Database',
    skills: [
      'Data Engineering',
      'ML/AI',
      'Power BI',
      'Tableau',
      'Spark',
      'SQL/NoSQL',
      'Data Governance',
      'Python Analytics',
    ],
  },
  {
    title: 'Network & Infrastructure',
    icon: 'Network',
    skills: [
      'Cisco / Juniper',
      'Network Architecture',
      'SD-WAN',
      'VoIP',
      'Data Center',
      'VMware',
      'Storage',
    ],
  },
  {
    title: 'Program & Project Management',
    icon: 'ClipboardList',
    skills: [
      'PMP Certified',
      'Agile / Scrum',
      'SAFe',
      'Government Acquisition',
      'EVMS',
      'Risk Management',
    ],
  },
];

/* ─── Partners / Vendors ─────────────────────────────────────── */
export const partners: Partner[] = [
  { name: 'Microsoft', tier: 'gold' },
  { name: 'Amazon Web Services', tier: 'gold' },
  { name: 'Cisco', tier: 'gold' },
  { name: 'IBM', tier: 'silver' },
  { name: 'Dell Technologies', tier: 'silver' },
  { name: 'ServiceNow', tier: 'silver' },
  { name: 'Salesforce', tier: 'silver' },
  { name: 'VMware', tier: 'bronze' },
  { name: 'Palo Alto Networks', tier: 'bronze' },
  { name: 'CrowdStrike', tier: 'bronze' },
  { name: 'Splunk', tier: 'bronze' },
  { name: 'HashiCorp', tier: 'bronze' },
];

/* ─── Contracts / Success Stories ───────────────────────────── */
export const contracts: Contract[] = [
  {
    agency: 'Department of Homeland Security',
    title: 'Cybersecurity Operations Support — SOC Staffing',
    description:
      'Provided a team of 12 cleared cybersecurity analysts and incident responders to augment the DHS Cybersecurity and Infrastructure Security Agency (CISA) Security Operations Center. Reduced mean-time-to-respond by 34% within six months.',
    year: '2024',
    type: 'Federal',
    value: '$4.2M',
    duration: '3 Years (Base + Options)',
    skills: ['SOC Analysis', 'Incident Response', 'SIEM', 'TS/SCI Clearance'],
  },
  {
    agency: 'Department of Defense — DISA',
    title: 'Cloud Migration Engineering Support',
    description:
      "Staffed eight senior cloud architects and DevSecOps engineers to support DISA's enterprise migration from on-premises data centers to a DoD-compliant multi-cloud environment (AWS GovCloud & Azure Government).",
    year: '2024',
    type: 'Federal',
    value: '$2.8M',
    duration: '2 Years',
    skills: ['AWS GovCloud', 'Azure Government', 'DevSecOps', 'Secret Clearance'],
  },
  {
    agency: 'Virginia Department of Social Services',
    title: 'Legacy System Modernization — Java/AWS Development',
    description:
      "Delivered a team of full-stack Java developers and AWS architects to re-platform the Commonwealth's benefits management platform, improving system availability from 94% to 99.7% and reducing processing time by 60%.",
    year: '2023',
    type: 'State',
    value: '$1.5M',
    duration: '18 Months',
    skills: ['Java', 'Spring Boot', 'AWS', 'PostgreSQL', 'Agile'],
  },
  {
    agency: 'Fortune 500 Financial Institution',
    title: 'Enterprise Data Platform Engineering',
    description:
      'Placed 15 senior data engineers and platform architects to build a next-generation data lakehouse on Azure, enabling real-time analytics and regulatory reporting for 2M+ customer accounts.',
    year: '2023',
    type: 'Commercial',
    value: '$3.1M',
    duration: '2 Years',
    skills: ['Azure Synapse', 'Databricks', 'Spark', 'Python', 'Data Governance'],
  },
  {
    agency: 'Federal Bureau of Investigation (FBI)',
    title: 'Information Technology Program Management Support',
    description:
      "Provided senior program managers and business analysts with active TS/SCI clearances to oversee a portfolio of modernization programs across the FBI's IT enterprise.",
    year: '2023',
    type: 'Federal',
    value: '$1.8M',
    duration: '2 Years',
    skills: ['Program Management', 'TS/SCI', 'EVMS', 'Federal Acquisition'],
  },
  {
    agency: 'Leading Healthcare Network (NDA)',
    title: 'Cybersecurity Transformation Program',
    description:
      'Staffed a 10-person cybersecurity team to implement Zero Trust architecture across 40+ hospital locations, achieving HIPAA compliance and reducing attack surface by 78%.',
    year: '2024',
    type: 'Commercial',
    value: '$2.2M',
    duration: '18 Months',
    skills: ['Zero Trust', 'IAM', 'HIPAA', 'Palo Alto', 'Penetration Testing'],
  },
];

/* ─── Testimonials ───────────────────────────────────────────── */
export const testimonials: Testimonial[] = [
  {
    quote:
      "ProveIT Catalysts delivered five cleared engineers within 72 hours of our request — an unprecedented turnaround. The quality of candidates was exceptional and they hit the ground running from day one.",
    author: 'Michael Torres',
    title: 'Chief Technology Officer',
    company: 'Federal Agency (Identity Protected)',
  },
  {
    quote:
      "We've worked with a dozen staffing firms. ProveIT Catalysts is in a different league. Their team takes the time to truly understand our technical requirements, not just keywords. Every placement has been a strong fit.",
    author: 'Sarah Kimball',
    title: 'VP of Technology',
    company: 'Global Financial Services Firm',
  },
  {
    quote:
      "As a candidate, the experience was refreshingly professional. They advocated for me through the negotiation, kept me updated at every step, and the role they placed me in was exactly what I was looking for.",
    author: 'James Okonkwo',
    title: 'Senior DevOps Engineer',
    company: 'Placed via ProveIT Catalysts',
  },
  {
    quote:
      "Their cybersecurity bench is deep. We needed five analysts with active clearances and very specific SIEM experience — ProveIT had qualified candidates in front of us within 48 hours.",
    author: 'Diana Reyes',
    title: 'Director of Cybersecurity',
    company: 'Defense Contractor (Identity Protected)',
  },
];

/* ─── Insights / Blog Posts ──────────────────────────────────── */
export const insightPosts: InsightPost[] = [
  {
    title: 'The 2025 Federal IT Talent Shortage: What Agencies Need to Know',
    excerpt:
      'With legacy systems requiring modernization and cloud mandates accelerating, federal agencies face a critical gap in cleared IT talent. Here is how proactive workforce planning can close it.',
    date: 'January 15, 2025',
    category: 'Government IT',
    readTime: '6 min read',
    slug: 'federal-it-talent-shortage-2025',
  },
  {
    title: 'Contract-to-Hire vs. Direct Hire: Which Strategy Wins in a Tight Market?',
    excerpt:
      'When skilled IT professionals are scarce, the engagement model you choose can be the difference between landing top talent and losing them to a competitor. We break down the trade-offs.',
    date: 'December 8, 2024',
    category: 'Hiring Strategy',
    readTime: '5 min read',
    slug: 'contract-to-hire-vs-direct-hire',
  },
  {
    title: 'Zero Trust Architecture: Finding Engineers Who Can Actually Build It',
    excerpt:
      'Zero Trust is more than a buzzword — it is a complex architectural paradigm. We examine the rare skillset required and how to identify candidates who have truly implemented it at scale.',
    date: 'November 22, 2024',
    category: 'Cybersecurity',
    readTime: '7 min read',
    slug: 'zero-trust-architecture-talent',
  },
  {
    title: 'Navigating Security Clearances in the Hiring Process',
    excerpt:
      'Cleared talent is among the most sought-after in federal IT. Understanding the clearance landscape — timelines, reciprocity, and polygraph tiers — gives hiring managers a decisive edge.',
    date: 'October 30, 2024',
    category: 'Cleared Staffing',
    readTime: '8 min read',
    slug: 'security-clearance-hiring-guide',
  },
  {
    title: 'Cloud FinOps Skills Are the New Cloud Skills Gap',
    excerpt:
      'Organizations mastered cloud migration. Now the challenge is cost optimization. FinOps engineers and cloud economists are in short supply — and the demand is accelerating.',
    date: 'October 5, 2024',
    category: 'Cloud Technology',
    readTime: '5 min read',
    slug: 'cloud-finops-talent-gap',
  },
  {
    title: "Building a Contractor Culture: How to Integrate Contract Staff Into Your Team",
    excerpt:
      'Contract staff perform best when they feel like part of the team. Proven strategies for onboarding, communication, and retention that maximize the value of your extended workforce.',
    date: 'September 18, 2024',
    category: 'Workforce Management',
    readTime: '6 min read',
    slug: 'contractor-culture-integration',
  },
];

/* ─── Job Listings (Static for now) ─────────────────────────── */
export const jobListings: JobListing[] = [
  {
    id: 'job-001',
    title: 'Senior Cloud Architect (AWS)',
    location: 'Washington, DC Metro',
    type: 'Contract',
    duration: '12 months +',
    rate: '$140–$175/hr',
    skills: ['AWS', 'Terraform', 'Kubernetes', 'DevSecOps'],
    posted: '3 days ago',
    clearance: 'Secret',
    description:
      'Leading federal client seeks a senior AWS architect to design and implement a FedRAMP-authorized cloud infrastructure. Must have active Secret clearance and 7+ years of cloud architecture experience.',
  },
  {
    id: 'job-002',
    title: 'Cybersecurity Analyst — SOC (TS/SCI)',
    location: 'Reston, VA (Onsite)',
    type: 'Contract',
    duration: '24 months',
    rate: '$110–$130/hr',
    skills: ['SOC', 'SIEM', 'Incident Response', 'Splunk'],
    posted: '1 day ago',
    clearance: 'TS/SCI',
    description:
      'Provide Tier 2/3 SOC analyst support for a critical federal cybersecurity mission. Active TS/SCI with Full Scope Polygraph required. Splunk, QRadar, or similar SIEM experience essential.',
  },
  {
    id: 'job-003',
    title: 'Full Stack Java Developer (.NET / Spring Boot)',
    location: 'Remote (US Citizens only)',
    type: 'Contract-to-Hire',
    duration: '6 months → Perm',
    rate: '$95–$120/hr',
    skills: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    posted: '5 days ago',
    description:
      'Commercial fintech client building next-gen platform. Seeking full-stack engineers with strong Java/Spring Boot backend and React frontend experience. No clearance required. Remote-first.',
  },
  {
    id: 'job-004',
    title: 'DevOps / SRE Engineer',
    location: 'Hybrid — Arlington, VA',
    type: 'Permanent',
    rate: '$155K–$185K/yr',
    skills: ['Kubernetes', 'GitHub Actions', 'Prometheus', 'Python'],
    posted: '1 week ago',
    description:
      'Growing technology firm seeking a senior SRE / DevOps engineer to own reliability and platform engineering. GitOps methodology, Kubernetes orchestration, and observability stack experience required.',
  },
  {
    id: 'job-005',
    title: 'Data Engineer — Azure (GS-13 Equivalent)',
    location: 'Washington, DC',
    type: 'Contract',
    duration: '18 months',
    rate: '$125–$145/hr',
    skills: ['Azure Synapse', 'Databricks', 'PySpark', 'SQL'],
    posted: '2 days ago',
    clearance: 'Public Trust',
    description:
      'Federal data modernization program requires experienced data engineers to build enterprise data pipelines on Azure. Public Trust clearance required or obtainable. Strong PySpark and SQL skills essential.',
  },
  {
    id: 'job-006',
    title: 'Senior Program Manager (PMP / Federal)',
    location: 'Pentagon / Hybrid',
    type: 'Contract',
    duration: '12 months +',
    rate: '$115–$140/hr',
    skills: ['PMP', 'EVMS', 'Federal Acquisition', 'Agile/SAFe'],
    posted: '4 days ago',
    clearance: 'Secret',
    description:
      'Defense client needs an experienced federal IT program manager to oversee a portfolio of technology modernization efforts. PMP certification and EVMS experience required. Active Secret clearance required.',
  },
];

/* ─── Vendor / Partner Products ──────────────────────────────── */
export const vendorProducts: VendorProduct[] = [
  {
    vendor: 'Microsoft',
    products: ['Microsoft 365', 'Azure', 'Dynamics 365', 'Power Platform', 'GitHub Enterprise'],
    description:
      'As a Microsoft Cloud Solution Provider (CSP), we help organizations procure, configure, and optimize the full Microsoft ecosystem.',
    certifications: ['Microsoft Partner Network', 'Azure Expert MSP Referral'],
  },
  {
    vendor: 'Amazon Web Services',
    products: ['AWS GovCloud', 'EC2', 'S3', 'Lambda', 'EKS', 'AWS Security Hub'],
    description:
      'Authorized AWS Reseller Partner with deep expertise in GovCloud deployments, FedRAMP workloads, and commercial cloud architectures.',
    certifications: ['AWS Partner Network', 'AWS Government Competency'],
  },
  {
    vendor: 'Cisco',
    products: ['Networking Hardware', 'Meraki', 'Webex', 'Duo Security', 'SecureX'],
    description:
      'Cisco Registered Partner providing networking equipment, collaboration tools, and security solutions for enterprise and government clients.',
    certifications: ['Cisco Registered Partner'],
  },
  {
    vendor: 'Palo Alto Networks',
    products: ['NGFW', 'Prisma Cloud', 'Cortex XDR', 'Panorama'],
    description:
      'Authorized reseller of Palo Alto Networks security platforms, helping clients achieve Zero Trust and advanced threat protection.',
    certifications: ['Palo Alto Authorized Reseller'],
  },
  {
    vendor: 'ServiceNow',
    products: ['ITSM', 'ITOM', 'SecOps', 'GRC', 'HR Service Delivery'],
    description:
      'ServiceNow partner offering procurement and implementation referrals for the Now Platform across IT, security, and HR workflows.',
    certifications: ['ServiceNow Partner'],
  },
  {
    vendor: 'Dell Technologies',
    products: ['PowerEdge Servers', 'PowerStore', 'VxRail', 'Wyse Thin Clients', 'APEX'],
    description:
      'Authorized Dell Technologies reseller providing server, storage, and infrastructure solutions for data center and edge deployments.',
    certifications: ['Dell Technologies Authorized Reseller'],
  },
];

/* ─── About / Leadership ─────────────────────────────────────── */
export const aboutContent = {
  story: {
    headline: 'Built to Bridge the IT Talent Gap',
    paragraphs: [
      'ProveIT Catalysts LLC was founded by technology professionals who experienced firsthand the frustration of the IT talent gap — from both sides of the table. As engineers and program managers on federal and commercial programs, we saw agencies struggling to find cleared, qualified talent while skilled professionals missed opportunities through inefficient recruiting processes.',
      'We founded ProveIT Catalysts to fix that. Our team combines deep technology domain expertise with a rigorous, relationship-driven recruiting philosophy. We do not simply match keywords to job descriptions — we invest time understanding each client\'s mission, culture, and technical environment so that every placement accelerates their program, not just fills a seat.',
      'Headquartered in the Washington, DC metro area, we serve federal agencies, defense contractors, state governments, and enterprise commercial clients across the United States. Our commitment is simple: deliver exceptional talent with integrity, speed, and precision.',
    ],
  },
  values: [
    {
      title: 'Precision Over Volume',
      description: 'We present fewer, better candidates — because your time is valuable and the wrong hire is costly.',
    },
    {
      title: 'Mission-First',
      description: 'Every placement is evaluated through the lens of your mission and long-term program success.',
    },
    {
      title: 'Absolute Integrity',
      description: 'Honest timelines, transparent processes, and no surprises — always.',
    },
    {
      title: 'Deep Domain Expertise',
      description: 'Our recruiters have technical backgrounds — we speak the language of the roles we fill.',
    },
  ],
  certifications: [
    'SAM.gov Registered — DUNS Available',
    'CAGE Code: Pending',
    'NAICS Codes: 541512, 541511, 541519, 541330, 561320',
    'Small Business — Woman-Owned (WOSB)',
    'Virginia SWaM Certified',
  ],
};
