/**
 * Motif library. The first block is a faithful port of the mockup's procedural
 * shapes (design/hennatrace-v1/components/bundle.js) so the 12 mockup designs
 * keep their exact look; the second block adds motifs for the 36 new designs.
 */
import { type Cmd, type Ink, type Pt, P, circ, dot, f1, g, path, pol } from './geom';

export { pol } from './geom';

const pt = (p: Pt) => `${f1(p[0])} ${f1(p[1])}`;
const cat = (...parts: Ink[][]): Ink[] => parts.flat();

/* ───────────── mockup port ───────────── */

/** pointed petals ring */
export function petals(cx: number, cy: number, r1: number, r2: number, n: number, w: number, off = 0): Ink[] {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = off + (i * 360) / n;
    const b1 = pol(cx, cy, r1, a - w);
    const b2 = pol(cx, cy, r1, a + w);
    const tip = pol(cx, cy, r2, a);
    const c1 = pol(cx, cy, r1 + (r2 - r1) * 0.62, a - w * 1.05);
    const c2 = pol(cx, cy, r1 + (r2 - r1) * 0.62, a + w * 1.05);
    s += `M${pt(b1)}Q${pt(c1)} ${pt(tip)}Q${pt(c2)} ${pt(b2)}`;
  }
  return P(s);
}

/** rounded petals ring */
export function rpetals(cx: number, cy: number, r1: number, r2: number, n: number, w: number, off = 0): Ink[] {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = off + (i * 360) / n;
    const b1 = pol(cx, cy, r1, a - w);
    const b2 = pol(cx, cy, r1, a + w);
    const c1 = pol(cx, cy, r2 * 1.08, a - w * 1.25);
    const c2 = pol(cx, cy, r2 * 1.08, a + w * 1.25);
    s += `M${pt(b1)}C${pt(c1)} ${pt(c2)} ${pt(b2)}`;
  }
  return P(s);
}

/** veins inside petals */
export function veins(cx: number, cy: number, r1: number, r2: number, n: number, off = 0): Ink[] {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = off + (i * 360) / n;
    s += `M${pt(pol(cx, cy, r1, a))}L${pt(pol(cx, cy, r2, a))}`;
  }
  return P(s);
}

export function dotRing(cx: number, cy: number, r: number, n: number, size: number, off = 0): Ink[] {
  const out: Ink[] = [];
  for (let i = 0; i < n; i++) {
    const p = pol(cx, cy, r, off + (i * 360) / n);
    out.push(...dot(p[0], p[1], size));
  }
  return out;
}

export function scallop(cx: number, cy: number, r: number, n: number, depth: number, off = 0): Ink[] {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a0 = off + (i * 360) / n;
    const a1 = a0 + 360 / n;
    const am = (a0 + a1) / 2;
    const p0 = pol(cx, cy, r, a0);
    const p1 = pol(cx, cy, r, a1);
    const c = pol(cx, cy, r + depth * 2, am);
    s += (i === 0 ? `M${pt(p0)}` : '') + `Q${pt(c)} ${pt(p1)}`;
  }
  return P(s);
}

/** teardrop paisley, local size ~ 76×96 at s = 1 */
export function paisley(x: number, y: number, s: number, rot = 0, detail = true): Ink[] {
  const o = P('M0 -46C30 -44 44 -6 26 24C12 48 -22 50 -32 26C-40 6 -26 -14 -8 -12C6 -10 8 6 -2 8');
  const inner = detail
    ? cat(P('M2 -32C20 -28 28 -4 16 16C6 32 -14 34 -20 20C-25 8 -16 -2 -6 0'), dot(-6, 16, 2.6), dot(4, 22, 2.2), dot(12, 10, 2.2))
    : [];
  return g({ x, y, rot, s }, cat(o, inner));
}

export function paisleyDots(x: number, y: number, s: number, rot = 0): Ink[] {
  const r: Ink[] = [];
  for (let i = 0; i < 11; i++) {
    const p: Pt = [Math.sin((i / 10) * Math.PI * 1.7 - 0.6) * 44, -56 + i * 10];
    r.push(...dot(p[0] + (i > 6 ? -i * 2 : 0), p[1], 2));
  }
  return g({ x, y, rot, s }, r);
}

