import React, { useEffect, useState } from 'react';
import { openSourceSummary, personalInfo } from '../data/portfolioData';
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  TerminalIcon,
} from './Icons';

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(personalInfo.heroRoles[0]);
  const [activeTab, setActiveTab] = useState('profile');
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || isPaused) {
      setDisplayedText(personalInfo.heroRoles[roleIndex]);
      return undefined;
    }

    const fullRole = personalInfo.heroRoles[roleIndex];
    let charIndex = 0;
    let switchTimeoutId = null;

    setDisplayedText('');

    const typeIntervalId = window.setInterval(() => {
      charIndex += 1;
      setDisplayedText(fullRole.slice(0, charIndex));

      if (charIndex >= fullRole.length) {
        window.clearInterval(typeIntervalId);
        switchTimeoutId = window.setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % personalInfo.heroRoles.length);
        }, 2600);
      }
    }, 52);

    return () => {
      window.clearInterval(typeIntervalId);
      if (switchTimeoutId) window.clearTimeout(switchTimeoutId);
    };
  }, [roleIndex, isPaused]);

  return (
    <section id="about" className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <div className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            <span>B.TECH CSE (AI &amp; ML) // PUNE, INDIA</span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            ALOK <span className="hero-title-accent">SINGH</span>
          </h1>

          <p className="hero-tagline">
            &ldquo;{personalInfo.tagline}&rdquo;
          </p>

          <div
            className="hero-role-bar"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <span className="hero-role-prefix" aria-hidden="true">
              $ role:
            </span>
            <span className="hero-role-text" aria-live="off">
              {displayedText}
            </span>
            <span className="brand-cursor" aria-hidden="true" />
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRightIcon size={16} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GitHubIcon size={17} />
              <span>View GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <LinkedInIcon size={17} />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="about-card">
            <div className="about-card-label">
              <TerminalIcon size={14} />
              <span>About Me</span>
            </div>
            <div className="about-paragraphs">
              {personalInfo.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="about-meta-row">
              <span className="meta-pill">
                <strong>Program:</strong> B.Tech CSE (AI &amp; ML) · Class of {personalInfo.expectedGraduation}
              </span>
              <span className="meta-pill">
                <strong>Target:</strong> {personalInfo.careerGoal}
              </span>
              <span className="meta-pill">
                <strong>S&amp;AI OSS:</strong> {openSourceSummary.openPRs} Open PRs
              </span>
            </div>
          </div>
        </div>

        {/* Futuristic Developer Terminal & Neural Grid Visual */}
        <div className="hero-visual">
          <div className="terminal-window" aria-label="Interactive developer profile terminal">
            <div className="terminal-chrome">
              <div className="terminal-dots" aria-hidden="true">
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="terminal-dot is-live" />
              </div>
              <span className="terminal-title">alok@nst-adypu:~/dev-profile</span>
            </div>

            <div className="terminal-tabs" role="tablist" aria-label="Terminal views">
              <button
                type="button"
                role="tab"
                id="tab-profile"
                aria-selected={activeTab === 'profile'}
                aria-controls="panel-profile"
                className={`terminal-tab${activeTab === 'profile' ? ' is-active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                whoami.json
              </button>
              <button
                type="button"
                role="tab"
                id="tab-oss"
                aria-selected={activeTab === 'oss'}
                aria-controls="panel-oss"
                className={`terminal-tab${activeTab === 'oss' ? ' is-active' : ''}`}
                onClick={() => setActiveTab('oss')}
              >
                sai_oss.sh
              </button>
            </div>

            {activeTab === 'profile' ? (
              <div
                id="panel-profile"
                role="tabpanel"
                aria-labelledby="tab-profile"
                className="terminal-body"
              >
                <p className="term-cmd">
                  <span className="term-prompt">$</span>
                  cat whoami.json
                </p>
                <pre className="term-output">
                  {'{\n'}
                  {'  '}<span className="term-key">&quot;name&quot;</span>: <span className="term-val">&quot;Alok Singh&quot;</span>,{'\n'}
                  {'  '}<span className="term-key">&quot;status&quot;</span>: <span className="term-val">&quot;First-Year B.Tech Student&quot;</span>,{'\n'}
                  {'  '}<span className="term-key">&quot;major&quot;</span>: <span className="term-val">&quot;CSE (AI &amp; ML)&quot;</span>,{'\n'}
                  {'  '}<span className="term-key">&quot;institution&quot;</span>: <span className="term-val">&quot;Newton School of Technology&quot;</span>,{'\n'}
                  {'  '}<span className="term-key">&quot;university&quot;</span>: <span className="term-val">&quot;ADYPU, Pune, India&quot;</span>,{'\n'}
                  {'  '}<span className="term-key">&quot;graduation&quot;</span>: <span className="term-val">&quot;2030 (Expected)&quot;</span>,{'\n'}
                  {'  '}<span className="term-key">&quot;target_roles&quot;</span>: <span className="term-val">&quot;AI/ML &amp; SWE Internships&quot;</span>,{'\n'}
                  {'  '}<span className="term-key">&quot;interests&quot;</span>: [{'\n'}
                  {'    '}<span className="term-val">&quot;AI &amp; ML&quot;</span>, <span className="term-val">&quot;LLMs&quot;</span>,{'\n'}
                  {'    '}<span className="term-val">&quot;Cybersecurity&quot;</span>, <span className="term-val">&quot;Open Source&quot;</span>{'\n'}
                  {'  '}]{'\n'}
                  {'}'}
                </pre>
              </div>
            ) : (
              <div
                id="panel-oss"
                role="tabpanel"
                aria-labelledby="tab-oss"
                className="terminal-body"
              >
                <p className="term-cmd">
                  <span className="term-prompt">$</span>
                  ./check_contributions.sh --repo S-AI-Projects/c
                </p>
                <pre className="term-output">
                  <span className="term-comment"># S&amp;AI C Programming Repository</span>{'\n'}
                  <span className="term-key">REPOSITORY</span>  : S-AI-Projects/c{'\n'}
                  <span className="term-key">PULL_REQS</span>   : 10 unique PRs (#112..#121){'\n'}
                  <span className="term-key">PR_STATUS</span>   : 10 OPEN{'\n'}
                  <span className="term-key">TASK_RANGE</span>  : R48-T041 -&gt; R48-T050{'\n'}
                  <span className="term-key">FOCUS</span>       : C logic, memory safety, tests{'\n'}
                  <span className="term-prompt">&gt;</span> <span className="term-val">Ready for next engineering challenge.</span>
                </pre>
              </div>
            )}
          </div>

          {/* Futuristic Vector Neural Lattice Emblem */}
          <div className="cyber-hud-card">
            <svg
              className="hud-graphic"
              viewBox="0 0 80 80"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke="#00FF41"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <g className="hud-ring-spin">
                <circle
                  cx="40"
                  cy="40"
                  r="27"
                  stroke="#00FF41"
                  strokeOpacity="0.55"
                  strokeWidth="1.25"
                  strokeDasharray="6 6"
                />
              </g>
              <polygon
                points="40,16 61,28 61,52 40,64 19,52 19,28"
                stroke="#00FF41"
                strokeOpacity="0.7"
                strokeWidth="1.4"
                fill="rgba(0, 255, 65, 0.06)"
              />
              <line x1="40" y1="16" x2="40" y2="64" stroke="#00FF41" strokeOpacity="0.28" strokeWidth="1" />
              <line x1="19" y1="28" x2="61" y2="52" stroke="#00FF41" strokeOpacity="0.28" strokeWidth="1" />
              <line x1="61" y1="28" x2="19" y2="52" stroke="#00FF41" strokeOpacity="0.28" strokeWidth="1" />
              <circle cx="40" cy="40" r="5" fill="#00FF41" />
              <circle cx="40" cy="16" r="2.5" fill="#00FF41" />
              <circle cx="61" cy="28" r="2.5" fill="#00FF41" />
              <circle cx="61" cy="52" r="2.5" fill="#00FF41" />
              <circle cx="40" cy="64" r="2.5" fill="#00FF41" />
              <circle cx="19" cy="52" r="2.5" fill="#00FF41" />
              <circle cx="19" cy="28" r="2.5" fill="#00FF41" />
            </svg>
            <div>
              <p className="hud-meta-title">Active Learning Trajectory</p>
              <p className="hud-meta-main">AI Systems · C Foundations · Security</p>
              <p className="hud-meta-sub">
                Learning by building interactive LLM tools, analyzing security signals, and contributing to open-source C exercises.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
