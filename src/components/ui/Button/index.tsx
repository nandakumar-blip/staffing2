'use client';

/**
 * Button — ProveIT Catalysts
 *
 * Versatile button component supporting 5 visual variants and 3 sizes.
 * Renders as a <button> by default or as an anchor <a> when `href` is provided.
 * Includes loading state and optional left/right icon slots.
 *
 * Variants: primary | secondary | outline | ghost | link
 * Sizes:    sm | md | lg
 */

import React from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import styles from './Button.module.scss';
import type { ButtonVariant, ButtonSize } from '@/types';

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  'aria-label'?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  iconRight,
  onClick,
  type = 'button',
  className,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const cls = clsx(
    styles.button,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    fullWidth && styles.fullWidth,
    loading && styles.loading,
    className,
  );

  const content = (
    <>
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {icon && !loading && <span className={styles.iconLeft} aria-hidden="true">{icon}</span>}
      <span className={styles.label}>{children}</span>
      {iconRight && <span className={styles.iconRight} aria-hidden="true">{iconRight}</span>}
    </>
  );

  if (href && !disabled) {
    if (external) {
      return (
        <a
          href={href}
          className={cls}
          onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={cls}
      disabled={disabled || loading}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      aria-label={ariaLabel}
      aria-busy={loading}
    >
      {content}
    </button>
  );
}
