import React from 'react';
import { Button } from '../components/atoms/Button';
import { Icon } from '../components/atoms/Icon';
import { Card } from '../components/molecules/Card';
import { Section } from '../components/layout/Section';
import unistayLogo from '../assets/unistay/unistay-logo-horizontal-light.svg';
import { UNISTAY_PILOT_MESSAGE, UNISTAY_TAGLINE, unistayFeatures, whatsappLink } from '../data/unistay';
import styles from './Home.module.css';

export const Home: React.FC = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hello! I would like to learn more about LogiCore Technologies services.');
    window.open(`https://wa.me/254790010567?text=${message}`, '_blank');
  };

  const services = [
    {
      icon: 'code',
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies',
    },
    {
      icon: 'mobile',
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android',
    },
    {
      icon: 'cloud',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment services',
    },
    {
      icon: 'design',
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces that drive engagement',
    },
    {
      icon: 'consulting',
      title: 'Digital Consulting',
      description: 'Strategic guidance for your digital transformation journey',
    },
  ];

  const audiences = [
    {
      title: 'Individuals',
      description: 'Personal projects and portfolio websites',
      icon: '👤',
    },
    {
      title: 'SMEs',
      description: 'Booking, payment and admin systems for growing businesses',
      icon: '🏢',
    },
    {
      title: 'Hostel Owners',
      description: 'Hostel management with UniStay',
      icon: '🏠',
    },
    {
      title: 'NGOs',
      description: 'Non-profit organizations making an impact',
      icon: '🌍',
    },
  ];

  const features = [
    'Hands-on Full-Stack Engineering',
    'M-Pesa & WhatsApp Integrations',
    'Products Built for Local Workflows',
    'Responsive WhatsApp Support',
    'Real Client Work: The Hideaway Resort',
    'Clear Fixed Quotes',
  ];

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <Section padding="xl" className={styles.hero}>
        <div className={styles.heroWrapper}>
          {/* Offer Banner */}
          <div className={styles.offerBanner}>
            {/* Accent Lines */}
            <div className={styles.accentLine1}></div>
            <div className={styles.accentLine2}></div>
            <div className={styles.accentLine3}></div>
            <div className={styles.accentLine4}></div>
            <div className={styles.accentLine5}></div>
            <div className={styles.accentLine6}></div>
            
            {/* Layered Shapes */}
            <div className={styles.bannerLayer1}>
              <div className={styles.layer1Content}>
                <span className={styles.limitedOffer}>LIMITED TIME OFFER</span>
              </div>
            </div>
            <div className={styles.bannerLayer2}></div>
            <div className={styles.bannerLayer3}>
              <div className={styles.layer3Content}>
                <div className={styles.mainOffer}>60 DAYS FREE</div>
              </div>
            </div>
            <div className={styles.bannerLayer4}></div>
            
            {/* Content Overlay */}
            <div className={styles.bannerContent}>
              <div className={styles.offerSubText}>Web/App Support & Maintenance</div>
              <div className={styles.offerCTA}>FOR EVERY PROJECT</div>
            </div>
            
            {/* Circular Badge */}
            <div className={styles.circleBadge}>
              <div className={styles.badgeInner}>
                <span className={styles.badgeIcon}>✓</span>
              </div>
            </div>
          </div>

          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Software that runs Kenyan businesses
            </h1>
            <p className={styles.heroSubtext}>
              LogiCore Technologies builds and sells business systems with M-Pesa built in.
              Our flagship product, UniStay, helps private student hostels track beds,
              collect rent and send reminders without spreadsheets.
            </p>
            <div className={styles.heroActions}>
            <Button
              variant="cta"
              size="lg"
              onClick={handleWhatsAppClick}
              icon={<Icon name="whatsapp" size="sm" />}
            >
              Talk to Us on WhatsApp
            </Button>
            <Button variant="secondary" size="lg" href="/unistay">
              Meet UniStay
            </Button>
          </div>
          </div>
        </div>
        <div className={styles.heroPattern}>
          <div className={styles.patternGrid}>
            {[...Array(20)].map((_, i) => (
              <div key={i} className={styles.patternDot} />
            ))}
          </div>
        </div>
      </Section>

      {/* Product: UniStay */}
      <Section padding="xl" background="gray" id="unistay">
        <div className={styles.productWrapper}>
          <div className={styles.productIntro}>
            <span className={styles.productEyebrow}>Our product</span>
            <img src={unistayLogo} alt="UniStay" className={styles.productLogo} />
            <h2 className={styles.productTitle}>{UNISTAY_TAGLINE}</h2>
            <p className={styles.productText}>
              Hostel management for private student hostels in Kenya. Bed-level occupancy,
              semester billing, M-Pesa on your own paybill, SMS reminders and a monthly
              rental income (MRI) tax report.
            </p>
            <p className={styles.productOffer}>
              Free pilot for hostels during the January semester.
            </p>
            <div className={styles.heroActions}>
              <Button
                variant="cta"
                size="lg"
                href={whatsappLink(UNISTAY_PILOT_MESSAGE)}
                icon={<Icon name="whatsapp" size="sm" />}
              >
                Join the pilot
              </Button>
              <Button variant="primary" size="lg" href="/unistay">
                See features and pricing
              </Button>
            </div>
          </div>
          <div className={styles.productFeatures}>
            {unistayFeatures.slice(0, 4).map((feature) => (
              <Card key={feature.title} shadow="sm" padding="md">
                <div className={styles.productFeature}>
                  <Icon name={feature.icon} size="md" color="var(--color-blue)" />
                  <div>
                    <h3 className={styles.productFeatureTitle}>{feature.title}</h3>
                    <p className={styles.productFeatureText}>{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Services Snapshot */}
      <Section padding="xl">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Custom Systems</h2>
          <p className={styles.sectionSubtitle}>
            Need something UniStay does not cover? We also design and build custom systems.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} hoverable shadow="md" padding="lg">
              <div className={styles.serviceCard}>
                <div className={styles.serviceIcon}>
                  <Icon name={service.icon} size="xl" color="var(--color-blue)" />
                </div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDescription}>{service.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Who We Serve */}
      <Section padding="xl" background="gray">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Who We Serve</h2>
          <p className={styles.sectionSubtitle}>
            Small and growing organisations in Kenya
          </p>
        </div>
        <div className="grid grid-cols-4 gap-6">
          {audiences.map((audience, index) => (
            <Card key={index} bordered shadow="sm" padding="lg">
              <div className={styles.audienceCard}>
                <div className={styles.audienceIcon}>{audience.icon}</div>
                <h3 className={styles.audienceTitle}>{audience.title}</h3>
                <p className={styles.audienceDescription}>{audience.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Why LogiCore */}
      <Section padding="xl">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Why LogiCore Technologies</h2>
          <p className={styles.sectionSubtitle}>
            A small, hands-on team that builds for the Kenyan market
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <div key={index} className={styles.featureItem}>
              <Icon name="check" size="md" color="var(--color-blue)" />
              <span className={styles.featureText}>{feature}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section padding="xl" background="navy">
        <div className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>Run a student hostel?</h2>
          <p className={styles.ctaText}>
            Book a short UniStay demo and join the free January pilot. Building something else?
            Tell us what you need and we will reply with a clear scope and quote.
          </p>
          <Button
            variant="cta"
            size="lg"
            onClick={handleWhatsAppClick}
            icon={<Icon name="whatsapp" size="sm" />}
          >
            Talk to Us on WhatsApp
          </Button>
        </div>
      </Section>
    </div>
  );
};
