/**
 * Centralized portfolio data for Alok Singh.
 * Every skill, PR, project detail, and milestone below is backed by a verified
 * public GitHub repository, commit history, or pull request.
 */

export const personalInfo = {
  name: 'Alok Singh',
  displayName: 'ALOK SINGH',
  handle: 'Virat2218',
  tagline: 'Building Tomorrow with Code, AI & Innovation.',
  role: 'First-Year B.Tech Student — Computer Science & Engineering (AI & ML)',
  shortRole: 'B.Tech CSE (AI & ML) · Class of 2030',
  university:
    'Newton School of Technology · Ajeenkya DY Patil University (ADYPU), Pune, Maharashtra, India',
  expectedGraduation: '2030',
  careerGoal: 'AI/ML Engineering & Software Engineering Internships',
  email: 'aloksinngh.18@gmail.com',
  github: 'https://github.com/Virat2218',
  linkedin: 'https://www.linkedin.com/in/aloksinngh18',
  aboutParagraphs: [
    'I am Alok Singh, a first-year B.Tech Computer Science and Engineering (AI & ML) student at Newton School of Technology in partnership with Ajeenkya DY Patil University (ADYPU), Pune (Class of 2030). My work spans C systems testing and maintenance tooling through 10 active pull requests in the S&AI C repository, browser-native LLM diagnostics covering tokenization, perplexity, and Groq LPU inference, and full-stack web security analysis. Across these projects, I focus on verifiable engineering—writing automated Python verification checks, AddressSanitizer-validated C tests, and resilient JavaScript and TypeScript interfaces. I am targeting AI/ML Engineering and Software Engineering internships where I can build reliable developer tools, model-evaluation utilities, and production web systems.',
  ],
  heroRoles: [
    'Targeting AI/ML & SWE Internships',
    'CSE (AI & ML) · NST × ADYPU (2030)',
    'S&AI C Open-Source Contributor',
    'LLM Tooling & Web Security Builder',
  ],
};

