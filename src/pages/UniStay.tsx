import React, { useState } from 'react';
import {
  ArrowRight,
  BellRing,
  Check,
  CheckCircle2,
  ClipboardList,
  Phone,
  ReceiptText,
  Smartphone
} from 'lucide-react';
import { Button } from '../components/atoms/Button';
import { WhatsAppIcon } from '../components/atoms/WhatsAppIcon';
import { PageHero } from '../components/layout/PageHero';
import { Section } from '../components/layout/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Photo } from '../components/ui/Photo';
import { UniStayMock } from '../components/ui/UniStayMock';
import { Faq } from '../components/ui/Faq';
import { CONTACT, PHOTOS } from '../data/site';
import type { BillingCycle } from '../data/unistay';
import {
  UNISTAY_PILOT_MESSAGE,
  UNISTAY_SETUP_FEE,
  UNISTAY_TAGLINE,
  planIncludes,
  unistayFaqs,
  unistayFeatures,
  unistayPlans,
  planPrice,
  MONTHS_PER_SEMESTER,
  SEMESTER_DISCOUNT,
  whatsappLink
} from '../data/unistay';
import unistayLogo from '../assets/unistay/unistay-logo-horizontal-light.svg';
import b from '../styles/blocks.module.css';
import styles from './UniStay.module.css';

const pains = [
  'Cross-checking M-Pesa messages against a notebook to see who has paid',
  'Calling students one by one about balances every month',
  'Not knowing exactly which beds are free when a parent calls',
  'Rebuilding rental income figures by hand for KRA'
];

const flow = [
  {
    icon: Smartphone,
    title: 'Student pays your paybill',
    text: 'Tenants pay rent with M-Pesa to your own paybill or till, using their room as the account number.'
  },
  {
    icon: ReceiptText,
    title: 'UniStay matches the payment',
    text: 'The confirmation is matched to the right bed and the balance updates. The tenant gets an SMS receipt.'
  },
  {
    icon: BellRing,
    title: 'Reminders go out on time',
    text: 'Anyone with a balance gets a polite SMS before and after the due date. No phone calls needed.'
  },
  {
    icon: ClipboardList,
    title: 'Reports are ready',
    text: 'Occupancy, arrears and your monthly rental income summary are one click away.'
  }
];

const setup = [
  {
    title: 'Short call or visit',
    text: 'We look at how you run the hostel today: rooms, rent cycle, paybill and who collects.'
  },
  {
    title: 'We set it up for you',
    text: 'We load your rooms, beds and current tenants and connect M-Pesa to your paybill or till.'
  },
  {
    title: 'Run the semester',
    text: 'Tenants pay as usual, balances update themselves and reminders go out by SMS.'
  }
];

