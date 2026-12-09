import React, { useEffect, useState } from 'react';
import { WhatsAppIcon } from '../atoms/WhatsAppIcon';
import { GENERAL_MESSAGE, whatsappLink } from '../../data/site';
import styles from './WhatsAppWidget.module.css';

export const WhatsAppWidget: React.FC<{ message?: string }> = ({ message = GENERAL_MESSAGE }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.widget} ${visible ? styles.visible : ''}`}
      aria-label="Chat with LogiCore on WhatsApp"
      tabIndex={visible ? 0 : -1}
    >
      <WhatsAppIcon size={26} />
    </a>
  );
};
