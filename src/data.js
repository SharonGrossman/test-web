export const profile = {
  name: 'Sharon Grossman',
  role: 'Senior Software Engineer',
  company: 'Cyera',
  location: 'Tel Aviv',
  pitch: 'I build systems teams can actually run — from founding architecture to AI that sticks.',
  about: [
    `I'm a senior software engineer at Cyera, working on data security and the practical side of AI enablement. Before that I was a founding engineer and team lead at Ledge, where I helped shape the product and infrastructure from zero.`,
    `Earlier stops include Fabric, Soluto, and several years in the IDF building developer platforms, shipping real-time apps, and training teams on React and Node.js. I care about clear architecture, strong DX, and shipping without the theater.`,
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/SharonGrossman' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sharon-grossman/' },
    { label: 'Medium', href: 'https://sharongrossman.medium.com' },
    {
      label: 'Essay',
      href: 'https://www.cyera.com/blog/why-the-teams-doing-the-work-should-build-your-ai-roadmap',
    },
  ],
};

export const experience = [
  {
    company: 'Cyera',
    title: 'Senior Software Engineer',
    period: '2025 — Present',
    href: 'https://www.cyera.com/',
    detail:
      'Building at the intersection of data security and pragmatic AI enablement. Helping teams turn mandate into shared tooling people actually use.',
    tags: ['TypeScript', 'Node.js', 'AI enablement', 'Data security'],
  },
  {
    company: 'Ledge',
    title: 'Team Lead & Founding Engineer',
    period: '2022 — 2025',
    href: 'https://www.linkedin.com/company/ledge-finance',
    detail:
      'Founding engineer for core architecture and scalable infrastructure. Later led the engineering team — ownership, mentoring, and tight product alignment.',
    tags: ['TypeScript', 'Node.js', 'React', 'System design', 'Leadership'],
  },
  {
    company: 'Fabric',
    title: 'Senior Software Engineer',
    period: '2021 — 2022',
    href: 'https://www.linkedin.com/company/fabriclogistics',
    detail:
      'Automated robotic fulfillment for same-day delivery. Backend, frontend, and deployment pipelines across the stack.',
    tags: ['Node.js', 'TypeScript', 'React', 'Kubernetes', 'Helm', 'ArgoCD', 'MongoDB'],
  },
  {
    company: 'Soluto',
    title: 'Senior Software Engineer',
    period: '2020 — 2021',
    href: 'https://www.linkedin.com/company/soluto',
    detail:
      'Full-stack work on a high-scale platform serving millions of customers, including real-time features and cloud infrastructure.',
    tags: ['TypeScript', 'Node.js', 'React', 'AWS', 'Azure'],
  },
  {
    company: 'IDF',
    title: 'Senior Software Engineer · DevOps & Lead Programmer',
    period: '2014 — 2020',
    href: 'https://www.linkedin.com/company/israeldefenseforces',
    detail:
      'Drove OpenShift adoption, raised developer experience, and trained multiple teams on React & Node.js. Shipped prize-winning real-time web apps as lead programmer.',
    tags: ['React', 'Node.js', 'OpenShift', 'DevOps', 'Mentorship'],
  },
];

export const education = [
  {
    school: 'The College of Management Academic Studies',
    degree: 'MBA',
    period: '2018 — 2019',
  },
  {
    school: 'SCE — Shamoon College of Engineering',
    degree: 'Software Engineering',
    period: '',
  },
];

export const writing = [
  {
    title: 'Why the teams doing the work should build your AI roadmap',
    outlet: 'Cyera',
    year: '2026',
    href: 'https://www.cyera.com/blog/why-the-teams-doing-the-work-should-build-your-ai-roadmap',
    blurb: 'On escaping AI enablement theater — mandate first, discovery second, roadmap third.',
  },
  {
    title: 'Engineering notes',
    outlet: 'Medium',
    year: 'Archive',
    href: 'https://sharongrossman.medium.com',
    blurb: 'Longer-form writing on building and shipping.',
  },
];

export const skills = [
  'TypeScript',
  'Node.js',
  'React',
  'Kubernetes',
  'Docker',
  'Helm',
  'ArgoCD',
  'MongoDB',
  'Redis',
  'Kafka',
  'AWS',
  'Azure',
  'GCP',
  'System design',
  'Team leadership',
  'Open source',
];
