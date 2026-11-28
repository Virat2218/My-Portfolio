import React from 'react';
import { projects } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  ExternalLinkIcon,
  FolderCodeIcon,
  GitHubIcon,
} from './Icons';

export default function ProjectsSection() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// 04 · Selected Projects</span>
          <h2 id="projects-heading" className="section-title">
            Practical Builds in AI, LLMs &amp; Security
          </h2>
          <p className="section-subtitle">
            Hands-on projects exploring open-source discovery, cybersecurity risk analysis,
            LLM inference, language-model internals, and version-control fundamentals.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card-top">
                <span className="project-folder-icon" aria-hidden="true">
                  <FolderCodeIcon size={19} />
                </span>
                <span className="project-category">{project.category}</span>
              </div>

              <h3 className="project-name">{project.name}</h3>
              <p className="project-desc">{project.description}</p>

              {project.note && <p className="project-note">{project.note}</p>}

              <ul className="project-tags" aria-label={`${project.name} technologies`}>
                {project.tags.map((tag) => (
                  <li key={tag} className="project-tag">
                    {tag}
                  </li>
                ))}
              </ul>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary project-action"
                aria-label={`View ${project.name} repository on GitHub`}
              >
                <GitHubIcon size={17} />
                <span>View on GitHub</span>
                <ExternalLinkIcon size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
