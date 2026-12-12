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
  const naive = exercise.solution.filter((step) => step.phase === 'naive');
  const staff = exercise.solution.filter((step) => step.phase === 'staff');
  const same = exercise.briefing.filter((step) => step.diagram).slice(0, 2);
  const frames = same.map((step) => ({
    id: step.id,
    moment: step.title,
    note: step.caption,
    diverged: false,
    left: step,
    right: step,
  }));
  const count = Math.min(naive.length, staff.length);
  for (let i = 0; i < count; i += 1) {
    frames.push({
      id: `${naive[i].id}-${staff[i].id}`,
      moment: staff[i].title,
      note: staff[i].caption,
      diverged: true,
      left: naive[i],
      right: staff[i],
    });
  }
  return frames;
}

function Pane({ tone, label, step, exercise, idPrefix }) {
  const diagram = step.diagram ? exercise.diagrams[step.diagram] : null;
  return (
    <section className={`split-pane split-pane--${tone}`} aria-label={label}>
      <header className="split-pane__label">
        <span>{label}</span>
      </header>
      <div className="split-pane__stage">
        {diagram ? (
          <div className="sd-diagram-scroll">
            <ArchitectureDiagram diagram={diagram} step={step} idPrefix={idPrefix} />
          </div>
        ) : (
          <p className="split-pane__text">{step.caption}</p>
        )}
      </div>
      <p className="split-pane__caption">{step.caption}</p>
    </section>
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
    ? `${frame.moment}. Naive: ${frame.left.caption} Staff: ${frame.right.caption}`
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

    const wait = Math.min(11000, Math.max(5200, spoken.length * 32));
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

  return (
    <div className="split-player" aria-label="Naive and staff flows">
      <div className="split-player__panes">
        <Pane
          tone="naive"
          idPrefix="naive"
          label={frame.diverged ? 'Naive AI default' : 'Same picture'}
          step={frame.left}
          exercise={exercise}
        />
        <Pane
          tone="staff"
          idPrefix="staff"
          label={frame.diverged ? 'Staff flow' : 'Same picture'}
          step={frame.right}
          exercise={exercise}
        />
      </div>

      <div className="split-rail">
        <p className="split-rail__moment">
          <span>{frame.diverged ? 'They diverge' : 'Still one picture'}</span>
          {frame.moment}
        </p>
        <div className="split-rail__track" role="tablist" aria-label="Shared playhead">
          {frames.map((item, frameIndex) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={frameIndex === index}
              className={frameIndex === index ? 'is-current' : frameIndex < index ? 'is-done' : ''}
              onClick={() => setIndex(frameIndex)}
            >
              <span className="sr-only">{item.moment}</span>
            </button>
          ))}
        </div>
        <div className="sd-controls">
          <button type="button" onClick={() => setPlaying((current) => !current)} aria-pressed={playing}>
            {playing ? 'Pause' : 'Play'}
          </button>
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
          <button type="button" onClick={() => { setIndex(0); setPlaying(true); }}>
            Replay
          </button>
          <button type="button" className={voice ? 'is-on' : ''} aria-pressed={voice} onClick={toggleVoice}>
            {voice ? 'Voiceover on' : 'Voiceover off'}
          </button>
        </div>
        <p className="sd-voice-note">
          {voiceNote || 'One playhead moves both sides. Voiceover stays off.'}
        </p>
      </div>
    </div>
  );
}
