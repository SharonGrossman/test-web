import { useEffect, useState } from 'react';

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  return reduced;
}

function edgeTone(edge, step, moving) {
  if (step.edgeTone && step.edgeTone[edge.id]) return step.edgeTone[edge.id];
  if (moving) return 'good';
  return 'idle';
}

export default function ArchitectureDiagram({ diagram, step, idPrefix = 'sd' }) {
  const reduced = useReducedMotion();
  if (!diagram) return null;

  const active = new Set(step.active || []);
  const failing = new Set(step.failing || []);
  const moving = new Set(step.packets || []);
  const badges = Object.fromEntries((step.badges || []).map((badge) => [badge.node, badge.text]));
  const markerPrefix = `${idPrefix}-arrow`;

  return (
    <svg
      className="sd-svg"
      viewBox={`0 0 ${diagram.width} ${diagram.height}`}
      role="img"
      aria-label={step.title}
    >
      <defs>
        <marker id={`${markerPrefix}-good`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1.2 L 8 5 L 0 8.8 Z" fill="#1f7a34" />
        </marker>
        <marker id={`${markerPrefix}-bad`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1.2 L 8 5 L 0 8.8 Z" fill="#ff6a45" />
        </marker>
        <marker id={`${markerPrefix}-idle`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1.2 L 8 5 L 0 8.8 Z" fill="#6d6a60" />
        </marker>
      </defs>

      {diagram.edges.map((edge) => {
        const tone = edgeTone(edge, step, moving.has(edge.id));
        const labelWidth = Math.max(44, edge.label.length * 6.5 + 14);
        return (
          <g key={edge.id}>
            <path
              d={edge.path}
              fill="none"
              stroke={tone === 'bad' ? '#ff6a45' : tone === 'good' ? '#1f7a34' : '#8a917f'}
              strokeWidth={tone === 'idle' ? 1.4 : 2}
              markerEnd={`url(#${markerPrefix}-${tone})`}
            />
            {edge.label ? (
              <g>
                <rect
                  x={edge.lx - labelWidth / 2}
                  y={edge.ly - 10}
                  width={labelWidth}
                  height={18}
                  rx="5"
                  fill="#fffdf8"
                  stroke="rgba(23, 32, 24, 0.16)"
                />
                <text
                  x={edge.lx}
                  y={edge.ly + 3}
                  textAnchor="middle"
                  fill="#172018"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  fontSize="13"
                >
                  {edge.label}
                </text>
              </g>
            ) : null}
            {!reduced && moving.has(edge.id)
              ? [0, 1.15].map((begin) => (
                <circle key={begin} r="4.2" fill={tone === 'bad' ? '#ff6a45' : '#1f7a34'}>
                  <animateMotion
                    dur="2.8s"
                    begin={`${begin}s`}
                    repeatCount="indefinite"
                    path={edge.path}
                  />
                </circle>
              ))
              : null}
          </g>
        );
      })}

      {diagram.nodes.map((item) => {
        const state = failing.has(item.id) ? 'fail' : active.has(item.id) ? 'active' : 'idle';
        const stroke = state === 'fail' ? '#ff6a45' : state === 'active' ? '#1f7a34' : 'rgba(23, 32, 24, 0.2)';
        const fill = state === 'fail' ? '#ffe8e1' : state === 'active' ? '#f3ffc4' : '#fffdf8';
        return (
          <g key={item.id}>
            <rect
              x={item.x}
              y={item.y}
              width={item.w}
              height={item.h}
              rx="12"
              fill={fill}
              stroke={stroke}
              strokeWidth={state === 'idle' ? 1.25 : 1.75}
            />
            <text
              x={item.x + 14}
              y={item.y + 30}
              fill="#172018"
              fontFamily="Sora, Helvetica, sans-serif"
              fontSize="17"
              fontWeight="600"
            >
              {item.title}
            </text>
            <text
              x={item.x + 14}
              y={item.y + 52}
              fill="rgba(23, 32, 24, 0.62)"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fontSize="14"
            >
              {item.sub}
            </text>
            {badges[item.id] ? (
              <text
                x={item.x + 14}
                y={item.y + item.h - 14}
                fill={state === 'fail' ? '#c2411d' : '#1f7a34'}
                fontFamily="JetBrains Mono, ui-monospace, monospace"
                fontSize="13"
              >
                {badges[item.id]}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