export function leaf(x: number, y: number, len: number, ang: number, veined = true): Ink[] {
  const w = len * 0.34;
  let d = `M0 0C${f1(len * 0.3)} ${f1(-w)} ${f1(len * 0.75)} ${f1(-w * 0.8)} ${len} 0C${f1(len * 0.75)} ${f1(w * 0.8)} ${f1(len * 0.3)} ${f1(w)} 0 0`;
  if (veined) d += `M${f1(len * 0.12)} 0L${f1(len * 0.82)} 0`;
  return g({ x, y, rot: Math.round(ang * 10) / 10 }, P(d));
}

/** smooth curve through points (Catmull-Rom) */
export function curve(pts: Pt[]): Cmd[] {
  const d: Cmd[] = [{ c: 'M', p: [pts[0]] }];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    d.push({
      c: 'C',
      p: [
        [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6],
        [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6],
        p2,
      ],
    });
  }
  return d;
}
export const curvePath = (pts: Pt[]): Ink[] => path(curve(pts));

/** point and angle along a polyline */
export function along(pts: Pt[], t: number): { x: number; y: number; a: number } {
  const segs: number[] = [];
  let tot = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push(l);
    tot += l;
  }
  const target = t * tot;
  let acc = 0;
  for (let i = 0; i < segs.length; i++) {
    if (acc + segs[i] >= target || i === segs.length - 1) {
      const u = (target - acc) / segs[i];
      return {
        x: pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u,
        y: pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u,
        a: (Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]) * 180) / Math.PI,
      };
    }
    acc += segs[i];
  }
  throw new Error('along: empty polyline');
}

export function spiral(x: number, y: number, r: number, turns: number, n = 60, off = 0): Ink[] {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = off + (i / n) * turns * 360;
    d += (i ? 'L' : 'M') + pt(pol(x, y, (r * i) / n, a));
  }
  return P(d);
}

export function rose(x: number, y: number, r: number): Ink[] {
  return cat(spiral(x, y, r * 0.75, 2.6), rpetals(x, y, r * 0.7, r * 1.15, 5, 30, 10), dotRing(x, y, r * 1.35, 10, 1.8, 0));
}

export function fan(cx: number, cy: number, r1: number, r2: number, a0: number, a1: number, n: number, w: number): Ink[] {
  const out: Ink[] = [];
  for (let i = 0; i < n; i++) out.push(...petals(cx, cy, r1, r2, 1, w, a0 + ((a1 - a0) * i) / (n - 1)));
  return out;
}

export function band(x1: number, x2: number, y: number, gap: number): Ink[] {
  return P(`M${x1} ${y}H${x2}M${x1} ${y + gap}H${x2}`);
}

export function bandCurve(y: number, sag: number, gap: number): Ink[] {
  return P(`M30 ${y}Q150 ${y + sag} 270 ${y}M30 ${y + gap}Q150 ${y + gap + sag} 270 ${y + gap}`);
}

export function bandDots(y: number, sag: number, n: number): Ink[] {
  const out: Ink[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    out.push(...dot(30 + 240 * t, y + sag * 2 * t * (1 - t), 2.2));
  }
  return out;
}

export function zigzag(x1: number, x2: number, y: number, h: number, n: number): Ink[] {
  let d = `M${x1} ${y}`;
  const w = (x2 - x1) / n;
  for (let i = 0; i < n; i++) d += `L${f1(x1 + w * (i + 0.5))} ${f1(y + h)}L${f1(x1 + w * (i + 1))} ${y}`;
  return P(d);
}

