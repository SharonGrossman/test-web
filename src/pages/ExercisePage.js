import { useState } from 'react';
import SiteFrame from '../system-design/SiteFrame';
import WalkthroughPlayer from '../system-design/WalkthroughPlayer';
import { exercises } from '../system-design/exercises';
import { InternalLink } from '../router';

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
        Target: {seniority}. 3 is senior. 4 is staff. Mid-senior hire: a solid 2 with flashes of 3.
      </p>
    </div>
  );
}

const MODES = [
  { id: 'instructions', label: 'Instructions', full: 'Interview instructions' },
  { id: 'walk', label: 'Walkthrough', full: 'Problem and solution' },
  { id: 'sheet', label: 'Cheat sheet', full: 'Interviewer cheat sheet' },
];

export default function ExercisePage({ exercise }) {
  const [mode, setMode] = useState('walk');
  const previous = exercise.index > 0 ? exercises[exercise.index - 1] : null;
  const next = exercise.index < exercises.length - 1 ? exercises[exercise.index + 1] : null;
  const liveLabel = exercise.format === 'Greenfield' ? 'Mid-round constraint twists' : 'Probe questions';
  const liveItems = exercise.format === 'Greenfield'
    ? exercise.briefing.filter((step) => step.kicker.startsWith('Live twist')).map((step) => `${step.title}. ${step.caption}`)
    : exercise.probes;

  return (
    <SiteFrame title={exercise.title}>
      <main className="kit-flow">
        <header className="kit-flow__header">
          <p className="sd-kicker">
            <InternalLink to="/system-design-interviews">Kits</InternalLink>
            {' / '}
            {exercise.number}
            {' / '}
            {exercise.format}
          </p>
          <h1>{exercise.title}</h1>
          <p className="kit-flow__summary">{exercise.summary}</p>
          <div className="kit-flow__meta">
            <span>{exercise.difficulty}</span>
            <span>{exercise.seniority}</span>
            <span>{exercise.timebox}</span>
            <span>{exercise.domain}</span>
            <a className="kit-flow__pdf" href={exercise.pdfHref} download={`${exercise.slug}.pdf`}>
              Candidate PDF
            </a>
          </div>
        </header>

        <div className="kit-modes" role="tablist" aria-label="Kit sections">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              aria-label={item.full}
              className={mode === item.id ? 'is-on' : ''}
              onClick={() => setMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {mode === 'instructions' ? (
        <section className="kit-flow__section" id="instructions" aria-labelledby="instructions-title">
          <h2 id="instructions-title">1. Interview instructions</h2>
          <p className="kit-flow__lead">
            Give the candidate the PDF. Run the round from this page. Score what they verify, what they reject, and how they ship.
          </p>

          <h3>Scenario</h3>
          <p>{exercise.scenario}</p>

          <h3>{exercise.starterTitle}</h3>
          <p>{exercise.starterLead}</p>
          <ul>
            {exercise.starterPoints.map((item) => <li key={item}>{item}</li>)}
          </ul>

          {exercise.incidents?.length ? (
            <>
              <h3>Incident log</h3>
              <ul className="kit-flow__incidents">
                {exercise.incidents.map((item) => (
                  <li key={item.when}>
                    <span>{item.when}</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          <h3>Constraints</h3>
          <ul>
            {exercise.constraints.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h3>The ask</h3>
          <p>{exercise.ask}</p>

          <h3>Signals to listen for</h3>
          <ul>
            {exercise.keySignals.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        ) : null}

        {mode === 'walk' ? (
        <section className="kit-flow__section kit-flow__section--stage" id="walkthrough" aria-labelledby="walkthrough-title">
          <h2 id="walkthrough-title">2. Problem and solution</h2>
          <p className="kit-flow__lead">
            Walk the problem first. Then compare the naive AI path with the staff path, one step at a time.
          </p>
          <WalkthroughPlayer exercise={exercise} />
        </section>
        ) : null}

        {mode === 'sheet' ? (
        <section className="kit-flow__section" id="cheat-sheet" aria-labelledby="cheat-title">
          <h2 id="cheat-title">3. Interviewer cheat sheet</h2>
          <p className="sd-note">Not in the candidate PDF.</p>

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
              <p>Listen for the naive path in the walkthrough.</p>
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

          <h3>Worked reference notes</h3>
          <h4>Architecture</h4>
          <ul>
            {exercise.solutionNotes.breakdown.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h4>Decision record</h4>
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

          <h4>Verification and evidence</h4>
          <ul>
            {exercise.solutionNotes.evidence.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <h4>Production rollout and rollback</h4>
          <ol>
            {exercise.solutionNotes.rollout.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </section>
        ) : null}

        <section className="kit-flow__section kit-flow__section--quiet" aria-labelledby="credits">
          <h2 id="credits">Sources</h2>
          <ul className="sd-source-list">
            {exercise.sources.map((source) => (
              <li key={source.href + source.label}>
                <a href={source.href}>{source.label}</a>
              </li>
            ))}
          </ul>
          <p className="sd-note">Invented scenario.</p>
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
