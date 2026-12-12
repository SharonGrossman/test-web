import { useState } from 'react';
import SiteFrame from '../system-design/SiteFrame';
import { exercises } from '../system-design/exercises';
import { companies, levels, prosCons, prosConsSources } from '../system-design/landscape';
import { InternalLink } from '../router';

export default function Overview() {
  const [showMap, setShowMap] = useState(false);

  return (
    <SiteFrame title="AI-Era System Design Interviews">
      <main className="kit-index">
        <header className="kit-index__hero">
          <p className="sd-kicker">Kits</p>
          <h1>AI-era system design interviews</h1>
          <p className="kit-index__lead">
            Four kits. Each one opens as interview instructions, a problem-and-solution walkthrough, and an interviewer cheat sheet.
          </p>
          <button
            type="button"
            className={`kit-index__map-toggle${showMap ? ' is-on' : ''}`}
            onClick={() => setShowMap((value) => !value)}
            aria-expanded={showMap}
          >
            {showMap ? 'Hide landscape' : 'Show landscape'}
          </button>
        </header>

        {showMap ? (
          <div className="kit-index__map">
            <section>
              <h2>Where each format breaks</h2>
              <div className="sd-compare">
                {prosCons.map((item) => (
                  <article key={item.format} className="sd-compare__col">
                    <h3>{item.format}</h3>
                    <h4>Where it works</h4>
                    <ul>{item.pros.map((line) => <li key={line}>{line}</li>)}</ul>
                    <h4>Where it breaks</h4>
                    <ul>{item.cons.map((line) => <li key={line}>{line}</li>)}</ul>
                  </article>
                ))}
              </div>
              <p className="sd-sources">
                {prosConsSources.map((source) => (
                  <a key={source.href} href={source.href}>{source.label}</a>
                ))}
              </p>
            </section>
            <section>
              <h2>Who is doing what</h2>
              <ul className="sd-companies">
                {companies.map((company) => (
                  <li key={company.name}>
                    <div className="sd-companies__top">
                      <h3>{company.name}</h3>
                      <span className={`sd-badge ${company.kind.startsWith('Candidate') ? 'sd-badge--ember' : 'sd-badge--green'}`}>{company.kind}</span>
                    </div>
                    <p className="sd-companies__format">{company.format}</p>
                    <p>{company.text}</p>
                    {company.note ? <p>{company.note} {company.noteHref ? <a href={company.noteHref}>Source</a> : null}</p> : null}
                    <a href={company.href}>{company.source}</a>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2>How the bar moves</h2>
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
          </div>
        ) : null}

        <ol className="kit-index__list">
          {exercises.map((exercise) => (
            <li key={exercise.slug}>
              <InternalLink className="kit-index__item" to={`/system-design-interviews/${exercise.slug}`}>
                <span className="kit-index__num">{exercise.number}</span>
                <span className="kit-index__body">
                  <strong>{exercise.title}</strong>
                  <span className="kit-index__summary">{exercise.summary}</span>
                  <span className="kit-index__parts">Instructions · Walkthrough · Cheat sheet</span>
                  <span className="kit-index__meta">
                    <span className="sd-badge sd-badge--green">{exercise.format}</span>
                    <span>{exercise.difficulty}</span>
                    <span>{exercise.seniority}</span>
                    <span>{exercise.timebox}</span>
                  </span>
                </span>
              </InternalLink>
            </li>
          ))}
        </ol>
      </main>
    </SiteFrame>
  );
}
