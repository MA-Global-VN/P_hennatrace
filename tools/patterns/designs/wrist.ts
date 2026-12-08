import { type Ink, type Pt, P, dot } from '../geom';
import {
  band,
  beads,
  crescent,
  curvePath,
  diamondRow,
  dotRing,
  dotTrail,
  dotsAt,
  drop,
  jaalRect,
  leafTrail,
  petalRow,
  petals,
  rpetals,
  scallopDots,
  scallopRow,
  sideLotus,
  star8,
  veins,
  wavePts,
  zigzag,
} from '../motifs';
import { circ } from '../geom';
import { type Design, step } from './def';

/** point on the quadratic M x1 y Q 150 y+sag x2 y at parameter t. */
const qy = (y: number, sag: number, t: number) => y + 2 * t * (1 - t) * sag;

export const WRIST_DESIGNS: Design[] = [
  {
    id: 'wrist-chain-01',
    name: 'Simple Chain Cuff',
    placement: 'wrist',
    difficulty: 'easy',
    styles: ['minimal', 'arabic'],
    occasions: ['everyday', 'eid'],
    tags: ['bracelet', 'chain', 'beads', 'minimal'],
    estMinutes: 6,
    build: () => {
      const mid: Pt[] = [];
      for (let i = 0; i <= 20; i++) mid.push([20 + 13 * i, qy(138, 42, i / 20)]);
      return [
        step('Chain lines', P('M20 118Q150 160 280 118M20 158Q150 200 280 158')),
        step('Beads', beads(mid, 12, 6.5), P('M150 179V186'), drop(150, 186, 24, 90), dot(150, 202, 2.2)),
      ];
    },
  },
  {
    id: 'wrist-vine-01',
    name: 'Leafy Vine Bracelet',
    placement: 'wrist',
    difficulty: 'easy',
    styles: ['arabic'],
    occasions: ['eid', 'everyday'],
    tags: ['bracelet', 'vine', 'leaf'],
    estMinutes: 9,
    build: () => {
      const W = wavePts(16, 284, 150, 14, 2.5, 40);
      return [
        step('Vine', curvePath(W.filter((_, i) => i % 2 === 0))),
        step('Leaves', leafTrail(W, 12, 24, 52, 0.02, 0.98)),
        step('Dots', dotTrail(W, 12, 2, 24, 0.02, 0.98), dot(16, 150, 2.6), dot(284, 150, 2.6)),
      ];
    },
  },
  {
    id: 'wrist-moon-01',
    name: 'Moon Charm Bracelet',
    placement: 'wrist',
    difficulty: 'easy',
    styles: ['minimal'],
    occasions: ['karva_chauth', 'eid'],
    tags: ['bracelet', 'crescent', 'moon', 'star'],
    estMinutes: 7,
    build: () => {
      const d: Ink[] = [];
      for (let i = 1; i < 12; i++) if (i !== 6) d.push(...dot(20 + (260 * i) / 12, qy(122, 40, i / 12) + 10, 2));
      return [
        step('Band', P('M20 110Q150 150 280 110M20 122Q150 162 280 122')),
        step('Moon charm', P('M153 142V174'), crescent(146, 198, 24), star8(162, 198, 7)),
        step('Dots', d, dot(153, 228, 2.2), dot(130, 236, 1.6), dot(176, 236, 1.6)),
      ];
    },
  },
  {
    id: 'wrist-cuff-01',
    name: 'Moroccan Cuff',
    placement: 'wrist',
    difficulty: 'medium',
    styles: ['moroccan'],
    occasions: ['wedding', 'eid'],
    tags: ['bracelet', 'moroccan', 'geometric', 'star', 'diamond'],
    estMinutes: 20,
    build: () => {
      const xs = Array.from({ length: 6 }, (_, i) => 16 + (268 / 6) * (i + 0.5));
      return [
        step('Cuff lines', band(16, 284, 96, 108), band(16, 284, 110, 80)),
        step('Diamonds', diamondRow(16, 284, 150, 80, 6), zigzag(16, 284, 96, 14, 20), zigzag(16, 284, 204, -14, 20)),
        step('Stars', xs.flatMap((x) => star8(x, 150, 12))),
        step('Dots', dotsAt(xs.map((x) => [x, 150]), 2.2), dotsAt(xs.slice(0, 5).map((x): Pt => [x + 268 / 12, 124]), 2), dotsAt(xs.slice(0, 5).map((x): Pt => [x + 268 / 12, 176]), 2), dotsAt([[16, 76], [284, 76], [16, 224], [284, 224]], 2)),
      ];
    },
  },
  {
    id: 'wrist-kangan-01',
    name: 'Bridal Kangan Cuff',
    placement: 'wrist',
    difficulty: 'hard',
    styles: ['indian', 'pakistani'],
    occasions: ['wedding', 'karva_chauth', 'diwali'],
    tags: ['bracelet', 'kangan', 'jaal', 'mandala', 'bridal'],
    estMinutes: 45,
    build: () => {
      const jl = jaalRect(16, 92, 96, 208, 16);
      const jr = jaalRect(204, 92, 284, 208, 16);
      return [
        step('Cuff frame', P('M16 60H284M16 70H284M16 230H284M16 240H284M96 92V208M204 92V208')),
        step('Medallion', circ(150, 150, 16), petals(150, 150, 16, 36, 8, 15), circ(150, 150, 40), rpetals(150, 150, 40, 52, 12, 12, 15)),
        step('Petal rows', petalRow(16, 284, 70, 22, 14, 1), petalRow(16, 284, 230, 22, 14, -1)),
        step('Jaal rows', jl.lines, jr.lines),
        step('Scallops', scallopRow(16, 284, 60, 18, 5, -1), scallopRow(16, 284, 240, 18, 5, 1), veins(150, 150, 20, 30, 8)),
        step('Dots', dotsAt([...jl.cells, ...jr.cells], 1.6), scallopDots(16, 284, 60, 18, -14, 1.8), scallopDots(16, 284, 240, 18, 14, 1.8), dotRing(150, 150, 60, 16, 1.8), dot(150, 150, 3)),
      ];
    },
  },
  {
    id: 'wrist-garland-01',
    name: 'Lotus Garland Wrist',
    placement: 'wrist',
    difficulty: 'hard',
    styles: ['indian'],
    occasions: ['diwali', 'wedding'],
    tags: ['lotus', 'garland', 'bracelet', 'drops'],
    estMinutes: 40,
    build: () => {
      const n = 5;
      const w = 268 / n;
      const anchors = Array.from({ length: n + 1 }, (_, i) => 16 + w * i);
      let sw = '';
      let sw2 = '';
      for (let i = 0; i < n; i++) {
        sw += `M${anchors[i]} 106Q${anchors[i] + w / 2} 176 ${anchors[i + 1]} 106`;
        sw2 += `M${anchors[i] + 6} 110Q${anchors[i] + w / 2} 166 ${anchors[i + 1] - 6} 110`;
      }
      const mids = anchors.slice(0, n).map((a) => a + w / 2);
      const inner = anchors.slice(1, n);
      return [
        step('Bands & swags', band(16, 284, 96, 10), P(sw)),
        step('Lotuses', mids.flatMap((x) => sideLotus(x, 142, 0.72))),
        step('Petal crown', petalRow(16, 284, 96, 20, 12, -1), P(sw2)),
        step('Drops & scallops', inner.flatMap((x) => [...P(`M${x} 106V128`), ...drop(x, 128, 24, 90)]), scallopRow(16, 284, 204, 12, 5, 1), P('M16 204H284')),
        step('Dots', dotsAt(mids.map((x): Pt => [x, 152]), 2.4), dotsAt(inner.map((x): Pt => [x, 160]), 1.8), scallopDots(16, 284, 204, 12, 16, 1.8), dotsAt(anchors.map((x): Pt => [x, 76]), 2)),
      ];
    },
  },
];
