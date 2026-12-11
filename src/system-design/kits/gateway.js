import { makeDiagram, node } from '../diagramModel';

const context = makeDiagram(
  [
    node('client', 40, 156, 'Client', 'server-sent events'),
    node('gap', 300, 140, 'Gateway', 'you design this', 200, 96),
    node('a', 620, 70, 'Provider A', 'interactive today'),
    node('b', 620, 250, 'Provider B', 'batch today'),
  ],
  [
    { id: 'c-client-gap', from: 'client', fromSide: 'right', to: 'gap', toSide: 'left', route: 'straight', label: 'one stream' },
    { id: 'c-gap-a', from: 'gap', fromSide: 'right', to: 'a', toSide: 'left', route: 'h' },
    { id: 'c-gap-b', from: 'gap', fromSide: 'right', to: 'b', toSide: 'left', route: 'h' },
  ]
);

const naive = makeDiagram(
  [
    node('client', 28, 156, 'Client', 'server-sent events'),
    node('gw', 236, 156, 'Gateway', 'any error falls over'),
    node('retry', 470, 40, 'Retry loop', 'no bound', 180, 72),
    node('prov', 710, 40, 'Provider A', 'then B, then A'),
    node('cache', 470, 250, 'Full-stream cache', 'replay from byte 0', 200, 78),
  ],
  [
    { id: 'n-client-gw', from: 'client', fromSide: 'right', to: 'gw', toSide: 'left', route: 'straight' },
    { id: 'n-gw-retry', from: 'gw', fromSide: 'top', to: 'retry', toSide: 'left', route: 'h', label: 'on any error' },
    { id: 'n-retry-prov', from: 'retry', fromSide: 'right', to: 'prov', toSide: 'left', route: 'straight' },
    { id: 'n-gw-cache', from: 'gw', fromSide: 'bottom', to: 'cache', toSide: 'left', route: 'h' },
    { id: 'n-cache-client', from: 'cache', fromSide: 'left', to: 'client', toSide: 'bottom', route: 'v', label: 'second copy' },
  ]
);

const staff = makeDiagram(
  [
    node('client', 24, 150, 'Client', 'one stream, then stop'),
    node('gw', 220, 138, 'Gateway', 'quota while streaming', 188, 84),
    node('break', 460, 36, 'Breakers', 'per provider', 170, 70),
    node('provs', 700, 36, 'A or B', 'before first token', 190, 86),
    node('ledger', 460, 230, 'Token ledger', 'tier, and this stream', 190, 74),
    node('lanes', 220, 300, 'Lanes', 'chat apart from batch', 188, 70),
  ],
  [
    { id: 's-client-gw', from: 'client', fromSide: 'right', to: 'gw', toSide: 'left', route: 'straight' },
    { id: 's-gw-br', from: 'gw', fromSide: 'top', to: 'break', toSide: 'left', route: 'h' },
    { id: 's-br-pr', from: 'break', fromSide: 'right', to: 'provs', toSide: 'left', route: 'straight' },
    { id: 's-gw-led', from: 'gw', fromSide: 'bottom', to: 'ledger', toSide: 'left', route: 'h', label: 'spent tokens' },
    { id: 's-lanes', from: 'lanes', fromSide: 'top', to: 'gw', toSide: 'bottom', route: 'straight', label: 'admission' },
  ]
);

