export const companies = [
  {
    name: 'Meta',
    kind: 'Primary',
    format: 'Design with a built-in assistant',
    href: 'https://www.metacareers.com/hiring-process/',
    source: 'Meta Careers, hiring process',
    text: 'Design interviews run in CoderPad with Mermaid and the same built-in assistant as coding. Outside tools are not allowed.',
    note: 'Candidates told Hello Interview the in-room assistant was "significantly less helpful" than in practice (candidate-reported).',
    noteHref: 'https://www.hellointerview.com/blog/meta-ai-enabled-coding',
  },
  {
    name: 'Applied Intuition',
    kind: 'Primary',
    format: 'Greenfield, then a prototype',
    href: 'https://www.appliedintuition.com/engineering-blog/hiring-engineers-age-of-agents',
    source: 'Applied Intuition engineering blog, 22 Jul 2026',
    text: '45 minutes of system design, then two hours to prototype that design with any model, then a panel defense.',
  },
  {
    name: 'Sierra',
    kind: 'Primary',
    format: 'System design phone screen',
    href: 'https://sierra.ai/blog/the-ai-native-interview',
    source: 'Sierra, 22 Apr 2026',
    text: 'Replaced the coding phone screen with system design: "The harder, more relevant, problem is getting it into production in a scalable way."',
  },
  {
    name: 'Coinbase',
    kind: 'Primary',
    format: 'System design with AI, early testing',
    href: 'https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding',
    source: 'Coinbase, 13 Jul 2026',
    text: 'A classic prompt now gets a defensible architecture in under a minute. "System design with AI" is early testing, and they do not add rounds.',
  },
  {
    name: 'DoorDash',
    kind: 'Primary, coding round',
    format: 'Brownfield-style working session',
    href: 'https://careersatdoordash.com/blog/doordash-is-rebuilding-its-engineering-interviews-around-ai/',
    source: 'DoorDash, 19 Mar 2026',
    text: 'Coding, not system design. Their three-service question "was too ambitious for a standard 60-minute interview." Keep these packets small and send them ahead.',
  },
  {
    name: 'Anthropic',
    kind: 'Candidate-reported',
    format: 'Design-doc review',
    href: 'https://sysdesignprep.com/guides/ai-interview-rounds',
    source: 'SysDesignPrep, The Forward Deployed, Aced',
    text: 'Candidates report a design-doc review: find the highest-risk omissions and propose a coherent revision (candidate-reported).',
    note: 'Anthropic\'s own guidance: live interviews are without AI "unless we indicate otherwise."',
    noteHref: 'https://www.anthropic.com/candidate-ai-guidance',
  },
];

export const prosCons = [
  {
    format: 'Greenfield',
    lead: 'Blank page. You see what they frame, what they cut, and whether it survives a change.',
    pros: [
      'Boudreaux: "A memorized design survives the first constraint change, rarely the third."',
      'Cheap to vary, so last month\'s diagram is not the answer.',
    ],
    cons: [
      'Coinbase: a model returns a defensible architecture in under a minute if you never push.',
      'Atlantean: a greenfield design is judged on its end state, so migration never shows up.',
    ],
  },
  {
    format: 'Brownfield',
    lead: 'A running system, a log, and an AI proposal. You see what they check and what they refuse.',
    pros: [
      'Close to the work: change a system that already has history.',
      'The log makes "verified vs assumed" observable.',
    ],
    cons: [
      'DoorDash lost 15 to 20 minutes to a starter that was too big. Send a short packet ahead.',
      'One line in each proposal here is fine on purpose. Rejecting everything is not judgment.',
    ],
  },
];

export const prosConsSources = [
  { label: 'Boudreaux, The Coding Interview Inverted', href: 'https://travisboudreaux.com/articles/the-coding-interview-inverted/' },
  { label: 'Lubow, AI Didn\'t Break Technical Interviews', href: 'https://eric.lubow.org/2026/ai-didnt-break-technical-interviews-it-exposed-our-proxies/' },
  { label: 'Atlantean, Brownfield System Design Interviews', href: 'https://dev.to/atlantean/brownfield-system-design-interviews-how-to-answer-migration-and-legacy-questions-3k8c' },
  { label: 'Coinbase, Interviewing Engineers in the AI Era', href: 'https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding' },
  { label: 'DoorDash, rebuilding engineering interviews', href: 'https://careersatdoordash.com/blog/doordash-is-rebuilding-its-engineering-interviews-around-ai/' },
];

export const levels = [
  {
    dimension: 'Problem framing',
    mid: 'Restates the ask and names one target you could measure.',
    senior: 'Defines the target, the non-goals, and what this quarter will not include.',
    staff: 'Finds the second-order constraint and cuts scope the scale does not need. Says who else has to live with the rule.',
  },
  {
    dimension: 'Verified vs assumed',
    mid: 'Traces one path end to end and can point at what they read.',
    senior: 'Separates verified from assumed, using the log or an explicit assumption list.',
    staff: 'Finds a disagreement between the diagram, the log, and the proposal, and designs for that disagreement.',
  },
  {
    dimension: 'AI critique',
    mid: 'Keeps a useful line and names the obvious defect when the log already shows it.',
    senior: 'Rejects a specific failure path, keeps the line that is fine, and does not reject the proposal out of habit.',
    staff: 'Ranks defects and absences (rollback, cost, ownership). A planted false alarm stays in the design.',
  },
  {
    dimension: 'Architecture and operations',
    mid: 'Proposes a coherent fix and one metric that would show it worked.',
    senior: 'Includes rollout, rollback, and a test that matches the actual risk.',
    staff: 'Names cost, capacity, who is paged, and how the next team adopts the rule without a special exception.',
  },
];
