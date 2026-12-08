/**
 * Shared layout helpers for the new designs: "digits" (fingers, thumb, toes) are
 * drawn in a local frame — tip at (0,0), pointing up, base at (0,L) — then placed.
 */
import { type Ink, type Pt, dot, g } from '../geom';
import {
  FRAME_FINGERS,
  HAND_FINGERS,
  along,
  fingerBand,
  fingerCap,
  jaalRect,
  leaf,
  lengthOf,
  petalRow,
  subVine,
  zigzag,
} from '../motifs';

export interface Digit {
  x: number;
  y: number;
  rot: number;
  L: number;
  w: number;
}

/** 4 fingers of the 300×400 hand frame. */
export const HAND: Digit[] = HAND_FINGERS.map((f) => ({ x: f.x, y: f.tip, rot: 0, L: f.base - f.tip, w: f.w }));
/** thumb of the 300×400 hand frame (tip (272,200), base (244,300)). */
export const THUMB: Digit = { x: 272, y: 200, rot: 15.6, L: 104, w: 34 };
export const HAND5: Digit[] = [...HAND, THUMB];
/** 4 fingers of the 300×300 finger frame. */
export const FINGERS: Digit[] = FRAME_FINGERS.map((f) => ({ x: f.x, y: f.tip, rot: 0, L: f.base - f.tip, w: f.w }));

export const onDigit = (d: Digit, ink: Ink[]): Ink[] => g({ x: d.x, y: d.y, rot: d.rot }, ink);
export const eachDigit = (ds: Digit[], fn: (d: Digit, i: number) => Ink[]): Ink[] => ds.flatMap((d, i) => onDigit(d, fn(d, i)));

/** cap over the nail: height = frac·L. */
export const capsOn = (ds: Digit[], frac = 0.32, kind = 1): Ink[] => eachDigit(ds, (d) => fingerCap(0, 0, d.w, d.L * frac, kind));

/** bands (double lines) at fractions of L. */
export const bandsOn = (ds: Digit[], fracs: number[], gap = 6): Ink[] =>
  eachDigit(ds, (d) => fracs.flatMap((t) => fingerBand(0, d.L * t, d.w, gap)));

/** small dots stacked on the finger centre line between two fractions. */
export const dotsOn = (ds: Digit[], fracs: number[], r = 2): Ink[] => eachDigit(ds, (d) => fracs.flatMap((t) => dot(0, d.L * t, r)));

/** lattice inside a finger segment. */
export const jaalOn = (ds: Digit[], t0: number, t1: number, s = 10): Ink[] =>
  eachDigit(ds, (d) => jaalRect(-d.w / 2, d.L * t0, d.w / 2, d.L * t1, s).lines);

/** petal row standing on a band. */
export const petalsOn = (ds: Digit[], t: number, n = 4, h = 10, dir = -1): Ink[] =>
  eachDigit(ds, (d) => petalRow(-d.w / 2, d.w / 2, d.L * t, n, h, dir));

/** zigzag in a finger segment. */
export const zigzagOn = (ds: Digit[], t: number, h = 8, n = 4): Ink[] => eachDigit(ds, (d) => zigzag(-d.w / 2, d.w / 2, d.L * t, h, n));

export interface VineFlower {
  t: number;
  r: number;
}

/**
 * A vine with flowers sitting ON it: the vine is cut around each flower so no
 * line crosses a flower; leaves are spread on the free stretches.
 */
export function flowerVine(V: Pt[], flowers: VineFlower[], leavesPerPiece = 2, leafLen = 22) {
  const total = lengthOf(V);
  const at = flowers.map((f) => ({ ...f, p: along(V, f.t) }));
  const cuts: [number, number][] = [];
  let from = 0;
  for (const f of at) {
    const dt = (f.r * 1.05) / total;
    if (f.t - dt > from + 0.01) cuts.push([from, f.t - dt]);
    from = f.t + dt;
  }
  if (from < 0.99) cuts.push([from, 1]);
  const vine = cuts.flatMap(([a, b]) => subVine(V, a, b, 8));
  const leaves: Ink[] = [];
  const leafPts: Pt[] = [];
  let k = 0;
  for (const [a, b] of cuts) {
    for (let i = 0; i < leavesPerPiece; i++) {
      const p = along(V, a + ((b - a) * (i + 0.5)) / leavesPerPiece);
      const side = k++ % 2 ? -55 : 55;
      leaves.push(...leaf(p.x, p.y, leafLen, p.a + side));
      leafPts.push([p.x, p.y]);
    }
  }
  return { vine, leaves, leafPts, centres: at.map((f) => ({ x: f.p.x, y: f.p.y, r: f.r })) };
}
