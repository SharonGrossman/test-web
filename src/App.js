import { useEffect, useState } from 'react';
import portrait from './assets/sharon.jpg';
import { profile, experience, education, skills } from './data';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={`shell${ready ? ' is-ready' : ''}`}>
      <div className="glow glow--a" aria-hidden="true" />
      <div className="glow glow--b" aria-hidden="true" />
      <div className="glow glow--c" aria-hidden="true" />

      <main className="page">
        <header className="intro reveal" style={{ '--delay': '0ms' }}>
          <div className="intro__avatar">
            <img src={portrait} alt="" width="80" height="80" />
          </div>
          <div className="intro__text">
            <p className="intro__eyebrow">
              <span className="pulse" aria-hidden="true" />
              {profile.company} · {profile.location}
            </p>
            <h1>{profile.name}</h1>
            <p className="intro__role">{profile.role}</p>
            <p className="intro__summary">{profile.summary}</p>
            <nav className="intro__links" aria-label="Links">
              {profile.links.map((link) => (
                <a
                  key={link.href}
                  className="chip-link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <section className="block reveal" style={{ '--delay': '80ms' }}>
          <h2>
            <span className="mark mark--teal" aria-hidden="true" />
            Experience
          </h2>
          <ul className="list">
            {experience.map((role, index) => (
              <li
                key={`${role.company}-${role.title}`}
                className="role"
                style={{ '--i': index }}
              >
                <div className="list__row">
                  <strong>
                    {role.title}
                    <span className="at"> @ {role.company}</span>
                  </strong>
                  <span className="list__meta">{role.period}</span>
                </div>
                <p>{role.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="block reveal" style={{ '--delay': '160ms' }}>
          <h2>
            <span className="mark mark--coral" aria-hidden="true" />
            Skills
          </h2>
          <ul className="skills">
            {skills.map((skill, index) => (
              <li key={skill} style={{ '--i': index }}>
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section className="block reveal" style={{ '--delay': '240ms' }}>
          <h2>
            <span className="mark mark--amber" aria-hidden="true" />
            Education
          </h2>
          <ul className="list list--tight">
            {education.map((item) => (
              <li key={item.school} className="role">
                <div className="list__row">
                  <strong>
                    {item.degree}
                    <span className="at"> · {item.school}</span>
                  </strong>
                  {item.period ? (
                    <span className="list__meta">{item.period}</span>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
