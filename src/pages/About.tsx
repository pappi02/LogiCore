import React from 'react';
import { ArrowRight, Eye, HeartHandshake, MapPin, Target } from 'lucide-react';
import { Button } from '../components/atoms/Button';
import { WhatsAppIcon } from '../components/atoms/WhatsAppIcon';
import { PageHero } from '../components/layout/PageHero';
import { Section } from '../components/layout/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Photo } from '../components/ui/Photo';
import { CONTACT, GENERAL_MESSAGE, PHOTOS, PROJECTS, whatsappLink } from '../data/site';
import b from '../styles/blocks.module.css';
import styles from './About.module.css';

const values = [
  {
    icon: Target,
    title: 'Built for a real job',
    text: 'We start from one problem a business has every week, like chasing rent, and build until it is gone.',
  },
  {
    icon: MapPin,
    title: 'Local by default',
    text: 'M-Pesa, SMS, WhatsApp, KRA reporting and patchy connections shape every design decision.',
  },
  {
    icon: Eye,
    title: 'Honest by default',
    text: 'Published prices, fixed quotes, and no made-up numbers on our website.',
  },
  {
    icon: HeartHandshake,
    title: 'Around after launch',
    text: 'You get direct access to the people who built your system, on WhatsApp.',
  },
];

export const About: React.FC = () => (
  <div>
    <PageHero
      eyebrow={<span style={{ paddingLeft: 6 }}>About LogiCore</span>}
      title="A Nairobi software studio building systems Kenyan businesses run on."
      subtitle="LogiCore Technologies designs, builds and sells business software for Kenya. We make UniStay, and we build custom systems for businesses that need something of their own."
    />

    <Section padding="xl">
      <div className={b.split}>
        <div className={styles.story}>
          <span className="eyebrow">Our story</span>
          <h2>From client projects to our own product</h2>
          <p className={b.lead}>
            LogiCore started by building websites and systems for local businesses: a resort booking platform, an events
            platform with memberships, and a wellness shop with WhatsApp ordering.
          </p>
          <p className={b.lead}>
            Along the way we saw the same pattern everywhere: owners running serious businesses on notebooks,
            spreadsheets and a phone full of M-Pesa messages. UniStay is our answer for one group that feels it most,
            private student hostels.
          </p>
          <div className={styles.facts}>
            <div>
              <strong>{PROJECTS.length}</strong>
              <span>Live client platforms</span>
            </div>
            <div>
              <strong>1</strong>
              <span>Product: UniStay</span>
            </div>
            <div>
              <strong>{CONTACT.location.split(',')[0]}</strong>
              <span>Where we are based</span>
            </div>
          </div>
        </div>
        <Photo photo={PHOTOS.nairobi} width={720} ratio="4 / 5" />
      </div>
    </Section>

    <Section padding="xl" background="gray">
      <SectionHeader eyebrow="What we believe" title="How we work" align="center" />
      <div className={styles.values}>
        {values.map(({ icon: ValueIcon, title, text }) => (
          <div key={title} className={styles.value}>
            <span className={b.iconTile}>
              <ValueIcon size={20} strokeWidth={1.75} />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section padding="xl">
      <div className={styles.mission}>
        <span className="eyebrow">Mission</span>
        <p className={styles.missionText}>
          To make reliable, affordable software the normal way small Kenyan businesses run, starting with student
          hostels.
        </p>
        <div className={styles.missionActions}>
          <Button href="/unistay" iconRight={<ArrowRight />}>
            Explore UniStay
          </Button>
          <Button href={whatsappLink(GENERAL_MESSAGE)} variant="secondary" icon={<WhatsAppIcon />}>
            Talk to us
          </Button>
        </div>
      </div>
    </Section>
  </div>
);
