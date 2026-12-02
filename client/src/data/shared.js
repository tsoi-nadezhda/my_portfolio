export const skillGroups = [
  {
    id: 'frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS Modules'],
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
    items: ['Session Authentication', 'OAuth 2.0', 'Password Hashing', 'CORS'],
  },
  {
    id: 'automation',
    items: ['Puppeteer', 'Cheerio'],
  },
  {
    id: 'infrastructure',
    items: ['Docker', 'GitHub', 'Vercel', 'Render', 'Azure Pipelines'],
  },
  {
    id: 'tools',
    items: ['Git', 'Postman', 'Vite', 'Figma'],
  },
  {
    id: 'additional',
    items: ['Java', 'Spring Boot', 'Shadow DOM'],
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
    github: '',
    live: '',
  },
  calculator: {
    github: '',
    live: '',
  },
  testing: {
    github: '',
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
