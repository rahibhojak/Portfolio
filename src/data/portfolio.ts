export const PROFILE = {
  initials: 'rb',
  firstName: 'Rahi',
  lastName: 'Bhojak',
  fullName: 'Rahi Bhojak',
  email: 'rahibhojak8@gmail.com',
  github: 'https://github.com/rahibhojak',
  githubLabel: 'github.com/rahibhojak',
  linkedin: 'https://www.linkedin.com/in/rahibhojak/',
  linkedinLabel: 'linkedin.com/in/rahibhojak',
  university: 'P P Savani University',
  location: 'Surat, Gujarat',
  year: '3rd Year',
  graduation: '2028',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'project', label: 'Project' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export const TIMELINE = [
  {
    when: '2026 — Now',
    title: 'Building RetailPulse',
    detail: 'Full-stack inventory management & sales analytics platform in Python, FastAPI, PostgreSQL & JS.',
  },
  {
    when: '2026',
    title: 'Learning Django',
    detail: 'Practicing structured server-side routing, ORM models, auth flows, and clean backend patterns.',
  },
  {
    when: 'Class of 2028',
    title: 'P P Savani University',
    detail: 'Currently in 3rd year in Surat, Gujarat — focused on AI, data analysis, and backend systems.',
  },
];

export const RETAIL_PULSE = {
  ref: 'RP-01',
  status: 'In progress · 2026',
  title: 'RetailPulse',
  subtitle: 'Smart Inventory Management & Sales Analytics Platform',
  whatItDoes:
    'RetailPulse replaces scattered sales and stock spreadsheets with one web platform. It tracks products, logs sales, monitors inventory health, and surfaces clear revenue and restock insights so small retail operations can stay organized.',
  howItWorks: [
    'Stores products, sales records, users, and stock levels in a PostgreSQL database connected through SQLAlchemy.',
    'Exposes RESTful APIs built with FastAPI to manage products, record sales, update stock, and handle user authentication.',
    'Processes historical sales data with Pandas and NumPy to analyze trends and flag low-stock items using rolling sales velocity and reorder thresholds.',
    'Presents revenue, product performance, and inventory health inside an interactive JavaScript analytics dashboard, backed by automated API testing.',
  ],
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Pandas', 'NumPy', 'JavaScript'],
};

export const LAB_WORK = [
  {
    ref: 'LAB-01',
    title: 'Django Backend Practice',
    status: 'Learning · 2026',
    stack: 'Django · Python · ORM',
  },
  {
    ref: 'LAB-02',
    title: 'Python Data Analysis',
    status: 'Ongoing · 2026',
    stack: 'Pandas · NumPy · Matplotlib',
  },
];

export const SKILLS = [
  {
    id: 'data',
    title: 'Data & Analysis',
    summary: 'Cleaning messy CSVs, transforming tables, calculating rolling trends, and plotting clear visual summaries.',
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    summary: 'Designing structured REST endpoints, relational schemas, authentication flows, and reliable automated API tests.',
    tools: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Django (learning)'],
  },
  {
    id: 'web',
    title: 'Web Basics',
    summary: 'Writing clean semantic HTML, responsive CSS layouts, and foundational JavaScript for interactive dashboards.',
    tools: ['HTML5', 'CSS3', 'JavaScript (basic)'],
  },
];

export const EXPLORING = [
  {
    title: 'Django Architecture',
    note: 'Learning URL routing, ORM queries, views, auth, and project organization alongside my FastAPI work.',
  },
  {
    title: 'AI Foundations',
    note: 'Building strong math, Python, and data fundamentals to understand modern AI systems from the ground up.',
  },
  {
    title: 'Reliable APIs & Testing',
    note: 'Focusing on clean REST contracts, database integrity, and automated endpoint tests in RetailPulse.',
  },
];
