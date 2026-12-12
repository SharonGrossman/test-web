import { useEffect, useState } from 'react';
import portrait from '../assets/sharon.jpg';
import { profile } from '../data';
import { IconGitHub, IconMedium, IconLinkedIn } from '../icons';
import LocalTime from '../LocalTime';
import { InternalLink } from '../router';

const ICONS = {
  github: IconGitHub,
  medium: IconMedium,
  linkedin: IconLinkedIn,
};

export default function Home() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.body.dataset.page = 'home';
    document.title = 'Sharon Grossman';
    const frame = requestAnimationFrame(() => setReady(true));
    return () => {
      cancelAnimationFrame(frame);
      delete document.body.dataset.page;
    };
  }, []);

  return (
    <div className={`home${ready ? ' is-ready' : ''}`}>
      <header className="home__top">
        <span className="mark" aria-hidden="true">SG</span>
        <LocalTime />
      </header>

      <main className="home__main">
        <div className="home__copy">
          <p className="home__role">{profile.role}</p>
          <h1>
            Sharon
            <br />
            Grossman
          </h1>
          <p className="home__line">
            Platforms that last. Distributed systems. AI in production.
          </p>
          <ul className="home__stack" aria-label="Stack">
            {profile.stack.map((item) => (
              <li key={item.label}>{item.label}</li>
            ))}
          </ul>
          <nav className="home__links" aria-label="Links">
            {profile.links.map((link) => {
              const Icon = ICONS[link.icon];
              return (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {Icon ? <Icon /> : null}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <figure className="home__photo">
          <img src={portrait} alt="Sharon Grossman" width="640" height="800" />
        </figure>
      </main>

      <InternalLink to="/system-design-interviews" className="home__work">
        <span className="home__work-kicker">Selected work</span>
        <span className="home__work-title">AI-era system design interviews</span>
        <span className="home__work-meta">4 kits</span>
      </InternalLink>
    </div>
  );
}