export const navigationLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contributions', label: 'S&AI OSS' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code',
    stage: 'Verified in Code',
    summary: 'Applied across C reference tests, Python verification runners, TypeScript apps, and vanilla web tooling.',
    skills: [
      {
        name: 'C',
        proofUrl: 'https://github.com/S-AI-Projects/c/pull/115',
        proofLabel: 'C reference refactor & dynamic buffer implementation in S-AI-Projects/c',
      },
      {
        name: 'Python',
        proofUrl: 'https://github.com/S-AI-Projects/c/pull/120',
        proofLabel: 'Python automated test runners in S-AI-Projects/c and FastAPI backend in TrustShield-Ai',
      },
      {
        name: 'TypeScript',
        proofUrl: 'https://github.com/Virat2218/Groq-Playground',
        proofLabel: 'TypeScript codebase in Groq-Playground',
      },
      {
        name: 'JavaScript (ES2022)',
        proofUrl: 'https://github.com/Virat2218/issuescout-hackday',
        proofLabel: 'JavaScript frontend and Node.js ESM server in issuescout-hackday',
      },
      {
        name: 'HTML5 & CSS3',
        proofUrl: 'https://github.com/Virat2218/Perplexity-Explorer',
        proofLabel: 'Single-file HTML5 and CSS3 interface in Perplexity-Explorer',
      },
    ],
  },
  {
    id: 'ai-llms',
    title: 'AI & LLMs',
    icon: 'cpu',
    stage: 'Applied Projects',
    summary: 'Hands-on experience running in-browser transformers, LPU streaming APIs, and local LLM issue ranking.',
    skills: [
      {
        name: 'Transformers.js (WASM/WebGPU)',
        proofUrl: 'https://github.com/Virat2218/Perplexity-Explorer',
        proofLabel: 'In-browser Xenova/distilgpt2 inference via Transformers.js in Perplexity-Explorer',
      },
      {
        name: 'GroqCloud LPU API & SSE',
        proofUrl: 'https://github.com/Virat2218/Groq-Playground',
        proofLabel: 'Streaming GroqCloud LPU chat, reasoning traces, Vision OCR, and Whisper STT in Groq-Playground',
      },
      {
        name: 'Ollama / Local LLM Ranking',
        proofUrl: 'https://github.com/Virat2218/issuescout-hackday',
        proofLabel: 'Local Qwen/Ollama GitHub issue ranking in issuescout-hackday',
      },
      {
        name: 'Tokenization & Perplexity',
        proofUrl: 'https://github.com/Virat2218/LLM-Tokenization',
        proofLabel: 'Subword tokenization and 3D semantic explorer in LLM-Tokenization',
      },
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    icon: 'globe',
    stage: 'Full-Stack & UI',
    summary: 'Production frontend frameworks, Node.js and FastAPI backends, and 3D browser visualizations.',
    skills: [
      {
        name: 'React 18',
        proofUrl: 'https://github.com/Virat2218/TrustShield-Ai',
        proofLabel: 'React 18 frontend architecture and UI redesign in TrustShield-Ai',
      },
      {
        name: 'Next.js 14 (App Router)',
        proofUrl: 'https://github.com/Virat2218/Groq-Playground',
        proofLabel: 'Next.js 14 App Router application in Groq-Playground',
      },
      {
        name: 'Node.js',
        proofUrl: 'https://github.com/Virat2218/issuescout-hackday',
        proofLabel: 'Node.js >= 20 server and native test suite in issuescout-hackday',
      },
      {
        name: 'Tailwind CSS',
        proofUrl: 'https://github.com/Virat2218/Groq-Playground',
        proofLabel: 'Tailwind CSS styling in Groq-Playground and TrustShield-Ai',
      },
      {
        name: 'Three.js',
        proofUrl: 'https://github.com/Virat2218/LLM-Tokenization',
        proofLabel: 'Interactive 3D OrbitControls visualization in LLM-Tokenization',
      },
      {
        name: 'FastAPI',
        proofUrl: 'https://github.com/Virat2218/TrustShield-Ai',
        proofLabel: 'Python FastAPI security and OCR backend fixes in TrustShield-Ai',
      },
    ],
  },
  {
    id: 'security-tools',
    title: 'Security, Testing & Tools',
    icon: 'shield',
    stage: 'Verification & DevOps',
    summary: 'Security diagnostics, C memory sanitization, containerized deployments, and GitHub PR workflows.',
    skills: [
      {
        name: 'URL & Phishing Risk Analysis',
        proofUrl: 'https://github.com/Virat2218/TrustShield-Ai',
        proofLabel: 'URL checker, QR scanner, email/call checkers, and scam simulator in TrustShield-Ai',
      },
      {
        name: 'Unity C Test & AddressSanitizer',
        proofUrl: 'https://github.com/S-AI-Projects/c/pull/117',
        proofLabel: 'Unity test execution and ASan memory-safety checks in S-AI-Projects/c PR #117',
      },
      {
        name: 'Docker & Docker Compose',
        proofUrl: 'https://github.com/Virat2218/issuescout-hackday',
        proofLabel: 'Dockerfile and docker-compose.yml container setup in issuescout-hackday',
      },
      {
        name: 'Git & GitHub Workflows',
        proofUrl: 'https://github.com/S-AI-Projects/c/pulls?q=is%3Apr+author%3AVirat2218',
        proofLabel: 'GitHub pull requests authored by Virat2218 in S-AI-Projects/c',
      },
      {
        name: 'Vercel Serverless & Deployment',
        proofUrl: 'https://github.com/Virat2218/issuescout-hackday',
        proofLabel: 'Vercel serverless routing configuration in issuescout-hackday and deployed web apps',
      },
    ],
  },
];

export const openSourceSummary = {
  organization: 'S&AI Projects',
  repoName: 'S-AI-Projects/c',
  repoUrl: 'https://github.com/S-AI-Projects/c',
  authorPullsUrl: 'https://github.com/S-AI-Projects/c/pulls?q=is%3Apr+author%3AVirat2218',
  totalPRs: 10,
  openPRs: 10,
  statusLabel: 'OPEN',
  summaryNote:
    '10 active open pull requests (#112–#121) authored by Virat2218 in S-AI-Projects/c, combining C reference refactoring, canonical test-case documentation, complexity and mutation analysis, AddressSanitizer validation, and isolated Python verification runners.',
};

