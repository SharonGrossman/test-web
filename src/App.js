import { useEffect, useState } from 'react';
import portrait from './assets/sharon.jpg';
import {
  profile,
  experience,
  education,
  writing,
  skills,
} from './data';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'writing', label: 'Writing' },
  { id: 'skills', label: 'Skills' },
];

export default function App() {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState('about');

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!nodes.length || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.15, 0.35, 0.6] }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`shell${ready ? ' is-ready' : ''}`}>
      <div className="aura" aria-hidden="true" />

      <div className="layout">
        <aside className="rail reveal" style={{ '--delay': '0ms' }}>
          <div className="rail__top">
            <div className="avatar">
              <img src={portrait} alt="" width="64" height="64" />
            </div>
            <h1>{profile.name}</h1>
            <p className="rail__role">
              {profile.role} · {profile.company}
            </p>
            <p className="rail__pitch">{profile.pitch}</p>

            <nav className="rail__nav" aria-label="On this page">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={active === section.id ? 'is-active' : undefined}
                >
                  <span className="rail__line" aria-hidden="true" />
                  {section.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="rail__bottom">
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
          </div>
        </aside>

        <main className="content">
          <section
            id="about"
            className="panel reveal"
            style={{ '--delay': '70ms' }}
          >
            <h2 className="mobile-only">About</h2>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section
            id="experience"
            className="panel reveal"
            style={{ '--delay': '140ms' }}
          >
            <h2>Experience</h2>
            <ul className="jobs">
              {experience.map((role) => (
                <li key={`${role.company}-${role.title}`}>
                  <a
                    className="job"
                    href={role.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div className="job__when">{role.period}</div>
                    <div className="job__body">
                      <h3>
                        {role.title}
                        <span> · {role.company}</span>
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path
                            d="M3 9.5L9 3.5M9 3.5H4.5M9 3.5V8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </h3>
                      <p>{role.detail}</p>
                      <ul className="tags">
                        {role.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="writing"
            className="panel reveal"
            style={{ '--delay': '200ms' }}
          >
            <h2>Writing</h2>
            <ul className="posts">
              {writing.map((item) => (
                <li key={item.href}>
                  <a
                    className="post"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div className="post__meta">
                      {item.outlet} · {item.year}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.blurb}</p>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="skills"
            className="panel reveal"
            style={{ '--delay': '260ms' }}
          >
            <h2>Skills</h2>
            <ul className="tags tags--lg">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>

            <div className="edu">
              <h3>Education</h3>
              <ul>
                {education.map((item) => (
                  <li key={item.school}>
                    <strong>
                      {item.degree} · {item.school}
                    </strong>
                    {item.period ? <span>{item.period}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
