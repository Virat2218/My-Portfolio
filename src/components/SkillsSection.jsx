import React from 'react';
import { skillCategories } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  CodeIcon,
  CpuIcon,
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
          <span className="section-kicker">// 02 · Technical Skills</span>
          <h2 id="skills-heading" className="section-title">
            Developing Stack &amp; Core Focus Areas
          </h2>
          <p className="section-subtitle">
            Skills I am actively building as a first-year CSE (AI &amp; ML) student through coursework,
            hands-on projects, and open-source C contributions — focused on real practice rather than
            arbitrary percentage ratings.
          </p>
        </div>

        <div className="skills-grid">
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

                <ul className="skill-chip-list" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill} className="skill-chip">
                      {skill}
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