export const openSourceContributions = [
  {
    taskId: 'R48-T041',
    prNumber: 112,
    prType: 'docs(darts)',
    title: 'Darts',
    subtitle: 'Canonical-Case Decisions & Maintenance Guide',
    url: 'https://github.com/S-AI-Projects/c/pull/112',
    status: 'OPEN',
    changesMade:
      'Audited all 13 canonical cases in .meta/tests.toml, added preserved comment keys for 3 target UUIDs, authored docs/maintenance/darts.md, and built tools/course_checks/r48-t041.py to compile and run reference tests in a scratch copy.',
    technicalRationale:
      'Preserves C floating-point boundary reasoning (sqrt and <= circle thresholds) across configlet sync regenerations while verifying reference behavior without mutating learner starter stubs.',
  },
  {
    taskId: 'R48-T042',
    prNumber: 113,
    prType: 'docs(linked-list)',
    title: 'Linked List',
    subtitle: 'Reproducible Test-Generation Path',
    url: 'https://github.com/S-AI-Projects/c/pull/113',
    status: 'OPEN',
    changesMade:
      'Documented the configlet sync workflow in docs/maintenance/linked-list.md, added a preserved comment key in .meta/tests.toml, and built tools/course_checks/r48-t042.py verifying two-run regeneration reproducibility across all 19 canonical cases.',
    technicalRationale:
      'Confirms metadata synchronization is deterministic and non-destructive, explicitly clarifying that C track tests in test_linked_list.c are hand-maintained rather than Jinja-generated.',
  },
  {
    taskId: 'R48-T043',
    prNumber: 114,
    prType: 'docs(variable-length-quantity)',
    title: 'Variable Length Quantity',
    subtitle: 'Mutant Regression Analysis & Hints',
    url: 'https://github.com/S-AI-Projects/c/pull/114',
    status: 'OPEN',
    changesMade:
      'Documented mutation-driven regression analysis of encode() in docs/maintenance/variable-length-quantity.md, added learner debugging hints in .docs/hints.md, and implemented tools/course_checks/r48-t043.py proving test_zero and test_smallest_double_byte reject faulty loop mutants.',
    technicalRationale:
      'Verifies that the canonical Unity suite catches zero-encoding and continuation-bit (0x80) loop defects and guides learners toward minimal diagnostic inputs without revealing full solutions.',
  },
  {
    taskId: 'R48-T044',
    prNumber: 115,
    prType: 'refactor(crypto-square)',
    title: 'Crypto Square',
    subtitle: 'Clarify mstrlen State & Invariant',
    url: 'https://github.com/S-AI-Projects/c/pull/115',
    status: 'OPEN',
    changesMade:
      'Refactored mstrlen in .meta/example.c by renaming the ambiguous accumulator size_t i to size_t normalized_len, added an explicit rectangle-dimension invariant comment, and added tools/course_checks/r48-t044.py validating 8/8 Unity tests and ASan memcheck equivalence.',
    technicalRationale:
      'Eliminates misleading loop-index naming in the C reference implementation and guarantees 100% behavioral and memory-safety equivalence before and after refactoring.',
  },
  {
    taskId: 'R48-T045',
    prNumber: 116,
    prType: 'docs(clock)',
    title: 'Clock',
    subtitle: 'normalize_clock Complexity & Scaling Bounds',
    url: 'https://github.com/S-AI-Projects/c/pull/116',
    status: 'OPEN',
    changesMade:
      'Documented preconditions, modular invariants, and operation counts for normalize_clock in .meta/example.c comments, .meta/tests.toml, and docs/maintenance/clock.md, and added tools/course_checks/r48-t045.py benchmarking 3 input regimes across 52 tests.',
    technicalRationale:
      'Establishes verifiable scaling bounds showing why positive rollovers run in O(1) via integer division/modulo while negative rollbacks scale linearly as O(|minute|/60 + |hour|/24).',
  },
  {
    taskId: 'R48-T046',
    prNumber: 117,
    prType: 'docs(run-length-encoding)',
    title: 'Run Length Encoding',
    subtitle: 'Two-Pass vs. Dynamic Buffer Study',
    url: 'https://github.com/S-AI-Projects/c/pull/117',
    status: 'OPEN',
    changesMade:
      'Authored a comparative study in docs/maintenance/run-length-encoding.md, added learner hints in .docs/hints.md, implemented a single-pass streaming C prototype (work/R48-T046/dynamic_buffer_rle.c), and built tools/course_checks/r48-t046.py asserting output equality and zero ASan leaks across 13 cases.',
    technicalRationale:
      'Contrasts the reference two-pass exact-allocation state machine against a growing dynamic buffer without <math.h>, proving identical contracts and memory safety under AddressSanitizer.',
  },
  {
    taskId: 'R48-T047',
    prNumber: 118,
    prType: 'docs(nucleotide-count)',
    title: 'Nucleotide Count',
    subtitle: 'C Memory Ownership & Micro-Example',
    url: 'https://github.com/S-AI-Projects/c/pull/118',
    status: 'OPEN',
    changesMade:
      'Added C memory-ownership documentation in docs/maintenance/nucleotide-count.md and .docs/hints.md, annotated all 5 .meta/tests.toml cases, and built tools/course_checks/r48-t047.py executing an ASan-verified micro-example (format_nucleotide_summary) demonstrating calloc semantics.',
    technicalRationale:
      'Addresses three critical C pitfalls—returning dangling stack pointers, returning non-freeable string literals on invalid input, and leaving uninitialized bytes with malloc.',
  },
  {
    taskId: 'R48-T048',
    prNumber: 119,
    prType: 'docs(word-count)',
    title: 'Word Count',
    subtitle: 'File-Role Map & Metadata Path Validation',
    url: 'https://github.com/S-AI-Projects/c/pull/119',
    status: 'OPEN',
    changesMade:
      'Documented the .meta/config.json file-role map in docs/maintenance/word-count.md and built tools/course_checks/r48-t048.py verifying strict path resolution against 3 invalid metadata fixtures (missing reference, missing test, and ../ parent traversal).',
    technicalRationale:
      'Replaces fragile filename heuristics with schema-driven path validation and traversal rejection so automated track tooling fails fast on malformed exercise metadata.',
  },
  {
    taskId: 'R48-T049',
    prNumber: 120,
    prType: 'test(zebra-puzzle)',
    title: 'Zebra Puzzle',
    subtitle: 'Isolated Scratch-Copy Test Runner',
    url: 'https://github.com/S-AI-Projects/c/pull/120',
    status: 'OPEN',
    changesMade:
      'Implemented an isolated test runner (tools/course_checks/r48-t049.py) using tempfile.TemporaryDirectory with SHA-256 working-tree hash verification, tested real, failing, and empty-selection Unity runs, and added docs/maintenance/zebra-puzzle.md plus .meta/tests.toml comments.',
    technicalRationale:
      'Guarantees accurate non-zero exit propagation on failing or zero-test runs while cryptographically ensuring learner starter files remain untouched in the working tree.',
  },
  {
    taskId: 'R48-T050',
    prNumber: 121,
    prType: 'docs(isogram)',
    title: 'Isogram',
    subtitle: 'Subtle Contract Cases & Decision Table',
    url: 'https://github.com/S-AI-Projects/c/pull/121',
    status: 'OPEN',
    changesMade:
      'Created a 15-case contract decision table in docs/maintenance/isogram.md, added case-insensitivity and bitmask hints in .docs/hints.md, annotated .meta/tests.toml, and built tools/course_checks/r48-t050.py verifying all 15 canonical and C-track defensive cases.',
    technicalRationale:
      'Explicitly separates language-agnostic canonical rules (vacuously true empty strings, allowed repeated hyphens/spaces) from C-specific defensive contracts (NULL returning false) to prevent segfaults.',
  },
];