/** diagonal lattice clipped to a rectangle (mockup version) */
export function lattice(x1: number, y1: number, x2: number, y2: number, step: number): Ink[] {
  let d = '';
  const h = y2 - y1;
  for (let x = x1 - h; x <= x2; x += step)
    d += `M${f1(Math.max(x1, x))} ${f1(y1 + Math.max(0, x1 - x))}L${f1(Math.min(x2, x + h))} ${f1(y1 + Math.min(h, x2 - x))}`;
  for (let x = x1; x <= x2 + h; x += step)
    d += `M${f1(Math.min(x2, x))} ${f1(y1 + Math.max(0, x - x2))}L${f1(Math.max(x1, x - h))} ${f1(y1 + Math.min(h, x - x1))}`;
  return P(d);
}

export function star8(x: number, y: number, r: number): Ink[] {
  let d = '';
  for (let i = 0; i < 16; i++) d += (i ? 'L' : 'M') + pt(pol(x, y, i % 2 ? r * 0.62 : r, i * 22.5));
  return P(d + 'Z');
}

export function crescent(x: number, y: number, r: number): Ink[] {
  const a = f1(x + r * 0.3);
  return P(`M${a} ${f1(y - r)}A${r} ${r} 0 1 0 ${a} ${f1(y + r)}A${f1(r * 0.78)} ${f1(r * 0.78)} 0 1 1 ${a} ${f1(y - r)}Z`);
}

export function fingerCap(x: number, y: number, w: number, h: number, kind = 0): Ink[] {
  const hw = w / 2;
  let s = `M${f1(x - hw)} ${f1(y + h)}V${f1(y + hw)}A${f1(hw)} ${f1(hw)} 0 0 1 ${f1(x + hw)} ${f1(y + hw)}V${f1(y + h)}`;
  if (kind === 1) s += `M${f1(x - hw)} ${f1(y + h * 0.55)}Q${f1(x)} ${f1(y + h * 0.68)} ${f1(x + hw)} ${f1(y + h * 0.55)}`;
  return P(s);
}

/* ───────────── new motifs ───────────── */

/** 4 fingers of a 300×400 hand frame (fingers up). x = centre, tip = top of nail, base = knuckle line. */
export const HAND_FINGERS = [
  { x: 60, tip: 52, base: 168, w: 36 },
  { x: 114, tip: 18, base: 150, w: 40 },
  { x: 172, tip: 14, base: 150, w: 40 },
  { x: 230, tip: 40, base: 160, w: 36 },
] as const;
/** thumb of the hand frame: tip → base (angled, right side). */
export const HAND_THUMB = { tip: [282, 196] as Pt, base: [248, 300] as Pt, w: 38 };

/** 4 fingers of a 300×300 finger frame (same as the mockup's caps). */
export const FRAME_FINGERS = [
  { x: 54, tip: 40, base: 250, w: 40 },
  { x: 118, tip: 20, base: 250, w: 42 },
  { x: 184, tip: 26, base: 250, w: 42 },
  { x: 248, tip: 56, base: 250, w: 38 },
] as const;

/** 5 toes of a 300×400 foot frame (ankle at top, toes at the bottom, tips pointing down). */
export const FOOT_TOES = [
  { x: 82, tip: 392, w: 48 },
  { x: 136, tip: 384, w: 34 },
  { x: 178, tip: 374, w: 30 },
  { x: 214, tip: 362, w: 28 },
  { x: 246, tip: 348, w: 26 },
] as const;

/** arc cap pointing down (toe tip), mirror of fingerCap. */
export function toeCap(x: number, tip: number, w: number, h: number, band = false): Ink[] {
  const hw = w / 2;
  let s = `M${f1(x - hw)} ${f1(tip - h)}V${f1(tip - hw)}A${f1(hw)} ${f1(hw)} 0 0 0 ${f1(x + hw)} ${f1(tip - hw)}V${f1(tip - h)}`;
  if (band) s += `M${f1(x - hw)} ${f1(tip - h * 0.55)}Q${f1(x)} ${f1(tip - h * 0.68)} ${f1(x + hw)} ${f1(tip - h * 0.55)}`;
  return P(s);
}

