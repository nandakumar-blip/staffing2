/**
 * SectionHeader — ProveIT Catalysts
 *
 * Reusable section title block with eyebrow label, heading, and subtext.
 * Supports left-aligned and centered variants.
 * Used consistently across all major content sections.
 */

import { clsx } from 'clsx';
import styles from './SectionHeader.module.scss';

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  subtext?: string;
  align?: 'left' | 'center';
  className?: string;
  headingAs?: 'h1' | 'h2' | 'h3';
  light?: boolean; // White text variant (for dark/gradient backgrounds)
}

export default function SectionHeader({
  eyebrow,
  heading,
  subtext,
  align = 'left',
  className,
  headingAs: Tag = 'h2',
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={clsx(styles.header, styles[align], light && styles.light, className)}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <Tag className={styles.heading}>{heading}</Tag>
      {subtext && <p className={styles.subtext}>{subtext}</p>}
    </div>
  );
}
