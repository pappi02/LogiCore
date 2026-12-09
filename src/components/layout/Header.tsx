import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '../atoms/Button';
import logoMark from '../../assets/logos/logicore-mark.png';
import styles from './Header.module.css';

const navItems = [
  { label: 'UniStay', path: '/unistay' },
  { label: 'Services', path: '/services' },
  { label: 'Work', path: '/portfolio' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on every navigation, including hash-only links like /unistay#pilot.
  const [lastKey, setLastKey] = useState(location.key);
  if (lastKey !== location.key) {
    setLastKey(location.key);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={`${styles.header} ${solid ? styles.solid : ''} ${open ? styles.opened : ''}`}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.brand} aria-label="LogiCore Technologies home">
          <img src={logoMark} alt="" className={styles.mark} width={26} height={26} />
          <span className={styles.wordmark}>
            LogiCore <span>Technologies</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
              {item.label}
              {item.path === '/unistay' && <span className={styles.badge}>New</span>}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button href="/unistay#pilot" size="sm" variant={solid ? 'primary' : 'light'} iconRight={<ArrowRight />}>
            Book a demo
          </Button>
        </div>

        <button
          className={styles.toggle}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}>
        <nav className={`container ${styles.drawerNav}`} aria-label="Mobile">
          <NavLink to="/" end className={({ isActive }) => `${styles.drawerLink} ${isActive ? styles.active : ''}`}>
            Home
          </NavLink>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `${styles.drawerLink} ${isActive ? styles.active : ''}`}
            >
              {item.label}
              <ArrowRight size={16} />
            </NavLink>
          ))}
          <div className={styles.drawerCta}>
            <Button href="/unistay#pilot" size="lg" fullWidth iconRight={<ArrowRight />}>
              Book a UniStay demo
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
};