/** straight band across a finger (two parallel lines, slight curve). */
export function fingerBand(x: number, y: number, w: number, gap = 7, sag = 3): Ink[] {
  const hw = w / 2;
  return P(
    `M${f1(x - hw)} ${f1(y)}Q${f1(x)} ${f1(y + sag)} ${f1(x + hw)} ${f1(y)}` +
      (gap ? `M${f1(x - hw)} ${f1(y + gap)}Q${f1(x)} ${f1(y + gap + sag)} ${f1(x + hw)} ${f1(y + gap)}` : ''),
  );
}

/** circle outline chain (beads) on a polyline */
export function beads(pts: Pt[], n: number, r: number, t0 = 0, t1 = 1): Ink[] {
  const out: Ink[] = [];
  for (let i = 0; i < n; i++) {
    const p = along(pts, t0 + ((t1 - t0) * (i + 0.5)) / n);
    out.push(...circ(p.x, p.y, r));
  }
  return out;
}

/** dots along a polyline, optionally offset sideways (alternating). */
export function dotTrail(pts: Pt[], n: number, r: number, side = 0, t0 = 0, t1 = 1): Ink[] {
  const out: Ink[] = [];
  for (let i = 0; i < n; i++) {
    const p = along(pts, t0 + ((t1 - t0) * (i + 0.5)) / n);
    const s = side * (i % 2 ? 1 : -1);
    const a = ((p.a + 90) * Math.PI) / 180;
    out.push(...dot(p.x + Math.cos(a) * s, p.y + Math.sin(a) * s, r));
  }
  return out;
}

/** leaves alternating along a polyline. */
export function leafTrail(pts: Pt[], n: number, len: number, spread = 55, t0 = 0, t1 = 1, shrink = 0): Ink[] {
  const out: Ink[] = [];
  for (let i = 0; i < n; i++) {
    const p = along(pts, t0 + ((t1 - t0) * (i + 0.5)) / n);
    out.push(...leaf(p.x, p.y, len - shrink * i, p.a + (i % 2 ? -spread : spread)));
  }
  return out;
}

/** sine vine across x1→x2 (returns the point list). */
export function wavePts(x1: number, x2: number, y: number, amp: number, waves: number, steps = 24): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push([x1 + (x2 - x1) * t, y + amp * Math.sin(t * waves * Math.PI * 2)]);
  }
  return pts;
}

/** teardrop pointing from (x,y) along angle ang (deg, 0 = right), length len. */
export function drop(x: number, y: number, len: number, ang: number): Ink[] {
  const r = len * 0.3;
  const c = len - r;
  return g(
    { x, y, rot: ang },
    P(`M0 0C${f1(len * 0.25)} ${f1(-len * 0.05)} ${f1(len * 0.35)} ${f1(-r)} ${f1(c)} ${f1(-r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(c)} ${f1(r)}C${f1(len * 0.35)} ${f1(r)} ${f1(len * 0.25)} ${f1(len * 0.05)} 0 0Z`),
  );
}

/** little 3-lobed bud on a short stem, pointing along ang (deg, 0 = right). */
export function bud(x: number, y: number, len: number, ang: number): Ink[] {
  return g(
    { x, y, rot: ang },
    cat(
      P(`M0 0L${f1(len * 0.35)} 0`),
      drop(len * 0.35, 0, len * 0.65, 0),
      leaf(len * 0.35, 0, len * 0.45, -40, false),
      leaf(len * 0.35, 0, len * 0.45, 40, false),
    ),
  );
}

/** small flower: n rounded petals + centre circle + centre dot. */
export function flower(x: number, y: number, r: number, n = 5, off = 0, centre = true): Ink[] {
  const w = Math.min(30, 150 / n);
  return cat(rpetals(x, y, r * 0.3, r, n, w, off), centre ? circ(x, y, r * 0.3) : [], centre ? dot(x, y, Math.max(1.6, r * 0.12)) : []);
}

