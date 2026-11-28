import React from 'react';
import {
  openSourceContributions,
  openSourceSummary,
} from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  ExternalLinkIcon,
  GitHubIcon,
  GitPullRequestClosedIcon,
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
            S&amp;AI C Programming Repository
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
              <span>$ gh pr list --repo {openSourceSummary.repoName} --state closed</span>
            </div>
            <p className="oss-counter-headline">
              <span>{openSourceSummary.totalPRs} Pull Requests</span> |{' '}
              <span>{openSourceSummary.closedPRs} Closed</span>
            </p>
            <p className="oss-banner-desc">
              10 unique C programming contributions (tasks R48-T041 through R48-T050) submitted to{' '}
              <strong>{openSourceSummary.repoName}</strong>. Every pull request below is closed and
              links directly to its GitHub PR page.
            </p>
          </div>

          <div className="oss-counter-box">
            <div
              className="oss-led-meter"
              aria-label="10 out of 10 closed contributions completed"
            >
              <span className="oss-led-label">
                CLOSED_CONTRIBUTIONS: {openSourceSummary.closedPRs} / {openSourceSummary.totalPRs}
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

        {/* All 10 Unique Contributions */}
        <div className="pr-grid">
          {openSourceContributions.map((pr) => (
            <article key={pr.taskId} className="pr-card">
              <div className="pr-card-top">
                <div className="pr-ids">
                  <span className="pr-task-id">{pr.taskId}</span>
                  <span className="pr-number">PR #{pr.prNumber}</span>
                </div>
                <span className="pr-status-pill">
                  <GitPullRequestClosedIcon size={13} />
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
