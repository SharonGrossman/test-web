import { useEffect, useRef, useState } from 'react';
import portrait from './assets/sharon.jpg';
import { profile } from './data';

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
          <svg className="orbit" viewBox="0 0 160 160" aria-hidden="true">
            <circle className="orbit__track" cx="80" cy="80" r="74" />
            <circle className="orbit__dash orbit__dash--a" cx="80" cy="80" r="74" />
            <circle className="orbit__dash orbit__dash--b" cx="80" cy="80" r="66" />
            <circle className="orbit__dot orbit__dot--a" cx="80" cy="6" r="3.2" />
            <circle className="orbit__dot orbit__dot--b" cx="80" cy="14" r="2.2" />
          </svg>
          <div className="portrait__photo">
            <img src={portrait} alt="" width="148" height="148" />
          </div>
        </div>

        <h1 className="reveal" style={{ '--d': '100ms' }}>
          {profile.name}
        </h1>

        <p className="role reveal" style={{ '--d': '170ms' }}>
          {profile.role}
        </p>

        <nav className="actions reveal" style={{ '--d': '250ms' }} aria-label="Links">
          {profile.links.map((link) => (
            <a
              key={link.href}
              className="action"
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="action__label">{link.label}</span>
              <span className="action__hint">{link.hint}</span>
            </a>
          ))}
        </nav>
      </main>
    </div>
  );
}