export const projects = [
  {
    id: 'issuescout',
    name: 'IssueScout',
    ownershipBadge: 'Team of 3 · HackDay Project',
    githubUrl: 'https://github.com/Virat2218/issuescout-hackday',
    liveUrl: null,
    problemStatement:
      'First-time open-source contributors often struggle to determine whether beginner-labeled GitHub issues match their skills, come from actively maintained repositories, or duplicate existing threads.',
    solutionArchitecture:
      'A Node.js ESM server (server.mjs + Vercel serverless api/ routes) fetches live GitHub activity signals and pairs them with local Qwen/Ollama ranking. A zero-framework JavaScript/HTML/CSS client delivers Skill-Gap Analysis, Repo Health scoring (commits, PRs, and releases without star bias), duplicate detection, Fix Blueprint, PR Generator, and Docker Compose deployment.',
    techStack: ['JavaScript', 'Node.js', 'HTML5', 'CSS3', 'GitHub API', 'Ollama / Qwen', 'Docker', 'Vercel'],
    myRole:
      'Core developer in a 3-member HackDay team — contributed full-stack work across the Node.js backend, evidence-backed AI match explanations, repository health & difficulty filtering pipeline, 10-test node --test suite, Dockerfile, and Vercel serverless configuration.',
  },
  {
    id: 'groq-playground',
    name: 'Groq Playground',
    ownershipBadge: 'Original · Solo Project',
    githubUrl: 'https://github.com/Virat2218/Groq-Playground',
    liveUrl: 'https://groq-playground-neon.vercel.app',
    problemStatement:
      'Developers evaluating GroqCloud LPU models across streaming chat, reasoning traces, vision OCR, and Whisper audio lack a unified workspace that exposes live throughput telemetry without storing API keys on a remote server.',
    solutionArchitecture:
      'Next.js 14 App Router application in TypeScript and Tailwind CSS using a Bring-Your-Own-Key (BYOK) architecture (localStorage or ephemeral sessionStorage) validated against /api/groq/models, streaming Server-Sent Events (SSE) with collapsible DeepSeek R1/Qwen <think> traces, live tok/s and TTFT metrics, Vision OCR, and Whisper speech-to-text studios.',
    techStack: ['Next.js 14', 'TypeScript', 'React 18', 'Tailwind CSS', 'GroqCloud API', 'SSE', 'Three.js', 'Vercel'],
    myRole:
      'Solo creator and developer — architected the Next.js App Router studios, client-side BYOK key management, SSE reasoning-trace accordion parser, live LPU telemetry gauge, and Vercel production deployment.',
  },
  {
    id: 'perplexity-explorer',
    name: 'Perplexity Explorer',
    ownershipBadge: 'Original · Solo Project',
    githubUrl: 'https://github.com/Virat2218/Perplexity-Explorer',
    liveUrl: 'https://perplexity-explorer-pearl.vercel.app',
    problemStatement:
      'Language-model perplexity and next-token probability distributions are usually taught as static formulas, making it hard for learners to observe how real transformer logits translate into token surprise and branching factor.',
    solutionArchitecture:
      'Zero-backend, single-file (index.html) web application powered by @huggingface/transformers@3 running quantized Xenova/distilgpt2 (q8) directly in the browser via WebAssembly/WebGPU. Prepends <|endoftext|> (50256), computes numerically stable softmax and log-sum perplexity, plots top-8 next-token predictions, and includes an interactive hand-simulation mode.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Transformers.js', 'distilgpt2 (WASM/WebGPU)', 'Vercel'],
    myRole:
      'Solo creator and developer — built the in-browser Transformers.js inference workflow, numerically stable softmax/perplexity step breakdown, top-8 next-token probability bars, and manual probability simulator.',
  },
  {
    id: 'llm-tokenization',
    name: 'LLM Tokenization Explorer',
    ownershipBadge: 'Original · Solo Project',
    githubUrl: 'https://github.com/Virat2218/LLM-Tokenization',
    liveUrl: 'https://llm-tokenization.vercel.app',
    problemStatement:
      'Students learning how Large Language Models ingest text often conceptualize inputs as whole words rather than subword tokens and need an interactive way to explore lexical and sentence-level groupings.',
    solutionArchitecture:
      'Standalone single-file (index.html) browser app built with Three.js (OrbitControls) and Tailwind CSS that tokenizes typed words and full sentences, maps them into a shared interactive 3D space (spheres for words, rotating diamonds for sentences) with Euclidean neighbor lines, category filters, and a details inspector. The 3D coordinates are illustrative domain-clustered visualizations rather than learned model embeddings.',
    techStack: ['HTML5', 'JavaScript', 'Three.js', 'Tailwind CSS', 'Vercel'],
    myRole:
      'Solo creator and developer — implemented the tokenizer lab, vocabulary grid, Three.js 3D plotting engine for words and sentences, camera fly-to controls, and interactive inspector.',
  },
  {
    id: 'trustshield-ai',
    name: 'TrustShield AI',
    ownershipBadge: 'Collaborative Fork · 7 Commits by Virat2218',
    githubUrl: 'https://github.com/Virat2218/TrustShield-Ai',
    liveUrl: 'https://trust-shield-ai-phi.vercel.app',
    problemStatement:
      'Everyday users encounter SMS/WhatsApp phishing, malicious QR codes, spoofed URLs, and deceptive chat screenshots without accessible, bilingual tools that surface transparent risk indicators.',
    solutionArchitecture:
      'Full-stack threat-assessment ecosystem pairing a React 18 + Vite + Tailwind CSS frontend (with jsQR decoding and Recharts risk gauges), a Python FastAPI + SQLAlchemy + Tesseract OCR backend for bilingual heuristic/AI message, URL, and screenshot inspection, and a Chrome browser extension.',
    techStack: ['React 18', 'Vite', 'JavaScript', 'Tailwind CSS', 'Python', 'FastAPI', 'Tesseract OCR', 'jsQR'],
    myRole:
      'Contributor on fork of kushal037101/TrustShield-Ai (7 authored commits) — resolved security vulnerabilities and added test suites, fixed OCR/CORS/SPA Vercel routing, redesigned the accessible UI, added ErrorBoundary and API-unavailable resilience, and implemented Quick Safety Check, QR Code Scanner, Email & Call Checkers, Incident Response, and Scam Practice simulator tools.',
  },
];

