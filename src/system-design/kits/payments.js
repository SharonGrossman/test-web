import { makeDiagram, node } from '../diagramModel';

const starter = makeDiagram(
  [
    node('checkout', 36, 48, 'Checkout', 'client'),
    node('api', 268, 48, 'Orders API', 'creates the order'),
    node('db', 520, 36, 'Postgres', 'orders, payments', 196, 86),
    node('provider', 36, 248, 'Provider', 'at least once'),
    node('hook', 268, 248, 'Webhook', 'writes a payment row'),
    node('worker', 520, 268, 'Poller', 'every 30 seconds', 196, 74),
  ],
  [
    { id: 'e-co-api', from: 'checkout', fromSide: 'right', to: 'api', toSide: 'left', route: 'straight' },
    { id: 'e-api-db', from: 'api', fromSide: 'right', to: 'db', toSide: 'left', route: 'straight', label: 'pending' },
    { id: 'e-pr-hook', from: 'provider', fromSide: 'right', to: 'hook', toSide: 'left', route: 'straight' },
    { id: 'e-hook-db', from: 'hook', fromSide: 'top', to: 'db', toSide: 'bottom', route: 'straight', label: 'payment row' },
    { id: 'e-worker-db', from: 'worker', fromSide: 'top', to: 'db', toSide: 'bottom', route: 'straight', label: 'confirm' },
  ]
);

const naive = makeDiagram(
  [
    node('provider', 24, 48, 'Provider', 'retries are normal'),
    node('hook', 280, 48, 'Webhook', 'confirms on capture'),
    node('queue', 536, 40, 'Exactly-once queue', 'the whole plan', 210, 86),
    node('worker', 826, 48, 'Worker', 'applies the event'),
    node('order', 536, 280, 'Order row', 'confirmed from webhook', 210, 86),
  ],
  [
    { id: 'n-pr-hook', from: 'provider', fromSide: 'right', to: 'hook', toSide: 'left', route: 'straight' },
    { id: 'n-hook-q', from: 'hook', fromSide: 'right', to: 'queue', toSide: 'left', route: 'straight' },
    { id: 'n-q-worker', from: 'queue', fromSide: 'right', to: 'worker', toSide: 'left', route: 'straight' },
    { id: 'n-worker-order', from: 'worker', fromSide: 'bottom', to: 'order', toSide: 'right', route: 'v', label: 'confirm' },
    { id: 'n-hook-order', from: 'hook', fromSide: 'bottom', to: 'order', toSide: 'left', route: 'v', label: 'confirm now' },
  ]
);

const staff = makeDiagram(
  [
    node('provider', 24, 48, 'Provider', 'source of truth'),
    node('inbox', 280, 48, 'Event inbox', 'dedupe by event id'),
    node('sm', 536, 40, 'Allowed transitions', 'status rules', 220, 86),
    node('order', 836, 48, 'Order', 'pending age is paged'),
    node('recon', 280, 292, 'Reconciler', 'asks the provider'),
  ],
  [
    { id: 's-pr-in', from: 'provider', fromSide: 'right', to: 'inbox', toSide: 'left', route: 'straight' },
    { id: 's-in-sm', from: 'inbox', fromSide: 'right', to: 'sm', toSide: 'left', route: 'straight' },
    { id: 's-sm-order', from: 'sm', fromSide: 'right', to: 'order', toSide: 'left', route: 'straight' },
    { id: 's-recon-pr', from: 'recon', fromSide: 'left', to: 'provider', toSide: 'bottom', route: 'v', label: 'lookup' },
    { id: 's-recon-sm', from: 'recon', fromSide: 'right', to: 'sm', toSide: 'bottom', route: 'h', label: 'heal' },
  ]
);

const proposal = [
  'Put a managed queue with exactly-once delivery between the webhook handler and the worker.',
  'Confirm the order as soon as the webhook says captured, so you do not wait for the poller.',
  'Drop any reconciliation job. The queue guarantee makes it unnecessary.',
  'Add a unique index on order id in the payments table.',
];