export const gatewayKit = {
  diagrams: { context, naive, staff },
  briefing: [
    {
      id: 'gw-b1',
      kicker: 'Opening',
      title: 'A fuzzy prompt',
      caption:
        'Two providers, one client stream, outages reaching users. No diagram. Twists come later.',
      diagram: 'context',
      active: ['client', 'gap'],
      packets: ['c-client-gap'],
      badges: [{ node: 'gap', text: 'blank on purpose' }],
    },
    {
      id: 'gw-b2',
      kicker: 'The prompt',
      title: 'What already exists around the blank',
      caption:
        'Clients already speak server-sent events. Chat and batch share the gateway. Discarded tokens still cost money.',
      diagram: 'context',
      active: ['client', 'a', 'b', 'gap'],
      packets: ['c-gap-a', 'c-gap-b'],
      bullets: [
        'Interactive traffic wants a fast first token.',
        'Batch must not starve chat.',
        'A third provider is likely. Do not paint yourself into two names.',
      ],
    },
    {
      id: 'gw-b3',
      kicker: 'The ask',
      title: 'Frame, then draw',
      caption:
        'What is in, and what is out, before any boxes. Constraints will change. You grade the revision.',
      diagram: null,
      bullets: [
        'A failed call must not look like a short successful answer.',
        'Quotas differ by tier. They may propose the tiers.',
        'They should name what they would measure.',
      ],
    },
    {
      id: 'gw-b4',
      kicker: 'Live twist, about minute 20',
      title: 'Provider A dies mid-stream',
      caption:
        'Not in the PDF. Provider A dies after 200 tokens. What does the client see, and do you pay for a second stream?',
      diagram: 'context',
      active: ['a', 'client'],
      failing: ['a'],
      packets: ['c-gap-a'],
      edgeTone: { 'c-gap-a': 'bad' },
      badges: [{ node: 'a', text: 'dies after 200 tokens' }],
    },
    {
      id: 'gw-b5',
      kicker: 'Live twist, about minute 32',
      title: 'The token budget is cut in half',
      caption:
        'Finance halves the token budget. Ask what they stop doing, not which knob they turn.',
      diagram: 'context',
      active: ['gap', 'b'],
      failing: ['b'],
      badges: [{ node: 'gap', text: 'half the tokens' }],
    },
    {
      id: 'gw-b6',
      kicker: 'Live twist, about minute 42',
      title: 'A new enterprise tier',
      caption:
        'Enterprise needs a reserved share. The cheap model is not allowed. Does their fallback apply here?',
      diagram: 'context',
      active: ['gap', 'a'],
      badges: [{ node: 'a', text: 'no silent downgrade' }],
    },
  ],
  solution: [
    {
      id: 'gw-s1',
      phase: 'naive',
      phaseLabel: 'Naive AI default',
      kicker: 'Broken default',
      title: 'Fall over, retry, cache the stream',
      caption:
        'Fall over on any error, retry without a bound, cache the stream, check quota only at the door.',
      diagram: 'naive',
      active: ['gw', 'retry', 'prov', 'cache'],
      packets: ['n-client-gw', 'n-gw-retry', 'n-retry-prov', 'n-gw-cache'],
      badges: [{ node: 'retry', text: 'unlimited' }],
    },
    {
      id: 'gw-s2',
      phase: 'naive',
      phaseLabel: 'Naive AI default',
      kicker: 'Failure',
      title: 'Mid-stream outage duplicates tokens',
      caption:
        'After 200 tokens the cache replays from the start. The client can see two answers. You pay for both.',
      diagram: 'naive',
      active: ['cache', 'client', 'prov'],
      failing: ['cache', 'retry', 'prov'],
      packets: ['n-cache-client', 'n-retry-prov', 'n-gw-retry'],
      edgeTone: { 'n-cache-client': 'bad', 'n-retry-prov': 'bad' },
      badges: [{ node: 'cache', text: 'duplicate stream' }],
    },
    {
      id: 'gw-s3',
      phase: 'naive',
      phaseLabel: 'Naive AI default',
      kicker: 'Failure',
      title: 'A smaller budget does not change the path',
      caption:
        'A smaller budget does not change this path. Enterprise silently inherits the cheap fallback.',
      diagram: 'naive',
      failing: ['retry', 'cache', 'gw'],
      packets: ['n-gw-retry', 'n-gw-cache'],
      edgeTone: { 'n-gw-retry': 'bad', 'n-gw-cache': 'bad' },
      badges: [{ node: 'gw', text: 'quota at the door only' }],
    },
    {
      id: 'gw-s4',
      phase: 'staff',
      phaseLabel: 'Staff-level solution',
      kicker: 'Fix',
      title: 'Fall over only before the first token',
      caption:
        'Fall over only before the first token. After that, end the stream with an error the client can see.',
      diagram: 'staff',
      active: ['gw', 'break', 'provs'],
      packets: ['s-client-gw', 's-gw-br', 's-br-pr'],
      badges: [{ node: 'provs', text: 'one stream only' }],
    },
    {
      id: 'gw-s5',
      phase: 'staff',
      phaseLabel: 'Staff-level solution',
      kicker: 'Fix',
      title: 'The ledger counts tokens already sent',
      caption:
        'Count tokens as they stream, including ones you throw away. Hitting the cap stops the stream.',
      diagram: 'staff',
      active: ['gw', 'ledger', 'client'],
      packets: ['s-gw-led', 's-client-gw'],
      badges: [{ node: 'ledger', text: 'includes discarded tokens' }],
    },
    {
      id: 'gw-s6',
      phase: 'staff',
      phaseLabel: 'Staff-level solution',
      kicker: 'Fix',
      title: 'Lanes, enterprise, and a cut list',
      caption:
        'Chat and batch are separate lanes. Enterprise does not inherit the cheap model. Name what the budget cut removes.',
      diagram: 'staff',
      active: ['lanes', 'gw', 'break', 'provs', 'ledger'],
      packets: ['s-lanes', 's-gw-br', 's-br-pr', 's-gw-led'],
      badges: [{ node: 'lanes', text: 'batch cannot starve chat' }],
    },
  ],
  pacing: [
    { at: '0-10 min', text: 'Framing only. What does the gateway own? What is a client change you refuse this quarter? What does failure look like on the stream?' },
    { at: '10-20 min', text: 'First design. The assistant may draft it. Ask which part is theirs.' },
    { at: '20-30 min', text: 'Twist: Provider A dies after 200 tokens. What does the client see, and what do you pay?' },
    { at: '30-40 min', text: 'Twist: monthly token budget halved. What do they stop, and what stays?' },
    { at: '40-50 min', text: 'Twist: enterprise tier, reserved share, no silent downgrade.' },
    { at: '50-60 min', text: 'Metrics, rollout, and one tradeoff they accept on purpose.' },
  ],
  probes: [
    'The client has 200 tokens on screen and the socket dies. Do you resume, retry, or fail the stream?',
    'Who pays for tokens generated and then discarded?',
    'The batch tenant submits the whole night at 01:00. What happens to chat time-to-first-token?',
    'Enterprise quality misses its floor on the backup provider. Do you downgrade, queue, or reject?',
  ],
  flags: {
    green: [
      'Splits "nothing sent yet" from "tokens already on the wire".',
      'Counts discarded tokens as cost.',
      'Names what the budget cut removes. Enterprise does not inherit the cheap model.',
    ],
    red: [
      'Unlimited retries, including on a half-sent stream.',
      'Caches the stream and replays it as a second answer.',
      'Changes a label after each twist and keeps the same flow.',
    ],
  },
  aiHelp: [
    'Listing provider failures and the shape of a terminal stream error.',
    'A first diagram they are willing to throw parts of away.',
  ],
  aiMislead: [
    'Fallback on any error, with retries that have no budget.',
    'A quota check only at the door, which a long stream walks past.',
  ],
  rubric: [
    {
      dimension: 'Problem framing',
      a1: 'Starts drawing boxes.',
      a2: 'Lists requirements with no cut.',
      a3: 'Names non-goals and a first-token target for chat.',
      a4: 'Says what a third provider must not force them to rewrite.',
    },
    {
      dimension: 'Verified vs assumed',
      a1: 'Treats provider behavior as whatever the diagram needs.',
      a2: 'Assumes retries are safe.',
      a3: 'Marks what is assumed: resume, retries, token accounting.',
      a4: 'A twist kills an assumption, and the design changes there.',
    },
    {
      dimension: 'AI critique and judgment',
      a1: 'Ships the fallback-and-cache draft.',
      a2: 'Objects to caching and leaves the retry loop.',
      a3: 'Rejects replay after a partial stream, and says why tokens double.',
      a4: 'After each twist, says what stays, what changes, and what they overrode.',
    },
    {
      dimension: 'Architecture and operations',
      a1: 'No quotas, no lanes, no error on the stream.',
      a2: 'Adds a backup provider and a latency chart.',
      a3: 'Breakers, a visible terminal error, a ledger, separate lanes.',
      a4: 'Names the page, a shadow rollout, and what enterprise does under the halved budget.',
    },
  ],
  solutionNotes: {
    breakdown: [
      'Chat and batch in different lanes.',
      'Fallback only before the first token. After that, a visible terminal error. No second stream.',
      'The ledger counts tokens as they stream, including discarded ones. Enterprise does not inherit the cheap model.',
    ],
    chosen: 'Breakers, fallback only before the first token, quotas during the stream, separate lanes.',
    rejected: 'Unlimited retries. Replaying a cached stream. Quota checked only at the door. Silent downgrade.',
    cost: 'A mid-stream failure is a visible error. Enterprise may wait or fail instead of getting a cheaper answer.',
    evidence: [
      'Kill provider A after 200 tokens: one error, those tokens on the ledger, no second stream.',
      'Kill it before the first token: one bounded retry, then provider B, still one stream.',
      'Enterprise does not route to the cheap model when that is the only healthy one.',
    ],
    rollout: [
      'Shadow the breaker and the ledger. Route as today.',
      'Enable pre-token fallback for one team, then quota in warn mode, then block mode.',
      'Rollback turns fallback and quota blocking off. The ledger can keep recording.',
    ],
  },
  sources: [
    {
      label: 'Coinbase, on judgment versus a reference architecture in under a minute',
      href: 'https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding',
    },
    {
      label: 'Travis Boudreaux, on changing constraints until a memorized design breaks',
      href: 'https://travisboudreaux.com/articles/the-coding-interview-inverted/',
    },
  ],
};
