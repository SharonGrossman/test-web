import { useEffect, useState } from 'react';

const CX = 600;
const CY = 600;

function jerusalemAngles(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jerusalem',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const read = (type) => Number(parts.find((part) => part.type === type).value);
  const hour = read('hour') % 12;
  const minute = read('minute');
  const second = read('second');
  return {
    hour: (hour + minute / 60) * 30,
    minute: minute * 6 + second * 0.1,
    second: second * 6,
  };
}

function polar(radius, index, count) {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return [CX + Math.cos(angle) * radius, CY + Math.sin(angle) * radius];
}

function Ticks({ count, inner, outer }) {
  const marks = [];
  for (let i = 0; i < count; i += 1) {
    const major = i % 6 === 0;
    const [x1, y1] = polar(major ? inner - 22 : inner, i, count);
    const [x2, y2] = polar(outer, i, count);
    marks.push(
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={major ? '#1b2430' : '#6ec8ff'}
        strokeOpacity={major ? 0.4 : 0.35}
        strokeWidth={major ? 1.6 : 0.7}
      />
    );
  }
  return marks;
}

function Degrees() {
  const labels = [];
  for (let i = 0; i < 12; i += 1) {
    const [x, y] = polar(458, i, 12);
    labels.push(
      <text
        key={i}
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#1b2430"
        fillOpacity="0.35"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        fontSize="13"
      >
        {i * 30}
      </text>
    );
  }
  return labels;
}

const STARS = [
  [180, 210],
  [250, 160],
  [340, 190],
  [390, 120],
  [470, 150],
  [430, 230],
  [300, 250],
];

export default function NightInstrument() {
  const [hands, setHands] = useState(() => jerusalemAngles(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setHands(jerusalemAngles(new Date())), 1000);
    const onMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 22;
      const y = (event.clientY / window.innerHeight - 0.5) * 14;
      document.documentElement.style.setProperty('--ix', `${x}px`);
      document.documentElement.style.setProperty('--iy', `${y}px`);
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.clearInterval(id);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  const starPath = STARS.map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');

  return (
    <div className="night" aria-hidden="true">
      <svg className="night__svg" viewBox="0 0 1200 1200">
        <g className="night__spin night__spin--slow">
          <circle cx={CX} cy={CY} r="560" fill="none" stroke="#6ec8ff" strokeOpacity="0.28" />
          <Ticks count={72} inner={524} outer={556} />
          <circle cx={CX} cy={CY} r="500" fill="none" stroke="#1b2430" strokeOpacity="0.12" />
          <Degrees />
        </g>

        <g className="night__spin night__spin--rev">
          <circle
            cx={CX}
            cy={CY}
            r="390"
            fill="none"
            stroke="#ffc4a8"
            strokeOpacity="0.55"
            strokeDasharray="2 14"
          />
          <circle
            className="night__comet"
            cx={CX}
            cy={CY}
            r="390"
            fill="none"
            stroke="#ffb020"
            strokeWidth="2"
            strokeDasharray="28 2380"
            strokeLinecap="round"
          />
        </g>

        <g className="night__ecc">
          <circle cx="655" cy="545" r="168" fill="none" stroke="#b7a6ff" strokeOpacity="0.45" />
          <circle cx="655" cy="377" r="6" fill="#5fd0b0" />
          <circle cx="655" cy="545" r="3" fill="#1b2430" fillOpacity="0.55" />
        </g>

        <g className="night__spin night__spin--drift">
          <path
            className="night__draw"
            d={starPath}
            fill="none"
            stroke="#6ec8ff"
            strokeOpacity="0.65"
            strokeWidth="1.1"
          />
          {STARS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill="#ff7a59" fillOpacity="0.7" />
          ))}
        </g>

        <g transform={`rotate(${hands.minute} ${CX} ${CY})`}>
          <line x1={CX} y1={CY + 36} x2={CX} y2="168" stroke="#1b2430" strokeWidth="1.3" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${hands.hour} ${CX} ${CY})`}>
          <line x1={CX} y1={CY + 18} x2={CX} y2="250" stroke="#ffb020" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${hands.second} ${CX} ${CY})`}>
          <line x1={CX} y1={CY} x2={CX} y2="150" stroke="#6ec8ff" strokeWidth="0.8" strokeOpacity="0.85" />
        </g>

        <circle cx={CX} cy={CY} r="5" fill="#1b2430" />
      </svg>
    </div>
  );
}
