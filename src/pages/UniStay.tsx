import React from 'react';
import { Section } from '../components/layout/Section';
import { Card } from '../components/molecules/Card';
import { Button } from '../components/atoms/Button';
import { Icon } from '../components/atoms/Icon';
import unistayLogo from '../assets/unistay/unistay-logo-horizontal-light.svg';
import {
  UNISTAY_PILOT_MESSAGE,
  UNISTAY_SETUP_FEE,
  UNISTAY_TAGLINE,
  unistayFeatures,
  unistayPlans,
  whatsappLink,
} from '../data/unistay';
import styles from './UniStay.module.css';

export const UniStay: React.FC = () => {
  const pilotLink = whatsappLink(UNISTAY_PILOT_MESSAGE);

  const steps = [
    {
      step: '01',
      title: 'Short call or visit',
      text: 'We look at how you run the hostel today: rooms, rent cycle, paybill, and who handles collections.',
    },
    {
      step: '02',
      title: 'We set it up for you',
      text: 'We load your rooms, beds and current tenants, and connect M-Pesa to your own paybill or till.',
    },
    {
      step: '03',
      title: 'Run the semester',
      text: 'Tenants pay as usual, balances update themselves, and reminders go out by SMS on schedule.',
    },
  ];

  const faqs = [
    {
      q: 'Does the money pass through LogiCore?',
      a: 'No. Rent goes straight to your own paybill or till number. UniStay only reads the payment confirmations to match them to tenants.',
    },
    {
      q: 'What does the free pilot include?',
      a: 'Full setup and use of UniStay for the January semester at no cost. If it does not save you time, you walk away and keep your data.',
    },
    {
      q: 'Do my tenants need to install an app?',
      a: 'No. Tenants pay by M-Pesa and get SMS reminders and receipts. Only you and the staff you choose log in.',
    },
  ];

  return (
    <div className={styles.page}>
      <Section padding="xl" background="gradient">
        <div className={styles.hero}>
          <div>
            <span className={styles.pill}>A LogiCore product</span>
            <h1 className={styles.heroTitle}>UniStay: hostel management for Kenyan student hostels.</h1>
            <p className={styles.heroSubtitle}>
              {UNISTAY_TAGLINE} Track beds and tenants, collect rent through M-Pesa on your own paybill,
              and let SMS reminders do the chasing.
            </p>
            <div className={styles.heroActions}>
              <Button variant="cta" size="lg" href={pilotLink} icon={<Icon name="whatsapp" size="sm" />}>
                Join the free January pilot
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className={styles.onDark}
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See pricing
              </Button>
            </div>
          </div>
          <Card padding="lg" shadow="lg">
            <div className={styles.heroCard}>
              <img src={unistayLogo} alt="UniStay" className={styles.productLogo} />
              <ul className={styles.checkList}>
                <li><Icon name="check" size="sm" color="var(--color-teal)" /> Built for private student hostels</li>
                <li><Icon name="check" size="sm" color="var(--color-teal)" /> Per-bed, per-semester billing</li>
                <li><Icon name="check" size="sm" color="var(--color-teal)" /> M-Pesa on your own paybill</li>
                <li><Icon name="check" size="sm" color="var(--color-teal)" /> Free during the January semester pilot</li>
              </ul>
            </div>
          </Card>
        </div>
      </Section>

      <Section padding="xl">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Everything a hostel owner chases, in one place</h2>
          <p className={styles.sectionSubtitle}>
            No more cross-checking M-Pesa messages against a notebook or a spreadsheet.
          </p>
        </div>
        <div className={styles.featuresGrid}>
          {unistayFeatures.map((feature) => (
            <Card key={feature.title} padding="lg" shadow="md" hoverable>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  <Icon name={feature.icon} size="lg" color="var(--color-blue)" />
                </div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureText}>{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section padding="xl" background="gray">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>How getting started works</h2>
          <p className={styles.sectionSubtitle}>We do the setup. You keep running your hostel.</p>
        </div>
        <div className={styles.steps}>
          {steps.map((item) => (
            <Card key={item.step} padding="lg" shadow="sm" bordered>
              <div className={styles.stepCard}>
                <span className={styles.stepNumber}>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section padding="xl" id="pricing">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Simple pricing by hostel size</h2>
          <p className={styles.sectionSubtitle}>
            Free for pilot hostels during the January semester. After that:
          </p>
        </div>
        <div className={styles.pricingGrid}>
          {unistayPlans.map((plan) => (
            <Card key={plan.name} padding="lg" shadow="md" bordered>
              <div className={styles.planCard}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planBeds}>{plan.beds}</p>
                <p className={styles.planPrice}>
                  {plan.price} <span>{plan.period}</span>
                </p>
              </div>
            </Card>
          ))}
        </div>
        <p className={styles.pricingNote}>{UNISTAY_SETUP_FEE} Waived for pilot hostels.</p>
      </Section>

      <Section padding="xl" background="gray">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Questions owners ask</h2>
        </div>
        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <Card key={faq.q} padding="lg" shadow="sm">
              <h3 className={styles.faqQuestion}>{faq.q}</h3>
              <p className={styles.faqAnswer}>{faq.a}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section padding="xl" background="navy">
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Want UniStay for the January intake?</h2>
          <p className={styles.ctaText}>
            We are taking a small number of pilot hostels. Message us on WhatsApp or call
            {' '}<a href="tel:+254790010567">+254 790 010567</a> to book a demo.
          </p>
          <Button variant="cta" size="lg" href={pilotLink} icon={<Icon name="whatsapp" size="sm" />}>
            Book a demo on WhatsApp
          </Button>
        </div>
      </Section>
    </div>
  );
};
