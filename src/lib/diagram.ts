/**
 * Architecture-sheet geometry. Diagrams are authored on a unit grid
 * (width x height); connectors are routed orthogonally at build time, so the
 * page ships plain SVG plus real <button> components, with no layout script.
 */
export type Status = 'running' | 'progress' | 'planned';

export interface DNode {
  id: string;
  label: string;
  sub?: string;
  icon?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  status?: Status;
  note: string;
}

export interface DGroup {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface DEdge {
  from: string;
  to: string;
  status?: Status;
  /** hvh: horizontal-vertical-horizontal through x=via; vhv through y=via. */
  mode?: 'h' | 'v' | 'hvh' | 'vhv' | 'hv' | 'vh';
  via?: number;
  both?: boolean;
  /** Numbered flow callout shown on this connector. */
  step?: number;
  /** Mobile list wording for a connector that points back up the list. */
  verb?: string;
}

export interface DStep {
  caption: string;
  nodes: string[];
  edges: number[];
}

export interface Diagram {
  id: string;
  title: string;
  summary: string;
  width: number;
  height: number;
  groups?: DGroup[];
  nodes: DNode[];
  edges: DEdge[];
  steps?: DStep[];
  /** Heading for the step list, e.g. "How it's designed to work". */
  flowTitle?: string;
}

type Pt = [number, number];

const cx = (n: DNode) => n.x + n.w / 2;
const cy = (n: DNode) => n.y + n.h / 2;

function overlap(a0: number, a1: number, b0: number, b1: number) {
  const lo = Math.max(a0, b0);
  const hi = Math.min(a1, b1);
  return hi - lo > 8 ? (lo + hi) / 2 : null;
}

export function route(e: DEdge, a: DNode, b: DNode): Pt[] {
  const aR = a.x + a.w, bR = b.x + b.w, aB = a.y + a.h, bB = b.y + b.h;
  const rightward = cx(b) >= cx(a);
  const downward = cy(b) >= cy(a);
  const ax = rightward ? aR : a.x;
  const bx = rightward ? b.x : bR;
  const ay = downward ? aB : a.y;
  const by = downward ? b.y : bB;

  let mode = e.mode;
  if (!mode) {
    const hGap = aR < b.x || bR < a.x;
    const vGap = aB < b.y || bB < a.y;
    if (hGap && overlap(a.y, aB, b.y, bB) !== null) mode = 'h';
    else if (vGap && overlap(a.x, aR, b.x, bR) !== null) mode = 'v';
    else if (hGap) mode = 'hvh';
    else mode = 'vhv';
  }

  switch (mode) {
    case 'h': {
      const y = overlap(a.y, aB, b.y, bB) ?? cy(a);
      return [[ax, y], [bx, y]];
    }
    case 'v': {
      const x = overlap(a.x, aR, b.x, bR) ?? cx(a);
      return [[x, ay], [x, by]];
    }
    case 'hvh': {
      const via = e.via ?? (ax + bx) / 2;
      return [[ax, cy(a)], [via, cy(a)], [via, cy(b)], [bx, cy(b)]];
    }
    case 'vhv': {
      const via = e.via ?? (ay + by) / 2;
      return [[cx(a), ay], [cx(a), via], [cx(b), via], [cx(b), by]];
    }
    case 'hv':
      return [[ax, cy(a)], [cx(b), cy(a)], [cx(b), by]];
    case 'vh':
      return [[cx(a), ay], [cx(a), cy(b)], [bx, cy(b)]];
  }
}

/** Orthogonal path with small rounded elbows, drawn like a plotted connector. */
export function pathD(pts: Pt[], r = 6): string {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    const next = pts[i + 1];
    if (!next) {
      d += ` L${x} ${y}`;
      break;
    }
    const [px, py] = pts[i - 1];
    const inLen = Math.hypot(x - px, y - py);
    const outLen = Math.hypot(next[0] - x, next[1] - y);
    const rr = Math.min(r, inLen / 2, outLen / 2);
    const ix = x - (Math.sign(x - px) * rr);
    const iy = y - (Math.sign(y - py) * rr);
    const ox = x + (Math.sign(next[0] - x) * rr);
    const oy = y + (Math.sign(next[1] - y) * rr);
    d += ` L${ix} ${iy} Q${x} ${y} ${ox} ${oy}`;
  }
  return d;
}

/** Midpoint of the longest segment: where a step callout sits. */
export function labelPoint(pts: Pt[]): Pt {
  let best = 0, at: Pt = pts[0];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (len > best) {
      best = len;
      at = [(x0 + x1) / 2, (y0 + y1) / 2];
    }
  }
  return at;
}

export function layout(d: Diagram) {
  const byId = new Map(d.nodes.map((n) => [n.id, n]));
  const edges = d.edges.map((e, i) => {
    const a = byId.get(e.from);
    const b = byId.get(e.to);
    if (!a || !b) throw new Error(`Diagram ${d.id}: edge ${i} references a missing node`);
    const pts = route(e, a, b);
    return { ...e, index: i, d: pathD(pts), at: labelPoint(pts) };
  });
  const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;
  return { edges, pct };
}

export const statusText: Record<Status, string> = {
  running: 'Running',
  progress: 'In progress',
  planned: 'Planned',
};
