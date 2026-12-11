import { useEffect, useState } from 'react';
import ArchitectureDiagram from './ArchitectureDiagram';

const MODES = [
  { id: 'briefing', label: 'Interviewee Briefing Walkthrough' },
  { id: 'solution', label: 'Solution and Architecture' },
];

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

export default function WalkthroughPlayer({ exercise }) {
  const [mode, setMode] = useState('briefing');
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [voice, setVoice] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');

  const steps = mode === 'briefing' ? exercise.briefing : exercise.solution;
  const step = steps[index] || steps[0];
  const diagram = step.diagram ? exercise.diagrams[step.diagram] : null;

  useEffect(() => {
    if (!playing) {
      window.speechSynthesis?.cancel();
      return undefined;
    }

    const text = step.speak || step.caption;
    const last = steps.length - 1;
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
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.96;
        utterance.pitch = 1;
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
        timer = window.setTimeout(finishOrAdvance, 20000);
        synth.resume();
        synth.speak(utterance);
      };

      const voices = synth.getVoices();
      let onVoices;
      if (voices.length === 0) {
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

    const wait = Math.min(11000, Math.max(5600, text.length * 42));
    timer = window.setTimeout(finishOrAdvance, wait);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.speechSynthesis?.cancel();
    };
  }, [playing, index, mode, voice, step.speak, step.caption, steps.length]);

  const switchMode = (next) => {
    if (next === mode) return;
    setPlaying(false);
    setMode(next);
    setIndex(0);
    window.speechSynthesis?.cancel();
  };

  const toggleVoice = () => {
    if (!speechSupported()) {
      setVoice(false);
      setVoiceNote('Voiceover is not available in this browser. Captions stay on.');
      return;
    }
    setVoiceNote('');
    setVoice((current) => !current);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setIndex((current) => Math.min(steps.length - 1, current + 1));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setIndex((current) => Math.max(0, current - 1));
    }
  };

  return (
    <section className="sd-player" aria-labelledby="walkthrough-title" onKeyDown={onKeyDown}>
      <div className="sd-player__head">
        <h2 id="walkthrough-title">Walkthrough</h2>
        <p>
          Two modes. The briefing is how the round is introduced. The solution mode plays the naive AI default, then the staff-level flow. Voiceover is off until you turn it on.
        </p>
      </div>

      <div className="sd-tabs" role="tablist" aria-label="Walkthrough mode">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={mode === item.id}
            aria-controls="walkthrough-panel"
            className={mode === item.id ? 'is-selected' : ''}
            onClick={() => switchMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className="sd-stage"
        role="tabpanel"
        id="walkthrough-panel"
        aria-labelledby={`tab-${mode}`}
        tabIndex={0}
      >
        <div className="sd-stage__meta">
          <span className={`sd-phase sd-phase--${step.phase || 'brief'}`}>
            {step.phaseLabel || step.kicker}
          </span>
          <span className="sd-stage__count">
            Step {index + 1} of {steps.length}
          </span>
        </div>

        {diagram ? (
          <div className="sd-diagram-scroll">
            <ArchitectureDiagram diagram={diagram} step={step} />
          </div>
        ) : (
          <div className="sd-textstage">
            <p className="sd-textstage__kicker">{step.kicker}</p>
            {step.bullets ? (
              <ul>
                {step.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            ) : (
              <p>{step.caption}</p>
            )}
          </div>
        )}

        <div className="sd-progress" aria-hidden="true">
          {steps.map((item, stepIndex) => (
            <button
              key={item.id}
              type="button"
              className={stepIndex === index ? 'is-current' : stepIndex < index ? 'is-done' : ''}
              onClick={() => setIndex(stepIndex)}
              tabIndex={-1}
            />
          ))}
        </div>
        <ol className="sd-progress-list">
          {steps.map((item, stepIndex) => (
            <li key={item.id}>
              <button
                type="button"
                aria-current={stepIndex === index ? 'step' : undefined}
                onClick={() => setIndex(stepIndex)}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ol>

        <h3 className="sd-step-title" key={`${step.id}-title`}>{step.title}</h3>
        <p className="sd-caption" key={step.id} aria-live="polite">{step.caption}</p>
        {diagram && step.bullets ? (
          <ul className="sd-step-points">
            {step.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
        ) : null}

        <div className="sd-controls">
          <button type="button" onClick={() => setPlaying((current) => !current)} aria-pressed={playing}>
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" onClick={() => setIndex((current) => Math.max(0, current - 1))} disabled={index === 0}>
            Prev
          </button>
          <button
            type="button"
            onClick={() => setIndex((current) => Math.min(steps.length - 1, current + 1))}
            disabled={index === steps.length - 1}
          >
            Next
          </button>
          <button
            type="button"
            onClick={() => {
              setIndex(0);
              setPlaying(true);
            }}
          >
            Replay
          </button>
          <button
            type="button"
            className={voice ? 'is-on' : ''}
            aria-pressed={voice}
            onClick={toggleVoice}
          >
            {voice ? 'Voiceover on' : 'Voiceover off'}
          </button>
        </div>
        <p className="sd-voice-note">
          {voiceNote || 'Voiceover uses the browser speech API, muted by default. Arrow keys move steps when the panel is focused.'}
        </p>
      </div>
    </section>
  );
}
