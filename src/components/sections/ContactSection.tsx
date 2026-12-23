import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolioData';
import { useReducedMotionSafe } from '../../hooks/useViewportAndMotion';
import { CrystalButton } from '../ui/CrystalButton';
import './ContactSection.css';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const reducedMotion = useReducedMotionSafe();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [gmailComposeUrl, setGmailComposeUrl] = useState<string | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: focus mailto
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your name.';
    }
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) {
      next.message = 'Please enter your message.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setGmailComposeUrl(null);
      setPopupBlocked(false);
      const firstInvalidId = nextErrors.name
        ? 'contact-name'
        : nextErrors.email
          ? 'contact-email'
          : 'contact-message';
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    const visitorName = form.name.trim();
    const visitorEmail = form.email.trim();
    const visitorMessage = form.message.trim().replace(/\r\n/g, '\n');

    const subject = `Portfolio Contact - ${visitorName}`;
    const body = [
      'Hello Lasya,',
      '',
      'You have received a new message through your portfolio website.',
      '',
      `Name: ${visitorName}`,
      `Email: ${visitorEmail}`,
      '',
      'Message:',
      visitorMessage,
      '',
      'Regards,',
      visitorName,
    ].join('\n');

    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: CONTACT_INFO.email,
      su: subject,
      body,
    });

    const url = `https://mail.google.com/mail/?${params.toString()}`;
    setGmailComposeUrl(url);

    // Open Gmail Web Compose directly in a new tab from the user interaction
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    setPopupBlocked(!opened);
  };

  return (
    <section id="contact" className="contact-section section-pad">
      <div className="contact-ambient-orb contact-ambient-orb--purple" aria-hidden="true" />
      <div className="contact-ambient-orb contact-ambient-orb--cyan" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="section-header"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="section-title">{CONTACT_INFO.heading}</h2>
          <p className="section-subtitle">{CONTACT_INFO.supportingText}</p>
        </motion.div>

        <div className="contact-grid">
          {/* Left: Crystal Contact Cards + Socials */}
          <motion.div
            className="contact-info-col"
            initial={reducedMotion ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cosmic-glass contact-card">
              <div className="contact-card-head">
                <div className="contact-icon-badge" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="contact-label">Email</span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="contact-value-link"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                className="contact-copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={CONTACT_INFO.phoneHref}
              className="cosmic-glass contact-card contact-card--interactive"
            >
              <div className="contact-card-head">
                <div className="contact-icon-badge contact-icon-badge--cyan" aria-hidden="true">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value-link">{CONTACT_INFO.phoneDisplay}</span>
                </div>
              </div>
              <span className="contact-action-chip">Call</span>
            </a>

            <div className="cosmic-glass contact-socials-card">
              <span className="contact-label">Connect on Profiles</span>
              <div className="contact-socials-row">
                <CrystalButton
                  variant="social"
                  tone="primary"
                  href={CONTACT_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="Open Lasya Majeti GitHub profile"
                >
                  <Github size={20} />
                </CrystalButton>

                <CrystalButton
                  variant="social"
                  tone="primary"
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="Open Lasya Majeti LinkedIn profile"
                >
                  <Linkedin size={20} />
                </CrystalButton>

                <CrystalButton
                  variant="social"
                  tone="secondary"
                  href={`mailto:${CONTACT_INFO.email}`}
                  ariaLabel="Send email to Lasya Majeti"
                >
                  <Mail size={20} />
                </CrystalButton>

                <CrystalButton
                  variant="social"
                  tone="secondary"
                  href={CONTACT_INFO.phoneHref}
                  ariaLabel="Call Lasya Majeti"
                >
                  <Phone size={20} />
                </CrystalButton>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Mailto Composer Form */}
          <motion.form
            className="cosmic-glass contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={reducedMotion ? false : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-form-header">
              <Sparkles size={18} className="contact-form-spark" aria-hidden="true" />
              <h3 className="contact-form-title">Compose a Direct Email</h3>
            </div>

            <div className="form-field">
              <label htmlFor="contact-name" className="form-label">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Enter your name"
                className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'error-name' : undefined}
                required
              />
              {errors.name && (
                <span id="error-name" className="form-error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email" className="form-label">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                required
              />
              {errors.email && (
                <span id="error-email" className="form-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message)
                    setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell me about your idea, opportunity, or project..."
                className={`form-input form-textarea ${
                  errors.message ? 'form-input--error' : ''
                }`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                required
              />
              {errors.message && (
                <span id="error-message" className="form-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            {gmailComposeUrl && (
              <div
                className={popupBlocked ? 'form-error' : 'form-status-success'}
                role="status"
              >
                {popupBlocked ? (
                  <>
                    Your browser blocked the new tab. Click{' '}
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'underline', fontWeight: 600 }}
                    >
                      Open Gmail Web Compose
                    </a>{' '}
                    to review and send your prefilled message.
                  </>
                ) : (
                  <>
                    Gmail Web Compose opened in a new tab with your prefilled
                    message. Review it and click Send in Gmail, or{' '}
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: 'underline', fontWeight: 600 }}
                    >
                      open Gmail Compose again
                    </a>
                    .
                  </>
                )}
              </div>
            )}

            <div className="contact-form-footer">
              <CrystalButton
                type="submit"
                variant="hero"
                tone="primary"
                ariaLabel="Send via Email — open Gmail Web Compose in a new tab with prefilled message"
              >
                <Send size={17} />
                <span>Send via Email</span>
              </CrystalButton>
              <p className="contact-form-note">
                Opens Gmail Web Compose in a new tab addressed to{' '}
                {CONTACT_INFO.email}.
              </p>
            </div>
          </motion.form>
        </div>
      </div>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container site-footer-inner">
          <div className="footer-brand">
            <span className="lm-monogram lm-monogram--sm" aria-hidden="true">
              <span className="lm-monogram-inner">LM</span>
            </span>
            <span>Lasya Majeti</span>
          </div>
          <p className="footer-tagline">
            Crafted with React, Three.js, React Three Fiber &amp; Framer Motion.
          </p>
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Lasya Majeti. All rights reserved.
          </p>
        </div>
      </footer>
    </section>
  );
};
