import portrait from './assets/sharon.jpg';
import { profile, experience, education, skills } from './data';

export default function App() {
  return (
    <main className="page">
      <header className="intro">
        <img
          className="intro__photo"
          src={portrait}
          alt=""
          width="72"
          height="72"
        />
        <div className="intro__text">
          <h1>{profile.name}</h1>
          <p className="intro__role">
            {profile.role} at {profile.company} · {profile.location}
          </p>
          <p className="intro__summary">{profile.summary}</p>
          <nav className="intro__links" aria-label="Links">
            {profile.links.map((link, index) => (
              <span key={link.href}>
                {index > 0 && <span className="dot" aria-hidden="true">·</span>}
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </span>
            ))}
          </nav>
        </div>
      </header>

      <section className="block">
        <h2>Experience</h2>
        <ul className="list">
          {experience.map((role) => (
            <li key={`${role.company}-${role.title}`}>
              <div className="list__row">
                <strong>
                  {role.title}, {role.company}
                </strong>
                <span className="list__meta">{role.period}</span>
              </div>
              <p>{role.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>Skills</h2>
        <ul className="skills">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className="block">
        <h2>Education</h2>
        <ul className="list list--tight">
          {education.map((item) => (
            <li key={item.school}>
              <div className="list__row">
                <strong>
                  {item.degree}, {item.school}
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
  );
}
