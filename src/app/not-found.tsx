/**
 * 404 Not Found Page — ProveIT Catalysts
 */

import Link from 'next/link';
import styles from './not-found.module.scss';

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <p className={styles.code}>404</p>
        <h1 className={styles.heading}>Page Not Found</h1>
        <p className={styles.sub}>The page you're looking for doesn't exist or has been moved.</p>
        <div className={styles.ctas}>
          <Link href="/" className={styles.btnPrimary}>Go to Homepage</Link>
          <Link href="/contact" className={styles.btnSecondary}>Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
