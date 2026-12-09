import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/atoms/Button';
import { WhatsAppIcon } from '../components/atoms/WhatsAppIcon';
import { PageHero } from '../components/layout/PageHero';
import { Section } from '../components/layout/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProjectCard } from '../components/ui/ProjectCard';
import { UniStayMock } from '../components/ui/UniStayMock';
import { GENERAL_MESSAGE, PROJECTS, whatsappLink } from '../data/site';
import b from '../styles/blocks.module.css';
import styles from './Portfolio.module.css';

export const Portfolio: React.FC = () => (
  <div>
    <PageHero
      eyebrow={<span style={{ paddingLeft: 6 }}>Our work</span>}
      title="Shipped products for real businesses."
      subtitle="Websites, booking systems and platforms we have designed, built and launched. Every project below is live; visit them yourself."
      actions={
        <Button href={whatsappLink(GENERAL_MESSAGE)} size="lg" variant="cta" icon={<WhatsAppIcon />}>
          Start a project
        </Button>
      }
    />

    <Section padding="xl">
      <SectionHeader eyebrow="Client projects" title="Client work" />
      <div className={b.projectGrid}>
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} detailed />
        ))}
      </div>
    </Section>

    <Section padding="xl" background="gray">
      <div className={b.split}>
        <div>
          <SectionHeader
            eyebrow="Our own product"
            title="UniStay"
            subtitle="Hostel management for private student hostels in Kenya, with semester billing, M-Pesa on the hostel's own paybill and SMS reminders. Free pilot open for the January semester."
          />
          <div className={b.chips}>
            {['SaaS', 'M-Pesa Daraja', 'SMS', 'Django'].map((tag) => (
              <span key={tag} className={b.chip}>
                {tag}
              </span>
            ))}
          </div>
          <div className={styles.actions}>
            <Button href="/unistay" iconRight={<ArrowRight />}>
              Explore UniStay
            </Button>
          </div>
        </div>
        <UniStayMock />
      </div>
    </Section>
  </div>
);
