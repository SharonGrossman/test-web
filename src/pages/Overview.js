import { useMemo, useState } from 'react';
import SiteFrame from '../system-design/SiteFrame';
import { exercises } from '../system-design/exercises';
import { companies, levels, prosCons, prosConsSources } from '../system-design/landscape';
import { InternalLink } from '../router';

const FORMATS = ['All', 'Greenfield', 'Brownfield'];
const DIFFICULTIES = ['All', 'Medium', 'Medium-Hard', 'Hard'];
const SENIORITIES = ['All', 'Mid-Senior', 'Senior-Staff', 'Staff'];

function Chip({ children, tone }) {
  return <span className={`sd-badge sd-badge--${tone}`}>{children}</span>;
}

export default function Overview() {
  const [format, setFormat] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [seniority, setSeniority] = useState('All');

  const visible = useMemo(
    () => exercises.filter((exercise) => {
      if (format !== 'All' && exercise.format !== format) return false;
      if (difficulty !== 'All' && exercise.difficulty !== difficulty) return false;
      if (seniority !== 'All' && exercise.seniority !== seniority) return false;
      return true;
    }),
    [format, difficulty, seniority]
  );

  return (
    <SiteFrame title="AI-Era System Design Interviews">
      <main className="sd">
        <header className="sd-hero">
          <p className="sd-kicker">Portfolio · updated 11 Dec 2026</p>
          <h1>AI-Era System Design Interviews</h1>
          <p className="sd-lede">
            Greenfield and brownfield, as one loop. AI can draft a plausible design in under a minute. The signal moves from drawing the diagram to deciding what the design should be, and defending it when a constraint changes or when a running system disagrees with the draft.
          </p>
          <p>
            These four kits are original. Two start from a fuzzy prompt and then move the ground. Two start from a system that already runs, an incident log, and an AI proposal to judge. They run 50 to 60 minutes and step from mid-senior to staff. I wrote them to interview with, and to practice against.
          </p>
        </header>

        <section className="sd-block" aria-labelledby="why-both">
          <h2 id="why-both">Why both formats</h2>
          <div className="sd-split">
            <article>
              <h3>They fail differently</h3>
              <p>
                A greenfield round asks whether someone can decide what to build when nothing exists yet, and whether that decision survives a change. A brownfield round asks whether they can read what exists, change it safely, and judge a proposal, including one an AI wrote.
              </p>
            </article>
            <article>
              <h3>One round hides half the signal</h3>
              <p>
                Framing and cutting show up on a blank page. Migration, rollback, and "what did you check against the log" show up on a system with history. If the loop has one design slot, spend the first minutes framing, then hand over the existing system. If it has two, make one of each.
              </p>
            </article>
            <article>
              <h3>Score moves, not polish</h3>
              <p>
                Nobody has shown that scores on AI-permitted rounds predict how someone does the job a year later. Farhan Thawar at Shopify has said that openly. The rubrics here record what the candidate did: what they verified, what they rejected, what they would page on.
              </p>
            </article>
          </div>
          <p className="sd-sources">
            <a href="https://internships.shopify.com/pages/zero-experience-infinite-leverage">Shopify, Farhan Thawar, on predictive validity</a>
          </p>
        </section>

        <section className="sd-block" aria-labelledby="kits">
          <div className="sd-block__head">
            <h2 id="kits">Four exercise kits</h2>
            <p>Showing {visible.length} of {exercises.length}. Each card is a full kit: candidate PDF, animated walkthrough, interviewer sheet, and a worked solution.</p>
          </div>

          <div className="sd-filters">
            <fieldset>
              <legend>Format</legend>
              {FORMATS.map((item) => (
                <button key={item} type="button" aria-pressed={format === item} className={format === item ? 'is-on' : ''} onClick={() => setFormat(item)}>
                  {item}
                </button>
              ))}
            </fieldset>
            <fieldset>
              <legend>Difficulty</legend>
              {DIFFICULTIES.map((item) => (
                <button key={item} type="button" aria-pressed={difficulty === item} className={difficulty === item ? 'is-on' : ''} onClick={() => setDifficulty(item)}>
                  {item}
                </button>
              ))}
            </fieldset>
            <fieldset>
              <legend>Seniority</legend>
              {SENIORITIES.map((item) => (
                <button key={item} type="button" aria-pressed={seniority === item} className={seniority === item ? 'is-on' : ''} onClick={() => setSeniority(item)}>
                  {item}
                </button>
              ))}
            </fieldset>
          </div>

          {visible.length === 0 ? (
            <p className="sd-empty">Nothing matches those filters. Clear one and the kits come back.</p>
          ) : (
            <ul className="sd-grid">
              {visible.map((exercise) => (
                <li key={exercise.slug}>
                  <InternalLink className="sd-card" to={`/system-design-interviews/${exercise.slug}`}>
                    <span className="sd-card__num">{exercise.number}</span>
                    <h3>{exercise.title}</h3>
                    <p>{exercise.summary}</p>
                    <span className="sd-card__badges">
                      <Chip tone={exercise.format === 'Greenfield' ? 'green' : 'ember'}>{exercise.format}</Chip>
                      <Chip tone="yellow">{exercise.difficulty}</Chip>
                      <Chip tone="aqua">{exercise.seniority}</Chip>
                      <Chip tone="pink">{exercise.domain}</Chip>
                      <Chip tone="faint">{exercise.timebox}</Chip>
                    </span>
                  </InternalLink>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="sd-block" aria-labelledby="landscape">
          <h2 id="landscape">Greenfield vs. brownfield, and the company landscape</h2>
          <p>
            Companies are not converging on one format. Several published changes are coding or build rounds. For system design specifically, the primary sources are Meta's careers page and Coinbase marking "System design with AI" as early testing. The rest of the map is here so the kits sit next to what is actually public. Candidate-reported items stay labeled that way.
          </p>

          <div className="sd-compare">
            {prosCons.map((item) => (
              <article key={item.format} className="sd-compare__col">
                <h3>{item.format}</h3>
                <p>{item.lead}</p>
                <h4>Where it works</h4>
                <ul>
                  {item.pros.map((line) => <li key={line}>{line}</li>)}
                </ul>
                <h4>Where it breaks</h4>
                <ul>
                  {item.cons.map((line) => <li key={line}>{line}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="sd-sources">
            {prosConsSources.map((source) => (
              <a key={source.href} href={source.href}>{source.label}</a>
            ))}
          </p>

          <ul className="sd-companies">
            {companies.map((company) => (
              <li key={company.name}>
                <div className="sd-companies__top">
                  <h3>{company.name}</h3>
                  <Chip tone={company.kind.startsWith('Candidate') ? 'ember' : 'green'}>{company.kind}</Chip>
                </div>
                <p className="sd-companies__format">{company.format}</p>
                <p>{company.text}</p>
                {company.note ? (
                  <p>
                    {company.note}{' '}
                    {company.noteHref ? <a href={company.noteHref}>Source</a> : null}
                  </p>
                ) : null}
                <a href={company.href}>{company.source}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="sd-block" aria-labelledby="levels">
          <h2 id="levels">Seniority and grading framework</h2>
          <p>
            A 3 is a hire at the level you are interviewing for. Staff is not "senior, but more boxes." The same four dimensions run through every kit. What changes is how much of the system, the organization, and the bill they take as theirs.
          </p>
          <div className="sd-matrix" role="table" aria-label="Seniority expectations">
            <div className="sd-matrix__row sd-matrix__row--head" role="row">
              <span role="columnheader">Dimension</span>
              <span role="columnheader">Mid-Senior</span>
              <span role="columnheader">Senior</span>
              <span role="columnheader">Staff</span>
            </div>
            {levels.map((level) => (
              <div className="sd-matrix__row" role="row" key={level.dimension}>
                <span role="rowheader">{level.dimension}</span>
                <span role="cell"><span className="sd-matrix__label">Mid-Senior</span>{level.mid}</span>
                <span role="cell"><span className="sd-matrix__label">Senior</span>{level.senior}</span>
                <span role="cell"><span className="sd-matrix__label">Staff</span>{level.staff}</span>
              </div>
            ))}
          </div>
          <p>
            On each kit, anchors 1 to 4 spell this out for that exercise. Anchor 3 is the senior bar. Anchor 4 is the staff bar. For the mid-senior payments kit, a hire is a consistent 2 with real flashes of 3, not a tour of every failure mode.
          </p>
        </section>

        <section className="sd-block" aria-labelledby="use">
          <h2 id="use">How to use the kits</h2>
          <div className="sd-split">
            <article>
              <h3>If you are interviewing</h3>
              <p>Send the candidate PDF ahead. Keep the live twists and the AI proposal for the room. Do not grade the drawing. Grade the revision, the line they refused, and the test they named.</p>
            </article>
            <article>
              <h3>If you are practicing</h3>
              <p>Do one greenfield and one brownfield. Write verified versus assumed before you ask an assistant for a diagram. When a constraint moves, say what you gave up before you add a box.</p>
            </article>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
