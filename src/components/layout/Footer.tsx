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
            <h2 className={styles.ctaTitle}>Run a hostel, or need a system built?</h2>
            <p className={styles.ctaText}>Book a UniStay demo or tell us about your project. We reply on WhatsApp.</p>
          </div>
          <div className={styles.ctaActions}>
            <Button href="/unistay#pilot" variant="light" size="md" iconRight={<ArrowRight />}>
              Book a demo
            </Button>
            <Button href={whatsappLink(GENERAL_MESSAGE)} variant="outlineLight" size="md" icon={<WhatsAppIcon />}>
              WhatsApp
            </Button>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.brand}>
              <img src={logoMark} alt="" width={24} height={24} />
              <span>LogiCore Technologies</span>
            </Link>
            <p className={styles.about}>Business software for Kenya, with M-Pesa, SMS and WhatsApp built in.</p>
            <span className={styles.status}>
              <i aria-hidden="true" /> Taking pilot hostels for January
            </span>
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
            <h3 className={styles.colTitle}>Contact</h3>
            <ul className={styles.list}>
              <li>
                <a href={`mailto:${CONTACT.email}`} className={styles.link}>
                  <Mail size={14} /> {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className={styles.link}>
                  <Phone size={14} /> {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <span className={styles.link}>
                  <MapPin size={14} /> {CONTACT.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} LogiCore Technologies</p>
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
                      <ArrowUpRight size={10} />
                    </a>
                    {i < arr.length - 1 ? ', ' : '.'}
                  </React.Fragment>
                ))}
              </div>
            </details>
          </div>
        </div>
      </div>
      <div className={styles.wordmark} aria-hidden="true">
        LogiCore
      </div>
    </footer>
  );
};
