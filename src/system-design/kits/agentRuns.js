import { makeDiagram, node } from '../diagramModel';

const context = makeDiagram(
  [
    node('emp', 36, 150, 'Employee', 'starts a run'),
    node('plat', 280, 132, 'Platform', 'you design this', 200, 100),
    node('tools', 580, 56, 'Internal tools', 'money, mail, records'),
    node('human', 580, 250, 'Approver', 'may wait overnight'),
  ],
  [
    { id: 'c-emp-plat', from: 'emp', fromSide: 'right', to: 'plat', toSide: 'left', route: 'straight' },
    { id: 'c-plat-tools', from: 'plat', fromSide: 'right', to: 'tools', toSide: 'left', route: 'h' },
    { id: 'c-plat-human', from: 'plat', fromSide: 'right', to: 'human', toSide: 'left', route: 'h' },
  ]
);

const naive = makeDiagram(
  [
    node('user', 24, 48, 'Employee', 'one HTTP call'),
    node('api', 280, 48, 'Request handler', 'stateless'),
    node('mem', 536, 40, 'Process memory', 'plan in the prompt', 220, 86),
    node('tools', 836, 48, 'Tools', 'retry on timeout'),
    node('dash', 536, 292, 'Monthly chart', 'looks at spend later', 220, 86),
  ],
  [
    { id: 'n-user-api', from: 'user', fromSide: 'right', to: 'api', toSide: 'left', route: 'straight' },
    { id: 'n-api-mem', from: 'api', fromSide: 'right', to: 'mem', toSide: 'left', route: 'straight' },
    { id: 'n-mem-tools', from: 'mem', fromSide: 'right', to: 'tools', toSide: 'left', route: 'straight', label: 'retry' },
    { id: 'n-mem-dash', from: 'mem', fromSide: 'bottom', to: 'dash', toSide: 'top', route: 'straight', label: 'after the fact' },
  ]
);

const staff = makeDiagram(
  [
    node('user', 24, 48, 'Employee', 'starts or stops'),
    node('log', 230, 36, 'Run record', 'multi-AZ record', 200, 86),
    node('worker', 500, 48, 'Workers', 'replaceable'),
    node('tools', 730, 48, 'Tools', 'key on each effect'),
    node('budget', 500, 250, 'Run budget', 'stops the loop', 180, 72),
    node('approve', 230, 250, 'Approval row', 'survives the wait'),
  ],
  [
    { id: 's-user-log', from: 'user', fromSide: 'right', to: 'log', toSide: 'left', route: 'straight' },
    { id: 's-log-worker', from: 'log', fromSide: 'right', to: 'worker', toSide: 'left', route: 'straight' },
    { id: 's-worker-tools', from: 'worker', fromSide: 'right', to: 'tools', toSide: 'left', route: 'straight' },
    { id: 's-worker-budget', from: 'worker', fromSide: 'bottom', to: 'budget', toSide: 'top', route: 'straight' },
    { id: 's-log-appr', from: 'log', fromSide: 'bottom', to: 'approve', toSide: 'top', route: 'straight' },
    { id: 's-appr-log', from: 'approve', fromSide: 'right', to: 'budget', toSide: 'left', route: 'straight', label: 'resume' },
  ]
);

