export const PROFILE = {
  monogram: 'RB',
  firstName: 'Rahi',
  lastName: 'Bhojak',
  fullName: 'Rahi Bhojak',
  tagline:
    'Third-year undergraduate at P P Savani University, shaping Python data pipelines, analytics, and dependable backend systems.',
  university: 'P P Savani University',
  location: 'Surat, Gujarat, India',
  year: '3rd Year',
  graduation: '2028',
  email: 'rahibhojak8@gmail.com',
  github: 'https://github.com/rahibhojak',
  githubDisplay: 'github.com/rahibhojak',
  linkedin: 'https://www.linkedin.com/in/rahibhojak/',
  linkedinDisplay: 'linkedin.com/in/rahibhojak',
};

export const NAV_LINKS = [
  { id: 'statement', num: '01', label: 'About' },
  { id: 'work', num: '02', label: 'Work' },
  { id: 'craft', num: '03', label: 'Craft' },
  { id: 'contact', num: '04', label: 'Contact' },
] as const;

export const STATEMENT_NUMBERS = [
  { num: '03', suffix: 'rd', label: 'Year of Study · PPSU' },
  { num: '2028', suffix: '', label: 'Expected Graduation' },
  { num: '01', suffix: '', label: 'Flagship Build In Progress' },
];

export const RETAIL_PULSE = {
  code: 'PLATE 01 · IN DEVELOPMENT · 2026',
  title: 'RetailPulse',
  subtitle: 'Smart Inventory Management & Sales Analytics Platform',
  pitch:
    'A unified full-stack workspace replacing scattered inventory spreadsheets with structured PostgreSQL storage, FastAPI endpoints, and Pandas & NumPy trend analytics.',
  problem:
    'Retail operations frequently track catalog quantities, sales records, and reorder thresholds across disconnected spreadsheets—making historical sales velocity hard to inspect and timely replenishment difficult to plan.',
  methodology:
    'Building RESTful FastAPI services with relational PostgreSQL persistence via SQLAlchemy ORM, secure user authentication, and automated API testing. Historical records run through Pandas and NumPy pipelines to evaluate rolling sales velocity and configurable reorder thresholds.',
  curve: [
    { month: 'Jul', x: 34, y: 170, sales: '1,120 units', stocked: '1,240', trend: 'Baseline' },
    { month: 'Aug', x: 122, y: 144, sales: '1,290 units', stocked: '1,190', trend: '+4.8%' },
    { month: 'Sep', x: 210, y: 122, sales: '1,410 units', stocked: '1,360', trend: '+6.2%' },
    { month: 'Oct', x: 298, y: 96, sales: '1,540 units', stocked: '1,450', trend: '+8.1%' },
    { month: 'Nov', x: 386, y: 68, sales: '1,720 units', stocked: '1,580', trend: '+10.6%' },
    { month: 'Dec', x: 474, y: 38, sales: '1,940 units', stocked: '1,780', trend: '+12.4%' },
  ],
  flow: [
    { step: '01', title: 'Analytics Dashboard', detail: 'HTML, CSS & JavaScript views' },
    { step: '02', title: 'FastAPI & Auth', detail: 'REST endpoints & automated API tests' },
    { step: '03', title: 'PostgreSQL / SQLAlchemy', detail: 'Relational schema & atomic stock updates' },
    { step: '04', title: 'Pandas & NumPy Pipelines', detail: 'Sales velocity & reorder insights' },
  ],
  endpoints: [
    { method: 'GET', path: '/api/v1/products', purpose: 'Catalog listing, filtering, and stock pagination.' },
    { method: 'POST', path: '/api/v1/sales', purpose: 'Atomic sales logging and inventory adjustment.' },
    { method: 'GET', path: '/api/v1/analytics/trends', purpose: 'Historical sales summaries via Pandas & NumPy.' },
    { method: 'GET', path: '/api/v1/inventory/alerts', purpose: 'Threshold-based replenishment insights.' },
    { method: 'POST', path: '/api/v1/auth/login', purpose: 'Secure user authentication flow.' },
  ],
  stack: 'Python · FastAPI · PostgreSQL · SQLAlchemy · Pandas · NumPy · JavaScript',
};

export const CRAFT_PLATES = [
  {
    num: '01',
    area: 'Data & Analysis',
    headline: 'Python, Pandas, NumPy & Matplotlib',
    summary: 'Cleaning raw operational datasets, surfacing rolling trends, and plotting clear visual narratives.',
    motif: 'wave' as const,
  },
  {
    num: '02',
    area: 'Backend & APIs',
    headline: 'FastAPI & Django (Learning)',
    summary: 'Designing structured REST endpoints, authentication flows, and dependable server-side routing.',
    motif: 'grid' as const,
  },
  {
    num: '03',
    area: 'Persistence',
    headline: 'PostgreSQL & SQLAlchemy',
    summary: 'Normalized relational modeling, consistent queries, and reliable transactional inventory storage.',
    motif: 'layers' as const,
  },
  {
    num: '04',
    area: 'Interface & Horizon',
    headline: 'HTML, CSS, JS (Basic) & AI',
    summary: 'Calm responsive frontends for analytics views alongside growing curiosity in AI foundations.',
    motif: 'arc' as const,
  },
];
