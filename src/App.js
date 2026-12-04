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
      <div className="aura" aria-hidden="true" />

      <div className="layout">
        <aside className="rail reveal" style={{ '--delay': '0ms' }}>
          <div className="avatar">
            <img src={portrait} alt="" width="64" height="64" />
          </div>
          <h1>{profile.name}</h1>
          <p className="rail__role">
            {profile.role} · {profile.company}
          </p>
          <p className="rail__pitch">{profile.pitch}</p>
          <p className="rail__place">{profile.location}</p>
          <div className="rail__links">
            {profile.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </aside>

        <main className="content">
          <section className="panel reveal" style={{ '--delay': '80ms' }}>
            <h2>Experience</h2>
            <ul className="jobs">
              {experience.map((role) => (
                <li key={`${role.company}-${role.title}`} className="job">
                  <div className="job__when">{role.period}</div>
                  <div className="job__body">
                    <h3>
                      {role.title}
                      <span> · {role.company}</span>
                    </h3>
                    <ul className="tags">
                      {role.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel reveal" style={{ '--delay': '140ms' }}>
            <h2>Skills</h2>
            <ul className="tags tags--lg">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>

          <section className="panel reveal" style={{ '--delay': '200ms' }}>
            <h2>Education</h2>
            <ul className="edu">
              {education.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong>
                  {item.period ? <span>{item.period}</span> : null}
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
