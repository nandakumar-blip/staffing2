/**
 * Footer — ProveIT Catalysts
 *
 * Full-width footer with four link columns, company info, social links,
 * copyright, and legal links. Uses the CSS variable footer colors so it
 * automatically adapts to the active theme.
 */

import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { footerNav } from '@/config/navigation';
import styles from './Footer.module.scss';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      {/* ── CTA Strip ─────────────────────────────────── */}
      <div className={styles.ctaStrip}>
        <div className={styles.ctaInner}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaHeading}>Ready to find your next IT professional?</h2>
            <p className={styles.ctaSub}>
              Tell us what you need and we'll have qualified candidates in front of you within 72 hours.
            </p>
          </div>
          <div className={styles.ctaButtons}>
            <Link href="/for-clients" className={styles.ctaBtn}>
              Request Talent
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={styles.ctaOutline}>
              Get a Quote
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main Footer Body ───────────────────────────── */}
      <div className={styles.body}>
        <div className={styles.bodyInner}>
          {/* Company info column */}
          <div className={styles.companyCol}>
            <Link href="/" className={styles.footerLogo} aria-label="ProveIT Catalysts">
              <div className={styles.logoMark}><span>P</span></div>
              <div className={styles.logoText}>
                <span className={styles.logoName}>ProveIT Catalysts</span>
                <span className={styles.logoSub}>LLC</span>
              </div>
            </Link>

            <p className={styles.tagline}>{siteConfig.tagline}</p>

            <address className={styles.address} itemScope itemType="https://schema.org/Organization">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className={styles.contactLink}
                itemProp="email"
              >
                <Mail size={15} aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className={styles.contactLink}
                itemProp="telephone"
              >
                <Phone size={15} aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
              <span className={styles.contactLink} itemProp="address">
                <MapPin size={15} aria-hidden="true" />
                <span>
                  {siteConfig.contact.address}<br />
                  {siteConfig.contact.city}, {siteConfig.contact.state} {siteConfig.contact.zip}
                </span>
              </span>
            </address>

            {/* Social links */}
            <div className={styles.social} aria-label="Social media links">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ProveIT Catalysts on LinkedIn"
                className={styles.socialLink}
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ProveIT Catalysts on Twitter / X"
                className={styles.socialLink}
              >
                <Twitter size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Services column */}
          <nav aria-label="Services">
            <h3 className={styles.colHeading}>Services</h3>
            <ul className={styles.linkList} role="list">
              {footerNav.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={styles.footerLink}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company column */}
          <nav aria-label="Company">
            <h3 className={styles.colHeading}>Company</h3>
            <ul className={styles.linkList} role="list">
              {footerNav.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={styles.footerLink}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect column */}
          <nav aria-label="Connect">
            <h3 className={styles.colHeading}>Connect</h3>
            <ul className={styles.linkList} role="list">
              {footerNav.connect.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={styles.footerLink}>{link.label}</Link>
                </li>
              ))}
            </ul>

            {/* Certifications */}
            <div className={styles.certs} aria-label="Business certifications">
              <p className={styles.certLabel}>Certifications</p>
              <span className={styles.certBadge}>SAM.gov Registered</span>
              <span className={styles.certBadge}>SWaM Certified</span>
              <span className={styles.certBadge}>Small Business</span>
            </div>
          </nav>
        </div>
      </div>

      {/* ── Footer Bottom Bar ──────────────────────────── */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className={styles.legalNav}>
            {footerNav.legal.map((link, i) => (
              <span key={link.label}>
                {i > 0 && <span className={styles.separator} aria-hidden="true">·</span>}
                <Link href={link.href} className={styles.legalLink}>{link.label}</Link>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
