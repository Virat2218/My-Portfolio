import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">
            <span>&gt;_</span> {personalInfo.name} · {personalInfo.shortRole}
          </p>
          <p className="footer-sub">
            {personalInfo.university} — &ldquo;{personalInfo.tagline}&rdquo;
          </p>
        </div>

        <div className="footer-socials" aria-label="Social links">
          <a
            href={`mailto:${personalInfo.email}`}
            className="footer-icon-link"
            aria-label="Send email to Alok Singh"
          >
            <MailIcon size={18} />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="Alok Singh GitHub"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="Alok Singh LinkedIn"
          >
            <LinkedInIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
