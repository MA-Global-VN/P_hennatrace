/**
 * Geometry core for the Henna Trace pattern generator.
 *
 * Every motif returns `Ink[]`: stroked paths/circles and filled dots in absolute
 * coordinates. Transforms (translate / rotate / uniform scale / mirror) are baked
 * into the coordinates, so the stroke width stays uniform (2.2) everywhere.
 * Serialising a layer merges all strokes into ONE <path> and all dots into ONE
 * filled <path> — few SVG nodes keeps the camera overlay fast.
 */

export type Pt = [number, number];

export type Cmd =
  | { c: 'M' | 'L'; p: [Pt] }
  | { c: 'Q'; p: [Pt, Pt] }
  | { c: 'C'; p: [Pt, Pt, Pt] }
  | { c: 'A'; r: number; large: 0 | 1; sweep: 0 | 1; p: [Pt] }
  | { c: 'Z' };

export type Ink =
  | { t: 'path'; d: Cmd[] }
  | { t: 'circle'; cx: number; cy: number; r: number }
  | { t: 'dot'; cx: number; cy: number; r: number };

/** 1-decimal rounding, no "-0". */
export function f1(n: number): string {
  const v = Math.round(n * 10) / 10;
  return String(Object.is(v, -0) ? 0 : v);
}

/** polar point; angle in degrees, 0 = up, clockwise. */
export function pol(cx: number, cy: number, r: number, a: number): Pt {
  const t = ((a - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(t), cy + r * Math.sin(t)];
}

/**
 * Parse an ABSOLUTE path string (M L H V Q C A Z; circular arcs only) into commands.
 * Lets motifs be written like the mockup's path strings.
 */
export function parse(d: string): Cmd[] {
  const tokens = d.match(/[MLHVQCAZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) ?? [];
  const out: Cmd[] = [];
  let i = 0;
  let cur: Pt = [0, 0];
  let start: Pt = [0, 0];
  let cmd = '';
  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/^[A-Za-z]$/.test(tokens[i])) cmd = tokens[i++];
    switch (cmd) {
      case 'M': {
        cur = [num(), num()];
        start = cur;
        out.push({ c: 'M', p: [cur] });
        cmd = 'L';
        break;
      }
      case 'L':
        cur = [num(), num()];
        out.push({ c: 'L', p: [cur] });
        break;
      case 'H':
        cur = [num(), cur[1]];
        out.push({ c: 'L', p: [cur] });
        break;
      case 'V':
        cur = [cur[0], num()];
        out.push({ c: 'L', p: [cur] });
        break;
      case 'Q': {
        const c1: Pt = [num(), num()];
        cur = [num(), num()];
        out.push({ c: 'Q', p: [c1, cur] });
        break;
      }
      case 'C': {
        const c1: Pt = [num(), num()];
        const c2: Pt = [num(), num()];
        cur = [num(), num()];
        out.push({ c: 'C', p: [c1, c2, cur] });
        break;
      }
      case 'A': {
        const rx = num();
        num(); // ry (circular arcs only)
        num(); // x-axis rotation
        const large = num() ? 1 : 0;
        const sweep = num() ? 1 : 0;
        cur = [num(), num()];
        out.push({ c: 'A', r: rx, large, sweep, p: [cur] });
        break;
      }
      case 'Z':
      case 'z':
        cur = start;
        out.push({ c: 'Z' });
        break;
      default:
        throw new Error(`Unsupported path command "${cmd}" in "${d}"`);
    }
  }
  return out;
}

export const P = (d: string): Ink[] => [{ t: 'path', d: parse(d) }];
export const path = (d: Cmd[]): Ink[] => [{ t: 'path', d }];
export const circ = (cx: number, cy: number, r: number): Ink[] => [{ t: 'circle', cx, cy, r }];
export const dot = (cx: number, cy: number, r = 2.4): Ink[] => [{ t: 'dot', cx, cy, r }];

/** Affine matrix [a b c d e f]: x' = a x + c y + e, y' = b x + d y + f. */
export type Mat = [number, number, number, number, number, number];

