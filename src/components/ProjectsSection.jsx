import React from 'react';
import { projects } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  ExternalLinkIcon,
  FolderCodeIcon,
  GitHubIcon,
  GlobeIcon,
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
          <div className="section-kicker">
            <span className="section-index">03</span>
            <span>Projects</span>
          </div>
          <h2 id="projects-heading" className="section-title">
            Selected Engineering Projects
          </h2>
          <p className="section-subtitle">
            Original team and solo builds prioritized first, followed by collaborative fork
            contributions with explicit problem framing, system architecture, individual scope,
            and tech stacks.
          </p>
        </div>

        <div className="projects-grid projects-grid-detailed">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card-top">
                <span className="project-folder-icon" aria-hidden="true">
                  <FolderCodeIcon size={19} />
                </span>
                <span
                  className={`project-category${
                    project.ownershipBadge.includes('Fork') ? ' project-category-fork' : ''
                  }`}
                >
                  {project.ownershipBadge}
                </span>
              </div>

              <h3 className="project-name">{project.name}</h3>

              <dl className="project-spec-list">
                <div className="project-spec-block">
                  <dt className="project-spec-label">Problem Statement</dt>
                  <dd className="project-spec-text">{project.problemStatement}</dd>
                </div>

                <div className="project-spec-block">
                  <dt className="project-spec-label">Solution Architecture</dt>
                  <dd className="project-spec-text">{project.solutionArchitecture}</dd>
                </div>

                <div className="project-spec-block">
                  <dt className="project-spec-label">My Role &amp; Contribution</dt>
                  <dd className="project-spec-text">{project.myRole}</dd>
                </div>

                <div className="project-spec-block">
                  <dt className="project-spec-label">Tech Stack</dt>
                  <dd className="project-spec-tags-wrap">
                    <ul className="project-tags" aria-label={`${project.name} tech stack`}>
                      {project.techStack.map((tech) => (
                        <li key={tech} className="project-tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              <div className="project-actions-row">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary project-action"
                  aria-label={`View ${project.name} GitHub repository`}
                >
                  <GitHubIcon size={17} />
                  <span>GitHub Repo</span>
                  <ExternalLinkIcon size={14} />
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost project-live-btn"
                    aria-label={`Open live deployment of ${project.name}`}
                  >
                    <GlobeIcon size={16} />
                    <span>Live Demo</span>
                    <ExternalLinkIcon size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
