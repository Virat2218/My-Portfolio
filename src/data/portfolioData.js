/**
 * Centralized portfolio data for Alok Singh.
 * Edit this file to update personal info, skills, S&AI contributions, projects,
 * education details, or contact links across the entire site.
 */

export const personalInfo = {
  name: 'Alok Singh',
  displayName: 'ALOK SINGH',
  handle: 'Virat2218',
  tagline: 'Building Tomorrow with Code, AI & Innovation.',
  role: 'First-Year B.Tech Student — Computer Science & Engineering (AI & ML)',
  shortRole: 'B.Tech CSE (AI & ML) · First-Year Student',
  university: 'Newton School of Technology · Ajeenkya DY Patil University (ADYPU), Pune, Maharashtra, India',
  careerGoal: 'Aspiring AI Engineer',
  email: 'aloksinngh.18@gmail.com',
  github: 'https://github.com/Virat2218',
  linkedin: 'https://www.linkedin.com/in/aloksinngh18',
  aboutParagraphs: [
    'I am Alok Singh, a first-year B.Tech student pursuing Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at Newton School of Technology, in partnership with Ajeenkya DY Patil University (ADYPU) in Pune, Maharashtra, India.',
    'I am passionate about technology, artificial intelligence, machine learning, programming, and cybersecurity. I enjoy learning by building practical projects, solving problems, exploring new technologies, and contributing to open-source projects.',
    'My long-term goal is to become an AI Engineer and develop innovative solutions that solve real-world problems.',
  ],
  heroRoles: [
    'Aspiring AI Engineer',
    'CSE (AI & ML) Student · NST × ADYPU',
    'Open-Source C Contributor',
    'AI & Cybersecurity Builder',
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
    id: 'programming',
    title: 'Programming',
    icon: 'code',
    stage: 'Core Foundations',
    summary: 'Building algorithmic problem-solving habits and low-level memory discipline.',
    skills: ['Python', 'C', 'C++'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    icon: 'cpu',
    stage: 'Active Focus',
    summary: 'Exploring how modern language models tokenize, evaluate probability, and power apps.',
    skills: [
      'Artificial Intelligence',
      'Machine Learning concepts',
      'Large Language Models',
      'Tokenization',
      'AI application development',
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    icon: 'globe',
    stage: 'Developing Stack',
    summary: 'Creating clean, responsive interfaces for interactive AI and developer tools.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    icon: 'terminal',
    stage: 'Daily Workflow',
    summary: 'Practicing version control, collaborative PR workflows, and containerized setups.',
    skills: ['Git', 'GitHub', 'VS Code', 'Linux', 'Docker'],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    icon: 'shield',
    stage: 'Developing Interest',
    summary: 'Studying threat patterns, suspicious URLs, and practical digital safety fundamentals.',
    skills: [
      'Phishing awareness',
      'Scam analysis',
      'URL risk assessment',
      'Cybersecurity fundamentals',
    ],
  },
];

export const openSourceSummary = {
  organization: 'S&AI Projects',
  repoName: 'S-AI-Projects/c',
  repoUrl: 'https://github.com/S-AI-Projects/c',
  totalPRs: 10,
  closedPRs: 10,
  statusLabel: 'Closed',
  summaryNote:
    'Contributed 10 unique pull requests to the S&AI C programming repository, focusing on correctness, memory safety, edge-case coverage, and test reliability across C programming exercises.',
};

export const openSourceContributions = [
  {
    taskId: 'R48-T041',
    prNumber: 112,
    title: 'Darts',
    url: 'https://github.com/S-AI-Projects/c/pull/112',
    status: 'Closed',
    description: 'Scoring logic, geometry, boundary conditions, and test cases.',
    focusTags: ['Geometry', 'Boundary Cases', 'Tests'],
  },
  {
    taskId: 'R48-T042',
    prNumber: 113,
    title: 'Linked List',
    url: 'https://github.com/S-AI-Projects/c/pull/113',
    status: 'Closed',
    description: 'Linked-list exercise structure, test metadata, and maintainability.',
    focusTags: ['Data Structures', 'Metadata', 'Maintainability'],
  },
  {
    taskId: 'R48-T043',
    prNumber: 114,
    title: 'Variable Length Quantity',
    url: 'https://github.com/S-AI-Projects/c/pull/114',
    status: 'Closed',
    description: 'Encoding edge cases, continuation bits, and zero handling.',
    focusTags: ['Bitwise Encoding', 'Edge Cases', 'Zero Handling'],
  },
  {
    taskId: 'R48-T044',
    prNumber: 115,
    title: 'Crypto Square',
    url: 'https://github.com/S-AI-Projects/c/pull/115',
    status: 'Closed',
    description: 'Code readability, naming improvements, and testing.',
    focusTags: ['Readability', 'Naming', 'Testing'],
  },
  {
    taskId: 'R48-T045',
    prNumber: 116,
    title: 'Clock',
    url: 'https://github.com/S-AI-Projects/c/pull/116',
    status: 'Closed',
    description: 'Clock normalization logic and performance considerations.',
    focusTags: ['Normalization', 'Performance', 'C Logic'],
  },
  {
    taskId: 'R48-T046',
    prNumber: 117,
    title: 'Run Length Encoding',
    url: 'https://github.com/S-AI-Projects/c/pull/117',
    status: 'Closed',
    description: 'Encoding approaches, output equivalence, and memory safety.',
    focusTags: ['Encoding', 'Memory Safety', 'Equivalence'],
  },
  {
    taskId: 'R48-T047',
    prNumber: 118,
    title: 'Nucleotide Count',
    url: 'https://github.com/S-AI-Projects/c/pull/118',
    status: 'Closed',
    description: 'Memory allocation, null termination, and ownership.',
    focusTags: ['Memory Allocation', 'Null Termination', 'Ownership'],
  },
  {
    taskId: 'R48-T048',
    prNumber: 119,
    title: 'Word Count',
    url: 'https://github.com/S-AI-Projects/c/pull/119',
    status: 'Closed',
    description: 'Metadata validation and invalid-path handling.',
    focusTags: ['Validation', 'Error Paths', 'Robustness'],
  },
  {
    taskId: 'R48-T049',
    prNumber: 120,
    title: 'Zebra Puzzle',
    url: 'https://github.com/S-AI-Projects/c/pull/120',
    status: 'Closed',
    description: 'Test-runner reliability, isolation, and cleanup.',
    focusTags: ['Test Runner', 'Isolation', 'Cleanup'],
  },
  {
    taskId: 'R48-T050',
    prNumber: 121,
    title: 'Isogram',
    url: 'https://github.com/S-AI-Projects/c/pull/121',
    status: 'Closed',
    description: 'Empty input, case handling, non-letter characters, and duplicate letters.',
    focusTags: ['Input Validation', 'Case Handling', 'Strings'],
  },
];

export const projects = [
  {
    id: 'issuescout',
    name: 'IssueScout',
    category: 'Open-Source Discovery',
    githubUrl: 'https://github.com/Virat2218/issuescout-hackday',
    description:
      'An intelligent GitHub issue discovery tool that helps developers find beginner-friendly open-source issues based on their skills. It explores repository health, skill gaps, and contribution roadmaps.',
    note: null,
    tags: ['GitHub API', 'Open Source', 'Skill Matching', 'AI Tooling'],
  },
  {
    id: 'trustshield-ai',
    name: 'TrustShield AI',
    category: 'AI & Cybersecurity',
    githubUrl: 'https://github.com/Virat2218/TrustShield-Ai',
    description:
      'A cybersecurity-focused AI project designed to help users assess suspicious messages, URLs, and potentially misleading claims.',
    note: null,
    tags: ['Cybersecurity', 'AI Analysis', 'URL Risk Assessment', 'Phishing Awareness'],
  },
  {
    id: 'groq-playground',
    name: 'Groq Playground',
    category: 'AI Inference',
    githubUrl: 'https://github.com/Virat2218/Groq-Playground',
    description:
      'An AI inference playground built around GroqCloud, exploring modern AI model interactions and application development.',
    note: null,
    tags: ['GroqCloud', 'LLMs', 'AI Inference', 'Application Dev'],
  },
  {
    id: 'perplexity-explorer',
    name: 'Perplexity Explorer',
    category: 'LLM Education',
    githubUrl: 'https://github.com/Virat2218/Perplexity-Explorer',
    description:
      'An interactive educational tool exploring language-model perplexity, token probabilities, and how language models process text.',
    note: null,
    tags: ['LLMs', 'Perplexity', 'Token Probabilities', 'Interactive Learning'],
  },
  {
    id: 'llm-tokenization',
    name: 'LLM Tokenization Explorer',
    category: 'LLM Education',
    githubUrl: 'https://github.com/Virat2218/LLM-Tokenization',
    description:
      'An interactive educational project exploring tokenization, token IDs, and illustrative 3D visualization of words and sentences.',
    note: 'Note: The 3D coordinates are illustrative visualizations for learning rather than real learned model embeddings.',
    tags: ['Tokenization', 'Token IDs', 'Illustrative 3D', 'LLMs'],
  },
  {
    id: 'minigit',
    name: 'MiniGit',
    category: 'Collaborative Open-Source',
    githubUrl: 'https://github.com/Virat2218/minigit1',
    description:
      'A collaborative, open-source Python-based learning project exploring Git internals, including blobs, trees, commits, hashing, staging, and branches.',
    note: 'Collaborative / open-source learning project exploring core version-control internals.',
    tags: ['Python', 'Git Internals', 'Hashing & Trees', 'Collaborative OSS'],
  },
];

export const educationDetails = {
  degree: 'B.Tech — Computer Science and Engineering (AI & ML)',
  institution: 'Newton School of Technology',
  universityPartner: 'Ajeenkya DY Patil University (ADYPU)',
  location: 'Pune, Maharashtra, India',
  standing: 'First Year',
  focusAreas: [
    'Computer Science Fundamentals',
    'Artificial Intelligence & Machine Learning Track',
    'C, C++, and Python Programming',
    'Problem Solving & Practical Project Building',
  ],
};

export const openSourceAchievements = [
  {
    title: '10 S&AI Pull Requests',
    detail: '10 unique pull requests submitted to S-AI-Projects/c (all 10 closed).',
  },
  {
    title: 'C Programming Exercises',
    detail: 'Hands-on improvements across memory handling, edge cases, encoding, and test suites.',
  },
  {
    title: 'Git & GitHub Workflows',
    detail: 'Practical experience branching, reviewing diffs, managing PRs, and collaborating in public repositories.',
  },
  {
    title: 'Problem-Solving & Debugging',
    detail: 'Systematic testing of boundary conditions, null termination, metadata validation, and isolation.',
  },
];
