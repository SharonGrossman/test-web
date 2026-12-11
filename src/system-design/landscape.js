export const companies = [
  {
    name: 'Meta',
    kind: 'Primary',
    format: 'Design with a built-in assistant',
    href: 'https://www.metacareers.com/hiring-process/',
    source: 'Meta Careers, hiring process',
    text: 'Design interviews run in CoderPad with Mermaid, with the same built-in assistant as the coding interview. Outside tools are not allowed. Candidates are expected to use the assistant. Meta\'s own line: "Design interviews will be conducted in CoderPad with Mermaid Markdown with the same AI assistant available in the coding interview."',
    note: 'Candidates told Hello Interview the in-room assistant was "significantly less helpful" than in practice (candidate-reported).',
    noteHref: 'https://www.hellointerview.com/blog/meta-ai-enabled-coding',
  },
  {
    name: 'Applied Intuition',
    kind: 'Primary',
    format: 'Greenfield, then a prototype',
    href: 'https://www.appliedintuition.com/engineering-blog/hiring-engineers-age-of-agents',
    source: 'Applied Intuition engineering blog, 22 Jul 2026',
    text: 'They kept a 45 minute phone screen with no AI. Onsite is a 45 minute system design question, usually from a real problem at the company, then two hours to build a working prototype of that design with any model, then a panel that defends the decisions.',
  },
  {
    name: 'Sierra',
    kind: 'Primary',
    format: 'System design phone screen',
    href: 'https://sierra.ai/blog/the-ai-native-interview',
    source: 'Sierra, 22 Apr 2026',
    text: 'Sierra replaced its coding phone screen with a system design interview. Their line: "The harder, more relevant, problem is getting it into production in a scalable way." They are also piloting a debugging round on a draft PR. They note the amount of AI in that round is still open, because new models can zero-shot many fixes.',
  },
  {
    name: 'Coinbase',
    kind: 'Primary',
    format: 'System design with AI, early testing',
    href: 'https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding',
    source: 'Coinbase, 13 Jul 2026',
    text: 'On classic prompts: "Any competent engineer can ask an AI assistant for a reference architecture for any of those problems and receive a defensible, technically accurate answer in under a minute." "System design with AI" is marked Early Testing: "The scarce resource in system design is no longer pattern recall; it\'s the taste and judgment to know which constraints matter, which tradeoffs are real, and when to override what the model produces." They also say "we don\'t add rounds."',
  },
  {
    name: 'DoorDash',
    kind: 'Primary, coding round',
    format: 'Brownfield-style working session',
    href: 'https://careersatdoordash.com/blog/doordash-is-rebuilding-its-engineering-interviews-around-ai/',
    source: 'DoorDash, 19 Mar 2026',
    text: 'This one is a coding round, not system design. DoorDash replaced coding rounds with a 60 minute AI-assisted session on starter code, in the candidate\'s own editor. Their three-service question "was too ambitious for a standard 60-minute interview." People lost 15 to 20 minutes just getting oriented. I treat that as a scope limit for these kits: the packet stays small, and it goes out ahead of the round.',
  },
  {
    name: 'Anthropic',
    kind: 'Candidate-reported',
    format: 'Design-doc review',
    href: 'https://sysdesignprep.com/guides/ai-interview-rounds',
    source: 'SysDesignPrep, The Forward Deployed, Aced',
    text: 'Candidates report a round where "You are given a design document for a system that has important omissions or unsafe assumptions. Review it, identify the highest-risk defects, and propose a coherent revision." Replies say the document is an inference service (candidate-reported). That is a cousin of the brownfield kits here, not a format Anthropic has published as policy.',
    note: 'Anthropic\'s own candidate guidance says take-homes and live interviews are done without AI "unless we indicate otherwise."',
    noteHref: 'https://www.anthropic.com/candidate-ai-guidance',
  },
];

export const prosCons = [
  {
    format: 'Greenfield',
    lead: 'A fuzzy prompt and a blank page. You see framing, what they cut, and whether the design is still theirs after a constraint moves.',
    pros: [
      'Thinking from scratch is visible: what they frame, what they refuse, what they measure.',
      'Constraint changes expose a memorized picture. Travis Boudreaux: "A memorized design survives the first constraint change, rarely the third."',
      'Cheap to prepare, and easy to vary so last month\'s blog post is not the answer.',
    ],
    cons: [
      'Coinbase\'s failure mode is real: a model returns a defensible architecture in under a minute, and pattern reciters pass if you never push.',
      'Without a change in constraints, a polished diagram is a weak signal. Eric Lubow: cost, operability, migration, and a data model that has to change "tend to show up only if you ask for them."',
      'You are judging the end state. A migration\'s worst intermediate state never appears. Atlantean: "A greenfield design is evaluated on its end state. A migration is evaluated on its worst intermediate state."',
    ],
  },
  {
    format: 'Brownfield',
    lead: 'A running system, an incident log, and an AI proposal. You see what they verify, what they assume, and which suggestion they refuse.',
    pros: [
      'Close to senior and staff work, which is mostly changing a system that already has history.',
      'The log is evidence. "What did you verify, and what is still an assumption?" has a concrete answer.',
      'A generic reference architecture fits this log badly, so the assistant is a prop, not a shortcut.',
    ],
    cons: [
      'Exploration eats the clock. DoorDash\'s oversized starter cost people 15 to 20 minutes before they did the work. Send the packet ahead and keep it to one page.',
      'If interviewers do not share the same picture of the system, scores drift. The diagram, the log, and the proposal have to be identical every time.',
      'Rejecting every AI idea can look like judgment. One line in each proposal here is fine on purpose. Keep it.',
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
