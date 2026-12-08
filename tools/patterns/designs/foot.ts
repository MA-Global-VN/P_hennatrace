import { type Ink, type Pt, P, circ, dot } from '../geom';
import {
  FOOT_TOES,
  band,
  beads,
  curvePath,
  dotRing,
  dotTrail,
  dotsAt,
  drop,
  fingerBand,
  flower,
  jaalRect,
  leaf,
  leafTrail,
  paisley,
  paisleyDots,
  petals,
  pol,
  rpetals,
  scallop,
  scallopDots,
  scallopRow,
  smooth,
  spiral,
} from '../motifs';
import { type Design, step } from './def';
import { type Digit, capsOn, eachDigit, flowerVine, onDigit } from './kit';

/** toes as digits pointing down (rot 180): tip at the bottom. */
const TOES: Digit[] = FOOT_TOES.map((t, i) => ({ x: t.x, y: t.tip, rot: 180, L: [72, 54, 48, 44, 40][i], w: t.w }));
const qy = (y: number, sag: number, t: number) => y + 2 * t * (1 - t) * sag;

export const FOOT_DESIGNS: Design[] = [
  {
    id: 'foot-anklet-01',
    name: 'Dotted Anklet',
    placement: 'foot',
    difficulty: 'easy',
    styles: ['minimal'],
    occasions: ['everyday'],
    tags: ['anklet', 'dots', 'minimal', 'toes'],
    estMinutes: 7,
    build: () => {
      const drops: Ink[] = [];
      for (let i = 1; i < 8; i++) {
        const t = i / 8;
        const x = 30 + 240 * t;
        const y = qy(82, 40, t);
        drops.push(...P(`M${x} ${y}L${x} ${y + 8}`), ...drop(x, y + 8, 16, 90));
      }
      return [
        step('Anklet', P('M30 70Q150 110 270 70M30 82Q150 122 270 82')),
        step('Drops', drops),
        step('Toe dots', eachDigit(TOES, () => [...dot(0, 14, 3), ...dot(-6, 24, 1.8), ...dot(6, 24, 1.8)]), dotTrail([[150, 136], [146, 220], [138, 300]], 7, 2, 0)),
      ];
    },
  },
  {
    id: 'foot-toe-01',
    name: 'Toe Ring Flowers',
    placement: 'foot',
    difficulty: 'easy',
    styles: ['arabic', 'minimal'],
    occasions: ['eid', 'everyday'],
    tags: ['toes', 'flower', 'ring', 'dots'],
    estMinutes: 10,
    build: () => [
      step('Toe caps', capsOn(TOES, 0.5, 1)),
      step('Flowers', flower(82, 298, 18, 6), flower(136, 316, 10, 5), flower(178, 310, 9, 5)),
      step('Dots', dotRing(82, 298, 25, 12, 1.6), dotsAt([[108, 278], [122, 266], [138, 258], [158, 296], [196, 290]], 1.8)),
    ],
  },
  {
    id: 'foot-vine-02',
    name: 'Side Vine Foot',
    placement: 'foot',
    difficulty: 'easy',
    styles: ['arabic'],
    occasions: ['eid', 'wedding'],
    tags: ['vine', 'leaf', 'flower', 'toes'],
    estMinutes: 12,
    build: () => {
      const V = smooth([[246, 34], [236, 120], [200, 200], [146, 258], [104, 296], [84, 320]]);
      const fv = flowerVine(V, [{ t: 0.0, r: 18 }, { t: 0.56, r: 16 }], 4, 22);
      return [
        step('Vine', fv.vine, fv.centres.flatMap((f) => flower(f.x, f.y, f.r, 6)), onDigit(TOES[0], P(`M-24 30L-24 24A24 24 0 0 1 24 24L24 30`))),
        step('Leaves', fv.leaves),
        step('Dots', dotsAt(fv.leafPts.map((p): Pt => [p[0] - 12, p[1] + 4]), 1.8), fv.centres.flatMap((f) => dotRing(f.x, f.y, f.r + 7, 10, 1.5))),
      ];
    },
  },
  {
    id: 'foot-mandala-01',
    name: 'Foot Mandala Bloom',
    placement: 'foot',
    difficulty: 'medium',
    styles: ['indian'],
    occasions: ['diwali', 'karva_chauth'],
    tags: ['mandala', 'anklet', 'toes', 'lotus', 'flower'],
    estMinutes: 24,
    build: () => [
      step('Anklet band', band(30, 270, 50, 12), scallopRow(30, 270, 62, 12, 4, 1)),
      step('Mandala', circ(150, 212, 16), petals(150, 212, 16, 44, 10, 13), circ(150, 212, 48), rpetals(150, 212, 48, 74, 10, 14, 18)),
      step('Toe caps', capsOn(TOES, 0.46, 1)),
      step('Dots', dotRing(150, 212, 88, 20, 2), dotRing(150, 212, 32, 10, 1.6, 18), dot(150, 212, 3), scallopDots(30, 270, 62, 12, 12, 1.8), eachDigit(TOES, (d) => dot(0, d.L * 0.72, 2))),
    ],
  },
  {
    id: 'foot-paisley-03',
    name: 'Paisley Anklet Trail',
    placement: 'foot',
    difficulty: 'medium',
    styles: ['pakistani'],
    occasions: ['wedding', 'eid'],
    tags: ['paisley', 'anklet', 'chain', 'toes'],
    estMinutes: 22,
    build: () => {
      const P5 = Array.from({ length: 5 }, (_, i) => {
        const t = (i + 0.5) / 5;
        return [30 + 240 * t, qy(72, 36, t) + 30] as Pt;
      });
      const chain: Pt[] = [[150, 92], [146, 200], [138, 300], [136, 336]];
      return [
        step('Anklet', P('M30 60Q150 96 270 60M30 72Q150 108 270 72')),
        step('Paisleys', P5.flatMap((p, i) => (i === 2 ? [] : paisley(p[0], p[1], 0.42, 180)))),
        step('Toe chain', curvePath(chain), beads(chain, 12, 3.2, 0.06, 0.94), leafTrail(chain, 6, 18, 60, 0.12, 0.88), onDigit(TOES[1], fingerBand(0, TOES[1].L * 0.75, TOES[1].w, 5))),
        step('Dots', P5.flatMap((p, i) => (i === 2 ? [] : paisleyDots(p[0], p[1], 0.42, 180))), dotsAt(P5.map((p): Pt => [p[0], p[1] - 38]), 1.8), eachDigit(TOES, (d) => dot(0, 12, 2.4))),
      ];
    },
  },
  {
    id: 'foot-floral-01',
    name: 'Pakistani Floral Foot',
    placement: 'foot',
    difficulty: 'medium',
    styles: ['pakistani', 'arabic'],
    occasions: ['eid', 'wedding'],
    tags: ['flower', 'rose', 'leaf', 'swirl'],
    estMinutes: 28,
    build: () => {
      const FL = [
        { x: 186, y: 166, r: 40 },
        { x: 110, y: 262, r: 30 },
        { x: 84, y: 340, r: 18 },
        { x: 236, y: 262, r: 14 },
      ];
      const leafAt = (f: { x: number; y: number; r: number }, angs: number[]) =>
        angs.flatMap((a) => {
          const p = pol(f.x, f.y, f.r * 1.02, a);
          return leaf(p[0], p[1], f.r * 0.75, a - 90);
        });
      return [
        step('Flowers', FL.flatMap((f, i) => [...rpetals(f.x, f.y, f.r * 0.3, f.r, 6, 25, i * 10), ...petals(f.x, f.y, f.r * 0.3, f.r * 0.7, 6, 10, i * 10), ...circ(f.x, f.y, f.r * 0.3)])),
        step('Leaves', leafAt(FL[0], [100, 250, 320]), leafAt(FL[1], [70, 300]), leafAt(FL[2], [40, 260]), leafAt(FL[3], [200])),
        step('Stems & swirls', curvePath([[160, 200], [140, 224], [130, 236]]), curvePath([[100, 292], [92, 312], [90, 322]]), spiral(236, 120, 10, 1.7, 30), spiral(60, 220, 9, 1.7, 30, 180), spiral(150, 318, 8, 1.6, 30), P('M30 40Q150 70 270 40')),
        step('Dots', FL.flatMap((f) => [...dot(f.x, f.y, f.r > 20 ? 3 : 2), ...dotRing(f.x, f.y, f.r * 1.22, f.r > 20 ? 16 : 9, 1.6)]), dotsAt([[50, 52], [90, 62], [130, 66], [170, 66], [210, 62], [250, 52]], 2)),
      ];
    },
  },
  {
    id: 'foot-payal-01',
    name: 'Bridal Payal Foot',
    placement: 'foot',
    difficulty: 'hard',
    styles: ['indian', 'pakistani'],
    occasions: ['wedding', 'karva_chauth'],
    tags: ['payal', 'anklet', 'jaal', 'mandala', 'bridal', 'toes'],
    estMinutes: 55,
    build: () => {
      const hole = { cx: 150, cy: 214, r: 54 };
      const j = jaalRect(40, 132, 260, 296, 22, hole);
      const drops: Ink[] = [];
      for (let i = 0; i < 9; i++) {
        const x = 24 + (252 / 9) * (i + 0.5);
        drops.push(...drop(x, 104, 14, 90));
      }
      return [
        step('Payal bands', band(24, 276, 30, 10), band(24, 276, 70, 10)),
        step('Jaal', j.lines, P('M40 132H260V296H40Z')),
        step('Center mandala', circ(150, 214, 14), petals(150, 214, 14, 38, 10, 13), circ(150, 214, 42), scallop(150, 214, 42, 18, 3)),
        step('Toe caps', capsOn(TOES, 0.44, 1), eachDigit(TOES, (d) => fingerBand(0, d.L * 0.82, d.w, 0, 3))),
        step('Scallops & drops', scallopRow(24, 276, 80, 14, 5, 1), drops, scallopRow(40, 260, 296, 10, 6, 1), P('M24 50H276')),
        step('Dots', dotsAt(j.cells, 1.6), dotRing(150, 214, 50, 18, 1.6), dot(150, 214, 3), dotRing(150, 214, 26, 10, 1.5, 18), scallopDots(40, 260, 296, 10, 18, 2), eachDigit(TOES, (d) => dot(0, d.L * 0.6, 2))),
      ];
    },
  },
];