/** Mughal ogee arch outline: base y, spring line y, apex y, x1..x2. */
export function arch(x1: number, x2: number, base: number, spring: number, apex: number): Ink[] {
  const xm = (x1 + x2) / 2;
  const w = x2 - x1;
  const k = (spring - apex) * 0.62;
  return P(
    `M${f1(x1)} ${f1(base)}L${f1(x1)} ${f1(spring)}C${f1(x1)} ${f1(spring - k)} ${f1(xm - w * 0.06)} ${f1(apex + (spring - apex) * 0.28)} ${f1(xm)} ${f1(apex)}` +
      `C${f1(xm + w * 0.06)} ${f1(apex + (spring - apex) * 0.28)} ${f1(x2)} ${f1(spring - k)} ${f1(x2)} ${f1(spring)}L${f1(x2)} ${f1(base)}`,
  );
}

/** diagonal jaal (two line families at ±45°) clipped to a circle. */
export function jaalCircle(cx: number, cy: number, R: number, step: number, angle = 45): Ink[] {
  let d = '';
  for (const a of [angle, angle + 90]) {
    const t = (a * Math.PI) / 180;
    const dir: Pt = [Math.cos(t), Math.sin(t)];
    const nrm: Pt = [-dir[1], dir[0]];
    for (let k = -Math.floor(R / step) * step; k <= R; k += step) {
      if (Math.abs(k) >= R - 1) continue;
      const h = Math.sqrt(R * R - k * k);
      const ox = cx + nrm[0] * k;
      const oy = cy + nrm[1] * k;
      d += `M${f1(ox - dir[0] * h)} ${f1(oy - dir[1] * h)}L${f1(ox + dir[0] * h)} ${f1(oy + dir[1] * h)}`;
    }
  }
  return P(d);
}

/**
 * Aligned diamond jaal in a rectangle: families pass through (x1 + k·s, y1).
 * Returns lines plus the cell centres (for dots / tiny flowers).
 */
export interface Hole {
  cx: number;
  cy: number;
  r: number;
}

/** parts of segment a→b that lie outside the circle `hole`. */
export function outsideCircle(a: Pt, b: Pt, hole?: Hole): [Pt, Pt][] {
  if (!hole) return [[a, b]];
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const fx = a[0] - hole.cx;
  const fy = a[1] - hole.cy;
  const A = dx * dx + dy * dy;
  const B = 2 * (fx * dx + fy * dy);
  const C = fx * fx + fy * fy - hole.r * hole.r;
  const disc = B * B - 4 * A * C;
  if (disc <= 0 || A === 0) return [[a, b]];
  const sq = Math.sqrt(disc);
  const t0 = Math.max(0, (-B - sq) / (2 * A));
  const t1 = Math.min(1, (-B + sq) / (2 * A));
  if (t0 >= t1) return [[a, b]];
  const at = (t: number): Pt => [a[0] + dx * t, a[1] + dy * t];
  const out: [Pt, Pt][] = [];
  if (t0 > 0.01) out.push([a, at(t0)]);
  if (t1 < 0.99) out.push([at(t1), b]);
  return out;
}

function segs(list: [Pt, Pt][]): string {
  return list
    .filter(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]) > 1.5)
    .map(([a, b]) => `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`)
    .join('');
}

export function jaalRect(x1: number, y1: number, x2: number, y2: number, s: number, hole?: Hole): { lines: Ink[]; cells: Pt[] } {
  const h = y2 - y1;
  let d = '';
  for (let x = x1 - Math.ceil(h / s) * s; x <= x2; x += s) {
    // slope +1 line through (x, y1)
    const ax = Math.max(x1, x);
    const bx = Math.min(x2, x + h);
    if (bx - ax > 1) d += segs(outsideCircle([ax, y1 + (ax - x)], [bx, y1 + (bx - x)], hole));
  }
  for (let x = x1; x <= x2 + h; x += s) {
    // slope −1 line through (x, y1)
    const ax = Math.min(x2, x);
    const bx = Math.max(x1, x - h);
    if (ax - bx > 1) d += segs(outsideCircle([ax, y1 + (x - ax)], [bx, y1 + (x - bx)], hole));
  }
  const cells: Pt[] = [];
  for (let j = 0; x1 + (j * s) / 2 <= x2; j++)
    for (let i = 0; y1 + (i * s) / 2 <= y2; i++) {
      if ((i + j) % 2 !== 1) continue;
      const x = x1 + (j * s) / 2;
      const y = y1 + (i * s) / 2;
      const inHole = hole && Math.hypot(x - hole.cx, y - hole.cy) < hole.r + s * 0.25;
      if (!inHole && x - x1 > s * 0.3 && x2 - x > s * 0.3 && y - y1 > s * 0.3 && y2 - y > s * 0.3) cells.push([x, y]);
    }
  return { lines: P(d), cells };
}

