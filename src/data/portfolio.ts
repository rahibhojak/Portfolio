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
