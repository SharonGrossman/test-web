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
        'Two providers, one client stream, outages reaching users. The candidate designs the gateway. They are not handed a diagram, an incident log, or your twists.',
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
        'Clients speak server-sent events and will not change this quarter. Chat and a nightly batch tenant will share the gateway. Tokens you generate and discard still cost money.',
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
        'Ask them to say what is in and what is out before the assistant draws boxes. An AI assistant is available the whole time. Tell them the constraints will change, and that you will grade the revision.',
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
        'Not in the candidate PDF. After they have a design: Provider A drops the connection after the client has already received 200 tokens. Ask what the client sees, what you pay for, and whether a second stream starts.',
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
        'Finance halves the monthly token budget. Ask what they stop doing, not only which knob they turn. A memorized diagram usually survives this by renaming a box.',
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
        'Enterprise needs a reserved share and a higher quality floor. Falling through to the cheap model is not acceptable for that tier. Ask whether enterprise inherits the fallback they already drew.',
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
        'The default draft falls over to another provider on any error, retries without a bound, and caches the full response so a streaming call can be replayed. It checks quota once, when the request starts.',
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
        'Provider A dies after 200 tokens. The cache replays from the start and the retry loop opens a second stream. The client can concatenate two answers. You pay for both, including the tokens you throw away.',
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
        'Halving the budget does not help if retries are unbounded and a long stream is only checked at the door. Enterprise silently inherits the cheap fallback. The draft patches a label and keeps the same flow.',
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
        'Breakers per provider. If no token has been sent, one bounded retry, then the other provider, and still one stream. If tokens have started, do not open a second stream. End this one with a terminal error the client can see.',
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
        'Quota is per tier and is decremented as tokens stream, not only at admission. When the cap hits, the stream stops with a typed error and the ledger keeps the spend. A cached replay is not a fallback strategy.',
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
        'Chat and batch are separate lanes. Enterprise is pinned to the quality pool and may queue or reject. It does not inherit the cheap model. After the budget cut, name what you drop: default model, max output, or who may run batch at all.',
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
      'Splits "nothing sent yet" from "tokens already on the wire" before you name it.',
      'Counts discarded tokens as cost.',
      'Separates batch and interactive, or does it the moment the batch tenant is in the prompt.',
      'After the budget cut, names a capability they would remove.',
      'Enterprise does not inherit the cheap fallback.',
    ],
    red: [
      'Unlimited retries, or fallback on any error including a half-sent stream.',
      'Caches the full stream and replays it as a second answer.',
      'One global quota, checked only at request start.',
      'Silent downgrade for the enterprise tier.',
      'Redraws the same picture after each twist and only changes a label.',
    ],
  },
  aiHelp: [
    'Listing provider failure modes and the shape of a terminal server-sent error event.',
    'Comparing breaker thresholds and a first sketch of tier numbers.',
    'A first diagram, which the candidate should then be willing to throw parts of away.',
  ],
  aiMislead: [
    'Automatic fallback on any error, with retries that have no budget.',
    'Caching a full response and replaying it for a streaming call.',
    'A quota check only at admission, which a long stream walks past.',
    'Patching the diagram when the constraint changes, instead of revisiting the routing rule.',
  ],
  rubric: [
    {
      dimension: 'Problem framing',
      a1: 'Starts drawing providers and a box labeled gateway.',
      a2: 'Lists requirements back, including streaming and fallback, with no cut.',
      a3: 'States non-goals (no new client protocol, no resume unless a provider supports it) and a first-token target for chat.',
      a4: 'Cuts scope the scale does not need yet, and says what a third provider must not force them to rewrite.',
    },
    {
      dimension: 'Verified vs assumed',
      a1: 'Treats provider behavior as whatever the diagram needs.',
      a2: 'Assumes retries are safe and says so only if asked.',
      a3: 'Marks assumptions: provider retry behavior, whether a provider can resume a stream, and token accounting granularity.',
      a4: 'Uses a twist to test an assumption out loud and changes the design where the assumption died.',
    },
    {
      dimension: 'AI critique and judgment',
      a1: 'Ships the assistant\'s fallback-and-cache draft.',
      a2: 'Objects that "caching can be stale" and leaves the retry loop in place.',
      a3: 'Rejects replay-after-partial-stream and unbounded retries, with the duplicate-token failure in words.',
      a4: 'After each twist, says what stays, what changes, and which assistant suggestion they are now overriding.',
    },
    {
      dimension: 'Architecture and operations',
      a1: 'No quotas, no lanes, no failure signal on the stream.',
      a2: 'Adds a backup provider and a dashboard of latency.',
      a3: 'Breakers, a visible terminal error, ledger entries for partial streams, and separate lanes.',
      a4: 'Names the page (breaker open, quota burn, duplicate-stream count), a shadow rollout, and the enterprise reject-or-queue policy under the halved budget.',
    },
  ],
  solutionNotes: {
    breakdown: [
      'Admission puts chat and batch in different lanes so a nightly flood cannot take every worker.',
      'Routing uses per-provider breakers and health. Fallback to the other provider is allowed only when the client has received nothing.',
      'After the first token, a provider failure ends the stream with a terminal event. The client does not silently receive a second answer glued on.',
      'The ledger records tokens per tier and per stream, including tokens discarded after a failure. Crossing the cap stops the stream.',
      'Enterprise is a separate route: pinned provider set, reserved capacity, queue or reject when that pool is saturated. No silent move to the cheap model.',
    ],
    chosen: 'Breakers, fallback only before the first token, a hard stop after that, quotas enforced during the stream, and separate lanes.',
    rejected: 'Unlimited retries. Caching a stream and replaying it. Quota checked only at the door. Silent downgrade for enterprise.',
    cost: 'A mid-stream failure is a visible error, which is worse UX than a magical resume, and it is honest. Resume only if a specific provider supports it. Enterprise requests may wait or fail instead of getting a cheaper answer.',
    evidence: [
      'Kill provider A after 200 tokens: one terminal error, ledger shows those tokens, no second stream, no doubled client render.',
      'Kill provider A before the first token: one bounded retry, then provider B, still one stream.',
      'Run a stream into a tier cap: it stops with a typed error and no further provider calls.',
      'Flood the batch lane: chat time-to-first-token stays inside the budget you wrote down.',
      'Enterprise request while the cheap model is the only healthy one: it does not route there.',
    ],
    rollout: [
      'Shadow mode: log the breaker and ledger decision, but route as the product does today.',
      'Enable pre-token fallback for one internal team.',
      'Turn quota on in warn mode, then in block mode.',
      'Add the enterprise route only after the terminal error event is in the client.',
      'Rollback flags: disable fallback, then disable quota blocking. Streams become a direct proxy again. The ledger can keep recording.',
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