/** dots at given points */
export function dotsAt(pts: Pt[], r: number): Ink[] {
  return pts.flatMap((p) => dot(p[0], p[1], r));
}

/** dense polyline through control points (Catmull-Rom sampled), for along()/sub-vines. */
export function smooth(pts: Pt[], k = 10): Pt[] {
  const out: Pt[] = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    for (let j = 1; j <= k; j++) {
      const t = j / k;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  return out;
}

export function lengthOf(pts: Pt[]): number {
  let l = 0;
  for (let i = 0; i < pts.length - 1; i++) l += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  return l;
}

/** piece of a dense polyline between t0..t1 drawn as a smooth curve. */
export function subVine(dense: Pt[], t0: number, t1: number, n = 8): Ink[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const p = along(dense, t0 + ((t1 - t0) * i) / n);
    pts.push([p.x, p.y]);
  }
  return curvePath(pts);
}

/** square grid of vertical/horizontal lines (moroccan tiles). */
export function grid(x1: number, y1: number, x2: number, y2: number, s: number): Ink[] {
  let d = '';
  for (let x = x1; x <= x2 + 0.01; x += s) d += `M${f1(x)} ${y1}V${y2}`;
  for (let y = y1; y <= y2 + 0.01; y += s) d += `M${x1} ${f1(y)}H${x2}`;
  return P(d);
}

/** row of diamonds (rhombi) between x1..x2 centred on y. */
export function diamondRow(x1: number, x2: number, y: number, h: number, n: number): Ink[] {
  let d = '';
  const w = (x2 - x1) / n;
  for (let i = 0; i < n; i++) {
    const cx = x1 + w * (i + 0.5);
    d += `M${f1(cx - w / 2)} ${f1(y)}L${f1(cx)} ${f1(y - h / 2)}L${f1(cx + w / 2)} ${f1(y)}L${f1(cx)} ${f1(y + h / 2)}Z`;
  }
  return P(d);
}

/** scallop row (half-circles) along a straight line; dir +1 bulges down, −1 up. */
export function scallopRow(x1: number, x2: number, y: number, n: number, depth: number, dir = 1): Ink[] {
  let d = `M${f1(x1)} ${f1(y)}`;
  const w = (x2 - x1) / n;
  for (let i = 0; i < n; i++) d += `Q${f1(x1 + w * (i + 0.5))} ${f1(y + dir * depth * 2)} ${f1(x1 + w * (i + 1))} ${f1(y)}`;
  return P(d);
}

/** dots under each scallop of scallopRow. */
export function scallopDots(x1: number, x2: number, y: number, n: number, off: number, r = 2.2): Ink[] {
  const out: Ink[] = [];
  const w = (x2 - x1) / n;
  for (let i = 0; i < n; i++) out.push(...dot(x1 + w * (i + 0.5), y + off, r));
  return out;
}

/** petal row: small pointed petals standing on a line (dir −1 up, +1 down). */
export function petalRow(x1: number, x2: number, y: number, n: number, h: number, dir = -1): Ink[] {
  let d = '';
  const w = (x2 - x1) / n;
  for (let i = 0; i < n; i++) {
    const a = x1 + w * i;
    const b = a + w;
    const m = (a + b) / 2;
    d += `M${f1(a + w * 0.08)} ${f1(y)}Q${f1(a + w * 0.05)} ${f1(y + dir * h * 0.7)} ${f1(m)} ${f1(y + dir * h)}Q${f1(b - w * 0.05)} ${f1(y + dir * h * 0.7)} ${f1(b - w * 0.08)} ${f1(y)}`;
  }
  return P(d);
}