export const UniStay: React.FC = () => {
  const pilotLink = whatsappLink(UNISTAY_PILOT_MESSAGE);
  const [cycle, setCycle] = useState<BillingCycle>('month');

  return (
    <div>
      <PageHero
        size="lg"
        eyebrow={
          <span className={styles.eyebrowInner}>
            <span className={styles.dot} /> A LogiCore product · Free pilot for the January semester
          </span>
        }
        title={
          <>
            Hostel management for <span className="text-gradient">Kenyan student hostels.</span>
          </>
        }
        subtitle={`${UNISTAY_TAGLINE} UniStay tracks every bed, collects rent on your own M-Pesa paybill and sends SMS reminders, so you stop chasing balances.`}
        actions={
          <>
            <Button href={pilotLink} size="lg" variant="cta" icon={<WhatsAppIcon />}>
              Join the free pilot
            </Button>
            <Button href="/unistay#pricing" size="lg" variant="outlineLight">
              See pricing
            </Button>
          </>
        }
        aside={<UniStayMock />}
      />

      {/* Problem */}
      <Section padding="xl">
        <div className={`${b.split} ${b.splitMediaFirst}`}>
          <Photo photo={PHOTOS.dorm} width={560} ratio="4 / 3" />
          <div>
            <SectionHeader
              eyebrow="The problem"
              title="Running a hostel on notebooks and M-Pesa messages is slow"
              subtitle="Most private hostels track rent the same way. It works, until the semester starts and every student pays in the same week."
            />
            <ul className={styles.painList}>
              {pains.map((pain) => (
                <li key={pain}>
                  <span className={styles.painMark} aria-hidden="true" />
                  {pain}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Features */}
      <Section padding="xl" background="gray" id="features">
        <SectionHeader
          align="center"
          eyebrow="Features"
          title="Everything a hostel owner chases, in one place"
          subtitle="Built around beds and semesters, not generic property software."
        />
        <div className={b.featureGrid}>
          {unistayFeatures.map(({ icon: FeatureIcon, title, description }) => (
            <div key={title} className={b.featureCell}>
              <span className={b.iconTile}>
                <FeatureIcon size={20} strokeWidth={1.75} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* M-Pesa flow */}
      <Section padding="xl">
        <div className={b.split}>
          <div>
            <SectionHeader
              eyebrow="How rent collection works"
              title="Your paybill. Your money. Less admin."
              subtitle="Money never passes through LogiCore. UniStay only reads the M-Pesa confirmation to update the right tenant."
            />
            <ol className={styles.flow}>
              {flow.map(({ icon: FlowIcon, title, text }) => (
                <li key={title} className={styles.flowItem}>
                  <span className={b.iconTile}>
                    <FlowIcon size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.flowVisual}>
            <Photo photo={PHOTOS.phonePay} width={560} ratio="4 / 3" />
            <div className={styles.smsCard}>
              <span className={styles.smsFrom}>SMS · Your hostel</span>
              <p>
                We have received KES 18,000 for Room 2B, Bed 1. Your January semester balance is KES
                0. Thank you.
              </p>
              <span className={styles.smsNote}>Example receipt</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Setup */}
      <Section padding="lg" background="gray">
        <SectionHeader
          eyebrow="Getting started"
          title="We do the setup. You keep running your hostel."
        />
        <div className={b.steps} style={{ '--cols': 3 } as React.CSSProperties}>
          {setup.map((step) => (
            <div key={step.title} className={b.step}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section padding="xl" id="pricing">
        <SectionHeader
          align="center"
          eyebrow="Pricing"
          title="Simple pricing by hostel size"
          subtitle="Free for pilot hostels during the January semester. After that, pay monthly or per semester, with everything included."
        />
        <div className={styles.toggleWrap}>
          <div className={styles.toggle} role="radiogroup" aria-label="Billing period">
            {(['month', 'semester'] as BillingCycle[]).map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={cycle === c}
                className={`${styles.toggleBtn} ${cycle === c ? styles.toggleActive : ''}`}
                onClick={() => setCycle(c)}
              >
                {c === 'month' ? (
                  'Monthly'
                ) : (
                  <>
                    Per semester <span className={styles.save}>Save {SEMESTER_DISCOUNT * 100}%</span>
                  </>
                )}
              </button>
            ))}
          </div>
          {cycle === 'semester' && (
            <p className={styles.toggleNote}>
              One semester covers {MONTHS_PER_SEMESTER} months, at {SEMESTER_DISCOUNT * 100}% less than paying monthly.
            </p>
          )}
        </div>
        <div className={styles.pricing}>
          {unistayPlans.map((plan) => {
            const { price, period } = planPrice(plan, cycle);
            return (
              <div
                key={plan.name}
                className={`${styles.plan} ${plan.highlight ? styles.planHighlight : ''}`}
              >
                {plan.highlight && <span className={styles.planTag}>Most hostels</span>}
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planBeds}>{plan.beds}</p>
                <p className={styles.planPrice}>
                  {price}
                  <span>{period}</span>
                </p>
                <ul className={`${b.checklist} ${styles.planList}`}>
                  {planIncludes.map((item) => (
                    <li key={item}>
                      <Check size={16} /> {item}
                    </li>
                  ))}
                </ul>
                <Button
                  href={pilotLink}
                  variant={plan.highlight ? 'primary' : 'secondary'}
                  fullWidth
                  iconRight={<ArrowRight />}
                >
                  Join the free pilot
                </Button>
              </div>
            );
          })}
        </div>
        <p className={styles.setupNote}>
          {UNISTAY_SETUP_FEE} <strong>Waived for pilot hostels.</strong>
        </p>
      </Section>

      {/* FAQ */}
      <Section padding="xl" background="gray">
        <SectionHeader align="center" eyebrow="FAQ" title="Questions hostel owners ask" />
        <Faq items={unistayFaqs} />
      </Section>

      {/* Pilot CTA */}
      <Section padding="xl" id="pilot">
        <div className={styles.pilot}>
          <div className={styles.pilotCopy}>
            <img
              src={unistayLogo}
              alt="UniStay"
              className={styles.pilotLogo}
              width={176}
              height={48}
            />
            <h2>Want UniStay for the January intake?</h2>
            <p className={b.lead}>
              We are taking a small number of pilot hostels. Setup is free, and if it does not save
              you time you walk away and keep your data.
            </p>
            <ul className={b.checklist}>
              <li>
                <CheckCircle2 size={18} /> Short demo on a WhatsApp video call or in person
              </li>
              <li>
                <CheckCircle2 size={18} /> We load your rooms and tenants for you
              </li>
              <li>
                <CheckCircle2 size={18} /> No cost for the January semester
              </li>
            </ul>
          </div>
          <div className={styles.pilotCard}>
            <h3>Book a demo</h3>
            <p>Message us on WhatsApp with your hostel name and number of beds.</p>
            <Button href={pilotLink} variant="cta" size="lg" fullWidth icon={<WhatsAppIcon />}>
              Chat on WhatsApp
            </Button>
            <Button
              href={CONTACT.phoneHref}
              variant="secondary"
              size="lg"
              fullWidth
              icon={<Phone />}
            >
              Call {CONTACT.phoneDisplay}
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
};
