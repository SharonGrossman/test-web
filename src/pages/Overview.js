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
            An assistant can draft a defensible design in under a minute. These four kits test the decision: two from a blank page, two from a system that already runs.
          </p>
        </header>

        <section className="sd-block" aria-labelledby="why-both">
          <h2 id="why-both">Why both</h2>
          <div className="sd-split">
            <article>
              <h3>Greenfield</h3>
              <p>Can they decide, then revise when a constraint moves.</p>
            </article>
            <article>
              <h3>Brownfield</h3>
              <p>Can they read the system and refuse the wrong line in an AI proposal.</p>
            </article>
            <article>
              <h3>What to score</h3>
              <p>What they verified, what they rejected, and what they would page on.</p>
            </article>
          </div>
        </section>

        <section className="sd-block" aria-labelledby="kits">
          <div className="sd-block__head">
            <h2 id="kits">Four exercise kits</h2>
            <p>Showing {visible.length} of {exercises.length}.</p>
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
          <h2 id="landscape">Greenfield, brownfield, and who is doing what</h2>
          <p>
            System-design changes with a primary source are still thin. Coding rounds are labeled as such. Candidate-reported items stay labeled.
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
          <h2 id="levels">How the bar moves</h2>
          <p>Same four dimensions on every kit. A 3 is a hire at the level in front of you.</p>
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
        </section>

        <section className="sd-block" aria-labelledby="use">
          <h2 id="use">How to use them</h2>
          <p>Send the PDF ahead. Keep twists and the AI proposal for the room. Grade the revision, the line they refused, and the test they named.</p>
        </section>
      </main>
    </SiteFrame>
  );
}
