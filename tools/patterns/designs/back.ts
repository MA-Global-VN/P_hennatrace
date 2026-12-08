import { type Ink, type Pt, P, circ, dot, g } from '../geom';
import {
  bandCurve,
  beads,
  bud,
  crescent,
  diamondRow,
  diya,
  dotRing,
  dotTrail,
  dotsAt,
  fingerBand,
  flower,
  grid,
  jaalRect,
  lantern,
  leafTrail,
  paisley,
  paisleyDots,
  paisleyInner,
  petals,
  pol,
  rpetals,
  scallop,
  scallopDots,
  scallopRow,
  smooth,
  spiral,
  star8,
  subVine,
  veins,
  zigzag,
} from '../motifs';
import { type Design, step } from './def';
import { HAND, HAND5, bandsOn, capsOn, dotsOn, eachDigit, flowerVine, onDigit, petalsOn } from './kit';

export const BACK_DESIGNS: Design[] = [
  {
    id: 'back-dots-02',
    name: 'Minimal Dot Trail',
    placement: 'back_of_hand',
    difficulty: 'easy',
    styles: ['minimal'],
    occasions: ['everyday'],
    tags: ['dots', 'minimal', 'flower', 'ring'],
    estMinutes: 5,
    build: (rand) => {
      const trail: Ink[] = [];
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const r = 3.2 - 1.5 * t + (rand() - 0.5) * 0.3;
        trail.push(...dot(152 + 18 * t, 266 - 160 * t, Math.round(r * 10) / 10));
      }
      return [
        step('Flower & ring', flower(150, 300, 26, 6), onDigit(HAND[2], fingerBand(0, HAND[2].L * 0.62, HAND[2].w, 5))),
        step('Dot trail', trail, dotRing(150, 300, 36, 12, 1.8)),
      ];
    },
  },
  {
    id: 'back-chain-01',
    name: 'Haath Phool Chain',
    placement: 'back_of_hand',
    difficulty: 'easy',
    styles: ['minimal', 'pakistani'],
    occasions: ['wedding', 'everyday'],
    tags: ['chain', 'ring', 'bracelet', 'flower', 'haath phool'],
    estMinutes: 12,
    build: () => {
      const c: Pt = [150, 246];
      const chains: Pt[][] = HAND.map((f) => {
        const end: Pt = [f.x, f.y + f.L * 0.8 + 8];
        const ang = (Math.atan2(end[0] - c[0], -(end[1] - c[1])) * 180) / Math.PI;
        return [pol(c[0], c[1], 38, ang), end];
      });
      chains.push([[150, 284], [150, 354]]);
      return [
        step('Bracelet & flower', bandCurve(354, 10, 10), flower(150, 246, 28, 8), circ(150, 246, 38)),
        step('Chains & rings', chains.flatMap((ch) => P(`M${ch[0][0]} ${ch[0][1]}L${ch[1][0]} ${ch[1][1]}`)), bandsOn(HAND, [0.8], 0)),
        step('Dots', chains.flatMap((ch) => dotTrail(ch, 4, 1.8, 6, 0.1, 0.9)), dotRing(150, 246, 46, 16, 1.8)),
      ];
    },
  },
  {
    id: 'back-bloom-01',
    name: 'Arabic Diagonal Bloom',
    placement: 'back_of_hand',
    difficulty: 'medium',
    styles: ['arabic'],
    occasions: ['eid', 'wedding'],
    tags: ['flower', 'vine', 'leaf', 'arabic', 'swirl'],
    estMinutes: 22,
    build: () => {
      const V = smooth([[236, 392], [214, 330], [168, 262], [140, 190], [122, 120], [114, 70]]);
      const fv = flowerVine(V, [{ t: 0.17, r: 38 }, { t: 0.5, r: 29 }, { t: 0.78, r: 21 }], 2, 22);
      const F = fv.centres;
      return [
        step('Flowers', F.flatMap((f, i) => [...rpetals(f.x, f.y, f.r * 0.32, f.r, 7, 22, i * 12), ...circ(f.x, f.y, f.r * 0.32)]), fv.vine, bud(114, 70, 28, -90)),
        step('Inner petals', F.flatMap((f, i) => petals(f.x, f.y, f.r * 0.32, f.r * 0.74, 7, 9, i * 12))),
        step('Leaves & swirls', fv.leaves, F.flatMap((f, i) => {
          const p = pol(f.x, f.y, f.r + 16, i % 2 ? 90 : 270);
          return spiral(p[0], p[1], 9, 1.6, 30);
        })),
        step('Dots', F.flatMap((f) => [...dotRing(f.x, f.y, f.r * 1.2, 14, 1.8), ...dot(f.x, f.y, 2.6)]), dotsAt(fv.leafPts.map((p) => [p[0] + 10, p[1] + 6]), 1.8)),
      ];
    },
  },
  {
    id: 'back-tile-01',
    name: 'Moroccan Star Tile',
    placement: 'back_of_hand',
    difficulty: 'medium',
    styles: ['moroccan', 'minimal'],
    occasions: ['everyday', 'eid'],
    tags: ['moroccan', 'star', 'geometric', 'tile', 'diamond'],
    estMinutes: 20,
    build: () => [
      step('Diamond frame', P('M150 150L240 260L150 370L60 260Z'), P('M150 168L225 260L150 352L75 260Z'), P('M24 384H276')),
      step('Star tiles', star8(150, 260, 30), star8(150, 206, 13), star8(150, 314, 13), star8(104, 260, 13), star8(196, 260, 13), circ(150, 260, 12)),
      step('Finger lines', bandsOn(HAND, [0.48, 0.76], 0), eachDigit(HAND, (d) => diamondRow(-d.w / 2, d.w / 2, d.L * 0.62, 14, 3))),
      step('Dots', dotsAt([[150, 140], [250, 260], [150, 380], [50, 260], [150, 260]], 2.6), dotsAt([[150, 206], [150, 314], [104, 260], [196, 260]], 1.8), dotsOn(HAND, [0.88, 0.3], 2)),
    ],
  },
  {
    id: 'back-rangoli-01',
    name: 'Rangoli Back Hand',
    placement: 'back_of_hand',
    difficulty: 'medium',
    styles: ['indian'],
    occasions: ['diwali', 'wedding'],
    tags: ['rangoli', 'diya', 'mandala', 'lamp', 'flower'],
    estMinutes: 26,
    build: () => {
      const C: Pt = [150, 252];
      const diyas = [45, 135, 225, 315].map((a) => pol(C[0], C[1], 124, a));
      return [
        step('Rangoli ring', circ(C[0], C[1], 24), circ(C[0], C[1], 60), scallop(C[0], C[1], 60, 16, 4)),
        step('Petals', petals(C[0], C[1], 24, 56, 8, 14), rpetals(C[0], C[1], 70, 98, 8, 15, 22.5)),
        step('Mini diyas', diyas.flatMap((p) => diya(p[0], p[1] + 6, 0.55))),
        step('Dots', dotRing(C[0], C[1], 110, 8, 2.6, 0), dotRing(C[0], C[1], 40, 8, 1.8, 22.5), dot(C[0], C[1], 3.4), dotsOn(HAND, [0.3, 0.45, 0.6], 2)),
      ];
    },
  },
  {
    id: 'back-lace-01',
    name: 'Bridal Lace Back',
    placement: 'back_of_hand',
    difficulty: 'hard',
    styles: ['indian', 'pakistani'],
    occasions: ['wedding', 'karva_chauth'],
    tags: ['lace', 'mandala', 'jaal', 'bridal', 'fingertips'],
    estMinutes: 55,
    build: () => {
      const C: Pt = [150, 240];
      const j = jaalRect(26, 338, 274, 374, 12);
      return [
        step('Center mandala', circ(C[0], C[1], 12), petals(C[0], C[1], 12, 32, 8, 16), circ(C[0], C[1], 36), rpetals(C[0], C[1], 36, 56, 12, 11, 15), circ(C[0], C[1], 60)),
        step('Lace rings', scallop(C[0], C[1], 60, 24, 3.5), petals(C[0], C[1], 70, 84, 24, 5), veins(C[0], C[1], 40, 52, 12, 15)),
        step('Wrist jaal', j.lines, P('M26 338H274M26 374H274'), scallopRow(26, 274, 338, 12, 4, -1), P('M26 384H274')),
        step('Finger trails', bandsOn(HAND5, [0.46, 0.66, 0.88], 5), petalsOn(HAND5, 0.66, 3, 8, -1), eachDigit(HAND5, (d) => [...dot(0, d.L * 0.77, 2)])),
        step('Fingertip caps', capsOn(HAND5, 0.3, 1), eachDigit(HAND5, (d) => [...fingerBand(0, d.L * 0.3, d.w, 0, -4)])),
        step('Dots', dotRing(C[0], C[1], 90, 30, 1.8), dotRing(C[0], C[1], 20, 8, 1.6, 22.5), dot(C[0], C[1], 3), dotsAt(j.cells, 1.5), scallopDots(26, 274, 338, 12, -12, 1.8), dotsOn(HAND5, [0.38, 0.56], 1.8)),
      ];
    },
  },
  {
    id: 'back-paisley-02',
    name: 'Paisley Cascade Back',
    placement: 'back_of_hand',
    difficulty: 'hard',
    styles: ['pakistani'],
    occasions: ['wedding', 'eid'],
    tags: ['paisley', 'mango', 'vine', 'flower', 'fingertips'],
    estMinutes: 50,
    build: () => {
      const PS: [number, number, number, number][] = [
        [198, 302, 1.25, 200],
        [100, 196, 1.0, 20],
        [214, 160, 0.6, 160],
      ];
      const V1 = smooth([[40, 394], [64, 346], [104, 300], [136, 290]]);
      const V2 = smooth([[96, 146], [108, 120], [114, 84]]);
      return [
        step('Big paisleys', PS.flatMap(([x, y, s, r]) => paisley(x, y, s, r, false))),
        step('Inner layers', PS.flatMap(([x, y, s, r], i) => paisleyInner(x, y, s, r, i < 2))),
        step('Vines & leaves', subVine(V1, 0, 1), subVine(V2, 0, 1), leafTrail(V1, 5, 20, 55, 0.05, 0.95), leafTrail(V2, 2, 16, 55, 0.1, 0.9)),
        step('Flowers', flower(50, 284, 18, 6), flower(256, 220, 15, 5), bud(114, 84, 22, -90), flower(60, 120, 13, 5)),
        step('Fingertips', capsOn(HAND5, 0.28, 1), bandsOn(HAND5.slice(1), [0.62], 0)),
        step('Dots', paisleyDots(198, 302, 1.25, 200), paisleyDots(100, 196, 1.0, 20), dotRing(50, 284, 24, 10, 1.6), dotRing(256, 220, 20, 8, 1.6), dotTrail(V1, 8, 1.6, 14, 0.05, 0.95), dotsOn(HAND5.slice(1), [0.42], 2)),
      ];
    },
  },
  {
    id: 'back-lantern-01',
    name: 'Moroccan Lantern Back',
    placement: 'back_of_hand',
    difficulty: 'hard',
    styles: ['moroccan'],
    occasions: ['eid', 'wedding'],
    tags: ['lantern', 'moroccan', 'star', 'crescent', 'geometric'],
    estMinutes: 45,
    build: () => {
      const L = { x: 150, y: 262, s: 1.25 };
      const inLantern = (ink: Ink[]) => g(L, ink);
      let ribs = '';
      for (const x of [-16, -8, 0, 8, 16]) ribs += `M${x} -60V-24`;
      const others = [HAND[0], HAND[1], HAND[3]];
      return [
        step('Lantern frame', inLantern(lantern(0, 0, 1)), P('M24 384H276M24 392H276')),
        step('Grid panels', inLantern([...jaalRect(-28, -20, 28, 20, 10).lines, ...P(ribs), ...diamondRow(-24, 24, 40, 16, 3), ...grid(-6, 62, 6, 70, 6)])),
        step('Stars', star8(62, 206, 13), star8(238, 206, 13), star8(70, 322, 9), star8(230, 322, 9)),
        step('Chain & crescent', crescent(166, 80, 18), beads([[150, 140], [160, 122], [170, 102]], 4, 3)),
        step('Panel stars', inLantern([...star8(-12, -40, 5), ...star8(12, -40, 5)]), bandsOn(others, [0.3, 0.6], 0), zigzag(24, 276, 372, -8, 22)),
        step('Dots', dotRing(62, 206, 21, 8, 1.6), dotRing(238, 206, 21, 8, 1.6), dotsAt([[70, 322], [230, 322], [62, 206], [238, 206]], 2.2), dotsOn(others, [0.45, 0.75, 0.88], 2), inLantern(dot(0, 92, 3))),
      ];
    },
  },
];
