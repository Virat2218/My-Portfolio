import React, { useEffect, useState } from 'react';
import { navigationLinks, personalInfo } from '../data/portfolioData';
import { CloseIcon, GitHubIcon, MenuIcon } from './Icons';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollPosition = window.scrollY + 140;
      for (let i = navigationLinks.length - 1; i >= 0; i -= 1) {
        const sectionEl = document.getElementById(navigationLinks[i].id);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(navigationLinks[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#about"
          className="brand-link"
          aria-label="Alok Singh — Back to top"
          onClick={handleLinkClick}
        >
          <span className="brand-prompt" aria-hidden="true">
            &gt;_
          </span>
          <span>alok.singh</span>
          <span className="brand-cursor" aria-hidden="true" />
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {navigationLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github-btn"
            aria-label="Visit Alok Singh on GitHub"
          >
            <GitHubIcon size={16} />
            <span>@{personalInfo.handle}</span>
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        role="region"
        aria-label="Mobile navigation"
      >
        <ul className="mobile-nav-list">
          {navigationLinks.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`mobile-nav-link${activeSection === item.id ? ' is-active' : ''}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={handleLinkClick}
              >
                <span>{item.label}</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
          style={{ width: '100%' }}
          onClick={handleLinkClick}
        >
          <GitHubIcon size={17} />
          <span>View GitHub (@{personalInfo.handle})</span>
        </a>
      </div>
    </header>
  );
}
