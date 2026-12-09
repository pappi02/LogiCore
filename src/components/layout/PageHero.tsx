import React from 'react';
import styles from './PageHero.module.css';

interface PageHeroProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
  size?: 'md' | 'lg';
}

/** Dark hero used at the top of every page. Leaves room for the fixed header. */
export const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, subtitle, actions, aside, children, size = 'md' }) => (
  <section className={`${styles.hero} ${styles[size]}`}>
    <div className={styles.grid} aria-hidden="true" />
    <div className={`container ${styles.inner} ${aside ? styles.withAside : ''}`}>
      <div className={styles.copy}>
        {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
        {children}
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </div>
  </section>
);
