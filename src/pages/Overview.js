import { useState } from 'react';
import SiteFrame from '../system-design/SiteFrame';
import { exercises } from '../system-design/exercises';
import { companies, levels, prosCons, prosConsSources } from '../system-design/landscape';
import { InternalLink } from '../router';

function useSeam() {
  const [seam, setSeam] = useState(50);
  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const next = ((event.clientX - rect.left) / rect.width) * 100;
    setSeam(Math.min(58, Math.max(42, next)));
  };
  return { seam, onMove };
}

function KitName({ exercise, hot, onHot }) {
  return (
    <li>
      <InternalLink
        className={`fault-link${hot ? ' is-hot' : ''}`}
        to={`/system-design-interviews/${exercise.slug}`}
        onMouseEnter={onHot}
        onFocus={onHot}
      >
        <em>{exercise.number}</em>
        <strong>
          {exercise.title}
          <span>{exercise.summary}</span>
        </strong>
      </InternalLink>
    </li>
  );
}

export default function Overview() {
  const { seam, onMove } = useSeam();
  const [face, setFace] = useState('kits');
  const [hot, setHot] = useState(null);
  const greenfield = exercises.filter((exercise) => exercise.format === 'Greenfield');
  const brownfield = exercises.filter((exercise) => exercise.format === 'Brownfield');
  const whisper = hot
    ? hot.summary
    : 'Move across the fault. Blank on the left. Lived on the right.';

  return (
    <SiteFrame title="AI-Era System Design Interviews" board>
      {face === 'map' ? (
        <div className="fault-map">
          <button type="button" className="fault-map-toggle is-on" onClick={() => setFace('kits')}>
            Back to the fault
          </button>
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
      ) : (
        <div className="fault-index" style={{ '--seam': seam }} onPointerMove={onMove}>
          <div className="fault-seam" aria-hidden="true" />
          <button type="button" className="fault-map-toggle" onClick={() => setFace('map')}>
            Map and bar
          </button>
          <section className="fault-index__half fault-index__half--blank" aria-label="Greenfield">
            <div>
              <p className="sd-kicker">Greenfield</p>
              <h1>Blank</h1>
              <p className="fault-index__lead">{prosCons[0].lead}</p>
            </div>
            <ul className="fault-index__list">
              {greenfield.map((exercise) => (
                <KitName
                  key={exercise.slug}
                  exercise={exercise}
                  hot={hot && hot.slug === exercise.slug}
                  onHot={() => setHot(exercise)}
                />
              ))}
            </ul>
          </section>
          <section className="fault-index__half fault-index__half--lived" aria-label="Brownfield">
            <div>
              <p className="sd-kicker">Brownfield</p>
              <h1>Lived</h1>
              <p className="fault-index__lead">{prosCons[1].lead}</p>
            </div>
            <ul className="fault-index__list">
              {brownfield.map((exercise) => (
                <KitName
                  key={exercise.slug}
                  exercise={exercise}
                  hot={hot && hot.slug === exercise.slug}
                  onHot={() => setHot(exercise)}
                />
              ))}
            </ul>
          </section>
          <p className="fault-whisper">{whisper}</p>
        </div>
      )}
    </SiteFrame>
  );
}
