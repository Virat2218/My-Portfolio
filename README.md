# Alok Singh — Personal Developer Portfolio

A modern, responsive, cyberpunk-styled personal developer portfolio built with **React**, **Vite**, **HTML**, **CSS**, and **JavaScript**.

## Highlights

- **Deep Black & Matrix Green Aesthetic** (`#050505` background, `#00FF41` primary accent, dark-green surface accents, subtle cyber grid, accessible contrast, and `prefers-reduced-motion` support).
- **Centralized Data Architecture**: All personal details, skills, S&AI open-source pull requests, projects, education, and contact links live in [`src/data/portfolioData.js`](src/data/portfolioData.js) for quick editing.
- **Six Complete Sections**:
  1. **Hero & About Me** — Concise 4-sentence bio with target roles (AI/ML & SWE internships), animated terminal role display, interactive developer terminal visual, and direct GitHub / LinkedIn / Projects actions.
  2. **Technical Skills** — Evidence-linked skill chips grouped across Languages, AI & LLMs, Web Development, and Security, Testing & Tools; every chip links directly to a verified GitHub repository or S&AI pull request.
  3. **S&AI Open-Source Contributions** — Green terminal-style counter displaying `10 Active Open-Source Pull Requests` (`10 OPEN`) alongside all 10 active PRs (`R48-T041`–`R48-T050`, `#112`–`#121`) with verified Changes Made and Technical Rationale breakdowns.
  4. **Engineering Projects** — Structured 5-field cards (Problem Statement, Solution Architecture, My Role, Tech Stack, and GitHub/Live links) for *IssueScout*, *Groq Playground*, *Perplexity Explorer*, *LLM Tokenization Explorer*, and *TrustShield AI*.
  5. **Education & Verified Milestones** — B.Tech CSE (AI & ML) at Newton School of Technology (Ajeenkya DY Patil University, ADYPU), Pune (Class of 2030), paired with dated, proof-linked achievements.
  6. **Contact Me** — Clickable Email (with one-click copy), GitHub, LinkedIn, and a transparent `mailto:` contact form that clearly states there is no backend server.

## Project Structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── data/
    │   └── portfolioData.js
    ├── hooks/
    │   └── useScrollReveal.js
    ├── styles/
    │   └── index.css
    └── components/
        ├── BackToTop.jsx
        ├── ContactSection.jsx
        ├── ContributionsSection.jsx
        ├── EducationSection.jsx
        ├── Footer.jsx
        ├── HeroSection.jsx
        ├── Icons.jsx
        ├── Navbar.jsx
        ├── ProjectsSection.jsx
        └── SkillsSection.jsx
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Vite will start a local development server (typically at `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

The production-ready static bundle is emitted to the `dist/` directory.

### Preview Production Build Locally

```bash
npm run preview
```

## Updating Content

Edit [`src/data/portfolioData.js`](src/data/portfolioData.js) to update bio paragraphs, skills, pull requests, projects, or contact details without touching component layout code.
