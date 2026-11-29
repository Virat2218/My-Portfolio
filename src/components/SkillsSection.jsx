import React from 'react';
import { skillCategories } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  CodeIcon,
  CpuIcon,
  ExternalLinkIcon,
  GlobeIcon,
  ShieldIcon,
  TerminalIcon,
} from './Icons';

const categoryIconMap = {
  code: CodeIcon,
  cpu: CpuIcon,
  globe: GlobeIcon,
  terminal: TerminalIcon,
  shield: ShieldIcon,
};

export default function SkillsSection() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <span className="section-index">01</span>
            <span>Technical Skills</span>
          </div>
          <h2 id="skills-heading" className="section-title">
            Core Technologies &amp; Engineering Stack
          </h2>
          <p className="section-subtitle">
            Every skill below is backed by code in this portfolio. Select any chip to inspect the
            corresponding GitHub repository or S&amp;AI pull request directly.
          </p>
        </div>

        <div className="skills-grid skills-grid-two-col">
          {skillCategories.map((category) => {
            const IconComponent = categoryIconMap[category.icon] || CodeIcon;
            return (
              <article key={category.id} className="skill-card">
                <div className="skill-card-head">
                  <span className="skill-icon-box" aria-hidden="true">
                    <IconComponent size={20} />
                  </span>
                  <span className="skill-stage">{category.stage}</span>
                </div>

                <h3 className="skill-card-title">{category.title}</h3>
                <p className="skill-card-summary">{category.summary}</p>

                <ul className="skill-chip-list" aria-label={`${category.title} verified skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <a
                        href={skill.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="skill-chip skill-chip-link"
                        aria-label={`${skill.name} — verify applied work: ${skill.proofLabel} (opens in new tab)`}
                        title={skill.proofLabel}
                      >
                        <span>{skill.name}</span>
                        <ExternalLinkIcon size={12} className="skill-chip-icon" />
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
