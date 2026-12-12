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

function StageDiagram({ step, exercise, idPrefix }) {
  const diagram = step.diagram ? exercise.diagrams[step.diagram] : null;
  if (!diagram) return <p className="fault-stage__line">{step.caption}</p>;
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

  return (
    <div className={`fault-stage${frame.diverged ? ' is-split' : ''}`}>
      <div className="fault-seam" aria-hidden="true" />
      <div className="fault-stage__solo">
        <StageDiagram step={frame.left} exercise={exercise} idPrefix="solo" />
        <p className="fault-stage__line">{frame.note}</p>
      </div>
      <div className="fault-stage__half fault-stage__half--naive">
        <p className="fault-stage__tag">Naive default</p>
        <StageDiagram step={frame.left} exercise={exercise} idPrefix="naive" />
        <p className="fault-stage__line">{frame.left.caption}</p>
      </div>
      <div className="fault-stage__half fault-stage__half--staff">
        <p className="fault-stage__tag">Staff flow</p>
        <StageDiagram step={frame.right} exercise={exercise} idPrefix="staff" />
        <p className="fault-stage__line">{frame.right.caption}</p>
      </div>
      <div className="fault-rail">
        <div className="fault-rail__row">
          <div className="fault-rail__actions">
            <button type="button" onClick={() => setPlaying((current) => !current)}>
              {playing ? 'Pause' : 'Play'}
            </button>
            <button type="button" onClick={() => setIndex(0)}>
              Replay
            </button>
          </div>
          <div className="fault-rail__track" aria-label="Playhead">
            {frames.map((item, frameIndex) => (
              <button
                key={item.id}
                type="button"
                className={`fault-rail__tick${frameIndex === index ? ' is-current' : ''}${frameIndex < index ? ' is-done' : ''}`}
                style={{ left: `${frames.length === 1 ? 50 : (frameIndex / (frames.length - 1)) * 100}%` }}
                onClick={() => setIndex(frameIndex)}
                aria-current={frameIndex === index ? 'step' : undefined}
                aria-label={item.moment}
              >
                <i />
              </button>
            ))}
          </div>
          <div className="fault-rail__actions">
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
        </div>
        <p className="fault-rail__moment">
          <span>{frame.diverged ? 'They diverge' : 'One picture'}</span>
          {frame.moment}
        </p>
        {voiceNote ? <p className="sd-voice-note">{voiceNote}</p> : null}
      </div>
    </div>
  );
}
