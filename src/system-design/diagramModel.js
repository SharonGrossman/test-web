export function node(id, x, y, title, sub, w = 176, h = 86) {
  return { id, x, y, w, h: Math.max(h, 86), title, sub };
}

function sidePoint(n, side) {
  if (side === 'left') return [n.x, n.y + n.h / 2];
  if (side === 'right') return [n.x + n.w, n.y + n.h / 2];
  if (side === 'top') return [n.x + n.w / 2, n.y];
  if (side === 'bottom') return [n.x + n.w / 2, n.y + n.h];
  throw new Error(`Unknown side ${side}`);
}

function away(x, y, side, dist) {
  if (side === 'left') return [x - dist, y];
  if (side === 'right') return [x + dist, y];
  if (side === 'top') return [x, y - dist];
  if (side === 'bottom') return [x, y + dist];
  return [x, y];
}

function buildEdge(byId, link) {
  const from = byId[link.from];
  const to = byId[link.to];
  if (!from || !to) {
    throw new Error(`Bad edge ${link.id}: ${link.from} -> ${link.to}`);
  }
  const start = sidePoint(from, link.fromSide);
  const end = sidePoint(to, link.toSide);
  const [x1, y1] = away(start[0], start[1], link.fromSide, 2);
  const [x2, y2] = away(end[0], end[1], link.toSide, 12);
  const route = link.route || 'h';
  let path;
  let lx;
  let ly;
  if (route === 'straight') {
    path = `M ${x1} ${y1} L ${x2} ${y2}`;
    lx = (x1 + x2) / 2;
    ly = (y1 + y2) / 2;
  } else if (route === 'v') {
    const midY = (y1 + y2) / 2;
    path = `M ${x1} ${y1} V ${midY} H ${x2} V ${y2}`;
    lx = (x1 + x2) / 2;
    ly = midY;
  } else {
    const midX = (x1 + x2) / 2;
    path = `M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`;
    lx = midX;
    ly = (y1 + y2) / 2;
  }
  const mostlyVertical = Math.abs(y2 - y1) > Math.abs(x2 - x1);
  return {
    id: link.id,
    path,
    label: link.label || '',
    lx: mostlyVertical ? lx + 8 : lx,
    ly: mostlyVertical ? ly : ly - 14,
  };
}

export function makeDiagram(nodes, links) {
  const byId = Object.fromEntries(nodes.map((item) => [item.id, item]));
  const edges = links.map((link) => buildEdge(byId, link));
  const maxX = Math.max(...nodes.map((item) => item.x + item.w), 0) + 40;
  const maxY = Math.max(...nodes.map((item) => item.y + item.h), 0) + 56;
  return {
    nodes,
    edges,
    width: Math.max(920, maxX),
    height: Math.max(430, maxY),
  };
}
