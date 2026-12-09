import React, { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Section } from '../components/layout/Section';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/atoms/Button';
import { WhatsAppIcon } from '../components/atoms/WhatsAppIcon';
import { CONTACT, GENERAL_MESSAGE, whatsappLink } from '../data/site';
import { UNISTAY_PILOT_MESSAGE } from '../data/unistay';
import styles from './Contact.module.css';

const COMPANY_EMAIL = CONTACT.email;
const TOPICS = ['UniStay demo or pilot', 'Custom system or website', 'Support for an existing project', 'Something else'];
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_AUTOREPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
// Public logo URL for email clients (cannot use local file paths)
const LOGO_URL = 'https://raw.githubusercontent.com/pappi02/LogiCore/main/src/assets/logos/LogiCore_Technologies_logo-no%20bg.png';

type SubmissionPreview = {
  name: string;
  email: string;
};

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [lastSubmission, setLastSubmission] = useState<SubmissionPreview | null>(null);

  useEffect(() => {
    if (!showSuccessModal) return;
    const timeout = window.setTimeout(() => setShowSuccessModal(false), 10000);
    return () => window.clearTimeout(timeout);
  }, [showSuccessModal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = `New inquiry from ${formData.name || 'LogiCore visitor'}`;
    const timestamp = new Date().toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    });
    
    const templateParams = {
      from_name: formData.name,
      reply_to: formData.email,
      message: `[${formData.topic}]\n\n${formData.message}`,
      to_email: COMPANY_EMAIL,
      subject,
      timestamp,
    };

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY);

      // Fire auto-reply to the user via a dedicated template (custom code method)
      if (EMAILJS_AUTOREPLY_TEMPLATE_ID) {
        const autoReplyParams = {
          to_name: formData.name,
          to_email: formData.email,
          reply_to: formData.email,
          user_email: formData.email,
          from_name: 'LogiCore Technologies',
          subject: 'Thanks for contacting LogiCore — we got your message',
          message: formData.message,
          logo_url: LOGO_URL,
        };
        // Do not block UI on auto-reply; run and swallow errors
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, autoReplyParams, EMAILJS_PUBLIC_KEY)
          .catch((err) => console.warn('Auto-reply failed', err));
      }

      const submissionPreview: SubmissionPreview = {
        name: formData.name,
        email: formData.email,
      };

      setLastSubmission(submissionPreview);
      setShowSuccessModal(true);
      setFormData({ name: '', email: '', topic: TOPICS[0], message: '' });
    } catch (error) {
      console.error('Email send failed', error);
      alert('We could not send your message. Please try again in a moment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
  };

  const channels = [
    {
      icon: <WhatsAppIcon size={16} />,
      title: 'WhatsApp',
      text: 'Fastest reply. Send a message any time.',
      href: whatsappLink(GENERAL_MESSAGE),
      label: 'Open chat',
      tone: styles.whatsapp,
    },
    {
      icon: <Phone size={16} />,
      title: 'Phone',
      text: CONTACT.phoneDisplay,
      href: CONTACT.phoneHref,
      label: 'Call us',
      tone: '',
    },
    {
      icon: <Mail size={16} />,
      title: 'Email',
      text: COMPANY_EMAIL,
      href: `mailto:${COMPANY_EMAIL}`,
      label: 'Send email',
      tone: '',
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow={<span style={{ paddingLeft: 6 }}>Contact</span>}
        title="Let's talk about your hostel or your next system."
        subtitle="Tell us what you need. We reply within one working day, usually much sooner on WhatsApp."
      />

      <Section padding="xl">
        <div className={styles.layout}>
          <aside className={styles.aside}>
            <div className={styles.channels}>
              {channels.map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  className={`${styles.channel} ${c.tone}`}
                  {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className={styles.channelIcon}>{c.icon}</span>
                  <span className={styles.channelBody}>
                    <strong>{c.title}</strong>
                    <span>{c.text}</span>
                  </span>
                  <ArrowUpRight size={16} className={styles.channelArrow} aria-label={c.label} />
                </a>
              ))}
            </div>

            <div className={styles.meta}>
              <p>
                <MapPin size={16} /> {CONTACT.location}
              </p>
              <p>
                <Clock size={16} /> Replies within one working day
              </p>
            </div>

            <div className={styles.pilotBox}>
              <strong>Running a student hostel?</strong>
              <p>Ask for a UniStay demo and join the free January pilot.</p>
              <Button href={whatsappLink(UNISTAY_PILOT_MESSAGE)} variant="cta" size="sm" icon={<WhatsAppIcon />}>
                Request a demo
              </Button>
            </div>
          </aside>

          <form onSubmit={handleSubmit} className={styles.form}>
            <h2 className={styles.formTitle}>Send us a message</h2>
            <div className={styles.row}>
              <label className={styles.field}>
                <span>Name</span>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                />
              </label>
              <label className={styles.field}>
                <span>Email</span>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <fieldset className={styles.topics}>
              <legend>What is it about?</legend>
              <div className={styles.topicList}>
                {TOPICS.map((topic) => (
                  <label key={topic} className={`${styles.topic} ${formData.topic === topic ? styles.topicActive : ''}`}>
                    <input
                      type="radio"
                      name="topic"
                      value={topic}
                      checked={formData.topic === topic}
                      onChange={() => setFormData({ ...formData, topic })}
                    />
                    {topic}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className={styles.field}>
              <span>Message</span>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={6}
                placeholder="For a hostel: name, location and number of beds. For a project: what you want built."
              />
            </label>
            <Button type="submit" size="lg" loading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send message'}
            </Button>
          </form>
        </div>
      </Section>

      {showSuccessModal && lastSubmission && (
        <div
          className={styles.modalOverlay}
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="success-title"
          aria-describedby="success-description"
          onClick={handleModalClose}
        >
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <span className={styles.modalIcon}>
              <CheckCircle2 size={28} />
            </span>
            <h3 id="success-title">Message sent</h3>
            <p id="success-description">
              {lastSubmission.name ? `Thanks, ${lastSubmission.name}.` : 'Thank you.'} We will reply to{' '}
              <strong>{lastSubmission.email || COMPANY_EMAIL}</strong> within one working day.
            </p>
            <Button size="md" onClick={handleModalClose}>
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
