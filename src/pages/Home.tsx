import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  LayoutDashboard,
  MapPin,
  MessageSquareText,
  PenTool,
  Plug,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { Button } from '../components/atoms/Button';
import { PageHero } from '../components/layout/PageHero';
import { Section } from '../components/layout/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Photo } from '../components/ui/Photo';
import { ProjectCard } from '../components/ui/ProjectCard';
import { UniStayMock } from '../components/ui/UniStayMock';
import { PHOTOS, PROJECTS } from '../data/site';
import { UNISTAY_TAGLINE, unistayFeatures } from '../data/unistay';
import unistayLogo from '../assets/unistay/unistay-logo-horizontal-light.svg';
import b from '../styles/blocks.module.css';
import styles from './Home.module.css';

const services = [
  {
    icon: Code2,
    title: 'Websites and booking systems',
    text: 'Fast, search-friendly sites with bookings, admin areas and the content tools your team needs.',
  },
  {
    icon: Wallet,
    title: 'M-Pesa and payments',
    text: 'Daraja STK push, paybill and till integrations that reconcile payments to the right customer.',
  },
  {
    icon: MessageSquareText,
    title: 'SMS and WhatsApp',
    text: 'Reminders, receipts and order flows over the channels your customers already use.',
  },
  {
    icon: LayoutDashboard,
    title: 'Dashboards and internal tools',
    text: 'Replace spreadsheets with simple systems for stock, bookings, staff and reporting.',
  },
];

const process = [
  { title: 'Discover', text: 'A short call or visit to understand how the business runs today and what slows it down.' },
  { title: 'Scope and quote', text: 'A written scope with a fixed price and timeline before any work starts.' },
  { title: 'Build in the open', text: 'Working previews you can click through as we build, not a reveal at the end.' },
  { title: 'Launch and support', text: 'We deploy, train your team and stay on WhatsApp for fixes and changes.' },
];

const principles = [
  {
    icon: MapPin,
    title: 'Built in Nairobi, for Kenya',
    text: 'M-Pesa, SMS, WhatsApp and KRA reporting are where we start, not add-ons.',
  },
  {
    icon: PenTool,
    title: 'Design and code, one team',
    text: 'The people who design your system are the people who build and support it.',
  },
  {
    icon: ShieldCheck,
    title: 'Fixed scope, honest pricing',
    text: 'Clear quotes up front. Product prices are published on the site.',
  },
  {
    icon: Plug,
    title: 'You own what we build',
    text: 'Custom projects come with the source code and accounts in your name.',
  },
];

