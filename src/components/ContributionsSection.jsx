import React from 'react';
import {
  openSourceContributions,
  openSourceSummary,
} from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  ExternalLinkIcon,
  GitHubIcon,
  GitPullRequestIcon,
  TerminalIcon,
} from './Icons';

export default function ContributionsSection() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="contributions"
      ref={sectionRef}
      className={`section section-divider reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="contributions-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// 03 · Open-Source Contributions</span>
          <h2 id="contributions-heading" className="section-title">
            10 Active Open-Source Pull Requests
          </h2>
          <p className="section-subtitle">
            {openSourceSummary.summaryNote}
          </p>
        </div>

        {/* Green Terminal-Style Counter */}
        <div
          className="oss-terminal-banner"
          role="region"
          aria-label="S&AI Open-Source Contributions Summary Counter"
        >
          <div>
            <div className="oss-cmd-line">
              <TerminalIcon size={15} />
              <span>$ gh pr list --repo {openSourceSummary.repoName} --state open</span>
            </div>
            <p className="oss-counter-headline">
              <span>{openSourceSummary.openPRs} Pull Requests</span> |{' '}
              <span>{openSourceSummary.openPRs} OPEN</span>
            </p>
            <p className="oss-banner-desc">
              10 active C programming pull requests (tasks R48-T041 through R48-T050) currently open
              in <strong>{openSourceSummary.repoName}</strong>. Each card links directly to its
              GitHub pull request page.
            </p>
          </div>

          <div className="oss-counter-box">
            <div
              className="oss-led-meter"
              aria-label="10 active open pull requests"
            >
              <span className="oss-led-label">
                OPEN_PULL_REQUESTS: {openSourceSummary.openPRs} / {openSourceSummary.totalPRs}
              </span>
              <div className="oss-led-bars" aria-hidden="true">
                {openSourceContributions.map((item) => (
                  <span key={item.taskId} className="oss-led-tick" />
                ))}
              </div>
            </div>

            <a
              href={openSourceSummary.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GitHubIcon size={17} />
              <span>View {openSourceSummary.repoName}</span>
              <ExternalLinkIcon size={14} />
            </a>
          </div>
        </div>

        {/* All 10 Active OPEN Pull Requests */}
        <div className="pr-grid">
          {openSourceContributions.map((pr) => (
            <article key={pr.taskId} className="pr-card">
              <div className="pr-card-top">
                <div className="pr-ids">
                  <span className="pr-task-id">{pr.taskId}</span>
                  <span className="pr-number">PR #{pr.prNumber}</span>
                </div>
                <span className="pr-status-pill pr-status-open">
                  <GitPullRequestIcon size={13} />
                  <span>{pr.status}</span>
                </span>
              </div>

              <h3 className="pr-title">{pr.title}</h3>
              <p className="pr-description">{pr.description}</p>

              <div className="pr-card-footer">
                <div className="pr-tags" aria-label="Focus areas">
                  {pr.focusTags.map((tag) => (
                    <span key={tag} className="pr-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pr-link"
                  aria-label={`Open ${pr.title} pull request #${pr.prNumber} on GitHub`}
                >
                  <span>PR #{pr.prNumber}</span>
                  <ExternalLinkIcon size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
