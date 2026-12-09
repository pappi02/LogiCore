import React from 'react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  LayoutDashboard,
  MessageSquareText,
  Search,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { Button } from '../components/atoms/Button';
import { WhatsAppIcon } from '../components/atoms/WhatsAppIcon';
import { PageHero } from '../components/layout/PageHero';
import { Section } from '../components/layout/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Photo } from '../components/ui/Photo';
import { GENERAL_MESSAGE, PHOTOS, whatsappLink } from '../data/site';
import b from '../styles/blocks.module.css';
import styles from './Services.module.css';

const services = [
  {
    icon: Code2,
    title: 'Websites and web apps',
    text: 'Fast, mobile-first websites and web apps with bookings, accounts and an admin area your team can run.',
    points: ['Booking and enquiry flows', 'Admin dashboards', 'SEO and structured data'],
  },
  {
    icon: Wallet,
    title: 'M-Pesa integrations',
    text: 'Daraja STK push, C2B paybill and till integrations with automatic reconciliation to orders or tenants.',
    points: ['STK push checkout', 'Paybill and till confirmations', 'Payment matching and receipts'],
  },
  {
    icon: MessageSquareText,
    title: 'SMS and WhatsApp',
    text: 'Reminders, receipts and ordering over SMS and WhatsApp, the channels your customers already use.',
    points: ['Scheduled reminders', 'Order links on WhatsApp', 'Receipts and notifications'],
  },
  {
    icon: LayoutDashboard,
    title: 'Internal tools',
    text: 'Replace spreadsheets with simple systems for bookings, stock, staff, rent or members.',
    points: ['Role-based access', 'Reports and exports', 'Audit trail of changes'],
  },
  {
    icon: Bot,
    title: 'AI assistants',
    text: 'Practical AI where it helps, like a concierge that answers guest questions from your own content.',
    points: ['Answers from your own data', 'Read-only by design', 'Hand-off to a person'],
  },
  {
    icon: Smartphone,
    title: 'Support and changes',
    text: 'Hosting, monitoring, backups and small changes after launch, handled over WhatsApp.',
    points: ['Hosting and domains', 'Backups', 'Monthly or per-change support'],
  },
];

const process = [
  { title: 'Discover', text: 'A short call to understand the business, the users and what slows them down today.' },
  { title: 'Scope and quote', text: 'A written scope with a fixed price and timeline, agreed before work starts.' },
  { title: 'Design and build', text: 'Clickable previews as we go, so you see progress every week.' },
  { title: 'Launch and support', text: 'Deployment, handover and training, with support on WhatsApp after launch.' },
];

const stack = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Django', 'Node.js', 'PostgreSQL', 'Prisma', 'M-Pesa Daraja', 'Vercel', 'Render'];

export const Services: React.FC = () => (
  <div>
    <PageHero
      eyebrow={<span style={{ paddingLeft: 6 }}>Custom systems</span>}
      title="Web systems built around how your business actually runs."
      subtitle="We design and build websites, payment flows and internal tools for Kenyan businesses, with M-Pesa, SMS and WhatsApp built in from day one."
      actions={
        <>
          <Button href={whatsappLink(GENERAL_MESSAGE)} size="lg" variant="cta" icon={<WhatsAppIcon />}>
            Describe your project
          </Button>
          <Button href="/portfolio" size="lg" variant="outlineLight" iconRight={<ArrowRight />}>
            See our work
          </Button>
        </>
      }
    />

    <Section padding="xl">
      <SectionHeader
        eyebrow="What we build"
        title="Services"
        subtitle="Every project is scoped and quoted up front, and you own the code and accounts at the end."
      />
      <div className={styles.grid}>
        {services.map(({ icon: ServiceIcon, title, text, points }) => (
          <article key={title} className={styles.card}>
            <span className={b.iconTile}>
              <ServiceIcon size={20} strokeWidth={1.75} />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
            <ul className={`${b.checklist} ${styles.points}`}>
              {points.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={16} /> {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>

    <Section padding="xl" background="gray">
      <div className={`${b.split} ${b.splitMediaFirst}`}>
        <Photo photo={PHOTOS.phoneOwner} width={560} ratio="4 / 3" />
        <div>
          <SectionHeader
            eyebrow="How we work"
            title="Clear steps, no surprises"
            subtitle="You always know what is being built, what it costs and when it ships."
          />
          <div className={b.steps} style={{ '--cols': 2 } as React.CSSProperties}>
            {process.map((step) => (
              <div key={step.title} className={b.step}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>

    <Section padding="lg">
      <div className={styles.stackRow}>
        <div>
          <span className="eyebrow">
            <Search size={14} /> Tools we use
          </span>
          <h2 className={styles.stackTitle}>A modern, proven stack</h2>
        </div>
        <div className={b.chips}>
          {stack.map((tech) => (
            <span key={tech} className={`${b.chip} ${styles.stackChip}`}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Section>
  </div>
);