export const Home: React.FC = () => {
  return (
    <div>
      <PageHero
        size="lg"
        eyebrow={
          <Link to="/unistay" className={styles.announce}>
            <span className={styles.announceTag}>New</span>
            UniStay free pilot for the January semester
            <ArrowRight size={14} />
          </Link>
        }
        title={
          <>
            Software that runs <span className="text-gradient">Kenyan businesses.</span>
          </>
        }
        subtitle="LogiCore Technologies builds business systems with M-Pesa, SMS and WhatsApp built in. Our product, UniStay, helps private student hostels fill beds and collect rent without spreadsheets."
        actions={
          <>
            <Button href="/unistay" size="lg" iconRight={<ArrowRight />}>
              Explore UniStay
            </Button>
            <Button href="/services" size="lg" variant="outlineLight">
              Build a custom system
            </Button>
          </>
        }
        aside={
          <div className={styles.heroVisual}>
            <UniStayMock />
            <div className={styles.floatCard}>
              <span className={styles.floatIcon}>
                <Smartphone size={18} />
              </span>
              <div>
                <strong>Rent paid via M-Pesa</strong>
                <span>Matched to Room 2B · Bed 1</span>
              </div>
              <CheckCircle2 size={18} className={styles.floatCheck} />
            </div>
          </div>
        }
      >
        <ul className={styles.heroFacts}>
          <li>
            <CheckCircle2 size={16} /> M-Pesa Daraja built in
          </li>
          <li>
            <CheckCircle2 size={16} /> Based in Nairobi
          </li>
          <li>
            <CheckCircle2 size={16} /> Live client systems
          </li>
        </ul>
      </PageHero>

      {/* Client strip */}
      <div className={styles.clients}>
        <div className={`container ${styles.clientsInner}`}>
          <span className={styles.clientsLabel}>Systems we have shipped for</span>
          <ul className={styles.clientList}>
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* UniStay */}
      <Section padding="xl" id="unistay">
        <div className={b.split}>
          <div className={b.stack}>
            <span className="eyebrow">Our product</span>
            <img src={unistayLogo} alt="UniStay" className={styles.productLogo} width={176} height={48} />
            <h2>{UNISTAY_TAGLINE}</h2>
            <p className={b.lead}>
              UniStay is hostel management software for private student hostels in Kenya. Track every bed for the
              semester, collect rent on your own M-Pesa paybill and let SMS reminders do the chasing.
            </p>
            <ul className={b.checklist}>
              <li>
                <CheckCircle2 size={18} /> Rent goes straight to your own paybill or till
              </li>
              <li>
                <CheckCircle2 size={18} /> Payments matched to tenants automatically
              </li>
              <li>
                <CheckCircle2 size={18} /> From KES 2,500 a month or per semester, free during the January pilot
              </li>
            </ul>
            <div className={styles.inlineActions}>
              <Button href="/unistay" iconRight={<ArrowRight />}>
                See how UniStay works
              </Button>
              <Button href="/unistay#pricing" variant="secondary">
                View pricing
              </Button>
            </div>
          </div>
          <div className={styles.photoStack}>
            <Photo photo={PHOTOS.students} width={720} ratio="4 / 5" className={styles.photoMain} />
            <div className={styles.photoBadge}>
              <strong>Built for semester life</strong>
              <span>Intake, deposits, balances and move-outs per bed.</span>
            </div>
          </div>
        </div>

        <div className={`${b.featureGrid} ${styles.featureGrid}`}>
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

      {/* Custom systems */}
      <Section padding="xl" background="gray">
        <div className={`${b.split} ${b.splitReverse}`}>
          <div>
            <SectionHeader
              eyebrow="Custom systems"
              title="Need something built for your business?"
              subtitle="Beyond UniStay, we design and build web systems for Kenyan businesses. Every project is scoped and quoted up front."
            />
            <div className={styles.serviceList}>
              {services.map(({ icon: ServiceIcon, title, text }) => (
                <div key={title} className={styles.serviceItem}>
                  <span className={b.iconTile}>
                    <ServiceIcon size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.inlineActions}>
              <Button href="/services" variant="secondary" iconRight={<ArrowRight />}>
                All services
              </Button>
            </div>
          </div>
          <Photo photo={PHOTOS.devTeam} width={720} ratio="4 / 5" />
        </div>
      </Section>

      {/* Work */}
      <Section padding="xl">
        <SectionHeader
          eyebrow="Client work"
          title="Live systems, real businesses"
          subtitle="A few of the platforms we have designed, built and launched."
          action={
            <Link to="/portfolio" className={styles.textLink}>
              View all work <ArrowUpRight size={16} />
            </Link>
          }
        />
        <div className={b.projectGrid}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section padding="lg" background="gray">
        <SectionHeader eyebrow="How we work" title="From first call to launch" />
        <div className={b.steps}>
          {process.map((step) => (
            <div key={step.title} className={b.step}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why LogiCore */}
      <section className={styles.why}>
        <Photo photo={PHOTOS.nairobi} width={1600} ratio="auto" className={styles.whyBg} sizes="100vw" />
        <div className={`container ${styles.whyInner}`}>
          <SectionHeader
            tone="dark"
            eyebrow="Why LogiCore"
            title="A small studio that ships"
            subtitle="We are a hands-on Nairobi team. You talk to the people building your product."
          />
          <div className={styles.whyGrid}>
            {principles.map(({ icon: PrincipleIcon, title, text }) => (
              <div key={title} className={styles.whyCard}>
                <span className={`${b.iconTile} ${b.iconTileDark}`}>
                  <PrincipleIcon size={20} strokeWidth={1.75} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