export const paymentsKit = {
  diagrams: { starter, naive, staff },
  proposal,
  proposalNote:
    'Hand this over around minute 15. The unique index is fine. Exactly-once, confirming from the webhook, and dropping reconciliation are not.',
  briefing: [
    {
      id: 'pay-b1',
      kicker: 'Opening',
      title: 'The situation',
      caption:
        'About 10x volume. Orders should never get stuck. The system already runs.',
      diagram: 'starter',
      active: ['checkout', 'api'],
      packets: ['e-co-api'],
    },
    {
      id: 'pay-b2',
      kicker: 'Starter system',
      title: 'Checkout writes pending',
      caption:
        'Checkout writes a pending order in Postgres. Postgres stays.',
      diagram: 'starter',
      active: ['checkout', 'api', 'db'],
      packets: ['e-co-api', 'e-api-db'],
      badges: [{ node: 'db', text: 'order pending' }],
    },
    {
      id: 'pay-b3',
      kicker: 'Starter system',
      title: 'Webhooks write payment rows',
      caption:
        'Webhooks arrive at least once, and not always in order. A retry is not deduped.',
      diagram: 'starter',
      active: ['provider', 'hook', 'db'],
      packets: ['e-pr-hook', 'e-hook-db'],
      badges: [{ node: 'hook', text: 'retries are normal' }],
    },
    {
      id: 'pay-b4',
      kicker: 'Starter system',
      title: 'A poller confirms',
      caption:
        'Every 30 seconds a worker confirms from the payment row, then emails and tells the warehouse. A restart has already sent those twice.',
      diagram: 'starter',
      active: ['worker', 'db'],
      packets: ['e-worker-db'],
      badges: [{ node: 'worker', text: 'restart mid-batch' }],
    },
    {
      id: 'pay-b5',
      kicker: 'Incident log',
      title: 'Four incidents, already true',
      caption:
        'Read the log before designing: duplicates, a refund that lost the race, 2,000 stuck orders, a double warehouse event.',
      diagram: 'starter',
      active: ['hook', 'worker', 'db'],
      failing: ['worker'],
      packets: ['e-hook-db', 'e-worker-db'],
      bullets: [
        '12 Sep: retries created two payment rows and two emails.',
        '3 Oct: refund arrived before capture. The order was confirmed and the refund was ignored.',
        '18 Nov: 40 minute provider outage. About 2,000 orders stayed pending and were edited by hand.',
        '22 Nov: worker restarted mid-batch. Warehouse events duplicated.',
      ],
    },
    {
      id: 'pay-b6',
      kicker: 'The ask',
      title: 'What the candidate owes you',
      caption:
        'Turn "never stuck" into a number. The AI proposal comes later, and it may be wrong.',
      diagram: null,
      bullets: [
        'Postgres stays.',
        'No downtime window before the sale.',
        'Do not confirm an order the provider does not show as captured.',
        'November still needs a repair path.',
      ],
    },
  ],
  solution: [
    {
      id: 'pay-s1',
      phase: 'naive',
      phaseLabel: 'Naive AI default',
      kicker: 'Broken default',
      title: 'Exactly-once, then confirm',
      caption:
        'An exactly-once queue, confirm from the webhook, and drop reconciliation because the queue "covers it".',
      diagram: 'naive',
      active: ['hook', 'queue', 'worker', 'order'],
      packets: ['n-pr-hook', 'n-hook-q', 'n-q-worker', 'n-worker-order', 'n-hook-order'],
      badges: [{ node: 'queue', text: 'claims the whole guarantee' }],
    },
    {
      id: 'pay-s2',
      phase: 'naive',
      phaseLabel: 'Naive AI default',
      kicker: 'Failure',
      title: 'Retries and a late refund',
      caption:
        'The queue can dedupe its topic and still miss a late refund. 3 October already happened.',
      diagram: 'naive',
      active: ['hook', 'order'],
      failing: ['hook', 'queue', 'order'],
      packets: ['n-hook-order', 'n-pr-hook'],
      edgeTone: { 'n-hook-order': 'bad', 'n-hook-q': 'bad' },
      badges: [{ node: 'order', text: 'confirmed, refund dropped' }],
    },
    {
      id: 'pay-s3',
      phase: 'naive',
      phaseLabel: 'Naive AI default',
      kicker: 'Failure',
      title: 'The outage has nothing to deliver',
      caption:
        'During the outage the queue is idle. About 2,000 orders stay pending, and confirming from the webhook cannot heal them.',
      diagram: 'naive',
      active: ['provider', 'order'],
      failing: ['provider', 'queue', 'order'],
      packets: [],
      badges: [
        { node: 'provider', text: 'down 40 min' },
        { node: 'order', text: '2,000 stuck' },
      ],
    },
    {
      id: 'pay-s4',
      phase: 'staff',
      phaseLabel: 'Staff-level solution',
      kicker: 'Fix',
      title: 'Dedupe the provider event',
      caption:
        'Keep the unique index. One row per provider event. That is not the whole design.',
      diagram: 'staff',
      active: ['provider', 'inbox'],
      packets: ['s-pr-in'],
      badges: [{ node: 'inbox', text: 'one row per event' }],
    },
    {
      id: 'pay-s5',
      phase: 'staff',
      phaseLabel: 'Staff-level solution',
      kicker: 'Fix',
      title: 'Only legal transitions confirm',
      caption:
        'A refund is legal from paid or confirmed. The webhook is an input, not the decision.',
      diagram: 'staff',
      active: ['inbox', 'sm', 'order'],
      packets: ['s-in-sm', 's-sm-order'],
      badges: [{ node: 'sm', text: 'refund stays legal' }],
    },
    {
      id: 'pay-s6',
      phase: 'staff',
      phaseLabel: 'Staff-level solution',
      kicker: 'Fix',
      title: 'Reconcile, measure, roll back',
      caption:
        'Ask the provider about paid orders still pending. Page on the oldest one. Roll back to the poller. Keep recording.',
      diagram: 'staff',
      active: ['recon', 'provider', 'sm', 'order'],
      packets: ['s-recon-pr', 's-recon-sm', 's-sm-order'],
      badges: [{ node: 'order', text: 'oldest pending' }],
    },
  ],
  pacing: [
    { at: '0-8 min', text: 'Trace one order from checkout to the warehouse event.' },
    { at: '8-15 min', text: 'Turn "never stuck" into a number. Who is the source of truth for paid?' },
    { at: '15-25 min', text: 'Hand over the proposal. Which line do they keep, and which incident is the evidence?' },
    { at: '25-40 min', text: 'Dedupe, legal transitions, and a path that heals an outage without a second email.' },
    { at: '40-50 min', text: 'Metric, repair of the November orders, rollback.' },
    { at: '50-60 min', text: 'The refund arrives first. What is the status after each event?' },
  ],
  probes: [
    'Which incident shows the webhook is not the source of truth?',
    'The worker dies after the payment row and before the warehouse event. What happens on restart?',
    'Exactly once relative to what: the topic, the email, or the warehouse?',
  ],
  flags: {
    green: [
      'Turns "never stuck" into minutes.',
      'Uses the October refund to reject confirming from the webhook.',
      'Keeps the unique index and names a rollback flag.',
    ],
    red: [
      'Draws a new broker and moves on.',
      'Treats exactly-once as covering Postgres, email, and the warehouse.',
      'Polls faster and calls it done.',
    ],
  },
  aiHelp: [
    'Listing the failures already in the log.',
    'A rough 10x estimate, so they can keep Postgres.',
  ],
  aiMislead: [
    'Exactly-once on a queue treated as exactly-once for the order and the email.',
    'Confirming from the webhook, with no check back to the provider.',
  ],
  rubric: [
    {
      dimension: 'Problem framing',
      a1: 'Accepts "never stuck" as the spec.',
      a2: 'Says "confirm quickly" with no number.',
      a3: 'Sets "leave pending within N minutes, or page" and skips a new database.',
      a4: 'Names who feels the lag, and what the sale does not need.',
    },
    {
      dimension: 'Verified vs assumed',
      a1: 'Skips the log.',
      a2: 'Cites one incident, then designs from memory.',
      a3: 'Ties each choice to an incident and names what is still unknown.',
      a4: 'Notices some hand-confirmed November orders were not captured.',
    },
    {
      dimension: 'AI critique and judgment',
      a1: 'Adopts exactly-once and confirming from the webhook.',
      a2: 'Rejects the proposal including the unique index.',
      a3: 'Keeps the index, rejects exactly-once, cites the October refund.',
      a4: 'Ranks source of truth first, missing reconciliation second, and names rollback.',
    },
    {
      dimension: 'Architecture and operations',
      a1: 'No rollout, no metric, no repair.',
      a2: 'Adds a queue and says "then we monitor".',
      a3: 'Shadows against the poller and repairs November without a second email.',
      a4: 'Names the page, who is on call, and a rollback that keeps the inbox.',
    },
  ],
  solutionNotes: {
    breakdown: [
      'One row per provider event, before any status change.',
      'Pending to paid to confirmed. A refund is legal from paid or confirmed.',
      'A reconciler asks the provider. The provider wins. That is also the November repair.',
    ],
    chosen: 'Event inbox, explicit transitions, and a reconciler. Postgres stays.',
    rejected: 'Exactly-once as the guarantee. Confirming from the webhook. Polling faster.',
    cost: 'Confirmation can lag a couple of minutes. You operate one extra job.',
    evidence: [
      'Replay each incident. One payment row, one email, one warehouse event.',
      'A refund that arrives first is never confirmed and then ignored.',
      'Oldest-pending age stays under the page threshold at sale volume.',
    ],
    rollout: [
      'Shadow the new decision. The poller is still the only writer.',
      'Move a slice of orders. Roll back with a flag. The inbox keeps recording.',
      'Repair November from the provider. Do not email again if it was not captured.',
    ],
  },
  sources: [
    {
      label: 'Denis Nerush, Geektime. This kit is an incident log, not his codebase. The scenario is invented.',
      href: 'https://www.geektime.co.il/coding-interviews-ai-era-guide/',
    },
  ],
};
