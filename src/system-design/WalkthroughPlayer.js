import { useEffect, useMemo, useState } from 'react';
import ArchitectureDiagram from './ArchitectureDiagram';

function speechSupported() {
  return typeof window !== 'undefined'
    && 'speechSynthesis' in window
    && 'SpeechSynthesisUtterance' in window;
}

function pickVoice(synth) {
  const voices = synth.getVoices();
  const ranked = [
    (voice) => /en-US/i.test(voice.lang) && /Google/i.test(voice.name),
    (voice) => /en-US/i.test(voice.lang) && /Samantha|Aria|Jenny|Guy/i.test(voice.name),
    (voice) => /en-US/i.test(voice.lang),
    (voice) => /^en/i.test(voice.lang),
  ];
  for (let i = 0; i < ranked.length; i += 1) {
    const match = voices.find(ranked[i]);
    if (match) return match;
  }
  return null;
}

function buildFrames(exercise) {
  const problem = exercise.briefing.map((step) => ({
    id: step.id,
    section: 'Problem',
    moment: step.title,
    note: step.caption,
    kicker: step.kicker,
    bullets: step.bullets,
    diverged: false,
    left: step,
    right: step,
  }));

  const naive = exercise.solution.filter((step) => step.phase === 'naive');
  const staff = exercise.solution.filter((step) => step.phase === 'staff');
  const count = Math.min(naive.length, staff.length);
  const compare = [];
  for (let i = 0; i < count; i += 1) {
    compare.push({
      id: `${naive[i].id}-${staff[i].id}`,
      section: 'Solution',
      moment: staff[i].title,
      note: staff[i].caption,
      kicker: 'Naive vs staff',
      diverged: true,
      left: naive[i],
      right: staff[i],
    });
  }
  return [...problem, ...compare];
}

function StageDiagram({ step, exercise, idPrefix }) {
  const diagram = step.diagram ? exercise.diagrams[step.diagram] : null;
  if (!diagram) {
    return (
      <div className="flow-panel__empty">
        <p>{step.caption}</p>
        {step.bullets ? (
          <ul>
            {step.bullets.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ) : null}
      </div>
    );
  }
  return (
    <div className="sd-diagram-scroll">
      <ArchitectureDiagram diagram={diagram} step={step} idPrefix={idPrefix} />
    </div>
  );
}

export default function WalkthroughPlayer({ exercise }) {
  const frames = useMemo(() => buildFrames(exercise), [exercise]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [voice, setVoice] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');
  const frame = frames[index] || frames[0];
  const spoken = frame.diverged
    ? `${frame.moment}. Naive. ${frame.left.caption} Staff. ${frame.right.caption}`
    : `${frame.moment}. ${frame.note}`;

  useEffect(() => {
    if (!playing) {
      window.speechSynthesis?.cancel();
      return undefined;
    }
    const last = frames.length - 1;
    let cancelled = false;
    let timer = 0;
    const supported = voice && speechSupported();

    const finishOrAdvance = () => {
      if (cancelled) return;
      if (index >= last) {
        setPlaying(false);
        return;
      }
      setIndex(index + 1);
    };

    if (supported) {
      const synth = window.speechSynthesis;
      const speak = () => {
        if (cancelled) return;
        synth.cancel();
        const utterance = new SpeechSynthesisUtterance(spoken);
        utterance.rate = 0.96;
        const chosen = pickVoice(synth);
        if (chosen) utterance.voice = chosen;
        utterance.onend = () => {
          window.clearTimeout(timer);
          finishOrAdvance();
        };
        utterance.onerror = () => {
          window.clearTimeout(timer);
          if (!cancelled) {
            setVoice(false);
            setVoiceNote('Voiceover failed in this browser. Captions stay on.');
          }
        };
        timer = window.setTimeout(finishOrAdvance, 22000);
        synth.resume();
        synth.speak(utterance);
      };
      let onVoices;
      if (synth.getVoices().length === 0) {
        onVoices = () => speak();
        synth.addEventListener('voiceschanged', onVoices);
        timer = window.setTimeout(speak, 500);
      } else {
        speak();
      }
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
        if (onVoices) synth.removeEventListener('voiceschanged', onVoices);
        synth.cancel();
      };
    }

    const wait = Math.min(9000, Math.max(4800, spoken.length * 28));
    timer = window.setTimeout(finishOrAdvance, wait);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.speechSynthesis?.cancel();
    };
  }, [playing, index, voice, spoken, frames.length]);

  const toggleVoice = () => {
    if (!speechSupported()) {
      setVoice(false);
      setVoiceNote('Voiceover is not available in this browser. Captions stay on.');
      return;
    }
    setVoiceNote('');
    setVoice((current) => !current);
  };

  const jumpTo = (section) => {
    const nextIndex = frames.findIndex((item) => item.section === section);
    if (nextIndex >= 0) setIndex(nextIndex);
  };

  return (
    <div className="flow-player">
      <div className="flow-player__tabs" role="tablist" aria-label="Walkthrough sections">
        <button
          type="button"
          className={frame.section === 'Problem' ? 'is-on' : ''}
          onClick={() => jumpTo('Problem')}
        >
          Problem
        </button>
        <button
          type="button"
          className={frame.section === 'Solution' ? 'is-on' : ''}
          onClick={() => jumpTo('Solution')}
        >
          Solution
        </button>
      </div>

      <div className="flow-player__meta">
        <p className="sd-kicker">{frame.section} · {frame.kicker}</p>
        <h3>{frame.moment}</h3>
        <p className="flow-player__count">
          Step {index + 1} of {frames.length}
        </p>
      </div>

      {frame.diverged ? (
        <div className="flow-player__split">
          <article>
            <p className="flow-player__tag flow-player__tag--naive">Naive default</p>
            <StageDiagram step={frame.left} exercise={exercise} idPrefix="naive" />
            <p>{frame.left.caption}</p>
          </article>
          <article>
            <p className="flow-player__tag flow-player__tag--staff">Staff flow</p>
            <StageDiagram step={frame.right} exercise={exercise} idPrefix="staff" />
            <p>{frame.right.caption}</p>
          </article>
        </div>
      ) : (
        <div className="flow-player__solo">
          <StageDiagram step={frame.left} exercise={exercise} idPrefix="solo" />
          <p>{frame.note}</p>
          {frame.bullets ? (
            <ul>
              {frame.bullets.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ) : null}
        </div>
      )}

      <div className="flow-player__controls">
        <button type="button" onClick={() => setPlaying((current) => !current)}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <button type="button" onClick={() => setIndex(0)}>
          Restart
        </button>
        <ol className="flow-player__steps" aria-label="Steps">
          {frames.map((item, frameIndex) => (
            <li key={item.id}>
              <button
                type="button"
                className={`${frameIndex === index ? 'is-current' : ''}${frameIndex < index ? ' is-done' : ''}`}
                onClick={() => setIndex(frameIndex)}
                aria-current={frameIndex === index ? 'step' : undefined}
                aria-label={`${item.section}: ${item.moment}`}
              >
                {frameIndex + 1}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setIndex((current) => Math.max(0, current - 1))} disabled={index === 0}>
          Prev
        </button>
        <button
          type="button"
          onClick={() => setIndex((current) => Math.min(frames.length - 1, current + 1))}
          disabled={index === frames.length - 1}
        >
          Next
        </button>
        <button type="button" onClick={toggleVoice} aria-pressed={voice}>
          {voice ? 'Voice on' : 'Voice'}
        </button>
      </div>
      {voiceNote ? <p className="sd-voice-note">{voiceNote}</p> : null}
    </div>
  );
}
