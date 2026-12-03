import portrait from './assets/sharon.jpg';
import {
  profile,
  experience,
  education,
  skills,
  signals,
} from './data';

const skillGroups = [
  { key: 'languages', label: 'Languages & runtimes' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend & data' },
  { key: 'cloud', label: 'Cloud & platforms' },
  { key: 'craft', label: 'How I work' },
];

export default function App() {
  return (
    <div className="site">
      <div className="noise" aria-hidden="true" />
      <a className="skip" href="#work">
        Skip to experience
      </a>

      <nav className="nav" aria-label="Primary">
        <a className="nav__brand" href="#top">
          SG
        </a>
        <div className="nav__links">
          <a href="#thesis">Thesis</a>
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#signals">Signals</a>
          <a href="#connect">Connect</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="hero__copy">
          <p className="hero__meta">
            <span className="hero__meta-dot" aria-hidden="true" />
            <span className="hero__meta-full">
              {profile.role} · {profile.company} · {profile.location}
            </span>
            <span className="hero__meta-short">
              {profile.company} · {profile.location} · MBA
            </span>
          </p>
          <h1 className="hero__brand">
            <span>Sharon</span>
            <span>Grossman</span>
          </h1>
          <p className="hero__headline">{profile.tagline}</p>
          <p className="hero__support">{profile.summary}</p>
          <div className="hero__ctas">
            <a className="cta cta--signal" href={profile.links.linkedin}>
              Experience
            </a>
            <a className="cta" href={profile.links.github}>
              Code
            </a>
            <a className="cta" href={profile.links.cyeraBlog}>
              Latest essay
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="false">
          <img
            className="hero__photo"
            src={portrait}
            alt="Sharon Grossman, smiling in a black Sneaker Socials sweatshirt"
          />
          <div className="hero__stamp">Open source · MBA · ~14 yrs</div>
        </div>
      </header>

      <section className="section section--band" id="thesis">
        <div className="section__inner thesis">
          <div>
            <p className="section__label">01 · Thesis</p>
            <h2 className="section__title">AI that changes the workday</h2>
            <p className="thesis__quote">
              Most AI adoption is <em>theater</em>. I care about the boring wins
              that free engineers to build product.
            </p>
          </div>
          <div className="thesis__body">
            <p className="section__lead">
              At Cyera I help turn mandate into muscle memory: agents for
              on-call, shared infrastructure hundreds of engineers actually use,
              and a roadmap owned by the people closest to the pain.
            </p>
            <p>
              Before that I was a founding engineer and team lead at Ledge —
              architecture from zero, standards with teeth, and delivery that
              stayed honest with Product and Design.
            </p>
            <div className="thesis__chips" aria-label="Focus areas">
              <span className="chip">Data security</span>
              <span className="chip">AI enablement</span>
              <span className="chip">Founding engineering</span>
              <span className="chip">Developer experience</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--ink" id="work">
        <div className="section__inner">
          <p className="section__label">02 · Path</p>
          <h2 className="section__title">Experience</h2>
          <p className="section__lead">
            Sourced from LinkedIn — the arc from IDF lead programmer to founding
            engineer to senior IC shaping how a security company adopts AI.
          </p>

          <div className="timeline">
            {experience.map((role) => (
              <article className="role" key={`${role.company}-${role.title}`}>
                <div className="role__period">{role.period}</div>
                <div>
                  <h3 className="role__company">{role.company}</h3>
                  <p className="role__title">
                    {role.title}
                    {role.location ? ` · ${role.location}` : ''}
                  </p>
                  <ul className="role__points">
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="edu">
            {education.map((item) => (
              <div className="edu__item" key={item.school}>
                <strong>{item.degree}</strong>
                <span>
                  {item.school}
                  {item.period ? ` · ${item.period}` : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="stack">
        <div className="section__inner">
          <p className="section__label">03 · Stack</p>
          <h2 className="section__title">Tools I reach for</h2>
          <p className="section__lead">
            Full-stack TypeScript by default, with deep scars in Kubernetes,
            Kafka, and the unglamorous glue that keeps production calm.
          </p>

          <div className="stack">
            {skillGroups.map((group) => (
              <div className="stack__group" key={group.key}>
                <h3>{group.label}</h3>
                <ul className="stack__list">
                  {skills[group.key].map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--band" id="signals">
        <div className="section__inner">
          <p className="section__label">04 · Signals</p>
          <h2 className="section__title">Writing & open source</h2>
          <p className="section__lead">
            Public thinking on AI enablement, plus packages and experiments on
            GitHub.
          </p>

          <div className="signals">
            {signals.map((item) => (
              <a
                className="signal"
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="signal__kind">{item.kind}</span>
                <h3 className="signal__title">{item.title}</h3>
                <p className="signal__meta">
                  {item.outlet} · {item.date}
                </p>
                <p className="signal__blurb">{item.blurb}</p>
                <span className="signal__go">Open →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="connect">
        <div className="section__inner connect">
          <div>
            <p className="section__label">05 · Connect</p>
            <h2 className="section__title">Find me</h2>
            <p className="section__lead">
              Tel Aviv · English & Hebrew · always up for a sharp systems
              conversation.
            </p>
          </div>
          <div className="connect__links">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.links.medium} target="_blank" rel="noreferrer">
              Medium
            </a>
            <a href={profile.links.cyeraBlog} target="_blank" rel="noreferrer">
              Cyera essay
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>Sharon Grossman · sharongrossman.dev</span>
        <span>Built for 2026 · systems over theater</span>
      </footer>
    </div>
  );
}
