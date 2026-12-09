import React from 'react';
import { Section } from '../components/layout/Section';
import { Card } from '../components/molecules/Card';
import { Icon } from '../components/atoms/Icon';
import styles from './Portfolio.module.css';

export const Portfolio: React.FC = () => {
  const caseStudies = [
    {
      title: 'The Hideaway Resort & Spa',
      client: 'Hospitality',
      summary: 'Resort website with online bookings and an admin dashboard for managing reservations.',
      outcome: 'Live',
      tags: ['Website', 'Bookings', 'Admin'],
    },
    {
      title: 'Elite Masquerade Experience',
      client: 'Events',
      summary: 'Events platform with memberships and an AI concierge for guest questions.',
      outcome: 'Live',
      tags: ['Platform', 'Memberships', 'AI'],
    },
    {
      title: 'My Sweet Kitty',
      client: 'Retail',
      summary: 'Wellness online shop with video stories.',
      outcome: 'Live',
      tags: ['E-commerce', 'Video'],
    },
    {
      title: 'UniStay',
      client: 'Student housing',
      summary: 'Our own product: hostel management for private student hostels, with semester billing, M-Pesa on the hostel paybill and SMS reminders.',
      outcome: 'Free pilot open for January',
      tags: ['SaaS', 'M-Pesa', 'SMS'],
    },
  ];

  return (
    <div className={styles.page}>
      <Section padding="xl" background="gradient">
        <div className={styles.hero}>
          <div>
            <h1 className={styles.heroTitle}>Proof in shipped products.</h1>
            <p className={styles.heroSubtitle}>
              Websites, booking systems and platforms we have designed and built for real businesses.
            </p>
          </div>
          <Card padding="lg" shadow="lg">
            <div className={styles.caseBody}>
              <Icon name="sparkles" size="xl" color="var(--color-blue)" />
              <h3>New project? Start here.</h3>
              <p>Tell us what you need. We will reply with a clear scope and quote.</p>
            </div>
          </Card>
        </div>
      </Section>

      <Section padding="xl">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Recent engagements</h2>
          <p className={styles.sectionSubtitle}>
            A selection of projects we have shipped.
          </p>
        </div>
        <div className={styles.grid}>
          {caseStudies.map((item) => (
            <Card key={item.title} padding="lg" shadow="md" hoverable>
              <div className={styles.caseBody}>
                <div className={styles.tags}>
                  <span className={styles.tag}>{item.client}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className={styles.tags}>
                  {item.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <div className={styles.outcome}>
                  <Icon name="arrow" size="sm" color="var(--color-blue)" />
                  {item.outcome}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

    </div>
  );
};
