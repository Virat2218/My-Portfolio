import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SendIcon,
} from './Icons';

export default function ContactSection() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(personalInfo.email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMailtoHref('');
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    const composedHref = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setErrors({});
    setMailtoHref(composedHref);
    window.location.href = composedHref;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <span className="section-index">05</span>
            <span>Contact</span>
          </div>
          <h2 id="contact-heading" className="section-title">
            Get in Touch
          </h2>
          <p className="section-subtitle">
            Open to AI/ML Engineering and Software Engineering internship opportunities, open-source
            collaboration, and technical discussions.
          </p>
        </div>

        <div className="contact-grid">
          {/* Direct Channels */}
          <div className="contact-channels">
            <div className="contact-card">
              <a
                href={`mailto:${personalInfo.email}`}
                className="contact-card-link"
                aria-label={`Email Alok Singh at ${personalInfo.email}`}
              >
                <span className="contact-icon-wrap" aria-hidden="true">
                  <MailIcon size={20} />
                </span>
                <span>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{personalInfo.email}</span>
                </span>
              </a>
              <button
                type="button"
                className="copy-email-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
              >
                {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="contact-card">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
                aria-label="Open Alok Singh GitHub profile"
              >
                <span className="contact-icon-wrap" aria-hidden="true">
                  <GitHubIcon size={20} />
                </span>
                <span>
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">github.com/Virat2218</span>
                </span>
              </a>
              <ExternalLinkIcon size={16} />
            </div>

            <div className="contact-card">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
                aria-label="Open Alok Singh LinkedIn profile"
              >
                <span className="contact-icon-wrap" aria-hidden="true">
                  <LinkedInIcon size={20} />
                </span>
                <span>
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">linkedin.com/in/aloksinngh18</span>
                </span>
              </a>
              <ExternalLinkIcon size={16} />
            </div>
          </div>

          {/* Transparent Mailto-Powered Contact Form */}
          <div className="contact-form-panel">
            <p className="form-notice">
              <strong>Mailto Compose Mode:</strong> This static portfolio has no backend mail
              server. Submitting validates your message and opens your default email client
              pre-addressed to <strong>{personalInfo.email}</strong> so you can send it directly.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-input${errors.name ? ' has-error' : ''}`}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  required
                />
                {errors.name && (
                  <p id="contact-name-error" className="field-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input${errors.email ? ' has-error' : ''}`}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  required
                />
                {errors.email && (
                  <p id="contact-email-error" className="field-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  className={`form-textarea${errors.message ? ' has-error' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  required
                />
                {errors.message && (
                  <p id="contact-message-error" className="field-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-primary">
                <SendIcon size={16} />
                <span>Send via Email Client</span>
              </button>

              {mailtoHref && (
                <div className="form-status-banner" role="status" aria-live="polite">
                  Your email client was launched with a pre-filled draft to{' '}
                  <strong>{personalInfo.email}</strong> (nothing is sent automatically by this
                  website). If your mail app did not open,{' '}
                  <a href={mailtoHref}>click here to open the draft</a> or copy the email address
                  directly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
