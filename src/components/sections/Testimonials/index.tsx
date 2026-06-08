'use client';

/**
 * Testimonials — ProveIT Catalysts Homepage
 *
 * Horizontally scrolling testimonial cards on mobile, 2-column grid on desktop.
 * Each card has the quote, author, title, and company.
 * Featured testimonial is displayed prominently at top.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '@/config/content';
import SectionHeader from '@/components/ui/SectionHeader';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import styles from './Testimonials.module.scss';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { staggerContainer, fadeInUp, viewport } = useScrollAnimation();

  const prev = () => setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActiveIndex((i) => (i + 1) % testimonials.length);

  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className={styles.bgDecor} aria-hidden="true" />

      <div className={styles.inner}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              eyebrow="What Our Clients Say"
              heading="Trusted by Technology Leaders"
              subtext="Don't take our word for it — hear from the clients and candidates who have experienced the ProveIT Catalysts difference."
              align="center"
              light={false}
            />
          </motion.div>
        </motion.div>

        {/* Featured quote — large display */}
        <motion.div
          className={styles.featured}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewport}
          transition={{ duration: 0.6 }}
          key={activeIndex}
        >
          <Quote size={48} className={styles.quoteIcon} aria-hidden="true" />
          <blockquote className={styles.featuredQuote}>
            <p className={styles.featuredText}>
              &ldquo;{testimonials[activeIndex].quote}&rdquo;
            </p>
            <footer className={styles.featuredAuthor}>
              <div className={styles.authorAvatar} aria-hidden="true">
                {testimonials[activeIndex].author.charAt(0)}
              </div>
              <div>
                <cite className={styles.authorName}>{testimonials[activeIndex].author}</cite>
                <p className={styles.authorTitle}>
                  {testimonials[activeIndex].title} &bull; {testimonials[activeIndex].company}
                </p>
              </div>
            </footer>
          </blockquote>

          {/* Navigation */}
          <div className={styles.nav}>
            <button onClick={prev} className={styles.navBtn} aria-label="Previous testimonial">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <div className={styles.dots} role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ''}`}
                  onClick={() => setActiveIndex(i)}
                  role="tab"
                  aria-selected={i === activeIndex}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className={styles.navBtn} aria-label="Next testimonial">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Grid of all testimonials (desktop) */}
        <motion.div
          className={styles.grid}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {testimonials.map((t, i) => (
            <motion.article
              key={i}
              className={`${styles.card} ${i === activeIndex ? styles.cardActive : ''}`}
              variants={fadeInUp}
              onClick={() => setActiveIndex(i)}
              aria-label={`Testimonial by ${t.author}`}
            >
              <Quote size={20} className={styles.cardQuote} aria-hidden="true" />
              <p className={styles.cardText}>&ldquo;{t.quote}&rdquo;</p>
              <div className={styles.cardAuthor}>
                <div className={styles.authorAvatarSm} aria-hidden="true">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <p className={styles.cardAuthorName}>{t.author}</p>
                  <p className={styles.cardAuthorTitle}>{t.title}</p>
                  <p className={styles.cardAuthorCompany}>{t.company}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
