/**
 * Badge — ProveIT Catalysts
 *
 * Small pill-shaped label used for contract types, skill tags,
 * clearance levels, and post categories.
 */

import { clsx } from 'clsx';
import styles from './Badge.module.scss';

type BadgeColor = 'blue' | 'green' | 'amber' | 'red' | 'gray' | 'purple';

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  className?: string;
}

export default function Badge({ children, color = 'blue', className }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[color], className)}>
      {children}
    </span>
  );
}
