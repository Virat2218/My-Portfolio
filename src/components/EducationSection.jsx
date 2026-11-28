import React from 'react';
import {
  educationDetails,
  openSourceAchievements,
} from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GitPullRequestClosedIcon, GraduationCapIcon } from './Icons';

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
          <span className="section-kicker">// 05 · Education &amp; Milestones</span>
          <h2 id="education-heading" className="section-title">
            Academic Foundation &amp; Open-Source Experience
          </h2>
          <p className="section-subtitle">
            Combining university coursework in Computer Science &amp; AI/ML with practical
            open-source C programming and collaborative Git workflows.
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
                <p className="edu-panel-sub">Undergraduate Program</p>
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
              <span className="standing-badge">{educationDetails.standing}</span>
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

          {/* Open-Source Contributions Panel */}
          <article className="edu-panel" aria-labelledby="oss-highlights-title">
            <div className="edu-panel-header">
              <span className="edu-icon-box" aria-hidden="true">
                <GitPullRequestClosedIcon size={21} />
              </span>
              <div>
                <h3 id="oss-highlights-title" className="edu-panel-title">
                  Open-Source Contributions
                </h3>
                <p className="edu-panel-sub">S&amp;AI C Repository &amp; GitHub Practice</p>
              </div>
            </div>

            <ul className="achievement-list">
              {openSourceAchievements.map((item) => (
                <li key={item.title} className="achievement-item">
                  <h4 className="achievement-title">{item.title}</h4>
                  <p className="achievement-detail">{item.detail}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
