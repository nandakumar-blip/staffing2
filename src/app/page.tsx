/**
 * Homepage — ProveIT Catalysts
 *
 * Assembles all homepage sections in order:
 * Hero → Stats → Services → Partners → Contracts → Testimonials → Insights → CTA
 *
 * This is a Server Component — all section data comes from the content config.
 * Client-only interactivity (animations, counters, etc.) lives inside each section.
 */

import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import ServicesOverview from '@/components/sections/ServicesOverview';
import Partners from '@/components/sections/Partners';
import ContractsShowcase from '@/components/sections/ContractsShowcase';
import Testimonials from '@/components/sections/Testimonials';
import InsightsTeaser from '@/components/sections/InsightsTeaser';
import CTABanner from '@/components/sections/CTABanner';

export const metadata: Metadata = {
  title: 'ProveIT Catalysts LLC — Premier IT Staffing & Consulting',
  description:
    'ProveIT Catalysts LLC delivers elite IT talent for government and commercial clients. Cleared staffing, DevOps, Cloud, Cybersecurity, and IT consulting services.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesOverview />
      <Partners />
      <ContractsShowcase />
      <Testimonials />
      <InsightsTeaser />
      <CTABanner />
    </>
  );
}
