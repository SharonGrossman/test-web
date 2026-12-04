import { useEffect, useState } from 'react';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function typeDelay() {
  return 55 + Math.floor(Math.random() * 50);
}

export default function TerminalLine({ lines }) {
  const [text, setText] = useState(() =>
    prefersReducedMotion() ? lines[0] || '' : ''
  );
  const [done, setDone] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (!lines.length || prefersReducedMotion()) {
      setText(lines[0] || '');
      setDone(true);
      return undefined;
    }

    let cancelled = false;
    let timer;
    let index = 0;
    let value = '';
    let mode = 'wait';

    const schedule = (fn, ms) => {
      timer = window.setTimeout(fn, ms);
    };

    const tick = () => {
      if (cancelled) return;
      const line = lines[index % lines.length];

      if (mode === 'wait') {
        mode = 'type';
        schedule(tick, 700);
        return;
      }

      if (mode === 'type') {
        if (value.length < line.length) {
          value = line.slice(0, value.length + 1);
          setText(value);
          setDone(false);
          schedule(tick, typeDelay());
          return;
        }
        mode = 'hold';
        setDone(true);
        schedule(tick, 2200);
        return;
      }

      if (mode === 'hold') {
        mode = 'delete';
        setDone(false);
        schedule(tick, 28);
        return;
      }

      if (value.length > 0) {
        value = value.slice(0, -1);
        setText(value);
        schedule(tick, 28);
        return;
      }

      index += 1;
      mode = 'type';
      schedule(tick, 180);
    };

    tick();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [lines]);

  return (
    <p className="terminal" aria-live="polite">
      <span className="terminal__prompt" aria-hidden="true">
        $
      </span>
      <span className="terminal__text">{text}</span>
      <span
        className={`terminal__caret${done ? ' is-idle' : ''}`}
        aria-hidden="true"
      />
    </p>
  );
}
