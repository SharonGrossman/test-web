import { useEffect, useRef, useState } from 'react';
import portrait from '../assets/sharon.jpg';
import { profile } from '../data';
import { IconGitHub, IconMedium, IconLinkedIn } from '../icons';
import TerminalLine from '../TerminalLine';
import LocalTime from '../LocalTime';
import { InternalLink } from '../router';

const ICONS = {
  github: IconGitHub,
  medium: IconMedium,
  linkedin: IconLinkedIn,
};

export default function Home() {
  const [ready, setReady] = useState(false);
  const stageRef = useRef(null);

  useEffect(() => {
    document.body.dataset.page = 'home';
    document.title = 'Sharon Grossman';
    const frame = requestAnimationFrame(() => setReady(true));
    return () => {
      cancelAnimationFrame(frame);
      delete document.body.dataset.page;
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const onMove = (event) => {
      const rect = stage.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      stage.style.setProperty('--mx', `${x}%`);
      stage.style.setProperty('--my', `${y}%`);
    };

    stage.addEventListener('pointermove', onMove);
    return () => stage.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div
      ref={stageRef}
      className={`stage${ready ? ' is-ready' : ''}`}
      style={{ '--mx': '50%', '--my': '42%' }}
    >
      <div className="mesh" aria-hidden="true" />
      <div className="orb orb--a" aria-hidden="true" />
      <div className="orb orb--b" aria-hidden="true" />
      <div className="orb orb--c" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <main className="card">
        <div className="portrait reveal" style={{ '--d': '0ms' }}>
          <img src={portrait} alt="" width="148" height="148" />
        </div>

        <p className="whoami reveal" style={{ '--d': '60ms' }}>
          ~ whoami
        </p>

        <h1 className="reveal" style={{ '--d': '100ms' }}>
          {profile.name}
        </h1>

        <p className="role reveal" style={{ '--d': '170ms' }}>
          {profile.role}
        </p>

        <div className="reveal" style={{ '--d': '220ms' }}>
          <TerminalLine lines={profile.taglines} />
        </div>

        <ul className="stack reveal" style={{ '--d': '250ms' }} aria-label="Stack">
          {profile.stack.map((item) => (
            <li key={item.label} className={`stack__chip stack__chip--${item.tone}`}>
              {item.label}
            </li>
          ))}
        </ul>

        <div className="reveal" style={{ '--d': '280ms' }}>
          <InternalLink to="/system-design-interviews" className="entry entry--split">
            <span className="entry__kicker">portfolio</span>
            <span className="entry__title">AI-era system design interviews</span>
            <span className="entry__meta">4 kits</span>
          </InternalLink>
        </div>

        <nav className="actions reveal" style={{ '--d': '310ms' }} aria-label="Links">
          {profile.links.map((link) => {
            const Icon = ICONS[link.icon];
            return (
              <a
                key={link.href}
                className="action"
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                title={link.label}
              >
                {Icon ? <Icon /> : null}
              </a>
            );
          })}
        </nav>

        <div className="reveal" style={{ '--d': '360ms' }}>
          <LocalTime />
        </div>
      </main>
    </div>
  );
}
