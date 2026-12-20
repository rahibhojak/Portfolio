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

export interface CodeLine {
  text: string;
  tone?: 'plain' | 'comment' | 'key' | 'accent';
}

export const HERO_FILES: { name: string; caption: string; lines: CodeLine[] }[] = [
  {
    name: 'about.py',
    caption: 'Python 3 · profile',
    lines: [
      { text: '# Quick intro', tone: 'comment' },
      { text: 'rahi = {', tone: 'plain' },
      { text: '    "university": "P P Savani University",', tone: 'key' },
      { text: '    "year": "3rd year (graduating 2028)",', tone: 'key' },
      { text: '    "location": "Surat, Gujarat",', tone: 'key' },
      { text: '    "interests": ["AI", "Data", "Backend"],', tone: 'accent' },
      { text: '    "building": "RetailPulse",', tone: 'accent' },
      { text: '    "learning": "Django",', tone: 'key' },
      { text: '}', tone: 'plain' },
    ],
  },
  {
    name: 'stack.py',
    caption: 'Core tools',
    lines: [
      { text: '# What I actually reach for', tone: 'comment' },
      { text: 'data = ["Python", "Pandas", "NumPy", "Matplotlib"]', tone: 'accent' },
      { text: '', tone: 'plain' },
      { text: 'backend = {', tone: 'plain' },
      { text: '    "api": "FastAPI",', tone: 'key' },
      { text: '    "database": "PostgreSQL",', tone: 'key' },
      { text: '    "orm": "SQLAlchemy",', tone: 'key' },
      { text: '    "studying": "Django",', tone: 'accent' },
      { text: '}', tone: 'plain' },
      { text: '', tone: 'plain' },
      { text: 'web = ["HTML", "CSS", "JavaScript (basic)"]', tone: 'key' },
    ],
  },
  {
    name: 'now.py',
    caption: '2026 focus',
    lines: [
      { text: '# What I am focused on right now', tone: 'comment' },
      { text: 'current_focus = [', tone: 'plain' },
      { text: '    "Shipping RetailPulse API & dashboard",', tone: 'accent' },
      { text: '    "Writing cleaner Pandas data pipelines",', tone: 'key' },
      { text: '    "Learning Django backend architecture",', tone: 'key' },
      { text: '    "Exploring AI foundations",', tone: 'key' },
      { text: ']', tone: 'plain' },
      { text: '', tone: 'plain' },
      { text: 'open_to = "Internships & collaborations"', tone: 'accent' },
    ],
  },
];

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
  title: 'RetailPulse',
  subtitle: 'Smart Inventory Management & Sales Analytics Platform',
  summary:
    'A full-stack project I am actively building to turn messy sales and stock spreadsheets into a single structured database, clean REST API, and clear analytics dashboard.',
  highlights: [
    'RESTful APIs for products, sales logging, and live stock tracking',
    'Pandas & NumPy pipelines analyzing historical sales and inventory trends',
    'Reorder-threshold replenishment insights based on rolling sales velocity',
    'Interactive analytics dashboard for revenue and inventory health',
    'User authentication, PostgreSQL integration, and automated API testing',
  ],
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Pandas', 'NumPy', 'JavaScript'],
  chartData: [
    { month: 'Jul', x: 32, y: 158, sales: '1,120', restock: '1,240', change: 'Baseline' },
    { month: 'Aug', x: 118, y: 134, sales: '1,290', restock: '1,190', change: '+4.8%' },
    { month: 'Sep', x: 204, y: 114, sales: '1,410', restock: '1,360', change: '+6.2%' },
    { month: 'Oct', x: 290, y: 90, sales: '1,540', restock: '1,450', change: '+8.1%' },
    { month: 'Nov', x: 376, y: 64, sales: '1,720', restock: '1,580', change: '+10.6%' },
    { month: 'Dec', x: 462, y: 36, sales: '1,940', restock: '1,780', change: '+12.4%' },
  ],
  endpoints: [
    { method: 'GET', path: '/api/v1/products', desc: 'List, filter, and paginate catalog items' },
    { method: 'POST', path: '/api/v1/sales', desc: 'Log completed sales & update stock atomically' },
    { method: 'GET', path: '/api/v1/analytics/trends', desc: 'Historical sales summaries via Pandas & NumPy' },
    { method: 'GET', path: '/api/v1/inventory/alerts', desc: 'Low-stock insights from sales velocity & thresholds' },
    { method: 'POST', path: '/api/v1/auth/login', desc: 'Secure authentication with PostgreSQL persistence' },
  ],
};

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
