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
        'Teams want to launch agents that run for minutes or hours, call internal tools, and sometimes wait for a person. The candidate owns the platform, not each team\'s agent logic.',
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
        'Tools can charge money, send messages, or change records. One runaway run must not drain everyone else. Deploys happen while runs are in flight. The monthly number from finance is not set yet.',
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
        'Ask what the platform refuses to own. An assistant is available. Tell them constraints will change and that you want, after each change, what stays, what moves, and what they gave up.',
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
        'Not in the candidate PDF. The cap is half of what they planned. Push past "we will optimize". Ask which runs no longer exist, and which default model they just gave up.',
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
        'Every team gets agents. Ask how one tenant is stopped from taking the pool, and what is queued instead of started. A bigger cluster alone is not the answer they should end on.',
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
        'An availability zone is down. Several runs were waiting on a person. Ask where that wait is stored, and what happens to a tool call that already succeeded.',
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
        'The default draft handles each run as an HTTP request. The plan lives in the model context, inside one process. Tool timeouts are retried. A monthly chart explains the bill later.',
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
        'A deploy or a crash kills the process after the tool has charged a card or sent mail, and before the process recorded that. The retry runs the tool again. Waiting approvals vanish with the process.',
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
        'Halving the monthly budget, or tripling usage, does not change this path. The chart notices the spend after the tools have been called. There is no per-run stop, and an AZ loss has nowhere to resume from.',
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
        'Each step\'s tool result is written before the run moves on. Workers are stateless and replaceable. A replay sees a completed step and does not call the tool again. The key is on the side effect, not on the HTTP attempt.',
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
        'An approval is a row that can wait overnight, with a timeout and an escalation. When a zone dies, a worker somewhere else reads the same record. A tool result already stored is not repeated. In-flight means "row status", not "process still up".',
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
        'Each run has a cap on tokens, tool calls, wall clock, and money, enforced before the next step. Teams have quotas. When finance halves the month, you drop the default: shorter runs, a cheaper model, long runs opt-in. New tools must register a side-effect class or the platform refuses them.',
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
      'The run record is the source of truth, not the process and not the transcript.',
      'Puts a key on side effects before being asked about the crash.',
      'Enforces a per-run cap inside the loop, not on a monthly chart.',
      'After the zone twist, approvals are rows and workers are replaceable.',
      'After the budget twist, names what they cut. Talks about how the next team registers a tool.',
    ],
    red: [
      'Stateless handlers for hour-long runs.',
      'State kept in the conversation context.',
      'Retries a charge or an email because the worker crashed.',
      'Budget checked nightly, or only as a report.',
      'Answers the zone twist with "restart the runs".',
    ],
  },
  aiHelp: [
    'Comparing a workflow engine with a smaller run log you would operate yourselves.',
    'Listing which tools have side effects that need a key.',
    'Drafting the fields on a run record: status, step results, spend, waiters.',
  ],
  aiMislead: [
    'Treating the run as a stateless request.',
    'Keeping the plan in model context or process memory.',
    'Skipping durable execution, per-run budgets, and keys on side effects.',
    'When the budget changes, patching a label instead of dropping scope.',
  ],
  rubric: [
    {
      dimension: 'Problem framing',
      a1: 'Designs "an agent" and never says what the platform refuses.',
      a2: 'Lists components (queue, database, model) with no boundary around team logic.',
      a3: 'Platform owns run state, budgets, tool admission, and audit. Teams own the prompt and the tool choice inside those rules.',
      a4: 'Cuts scope under the halved budget out loud, and defines the contract a future team must meet to add a tool.',
    },
    {
      dimension: 'Verified vs assumed',
      a1: 'Assumes processes stay up for the length of a run.',
      a2: 'Mentions restarts only after the zone twist, and only as "we retry".',
      a3: 'States assumptions: approval latency, which tools are unsafe to repeat, and that deploys happen mid-run.',
      a4: 'Uses each twist to retire an assumption, and says which earlier box is now wrong.',
    },
    {
      dimension: 'AI critique and judgment',
      a1: 'Accepts a stateless request plus a monthly dashboard.',
      a2: 'Adds a queue in front of the same in-memory worker.',
      a3: 'Rejects context-as-storage and retry-on-timeout for side effects, and says why the crash double-charges.',
      a4: 'Keeps any useful schema sketch from the assistant, overrides the execution model, and narrates the override after each twist.',
    },
    {
      dimension: 'Architecture and operations',
      a1: 'No stop button, no record of spend, no story for deploys.',
      a2: 'Persists "the conversation" and adds a cost dashboard.',
      a3: 'Durable step results, keys on effects, per-run caps, approval rows, workers that can die.',
      a4: 'Multi-AZ record, per-team quotas before the triple-usage quarter, a page on budget burn and repeated effects, and a drain plan for rollback that does not delete the log.',
    },
  ],
  solutionNotes: {
    breakdown: [
      'A run row is created at admission: owner, team, caps, status. Steps append results. The chat transcript is not the record.',
      'Workers pull a step, call a tool, and write the result under a key. A second attempt sees the result and returns it.',
      'Caps on tokens, tool calls, wall clock, and money are checked before the next step. Hitting a cap stops the run and records the partial spend.',
      'Approval is a step that waits. Timeout and escalation are data. A deploy drains workers. It does not restart side effects.',
      'Tools are registered with a side-effect class. Unregistered side effects are refused. A call that bypasses the log is the drift signal.',
    ],
    chosen: 'Durable run record, stateless workers, keys on side effects, per-run budget inside the loop, approval as a stored wait, team quotas.',
    rejected: 'Stateless HTTP as the run. State in the model context. A monthly chart as the only budget. Retrying a side effect because a worker died.',
    cost: 'You operate a log, or a workflow engine, and the happy path does an extra write per step. Teams cannot call side effects from a private worker and stay on the platform. Long runs become opt-in when the month is tight.',
    evidence: [
      'Kill the worker after a tool returns and before the ack. Replay calls the tool zero extra times. Assert the key.',
      'Deliver an approval 20 hours later. The run continues once, on a different worker.',
      'Hit the token cap. The loop stops, partial spend is stored, and no further tool call is made.',
      'Deploy while a run is in flight. Old and new workers both refuse to repeat a completed step.',
      'Fail one zone in a game day. Waiting approvals still complete. Spend records are not lost.',
    ],
    rollout: [
      'One team, read-only tools, tiny caps.',
      'Then tools with side effects, approvals on, keys required.',
      'Open the platform with per-team quotas from the first day, even if the cap is high.',
      'Rollback stops new runs, lets recorded runs drain or cancel, and does not delete the log.',
      'The stop control and the budget page are on call before the second team arrives.',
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
