import { useEffect, useRef, useState } from 'react';
import portrait from './assets/sharon.jpg';
import { profile } from './data';
import { IconGitHub, IconWriting, IconLinkedIn } from './icons';

const ICONS = {
  github: IconGitHub,
  writing: IconWriting,
  linkedin: IconLinkedIn,
};

export default function App() {
  const [ready, setReady] = useState(false);
  const stageRef = useRef(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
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

        <h1 className="reveal" style={{ '--d': '100ms' }}>
          {profile.name}
        </h1>

        <p className="role reveal" style={{ '--d': '170ms' }}>
          {profile.role}
        </p>

        <ul className="skills reveal" style={{ '--d': '210ms' }}>
          {profile.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <nav className="actions reveal" style={{ '--d': '260ms' }} aria-label="Links">
          {profile.links.map((link) => {
            const Icon = ICONS[link.icon];
            return (
              <a
                key={link.href}
                className="action"
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {Icon ? <Icon /> : null}
                <span className="action__label">{link.label}</span>
              </a>
            );
          })}
        </nav>
      </main>
    </div>
  );
}
