'use client';

/**
 * Header — ProveIT Catalysts
 *
 * Sticky top navigation with:
 * - Company logo (left)
 * - Mega-menu navigation (center) — each item with dropdown children on desktop
 * - Theme switcher + CTA button (right)
 * - Hamburger mobile menu with full-screen slide-down panel
 *
 * Behavior:
 * - Becomes opaque/elevated after 20px scroll
 * - Mega-menu opens on hover (desktop) or click (touch fallback)
 * - Mobile menu opens with hamburger; closes on route change
 */

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';
import { mainNav } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';
import Button from '@/components/ui/Button';
import styles from './Header.module.scss';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Detect scroll position to add elevation styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleMouseEnter = (label: string) => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimerRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
        role="banner"
      >
        <div className={styles.inner}>
          {/* ── Logo ────────────────────────────────── */}
          <Link href="/" className={styles.logo} aria-label="ProveIT Catalysts — Home">
            <div className={styles.logoMark}>
              <span>P</span>
            </div>
            <div className={styles.logoText}>
              <span className={styles.logoName}>ProveIT</span>
              <span className={styles.logoSub}>Catalysts LLC</span>
            </div>
          </Link>

          {/* ── Desktop Navigation ───────────────────── */}
          <nav className={styles.nav} aria-label="Main navigation">
            <ul className={styles.navList} role="list">
              {mainNav.map((item) => (
                <li
                  key={item.label}
                  className={styles.navItem}
                  onMouseEnter={() => item.children && handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${isActive(item.href) ? styles.navLinkActive : ''}`}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    aria-haspopup={item.children ? 'true' : undefined}
                    aria-expanded={activeDropdown === item.label ? 'true' : undefined}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        size={14}
                        className={`${styles.chevron} ${activeDropdown === item.label ? styles.chevronOpen : ''}`}
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  {/* Mega-menu dropdown */}
                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div
                        className={styles.dropdown}
                        role="region"
                        aria-label={`${item.label} menu`}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        onMouseEnter={() => handleMouseEnter(item.label)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <ul role="list" className={styles.dropdownList}>
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <Link href={child.href} className={styles.dropdownLink}>
                                <span className={styles.dropdownLabel}>{child.label}</span>
                                {child.description && (
                                  <span className={styles.dropdownDesc}>{child.description}</span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Actions (right side) ─────────────────── */}
          <div className={styles.actions}>
            <ThemeSwitcher />
            <a href={`tel:${siteConfig.contact.phone}`} className={styles.phoneLink} aria-label="Call us">
              <Phone size={14} aria-hidden="true" />
              <span className={styles.phoneText}>{siteConfig.contact.phone}</span>
            </a>
            <Button href="/contact" size="sm" className={styles.ctaBtn}>
              Contact Us
            </Button>

            {/* Hamburger */}
            <button
              className={styles.hamburger}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu ───────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            className={styles.mobileMenu}
            role="dialog"
            aria-label="Navigation menu"
            aria-modal="true"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <nav aria-label="Mobile navigation">
              <ul role="list" className={styles.mobileNavList}>
                {mainNav.map((item) => (
                  <li key={item.label} className={styles.mobileNavItem}>
                    <button
                      className={styles.mobileNavToggle}
                      onClick={() =>
                        setActiveDropdown((v) => (v === item.label ? null : item.label))
                      }
                      aria-expanded={activeDropdown === item.label}
                    >
                      <Link
                        href={item.href}
                        className={`${styles.mobileNavLink} ${isActive(item.href) ? styles.mobileNavLinkActive : ''}`}
                        onClick={(e) => item.children && e.preventDefault()}
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <ChevronDown
                          size={16}
                          className={`${styles.chevron} ${activeDropdown === item.label ? styles.chevronOpen : ''}`}
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {/* Mobile sub-menu */}
                    <AnimatePresence>
                      {item.children && activeDropdown === item.label && (
                        <motion.ul
                          role="list"
                          className={styles.mobileSubList}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <Link href={child.href} className={styles.mobileSubLink}>
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.mobileCtas}>
              <Button href="/for-clients" fullWidth variant="primary">
                Request Talent
              </Button>
              <Button href="/contact" fullWidth variant="outline">
                Contact Us
              </Button>
              <a href={`tel:${siteConfig.contact.phone}`} className={styles.mobilePhone}>
                <Phone size={16} aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop overlay for mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.backdrop}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