export const educationDetails = {
  degree: 'B.Tech — Computer Science and Engineering (AI & ML)',
  institution: 'Newton School of Technology',
  universityPartner: 'Ajeenkya DY Patil University (ADYPU)',
  location: 'Pune, Maharashtra, India',
  standing: 'First Year',
  expectedGraduation: '2030',
  batchLabel: 'First Year · Expected Graduation: 2030',
  focusAreas: [
    'Computer Science & C Systems Foundations',
    'Artificial Intelligence & Machine Learning Track',
    'LLM Tooling, Tokenization & Evaluation',
    'Automated Testing & Web Security Engineering',
  ],
};

export const verifiedAchievements = [
  {
    title: 'S&AI C Track — 10 Active Open-Source Pull Requests',
    date: 'November 2026',
    detail:
      'Authored 10 active pull requests (#112–#121) in S-AI-Projects/c spanning C reference refactoring, mutation and complexity analysis, AddressSanitizer validation, and isolated Python verification runners.',
    proofLabel: 'Verify on GitHub PR List',
    proofUrl: 'https://github.com/S-AI-Projects/c/pulls?q=is%3Apr+author%3AVirat2218',
  },
  {
    title: 'HackDay 2026 — Built & Shipped IssueScout',
    date: 'October 2026',
    detail:
      'Collaborated in a 3-member HackDay team to build IssueScout, a local-AI GitHub issue matcher with repository health scoring, skill-gap analysis, Docker setup, and 10 automated Node.js tests.',
    proofLabel: 'View IssueScout Repository',
    proofUrl: 'https://github.com/Virat2218/issuescout-hackday',
  },
  {
    title: 'Open-Source Accessibility & UI Contributions (Conway’s Game of Life)',
    date: 'October 2026',
    detail:
      'Submitted 4 open-source pull requests (#75–#78) to adisakshya/conways-game-of-life adding aria-keyshortcuts, mobile collapsible pattern drawers, category filters, and randomize density controls.',
    proofLabel: 'Verify Pull Requests (#75–#78)',
    proofUrl: 'https://github.com/adisakshya/conways-game-of-life/pulls?q=is%3Apr+author%3AVirat2218',
  },
];
