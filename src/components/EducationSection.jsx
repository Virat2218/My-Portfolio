import React from 'react';
import {
  educationDetails,
  verifiedAchievements,
} from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  ExternalLinkIcon,
  GitPullRequestIcon,
  GraduationCapIcon,
} from './Icons';

export default function EducationSection() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="education"
      ref={sectionRef}
      className={`section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="education-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <span className="section-index">04</span>
            <span>Credentials</span>
          </div>
          <h2 id="education-heading" className="section-title">
            Education &amp; Achievements
          </h2>
          <p className="section-subtitle">
            Undergraduate Computer Science (AI &amp; ML) curriculum paired with dated,
            publicly verifiable open-source and hackathon milestones.
          </p>
        </div>

        <div className="edu-grid">
          {/* Education Panel */}
          <article className="edu-panel" aria-labelledby="edu-card-title">
            <div className="edu-panel-header">
              <span className="edu-icon-box" aria-hidden="true">
                <GraduationCapIcon size={22} />
              </span>
              <div>
                <h3 id="edu-card-title" className="edu-panel-title">
                  Education
                </h3>
                <p className="edu-panel-sub">Undergraduate Degree · Class of {educationDetails.expectedGraduation}</p>
              </div>
            </div>

            <div className="degree-box">
              <h4 className="degree-name">{educationDetails.degree}</h4>
              <p className="degree-institution">
                {educationDetails.institution}
                <br />
                University Partner: {educationDetails.universityPartner}
                <br />
                {educationDetails.location}
              </p>
              <div className="edu-badge-row">
                <span className="standing-badge">{educationDetails.standing}</span>
                <span className="standing-badge">
                  Expected Graduation: {educationDetails.expectedGraduation}
                </span>
              </div>
            </div>

            <ul className="focus-list" aria-label="Core academic focus areas">
              {educationDetails.focusAreas.map((area) => (
                <li key={area} className="focus-item">
                  <span className="focus-bullet" aria-hidden="true">
                    &gt;
                  </span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Verified Achievements & Milestones Panel */}
          <article className="edu-panel" aria-labelledby="achievements-panel-title">
            <div className="edu-panel-header">
              <span className="edu-icon-box" aria-hidden="true">
                <GitPullRequestIcon size={21} />
              </span>
              <div>
                <h3 id="achievements-panel-title" className="edu-panel-title">
                  Achievements &amp; Milestones
                </h3>
                <p className="edu-panel-sub">Dated · Public Verification Links</p>
              </div>
            </div>

            <ul className="achievement-list">
              {verifiedAchievements.map((item) => (
                <li key={item.title} className="achievement-item">
                  <div className="achievement-top">
                    <h4 className="achievement-title">{item.title}</h4>
                    <span className="achievement-date">{item.date}</span>
                  </div>
                  <p className="achievement-detail">{item.detail}</p>
                  <a
                    href={item.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="achievement-proof-link"
                    aria-label={`${item.proofLabel} for ${item.title} (opens in new tab)`}
                  >
                    <span>{item.proofLabel}</span>
                    <ExternalLinkIcon size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
