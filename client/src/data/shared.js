export const skillGroups = [
  {
    id: 'frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'SCSS', 'Shadow DOM'],
  },
  {
    id: 'state',
    items: ['Redux', 'Redux Toolkit'],
  },
  {
    id: 'backend',
    items: ['Node.js', 'Express', 'REST API'],
  },
  {
    id: 'databases',
    items: ['PostgreSQL', 'MongoDB', 'SQL'],
  },
  {
    id: 'security',
    items: ['OAuth 2.0', 'JWT', 'CORS', 'CSRF', 'Sessions'],
  },
  {
    id: 'automation',
    items: ['Puppeteer', 'Cheerio', 'ZenRows'],
  },
  {
    id: 'infrastructure',
    items: ['Vercel', 'Render', 'Docker', 'Caddy', 'DuckDNS'],
  },
  {
    id: 'cicd',
    items: ['Git', 'GitHub', 'Azure Pipelines'],
  },
  {
    id: 'tools',
    items: ['Postman', 'Vite', 'Figma'],
  },
  {
    id: 'aiTools',
    items: ['ChatGPT', 'Cursor'],
  },
];

/** Flat list for any consumers that still expect `stack` */
export const stack = skillGroups.flatMap((group) => group.items);

export const contacts = {
  email: 'nadezhda_tsoi@yahoo.com',
  phone: '+972585533187',
  telegram: 'https://t.me/tsoi_na',
  github: 'https://github.com/tsoi-nadezhda',
  linkedin: 'https://www.linkedin.com/in/nadezhda-tsoi',
  /** Put your PDF at client/public/cv/Nadezhda_Tsoi_CV.pdf */
  cv: '/cv/Nadezhda_Tsoi_CV.pdf',
};

/** Fill in repo / demo URLs when ready. Empty values hide that button. */
export const personalProjectLinks = {
  social: {
    github: 'https://github.com/tsoi-nadezhda/portfolio',
    live: '',
  },
  calculator: {
    github: 'https://github.com/tsoi-nadezhda/coupang_app',
    live: '',
  },
  testing: {
    github: 'https://github.com/tsoi-nadezhda/coupang_bot',
    live: '',
  },
  portfolio: {
    github: 'https://github.com/tsoi-nadezhda/my_portfolio',
    live: '',
  },
};

export const personalProjectTech = {
  social: [
    'React',
    'TypeScript',
    'Redux Toolkit',
    'Node.js',
    'Express',
    'PostgreSQL',
    'REST API',
    'Axios',
    'SCSS Modules',
  ],
  calculator: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'REST API'],
  testing: ['Node.js', 'TypeScript', 'PostgreSQL', 'SQL'],
  portfolio: ['React', 'TypeScript', 'Node.js', 'Express', 'Git', 'GitHub', 'Vercel', 'Render'],
};