export const agentRunsKit = {
  diagrams: { context, naive, staff },
  briefing: [
    {
      id: 'run-b1',
      kicker: 'Opening',
      title: 'Blank page, shared platform',
      caption:
        'Runs last minutes or hours, call tools, and sometimes wait for a person. They own the platform. Teams own the agent logic.',
      diagram: 'context',
      active: ['emp', 'plat'],
      packets: ['c-emp-plat'],
      badges: [{ node: 'plat', text: 'blank on purpose' }],
    },
    {
      id: 'run-b2',
      kicker: 'The prompt',
      title: 'The demand, not a design',
      caption:
        'Tools can charge money or change records. One runaway run must not drain the others. Deploys happen mid-run.',
      diagram: 'context',
      active: ['plat', 'tools', 'human'],
      packets: ['c-plat-tools', 'c-plat-human'],
      bullets: [
        'Approvals can wait overnight.',
        'A restart must not repeat a side effect.',
        'A run has to be stoppable.',
        'Afterward, show what it did and what it cost.',
      ],
    },
    {
      id: 'run-b3',
      kicker: 'The ask',
      title: 'Scope is the first answer',
      caption:
        'What does the platform refuse to own? After each change: what stays, what moves, what they gave up.',
      diagram: null,
      bullets: [
        'A second team should add a tool without going around the platform.',
        'They choose storage and execution. They also name what they rejected.',
      ],
    },
    {
      id: 'run-b4',
      kicker: 'Live twist, about minute 20',
      title: 'Finance halves the monthly budget',
      caption:
        'Not in the PDF. Finance halves the budget. Which runs no longer exist?',
      diagram: 'context',
      active: ['plat'],
      failing: ['plat'],
      badges: [{ node: 'plat', text: 'half the money' }],
    },
    {
      id: 'run-b5',
      kicker: 'Live twist, about minute 32',
      title: 'Usage triples next quarter',
      caption:
        'Usage triples. How is one team stopped from taking the pool?',
      diagram: 'context',
      active: ['emp', 'plat', 'tools'],
      failing: ['tools'],
      packets: ['c-emp-plat', 'c-plat-tools'],
      badges: [{ node: 'tools', text: '3x calls' }],
    },
    {
      id: 'run-b6',
      kicker: 'Live twist, about minute 42',
      title: 'One zone is gone mid-approval',
      caption:
        'One zone is down. Runs were mid-approval. Where is the wait stored, and what is not repeated?',
      diagram: 'context',
      active: ['human', 'plat'],
      failing: ['plat'],
      packets: ['c-plat-human'],
      edgeTone: { 'c-plat-human': 'bad' },
      badges: [{ node: 'human', text: 'wait must survive' }],
    },
  ],
  solution: [
    {
      id: 'run-s1',
      phase: 'naive',
      phaseLabel: 'Naive AI default',
      kicker: 'Broken default',
      title: 'A stateless request with a long prompt',
      caption:
        'Each run is an HTTP request. The plan lives in the process. A monthly chart explains the bill later.',
      diagram: 'naive',
      active: ['api', 'mem', 'tools'],
      packets: ['n-user-api', 'n-api-mem', 'n-mem-tools'],
      badges: [{ node: 'mem', text: 'state in the process' }],
    },
    {
      id: 'run-s2',
      phase: 'naive',
      phaseLabel: 'Naive AI default',
      kicker: 'Failure',
      title: 'A dead worker repeats the side effect',
      caption:
        'The worker dies after a charge and before recording it. The retry charges again. Approvals vanish with the process.',
      diagram: 'naive',
      active: ['mem', 'tools'],
      failing: ['mem', 'tools'],
      packets: ['n-mem-tools'],
      edgeTone: { 'n-mem-tools': 'bad' },
      badges: [{ node: 'tools', text: 'second charge' }],
    },
    {
      id: 'run-s3',
      phase: 'naive',
      phaseLabel: 'Naive AI default',
      kicker: 'Failure',
      title: 'The chart is not a budget',
      caption:
        'A smaller budget does not change this path. The chart notices the spend after the tools have run.',
      diagram: 'naive',
      active: ['dash'],
      failing: ['dash', 'mem'],
      packets: ['n-mem-dash'],
      edgeTone: { 'n-mem-dash': 'bad' },
      badges: [{ node: 'dash', text: 'too late' }],
    },
    {
      id: 'run-s4',
      phase: 'staff',
      phaseLabel: 'Staff-level solution',
      kicker: 'Fix',
      title: 'The run record is the source of truth',
      caption:
        'Write the tool result before moving on. A replay does not call the tool again.',
      diagram: 'staff',
      active: ['log', 'worker', 'tools'],
      packets: ['s-user-log', 's-log-worker', 's-worker-tools'],
      badges: [{ node: 'log', text: 'replay skips the tool' }],
    },
    {
      id: 'run-s5',
      phase: 'staff',
      phaseLabel: 'Staff-level solution',
      kicker: 'Fix',
      title: 'Approvals are rows, zones are not memory',
      caption:
        'An approval is a row. When a zone dies, another worker reads it. A stored tool result is not repeated.',
      diagram: 'staff',
      active: ['log', 'approve', 'worker'],
      packets: ['s-log-appr', 's-appr-log', 's-log-worker'],
      badges: [{ node: 'approve', text: 'survives the zone' }],
    },
    {
      id: 'run-s6',
      phase: 'staff',
      phaseLabel: 'Staff-level solution',
      kicker: 'Fix',
      title: 'Budget inside the loop, and a cut list',
      caption:
        'Cap each run before the next step. When the month is halved, name what you drop. Unregistered side effects are refused.',
      diagram: 'staff',
      active: ['budget', 'worker', 'log', 'tools', 'approve'],
      packets: ['s-worker-budget', 's-worker-tools', 's-log-worker'],
      badges: [{ node: 'budget', text: 'stops the next step' }],
    },
  ],
  pacing: [
    { at: '0-12 min', text: 'Framing. What does the platform own? What can a tool do? What will you not let a team build beside it?' },
    { at: '12-20 min', text: 'First design. Note whether state lives in a record, a process, or a chat transcript.' },
    { at: '20-30 min', text: 'Twist: monthly budget halved. What did they cut?' },
    { at: '30-40 min', text: 'Twist: usage triples next quarter. Quotas, queueing, and noisy neighbors.' },
    { at: '40-50 min', text: 'Twist: one zone is down, runs were mid-approval. Where is the wait, and what is not repeated?' },
    { at: '50-60 min', text: 'Decision record, the page, and how a second team adopts the tool contract.' },
  ],
  probes: [
    'A tool call succeeded and the worker died before acknowledging it. How many charges does the customer see?',
    'An approval arrives 20 hours later. What still exists?',
    'Which runs do you refuse after the budget cut?',
    'A team wants to call the payment API from its own worker, outside your log. What makes that visible?',
  ],
  flags: {
    green: [
      'The run record is the source of truth, not the process.',
      'A per-run cap inside the loop, not a monthly chart.',
      'After the budget cut, names what they drop.',
    ],
    red: [
      'Stateless handlers for hour-long runs.',
      'Retries a charge because the worker crashed.',
      'Answers the zone twist with "restart the runs".',
    ],
  },
  aiHelp: [
    'Comparing a workflow engine with a smaller run log.',
    'Listing which tools must not run twice.',
  ],
  aiMislead: [
    'Treating the run as a stateless request with the plan in memory.',
    'When the budget changes, patching a label instead of dropping scope.',
  ],
  rubric: [
    {
      dimension: 'Problem framing',
      a1: 'Designs an agent and never says what the platform refuses.',
      a2: 'Lists components with no boundary around team logic.',
      a3: 'Platform owns state, budgets, and tool admission. Teams own the prompt inside those rules.',
      a4: 'Cuts scope under the halved budget, and says how the next team adds a tool.',
    },
    {
      dimension: 'Verified vs assumed',
      a1: 'Assumes the process stays up.',
      a2: 'After the zone twist, says "we retry".',
      a3: 'States which tools are unsafe to repeat, and that deploys happen mid-run.',
      a4: 'Each twist retires an assumption, and they say which box is now wrong.',
    },
    {
      dimension: 'AI critique and judgment',
      a1: 'Accepts a stateless request plus a monthly chart.',
      a2: 'Adds a queue in front of the same in-memory worker.',
      a3: 'Rejects retry-on-timeout for side effects, and says why the crash double-charges.',
      a4: 'Overrides the execution model after each twist, and says so.',
    },
    {
      dimension: 'Architecture and operations',
      a1: 'No stop button, no record of spend.',
      a2: 'Persists the conversation and adds a cost chart.',
      a3: 'Durable step results, keys on effects, per-run caps, approval rows.',
      a4: 'Multi-AZ record, team quotas, and a rollback that does not delete the log.',
    },
  ],
  solutionNotes: {
    breakdown: [
      'A run row holds status, caps, and step results. The chat is not the record.',
      'A second attempt sees the stored tool result and does not call again.',
      'Caps are checked before the next step. An approval is a row that can wait overnight.',
    ],
    chosen: 'Durable run record, stateless workers, keys on side effects, a per-run budget, approvals as stored waits.',
    rejected: 'Stateless HTTP as the run. State in the model context. A monthly chart as the only budget.',
    cost: 'An extra write per step. Long runs become opt-in when the month is tight.',
    evidence: [
      'Kill the worker after a tool returns. Replay calls it zero extra times.',
      'An approval 20 hours later continues once, on a different worker.',
      'Fail one zone. Waiting approvals still complete.',
    ],
    rollout: [
      'One team, read-only tools, tiny caps.',
      'Then side effects, with keys required and quotas on from day one.',
      'Rollback stops new runs and drains recorded ones. Do not delete the log.',
    ],
  },
  sources: [
    {
      label: 'Travis Boudreaux, greenfield with constraint changes (budget, volume, availability zone)',
      href: 'https://travisboudreaux.com/articles/the-coding-interview-inverted/',
    },
    {
      label: 'Temporal, on durable execution for long-running agent work',
      href: 'https://temporal.io/blog/ai-framework-integrations',
    },
    {
      label: 'Anthropic, Scaling Managed Agents (long-running work and approvals as a design input)',
      href: 'https://www.anthropic.com/research/managed-agents',
    },
  ],
};
