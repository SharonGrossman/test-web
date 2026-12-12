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
        stroke={major ? '#e8dcc4' : '#b8c572'}
        strokeOpacity={major ? 0.55 : 0.28}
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
        fill="#e8dcc4"
        fillOpacity="0.45"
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
          <circle cx={CX} cy={CY} r="560" fill="none" stroke="#b8c572" strokeOpacity="0.16" />
          <Ticks count={72} inner={524} outer={556} />
          <circle cx={CX} cy={CY} r="500" fill="none" stroke="#e8dcc4" strokeOpacity="0.12" />
          <Degrees />
        </g>

        <g className="night__spin night__spin--rev">
          <circle
            cx={CX}
            cy={CY}
            r="390"
            fill="none"
            stroke="#d98a6a"
            strokeOpacity="0.45"
            strokeDasharray="2 14"
          />
          <circle
            className="night__comet"
            cx={CX}
            cy={CY}
            r="390"
            fill="none"
            stroke="#e7b09a"
            strokeWidth="2"
            strokeDasharray="28 2380"
            strokeLinecap="round"
          />
        </g>

        <g className="night__ecc">
          <circle cx="655" cy="545" r="168" fill="none" stroke="#b8c572" strokeOpacity="0.4" />
          <circle cx="655" cy="377" r="6" fill="#b8c572" />
          <circle cx="655" cy="545" r="3" fill="#e8dcc4" fillOpacity="0.7" />
        </g>

        <g className="night__spin night__spin--drift">
          <path
            className="night__draw"
            d={starPath}
            fill="none"
            stroke="#b8c572"
            strokeOpacity="0.7"
            strokeWidth="1.1"
          />
          {STARS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill="#e8dcc4" fillOpacity="0.8" />
          ))}
        </g>

        <g transform={`rotate(${hands.minute} ${CX} ${CY})`}>
          <line x1={CX} y1={CY + 36} x2={CX} y2="168" stroke="#e8dcc4" strokeWidth="1.3" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${hands.hour} ${CX} ${CY})`}>
          <line x1={CX} y1={CY + 18} x2={CX} y2="250" stroke="#b8c572" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <g transform={`rotate(${hands.second} ${CX} ${CY})`}>
          <line x1={CX} y1={CY} x2={CX} y2="150" stroke="#d98a6a" strokeWidth="0.8" strokeOpacity="0.8" />
        </g>

        <circle cx={CX} cy={CY} r="54" fill="#0b0c0e" stroke="#b8c572" strokeOpacity="0.8" />
        <circle cx={CX} cy={CY} r="46" fill="none" stroke="#e8dcc4" strokeOpacity="0.25" />
        <text
          x={CX}
          y={CY + 1}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#d4be98"
          fontFamily="Sora, Helvetica, sans-serif"
          fontSize="22"
          fontWeight="600"
          letterSpacing="1"
        >
          SG
        </text>
      </svg>
    </div>
  );
}
