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
          <div className="section-kicker">
            <span className="section-index">02</span>
            <span>Open-Source Contributions</span>
          </div>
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
              <span>$ gh pr list --repo {openSourceSummary.repoName} --author Virat2218 --state open</span>
            </div>
            <p className="oss-counter-headline">
              <span>{openSourceSummary.openPRs} Pull Requests</span> |{' '}
              <span>{openSourceSummary.openPRs} OPEN</span>
            </p>
            <p className="oss-banner-desc">
              All 10 active submissions (<code>R48-T041</code>–<code>R48-T050</code>, PRs{' '}
              <code>#112</code>–<code>#121</code>) in{' '}
              <a
                href={openSourceSummary.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-accent-link"
              >
                {openSourceSummary.repoName}
              </a>
              . Each entry details the verified files changed and the technical rationale behind the
              work.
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

            <div className="oss-banner-actions">
              <a
                href={openSourceSummary.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <GitHubIcon size={17} />
                <span>Repository: {openSourceSummary.repoName}</span>
                <ExternalLinkIcon size={14} />
              </a>
              <a
                href={openSourceSummary.authorPullsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <span>All PRs by @Virat2218</span>
                <ExternalLinkIcon size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* All 10 Active OPEN Pull Requests with Structured 3-Part Breakdown */}
        <div className="pr-grid">
          {openSourceContributions.map((pr) => (
            <article key={pr.taskId} className="pr-card">
              <div className="pr-card-top">
                <div className="pr-ids">
                  <span className="pr-task-id">{pr.taskId}</span>
                  <span className="pr-number">PR #{pr.prNumber}</span>
                  <span className="pr-type-chip">{pr.prType}</span>
                </div>
                <span className="pr-status-pill pr-status-open">
                  <GitPullRequestIcon size={13} />
                  <span>{pr.status}</span>
                </span>
              </div>

              <div className="pr-heading-group">
                <h3 className="pr-title">{pr.title}</h3>
                <p className="pr-subtitle">{pr.subtitle}</p>
              </div>

              <dl className="pr-details-list">
                <div className="pr-detail-block">
                  <dt className="pr-detail-label">Changes Made</dt>
                  <dd className="pr-detail-text">{pr.changesMade}</dd>
                </div>
                <div className="pr-detail-block">
                  <dt className="pr-detail-label">Technical Rationale</dt>
                  <dd className="pr-detail-text">{pr.technicalRationale}</dd>
                </div>
              </dl>

              <div className="pr-card-footer">
                <span className="pr-repo-ref">{openSourceSummary.repoName}</span>
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pr-link"
                  aria-label={`Inspect ${pr.taskId} pull request #${pr.prNumber} (${pr.title}) on GitHub`}
                >
                  <span>Inspect PR #{pr.prNumber}</span>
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