/** peacock: body/neck curve, head, crest, plus feather fan behind (separate fns). */
export function peacockBody(x: number, y: number, s: number, mirror = false): Ink[] {
  return g(
    { x, y, s, mirror },
    cat(
      P('M0 40C-26 36 -40 8 -30 -16C-22 -36 -6 -40 -2 -58C0 -70 12 -76 20 -70C28 -64 24 -52 14 -50C6 -48 4 -40 8 -30C16 -10 24 14 0 40Z'),
      P('M20 -70L34 -66L22 -62'),
      P('M4 -76L0 -92M10 -78L12 -94M16 -76L22 -90'),
      dot(0, -94, 2.2),
      dot(12, -96, 2.2),
      dot(23, -92, 2.2),
      dot(12, -66, 2),
      P('M-18 12C-10 2 -6 -8 -10 -20M-6 24C2 12 6 2 2 -10'),
    ),
  );
}

/** feather: elongated petal with an eye (circle + dot) near the tip. */
export function feather(x: number, y: number, len: number, ang: number): Ink[] {
  const tipC = pol(x, y, len * 0.78, ang);
  return cat(petals(x, y, 0, len, 1, Math.max(4, 260 / len), ang), circ(tipC[0], tipC[1], len * 0.1), dot(tipC[0], tipC[1], Math.max(1.6, len * 0.04)));
}

/** hand chain / haath-phool line set from a wrist point up to a finger ring */
export function ringOnFinger(x: number, y: number, w: number): Ink[] {
  return fingerBand(x, y, w, 0, 4);
}

/** 6-point lotus seen from the side (for garlands/diyas). */
export function sideLotus(x: number, y: number, s: number): Ink[] {
  return g(
    { x, y, s },
    P(
      'M0 0C-6 -10 -6 -22 0 -32C6 -22 6 -10 0 0Z' +
        'M0 0C-10 -6 -18 -16 -18 -26C-8 -22 -2 -14 0 0Z' +
        'M0 0C10 -6 18 -16 18 -26C8 -22 2 -14 0 0Z' +
        'M0 0C-14 0 -26 -6 -30 -14C-18 -14 -8 -8 0 0Z' +
        'M0 0C14 0 26 -6 30 -14C18 -14 8 -8 0 0Z' +
        'M-22 2Q0 10 22 2',
    ),
  );
}

/** Moroccan lantern outline (fanous): cap, body, base. */
export function lantern(x: number, y: number, s: number): Ink[] {
  return g(
    { x, y, s },
    P(
      'M0 -96L0 -84M-10 -84H10L16 -70H-16ZM-16 -70C-34 -52 -38 -20 -30 20C-26 40 -14 54 0 60C14 54 26 40 30 20C38 -20 34 -52 16 -70' +
        'M-30 20H30M-36 -20H36M-12 60L-10 72H10L12 60M0 72V86',
    ),
  );
}

/** small diya (oil lamp) with flame; width ≈ 72·s. */
export function diya(x: number, y: number, s: number): Ink[] {
  return g({ x, y, s }, P('M-36 0Q0 44 36 0ZM-27 11Q0 33 27 11M0 -6C-9 -20 -6 -32 0 -42C6 -32 9 -20 0 -6Z'));
}

/** paisley's inner detail (inner outline + 3 dots) and an extra small echo. */
export function paisleyInner(x: number, y: number, s: number, rot = 0, echo = true): Ink[] {
  const outer = P('M0 -46C30 -44 44 -6 26 24C12 48 -22 50 -32 26C-40 6 -26 -14 -8 -12C6 -10 8 6 -2 8');
  return g(
    { x, y, rot, s },
    cat(
      P('M2 -32C20 -28 28 -4 16 16C6 32 -14 34 -20 20C-25 8 -16 -2 -6 0'),
      echo ? cat(g({ x: -1.2, y: 7.2, s: 0.4 }, outer), dot(-3, 16, 2.4)) : cat(dot(-6, 16, 2.6), dot(4, 22, 2.2), dot(12, 10, 2.2)),
    ),
  );
}
