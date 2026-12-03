export const profile = {
  name: 'Sharon Grossman',
  role: 'Senior Software Engineer',
  company: 'Cyera',
  location: 'Tel Aviv',
  tagline: 'Systems over theater.',
  summary:
    'I build the infrastructure, platforms, and habits that make engineering teams faster — including the AI ones that actually stick.',
  links: {
    github: 'https://github.com/SharonGrossman',
    linkedin: 'https://www.linkedin.com/in/sharon-grossman/',
    medium: 'https://sharongrossman.medium.com',
    cyeraBlog:
      'https://www.cyera.com/blog/why-the-teams-doing-the-work-should-build-your-ai-roadmap',
    site: 'https://sharongrossman.dev',
  },
};

export const experience = [
  {
    company: 'Cyera',
    title: 'Senior Software Engineer',
    period: 'Nov 2025 — Present',
    location: 'Tel Aviv',
    points: [
      'Building at the intersection of data security and pragmatic AI enablement.',
      'Writing and shipping the org-wide story of how teams should own the AI roadmap — not slide decks.',
    ],
  },
  {
    company: 'Ledge',
    title: 'Team Lead & Founding Engineer',
    period: 'Jul 2022 — Dec 2025',
    location: 'Tel Aviv',
    points: [
      'Founding engineer: core architecture and scalable infrastructure from zero.',
      'Led the engineering team with ownership, clarity, and high execution.',
      'Partnered with Product and Design for reliable, high-quality delivery; mentored developers and set engineering standards.',
    ],
  },
  {
    company: 'Fabric',
    title: 'Senior Software Engineer',
    period: 'Jul 2021 — Jul 2022',
    location: 'Remote / Israel',
    points: [
      'Automated robotic fulfillment systems for same-day delivery.',
      'DevOps with Kubernetes, Helm, and ArgoCD; backend in Node.js, TypeScript, MongoDB; frontend in React and design systems.',
    ],
  },
  {
    company: 'Soluto',
    title: 'Senior Software Engineer',
    period: 'Jun 2020 — Jul 2021',
    location: 'Tel Aviv',
    points: [
      'Full-stack work on a high-scale platform serving millions of customers.',
      'Real-time features and backend infrastructure with TypeScript, Node.js, React, AWS, and Azure.',
    ],
  },
  {
    company: 'Israel Defense Forces',
    title: 'Senior Software Engineer · DevOps & Lead Programmer',
    period: 'Dec 2014 — Jun 2020',
    location: 'Israel',
    points: [
      'Drove OpenShift adoption end-to-end and raised developer experience across projects.',
      'Built and delivered React & Node.js training for multiple teams; mentored juniors and consulted across the org.',
      'Shipped prize-winning real-time web applications as lead programmer.',
    ],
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

export const skills = {
  languages: ['TypeScript', 'JavaScript', 'Node.js', 'Python', 'Java', 'Scala'],
  frontend: ['React', 'Design Systems', 'React Query', 'Recoil'],
  backend: ['MongoDB', 'Redis', 'Kafka', 'Socket.io', 'REST & event-driven APIs'],
  cloud: ['Kubernetes', 'Docker', 'Helm', 'ArgoCD', 'OpenShift', 'AWS', 'Azure', 'GCP'],
  craft: [
    'System design',
    'Founding engineering',
    'Team leadership',
    'Developer experience',
    'Mentorship & training',
    'Open source',
    'AI enablement',
  ],
};

export const signals = [
  {
    kind: 'Essay',
    title: 'Why the teams doing the work should build your AI roadmap',
    outlet: 'Cyera · Machine Learnings',
    date: 'Dec 2026',
    blurb:
      'A field note on escaping AI enablement theater — mandate first, discovery second, roadmap third.',
    href: 'https://www.cyera.com/blog/why-the-teams-doing-the-work-should-build-your-ai-roadmap',
  },
  {
    kind: 'Open source',
    title: 'npm packages & tooling',
    outlet: 'GitHub · npm',
    date: 'Ongoing',
    blurb:
      'Utilities and libraries spanning Redux/sockets, dependency tooling, Material flex layouts, and more.',
    href: 'https://github.com/SharonGrossman',
  },
  {
    kind: 'Writing',
    title: 'Engineering notes',
    outlet: 'Medium',
    date: 'Archive',
    blurb: 'Long-form takes on building, shipping, and learning in public.',
    href: 'https://sharongrossman.medium.com',
  },
];
