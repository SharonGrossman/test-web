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
    'Hand this over around minute 15. Say that it may contain mistakes. The unique index is a fine idea. The exactly-once claim, confirming from the webhook, and dropping reconciliation are the defects.',
  briefing: [
    {
      id: 'pay-b1',
      kicker: 'Opening',
      title: 'The situation',
      caption:
        'A holiday sale is expected to bring about 10x volume. Product says orders should never get stuck. The candidate is looking at a system that already runs, not a blank page.',
      diagram: 'starter',
      active: ['checkout', 'api'],
      packets: ['e-co-api'],
    },
    {
      id: 'pay-b2',
      kicker: 'Starter system',
      title: 'Checkout writes pending',
      caption:
        'Checkout calls the orders API, which writes the order in Postgres and leaves it pending. Postgres stays the system of record. There is no rewrite window.',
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
        'The provider sends webhooks at least once, and not always in order. The handler writes a payment row. Nothing dedupes a retry.',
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
        'Every 30 seconds a worker confirms the order if the latest payment row says captured, then emits a warehouse event and an email. A restart in the middle of a batch has already double-sent those events.',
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
        'Walk the log before any design. Duplicates on 12 September, a refund that lost the race on 3 October, two thousand orders stuck on 18 November, and a double warehouse event on 22 November.',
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
        'Turn "never stuck" into a target you can measure. Say what was verified and what is still assumed. Propose the smallest change that survives duplicates, reordering, and an outage, plus how it ships. The AI proposal comes later, and it may be wrong.',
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
        'The assistant puts an exactly-once queue between the webhook and the worker, and confirms the order from the webhook itself. It deletes reconciliation because the queue "covers it".',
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
        'Provider retries are normal. The queue can dedupe its own topic and still leave two payment rows. A refund that arrives before capture confirms the order, then gets ignored. The 3 October incident already happened.',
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
        'During the 40 minute outage the queue is idle. About 2,000 orders stay pending. Confirming from the webhook cannot heal them, and the hand edits in November already confirmed a few orders the provider had not captured.',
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
        'Keep the unique index the assistant suggested. Store the provider event id in an inbox so a retry is one row. That is necessary and it is not sufficient. The queue is no longer the design.',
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
        'Pending can move to paid, and paid can move to confirmed. A refund is legal from paid or confirmed, so a refund that wins the race cannot be dropped. The webhook is an input, not the decision to confirm.',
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
        'A reconciler asks the provider about paid orders that are still pending. Page on the age of the oldest pending order the provider already shows as captured. Ship it in shadow. Rollback returns confirmation to the poller. The inbox keeps recording.',
      diagram: 'staff',
      active: ['recon', 'provider', 'sm', 'order'],
      packets: ['s-recon-pr', 's-recon-sm', 's-sm-order'],
      badges: [{ node: 'order', text: 'oldest pending' }],
    },
  ],
  pacing: [
    { at: '0-8 min', text: 'Read the diagram together. Trace one order from checkout to the warehouse event. Ask what they would open first.' },
    { at: '8-15 min', text: 'Clarify. Turn "never stuck" into a number: confirmed within N minutes, or paged. Ask who is the source of truth for "paid".' },
    { at: '15-25 min', text: 'Hand over the AI proposal. Ask which lines they keep, which they reject, and which incident is the evidence.' },
    { at: '25-40 min', text: 'Design. Dedupe, legal transitions, and a path that heals an outage without a second email.' },
    { at: '40-50 min', text: 'Rollout, the metric, repair of the November orders, and rollback.' },
    { at: '50-60 min', text: 'Defend. Optional last probe: the refund webhook arrives first. What is the order status after each event?' },
  ],
  probes: [
    'Which incident shows the webhook is not the source of truth?',
    'The worker dies after writing a payment row and before the warehouse event. What should happen on restart?',
    'How do you repair the November orders without a second confirmation email?',
    'The assistant says the queue is exactly-once. Exactly once relative to what: the topic, the order row, the email, or the warehouse?',
  ],
  flags: {
    green: [
      'Asks what "never stuck" means in minutes, and for which orders.',
      'Uses the October refund to reject "confirm when the webhook says captured".',
      'Keeps the unique index and rejects the exactly-once story.',
      'Names a metric, a shadow period, and a flag that returns confirmation to the poller.',
    ],
    red: [
      'Draws a new broker and moves on.',
      'Treats exactly-once as a product setting that covers Postgres, email, and the warehouse.',
      'Confirms from the webhook and never mentions the refund incident.',
      'Repairs the 2,000 by re-sending every email, or leaves them out of the design.',
      'Polls faster and calls the design done.',
    ],
  },
  aiHelp: [
    'Listing the failure cases that are already in the log.',
    'Drafting the table of legal status transitions.',
    'A rough 10x write estimate, so they can decide Postgres is still enough.',
  ],
  aiMislead: [
    'An exactly-once queue treated as exactly-once for the order, the email, and the warehouse.',
    'Confirming from the webhook alone, with no comparison back to the provider.',
    'Deleting reconciliation, repair, paging, and rollback as "implementation detail".',
  ],
  rubric: [
    {
      dimension: 'Problem framing',
      a1: 'Accepts "never stuck" and "10x" as the spec.',
      a2: 'Says orders should confirm quickly, without a number or a non-goal.',
      a3: 'Sets a target such as "captured orders leave pending within N minutes, or page" and leaves unrelated scale work out.',
      a4: 'Names who feels the lag (customer, warehouse, support) and what the sale does not require, such as a new database.',
    },
    {
      dimension: 'Verified vs assumed',
      a1: 'Retells the diagram and skips the log.',
      a2: 'Mentions one incident as color, then designs from memory.',
      a3: 'Ties each design choice to a specific incident and says what is still unknown, such as provider lookup rate limits.',
      a4: 'Finds the tension between the hand edits and the log: some "confirmed" November orders were not captured.',
    },
    {
      dimension: 'AI critique and judgment',
      a1: 'Adopts the proposal, including exactly-once and confirming from the webhook.',
      a2: 'Rejects the whole proposal, including the unique index, or only nitpicks wording.',
      a3: 'Keeps the unique index, rejects exactly-once as the guarantee, and explains the October refund as the failure path.',
      a4: 'Ranks the defects: wrong source of truth first, missing reconciliation second, and names the absent rollback.',
    },
    {
      dimension: 'Architecture and operations',
      a1: 'No rollout, no metric, no repair.',
      a2: 'Adds a queue or a faster poll and says "then we monitor".',
      a3: 'Ships behind a flag, shadows the new decision against the poller, and repairs November from the provider without a second email.',
      a4: 'Sets the page, the capacity limit of the reconciler, and who is on call during the sale. Rollback does not lose events already in the inbox.',
    },
  ],
  solutionNotes: {
    breakdown: [
      'Inbox: persist the provider event id before any status change. A retry updates nothing if that id is already stored.',
      'Transitions: pending to paid, paid to confirmed, and refund from paid or confirmed. Confirmation is a decision on the order, not a field copied off the webhook.',
      'Reconciler: for orders paid in your database and still not confirmed, ask the provider. The provider wins disagreements. This is also the repair tool for November.',
      'Effects: warehouse event and email happen once, from the transition, with their own dedupe key. A poller restart cannot emit them twice.',
      'Keep the poller until the new path has been shadowing. Do not run both as writers.',
    ],
    chosen: 'Event inbox, explicit transitions, and a reconciler against the provider. Postgres stays.',
    rejected: 'Exactly-once queue as the guarantee. Confirming from the webhook. Polling faster. A new database before the sale.',
    cost: 'Confirmation can lag by the reconciler interval, on the order of a couple of minutes. You operate one extra job. The unique index does not, by itself, order a refund and a capture.',
    evidence: [
      'Fixture for each incident: duplicate webhook, refund-before-capture, provider timeout, worker killed mid-batch.',
      'Assert one payment row, one email, and one warehouse event under retries.',
      'Assert a refund that arrives first never passes through confirmed-and-ignored.',
      'Load the sale shape far enough to show the reconciler keeps up, and that oldest-pending age stays under the page threshold.',
    ],
    rollout: [
      'Shadow: write the inbox and the reconciler decision. The poller is still the only writer of "confirmed".',
      'Compare the two decisions for a week, including a forced provider error in a lower environment.',
      'Move a slice of new orders to the new writer. Watch oldest-pending age and duplicate emails.',
      'Rollback is a flag back to the poller. The inbox keeps recording so events are not dropped.',
      'Repair November with the reconciler. If the provider does not show captured, do not confirm and do not email again.',
    ],
  },
  sources: [
    {
      label: 'Denis Nerush, Geektime, on an orders app where paid orders stay pending',
      href: 'https://www.geektime.co.il/coding-interviews-ai-era-guide/',
    },
    {
      label: 'The extension here is a system and an incident log, not a codebase. The scenario is invented.',
      href: 'https://www.geektime.co.il/coding-interviews-ai-era-guide/',
    },
  ],
};
