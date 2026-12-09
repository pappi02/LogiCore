import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '../atoms/Button';
import { WhatsAppIcon } from '../atoms/WhatsAppIcon';
import { CONTACT, GENERAL_MESSAGE, PHOTOS, whatsappLink } from '../../data/site';
import logoMark from '../../assets/logos/logicore-mark.png';
import styles from './Footer.module.css';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'UniStay overview', to: '/unistay' },
      { label: 'Features', to: '/unistay#features' },
      { label: 'Pricing', to: '/unistay#pricing' },
      { label: 'Free January pilot', to: '/unistay#pilot' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Custom systems', to: '/services' },
      { label: 'Client work', to: '/portfolio' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.cta}>
          <div>
            <h2 className={styles.ctaTitle}>Have a hostel, or a system in mind?</h2>
            <p className={styles.ctaText}>
              Book a UniStay demo or tell us what you need. We reply on WhatsApp with next steps.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Button href="/unistay#pilot" variant="light" size="lg" iconRight={<ArrowRight />}>
              Book a demo
            </Button>
            <Button href={whatsappLink(GENERAL_MESSAGE)} variant="outlineLight" size="lg" icon={<WhatsAppIcon />}>
              WhatsApp us
            </Button>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.brand}>
              <img src={logoMark} alt="" width={36} height={36} />
              <span>LogiCore Technologies</span>
            </Link>
            <p className={styles.about}>
              A Nairobi software studio building business systems for Kenya, with M-Pesa, SMS and WhatsApp built in.
              Makers of UniStay.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className={styles.colTitle}>{col.title}</h3>
              <ul className={styles.list}>
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className={styles.colTitle}>Get in touch</h3>
            <ul className={styles.list}>
              <li>
                <a href={`mailto:${CONTACT.email}`} className={styles.contact}>
                  <Mail size={16} /> {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className={styles.contact}>
                  <Phone size={16} /> {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <span className={styles.contact}>
                  <MapPin size={16} /> {CONTACT.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} LogiCore Technologies. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <details className={styles.credits}>
              <summary>Photo credits</summary>
              <div className={styles.creditList}>
                Photos from Unsplash by{' '}
                {Object.values(PHOTOS).map((p, i, arr) => (
                  <React.Fragment key={p.id}>
                    <a href={p.page} target="_blank" rel="noopener noreferrer">
                      {p.credit}
                      <ArrowUpRight size={11} />
                    </a>
                    {i < arr.length - 1 ? ', ' : '.'}
                  </React.Fragment>
                ))}
              </div>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
};
