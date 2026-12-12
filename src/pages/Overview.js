import { useMemo, useState } from 'react';
import SiteFrame from '../system-design/SiteFrame';
import { exercises } from '../system-design/exercises';
import { companies, levels, prosCons, prosConsSources } from '../system-design/landscape';
import { InternalLink } from '../router';

function Chip({ children, tone }) {
  return <span className={`sd-badge sd-badge--${tone}`}>{children}</span>;
}

function KitLink({ exercise }) {
  return (
    <InternalLink className="board-kit" to={`/system-design-interviews/${exercise.slug}`}>
      <span className="board-kit__num">{exercise.number}</span>
      <span className="board-kit__body">
        <strong>{exercise.title}</strong>
        <span>{exercise.summary}</span>
      </span>
      <span className="board-kit__meta">
        <Chip tone="yellow">{exercise.difficulty}</Chip>
        <Chip tone="aqua">{exercise.seniority}</Chip>
        <Chip tone="faint">{exercise.timebox}</Chip>
      </span>
    </InternalLink>
  );
}

export default function Overview() {
  const [face, setFace] = useState('kits');
  const greenfield = useMemo(
    () => exercises.filter((exercise) => exercise.format === 'Greenfield'),
    []
  );
  const brownfield = useMemo(
    () => exercises.filter((exercise) => exercise.format === 'Brownfield'),
    []
  );

  return (
    <SiteFrame title="AI-Era System Design Interviews" board>
      <div className="board">
        <div className="board__switch" role="tablist" aria-label="Section view">
          <button type="button" role="tab" aria-selected={face === 'kits'} className={face === 'kits' ? 'is-on' : ''} onClick={() => setFace('kits')}>
            Kits
          </button>
          <button type="button" role="tab" aria-selected={face === 'map'} className={face === 'map' ? 'is-on' : ''} onClick={() => setFace('map')}>
            Map and bar
          </button>
        </div>

        {face === 'kits' ? (
          <div className="board__split">
            <section className="board__pane board__pane--green" aria-label="Greenfield">
              <header>
                <p className="sd-kicker">Greenfield</p>
                <h1>From a blank page</h1>
                <p>{prosCons[0].lead}</p>
              </header>
              <ul>
                {greenfield.map((exercise) => (
                  <li key={exercise.slug}><KitLink exercise={exercise} /></li>
                ))}
              </ul>
            </section>
            <section className="board__pane board__pane--ember" aria-label="Brownfield">
              <header>
                <p className="sd-kicker">Brownfield</p>
                <h1>From a system that runs</h1>
                <p>{prosCons[1].lead}</p>
              </header>
              <ul>
                {brownfield.map((exercise) => (
                  <li key={exercise.slug}><KitLink exercise={exercise} /></li>
                ))}
              </ul>
            </section>
          </div>
        ) : (
          <div className="board__map">
            <section>
              <h2>Where each side breaks</h2>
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
                      <Chip tone={company.kind.startsWith('Candidate') ? 'ember' : 'green'}>{company.kind}</Chip>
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
        )}
      </div>
    </SiteFrame>
  );
}