export function mat(o: { x?: number; y?: number; rot?: number; s?: number; mirror?: boolean }): Mat {
  const s = o.s ?? 1;
  const r = ((o.rot ?? 0) * Math.PI) / 180;
  const m = o.mirror ? -1 : 1;
  const cos = Math.cos(r) * s;
  const sin = Math.sin(r) * s;
  // translate · rotate · scale · mirror(x)
  return [cos * m, sin * m, -sin, cos, o.x ?? 0, o.y ?? 0];
}

function ap(m: Mat, p: Pt): Pt {
  return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
}

export function xf(ink: Ink[], m: Mat): Ink[] {
  const det = m[0] * m[3] - m[1] * m[2];
  const k = Math.sqrt(Math.abs(det));
  const flip = det < 0;
  return ink.map((it): Ink => {
    if (it.t !== 'path') {
      const [cx, cy] = ap(m, [it.cx, it.cy]);
      return { t: it.t, cx, cy, r: it.t === 'dot' ? it.r : it.r * k };
    }
    return {
      t: 'path',
      d: it.d.map((c): Cmd => {
        switch (c.c) {
          case 'Z':
            return c;
          case 'A':
            return { c: 'A', r: c.r * k, large: c.large, sweep: flip ? ((1 - c.sweep) as 0 | 1) : c.sweep, p: [ap(m, c.p[0])] };
          case 'Q':
            return { c: 'Q', p: [ap(m, c.p[0]), ap(m, c.p[1])] };
          case 'C':
            return { c: 'C', p: [ap(m, c.p[0]), ap(m, c.p[1]), ap(m, c.p[2])] };
          default:
            return { c: c.c, p: [ap(m, c.p[0])] };
        }
      }),
    };
  });
}

/** Group helper like the mockup's `g('translate(x y) rotate(r) scale(s)', …)`; dots keep their radius ×s. */
export function g(o: { x?: number; y?: number; rot?: number; s?: number; mirror?: boolean }, ink: Ink[]): Ink[] {
  const s = o.s ?? 1;
  return xf(ink, mat(o)).map((it) => (it.t === 'dot' ? { ...it, r: it.r * s } : it));
}

const pt = (p: Pt) => `${f1(p[0])} ${f1(p[1])}`;

function cmdStr(c: Cmd): string {
  switch (c.c) {
    case 'Z':
      return 'Z';
    case 'A':
      return `A${f1(c.r)} ${f1(c.r)} 0 ${c.large} ${c.sweep} ${pt(c.p[0])}`;
    default:
      return c.c + c.p.map(pt).join(' ');
  }
}

function circleD(cx: number, cy: number, r: number): string {
  return `M${f1(cx - r)} ${f1(cy)}A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx + r)} ${f1(cy)}A${f1(r)} ${f1(r)} 0 1 0 ${f1(cx - r)} ${f1(cy)}Z`;
}

/** Serialise one layer: one stroke path + one filled dot path. */
export function layerSvg(ink: Ink[]): string {
  let strokes = '';
  let dots = '';
  for (const it of ink) {
    if (it.t === 'path') strokes += it.d.map(cmdStr).join('');
    else if (it.t === 'circle') strokes += circleD(it.cx, it.cy, it.r);
    else dots += circleD(it.cx, it.cy, it.r);
  }
  let out = '';
  if (strokes) out += `<path d="${strokes}"/>`;
  if (dots) out += `<path d="${dots}" fill="currentColor" stroke="none"/>`;
  return out;
}

/** Drawing segments in serialised markup (every command except M; Z counts as one). */
export function countSegments(svg: string): number {
  let n = 0;
  for (const m of svg.matchAll(/\sd="([^"]*)"/g)) {
    const letters = m[1].match(/[LHVQCSTAZ]/gi);
    n += letters ? letters.length : 0;
  }
  return n;
}

/** Deterministic PRNG (mulberry32) seeded from a string. */
export function rng(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
