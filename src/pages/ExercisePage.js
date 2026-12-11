import SiteFrame from '../system-design/SiteFrame';
import WalkthroughPlayer from '../system-design/WalkthroughPlayer';
import { exercises } from '../system-design/exercises';
import { InternalLink } from '../router';

function Chip({ children, tone }) {
  return <span className={`sd-badge sd-badge--${tone}`}>{children}</span>;
}

function Rubric({ rows, seniority }) {
  return (
    <div className="sd-rubric">
      {rows.map((row) => (
        <article key={row.dimension}>
          <h4>{row.dimension}</h4>
          <ol>
            <li><span>1 Below</span>{row.a1}</li>
            <li><span>2 Emerging</span>{row.a2}</li>
            <li><span>3 Senior bar</span>{row.a3}</li>
            <li><span>4 Staff bar</span>{row.a4}</li>
          </ol>
        </article>
      ))}
      <p className="sd-note">
        Target seniority for this kit is {seniority}. Anchor 3 is the senior hire bar. Anchor 4 is the staff hire bar. On the mid-senior kit, a hire looks like a consistent 2 with flashes of 3.
      </p>
    </div>
  );
}

export default function ExercisePage({ exercise }) {
  const previous = exercise.index > 0 ? exercises[exercise.index - 1] : null;
  const next = exercise.index < exercises.length - 1 ? exercises[exercise.index + 1] : null;
  const liveLabel = exercise.format === 'Greenfield' ? 'Mid-round constraint twists' : 'Probe questions';
  const liveItems = exercise.format === 'Greenfield'
    ? exercise.briefing.filter((step) => step.kicker.startsWith('Live twist')).map((step) => `${step.title}. ${step.caption}`)
    : exercise.probes;

  return (
    <SiteFrame title={exercise.title}>
      <main className="sd">
        <header className="sd-hero sd-hero--exercise">
          <p className="sd-kicker">
            <InternalLink to="/system-design-interviews">System design interviews</InternalLink>
            {' / '}
            {exercise.number}
          </p>
          <h1>{exercise.title}</h1>
          <p className="sd-lede">{exercise.summary}</p>
          <dl className="sd-meta">
            <div>
              <dt>Use case</dt>
              <dd>{exercise.useCase}</dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd><Chip tone={exercise.format === 'Greenfield' ? 'green' : 'ember'}>{exercise.format}</Chip></dd>
            </div>
            <div>
              <dt>Difficulty</dt>
              <dd><Chip tone="yellow">{exercise.difficulty}</Chip></dd>
            </div>
            <div>
              <dt>Seniority</dt>
              <dd><Chip tone="aqua">{exercise.seniority}</Chip></dd>
            </div>
            <div>
              <dt>Timebox</dt>
              <dd><Chip tone="faint">{exercise.timebox}</Chip></dd>
            </div>
            <div>
              <dt>Domain</dt>
              <dd><Chip tone="pink">{exercise.domain}</Chip></dd>
            </div>
            <div className="sd-meta__wide">
              <dt>Key signals</dt>
              <dd>
                <ul>
                  {exercise.keySignals.map((signal) => <li key={signal}>{signal}</li>)}
                </ul>
              </dd>
            </div>
          </dl>
          <div className="sd-download-row">
            <a className="sd-download" href={exercise.pdfHref} download={`${exercise.slug}.pdf`}>
              Download candidate PDF
            </a>
            <p>
              The PDF is the opening packet only: scenario, starter, constraints, and the ask.
              {exercise.incidents ? ' Brownfield packets also include the incident log.' : ' Live twists are not in the file.'}
              {' '}No solution, no rubric, no planted flaws.
            </p>
          </div>
        </header>

        <WalkthroughPlayer exercise={exercise} />

        <section className="sd-block" aria-labelledby="cheat">
          <h2 id="cheat">Interviewer cheat sheet</h2>
          <p className="sd-note">Not in the candidate PDF. Read the twists and the proposal out loud. Do not send them ahead.</p>

          <h3>Minute by minute</h3>
          <ol className="sd-pace">
            {exercise.pacing.map((item) => (
              <li key={item.at}>
                <span>{item.at}</span>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>

          <h3>{liveLabel}</h3>
          <ul>
            {liveItems.map((item) => <li key={item}>{item}</li>)}
          </ul>

          {exercise.proposal ? (
            <>
              <h3>AI proposal to hand over</h3>
              <p>{exercise.proposalNote}</p>
              <ol className="sd-proposal">
                {exercise.proposal.map((line) => <li key={line}>{line}</li>)}
              </ol>
            </>
          ) : (
            <>
              <h3>What the assistant tends to draft</h3>
              <p>Let them use an assistant. The failure mode to listen for is the naive path in the solution walkthrough: a clean diagram that skips the constraint you are about to change.</p>
            </>
          )}

          <h3>Things to look for</h3>
          <div className="sd-flags">
            <article>
              <h4>Green flags</h4>
              <ul>
                {exercise.flags.green.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
            <article>
              <h4>Red flags</h4>
              <ul>
                {exercise.flags.red.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          </div>

          <h3>Where AI helps, and where it misleads</h3>
          <div className="sd-flags">
            <article>
              <h4>Helps</h4>
              <ul>
                {exercise.aiHelp.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
            <article>
              <h4>Misleads</h4>
              <ul>
                {exercise.aiMislead.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          </div>

          <h3>Senior vs staff rubric</h3>
          <Rubric rows={exercise.rubric} seniority={exercise.seniority} />
        </section>

        <section className="sd-block" aria-labelledby="solution">
          <h2 id="solution">Worked reference solution</h2>
          <p>One defensible design, not the only one. The point is the decision and the evidence, not the box count.</p>

          <h3>Architecture</h3>
          <ul>
            {exercise.solutionNotes.breakdown.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h3>Decision record</h3>
          <dl className="sd-decision">
            <div>
              <dt>Chosen</dt>
              <dd>{exercise.solutionNotes.chosen}</dd>
            </div>
            <div>
              <dt>Rejected</dt>
              <dd>{exercise.solutionNotes.rejected}</dd>
            </div>
            <div>
              <dt>Accepted cost</dt>
              <dd>{exercise.solutionNotes.cost}</dd>
            </div>
          </dl>

          <h3>Verification and evidence</h3>
          <ul>
            {exercise.solutionNotes.evidence.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h3>Production rollout and rollback</h3>
          <ol>
            {exercise.solutionNotes.rollout.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </section>

        <section className="sd-block" aria-labelledby="credits">
          <h2 id="credits">Sources</h2>
          <ul className="sd-source-list">
            {exercise.sources.map((source) => (
              <li key={source.href + source.label}>
                <a href={source.href}>{source.label}</a>
              </li>
            ))}
          </ul>
          <p className="sd-note">The scenario, the incidents, and the AI proposal are invented for this kit.</p>
        </section>

        <nav className="sd-pager" aria-label="Kits">
          {previous ? (
            <InternalLink to={`/system-design-interviews/${previous.slug}`}>
              <span>Previous</span>
              {previous.title}
            </InternalLink>
          ) : <span />}
          {next ? (
            <InternalLink to={`/system-design-interviews/${next.slug}`}>
              <span>Next</span>
              {next.title}
            </InternalLink>
          ) : (
            <InternalLink to="/system-design-interviews">
              <span>Back</span>
              All kits
            </InternalLink>
          )}
        </nav>
      </main>
    </SiteFrame>
  );
}
