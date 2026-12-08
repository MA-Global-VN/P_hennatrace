import { type Ink, type Pt, P, circ, dot, g } from '../geom';
import {
  arch,
  bandCurve,
  bud,
  crescent,
  curvePath,
  dotRing,
  dotTrail,
  dotsAt,
  fan,
  fingerBand,
  fingerCap,
  flower,
  jaalCircle,
  jaalRect,
  leaf,
  leafTrail,
  peacockBody,
  petals,
  pol,
  rose,
  rpetals,
  scallop,
  scallopDots,
  scallopRow,
  sideLotus,
  smooth,
  star8,
  subVine,
  veins,
  zigzag,
} from '../motifs';
import { type Design, step } from './def';
import { HAND, HAND5, THUMB, bandsOn, capsOn, dotsOn, eachDigit, onDigit } from './kit';

export const PALM_DESIGNS: Design[] = [
  {
    id: 'palm-sun-01',
    name: 'Simple Sun Mandala',
    placement: 'palm',
    difficulty: 'easy',
    styles: ['minimal', 'indian'],
    occasions: ['diwali', 'everyday'],
    tags: ['mandala', 'sun', 'flower', 'dots'],
    estMinutes: 10,
    build: () => [
      step('Center ring', circ(150, 250, 18), circ(150, 250, 44)),
      step('Sun petals', petals(150, 250, 44, 86, 12, 11), rpetals(150, 250, 18, 40, 8, 18)),
      step('Dots', dotRing(150, 250, 98, 24, 2.2), dotRing(150, 250, 30, 8, 1.6, 22.5), dot(150, 250, 3.4)),
    ],
  },
  {
    id: 'palm-tips-01',
    name: 'Dotted Fingertip Palm',
    placement: 'palm',
    difficulty: 'easy',
    styles: ['arabic', 'minimal'],
    occasions: ['eid', 'everyday'],
    tags: ['fingertips', 'flower', 'dots', 'minimal'],
    estMinutes: 9,
    build: () => [
      step('Fingertips', capsOn(HAND5, 0.34, 1)),
      step('Small flower', flower(150, 262, 36, 6), circ(150, 262, 46)),
      step('Dots', dotsOn(HAND5, [0.5, 0.62, 0.74], 2), dotRing(150, 262, 56, 18, 2)),
    ],
  },
  {
    id: 'palm-moon-01',
    name: 'Moon & Stars Palm',
    placement: 'palm',
    difficulty: 'easy',
    styles: ['arabic', 'minimal'],
    occasions: ['eid', 'karva_chauth'],
    tags: ['crescent', 'moon', 'star', 'dots'],
    estMinutes: 8,
    build: () => {
      const arc: Ink[] = [];
      for (let a = 196; a <= 344; a += 12) {
        const p = pol(140, 250, 70, a);
        arc.push(...dot(p[0], p[1], 2));
      }
      return [
        step('Crescent', crescent(140, 250, 56)),
        step('Stars', star8(200, 206, 14), star8(214, 264, 9), star8(186, 312, 7)),
        step('Dots', arc, dot(200, 206, 2.4), dot(230, 226, 1.8), dot(236, 296, 1.8), dot(160, 340, 1.8)),
      ];
    },
  },
  {
    id: 'palm-vine-02',
    name: 'Fingertip Vine Palm',
    placement: 'palm',
    difficulty: 'medium',
    styles: ['arabic'],
    occasions: ['eid', 'wedding'],
    tags: ['vine', 'rose', 'leaf', 'fingertips', 'flower'],
    estMinutes: 26,
    build: () => {
      const V = smooth([[94, 322], [140, 290], [160, 230], [136, 172], [118, 120], [114, 74]]);
      const branch: Pt[] = [[160, 236], [186, 246], [204, 252]];
      return [
        step('Main vine', subVine(V, 0, 1, 10), curvePath(branch)),
        step('Flowers', rose(70, 345, 28), flower(222, 256, 20, 5), bud(114, 74, 30, -90)),
        step('Leaves', leafTrail(V, 8, 24, 55, 0.08, 0.9, 0.8)),
        step('Fingertips', capsOn(HAND.slice(2), 0.3, 1), onDigit(HAND[1], fingerCap(0, 0, HAND[1].w, 20, 0)), onDigit(THUMB, fingerCap(0, 0, THUMB.w, 30, 1))),
        step('Dots', dotTrail(V, 14, 1.8, 13, 0.06, 0.95), dotRing(222, 256, 27, 10, 1.6), dotsOn(HAND.slice(2), [0.4, 0.5], 1.8)),
      ];
    },
  },
  {
    id: 'palm-karva-01',
    name: 'Karva Sieve Palm',
    placement: 'palm',
    difficulty: 'medium',
    styles: ['indian', 'pakistani'],
    occasions: ['karva_chauth', 'wedding'],
    tags: ['moon', 'sieve', 'jaal', 'karva', 'mandala', 'crescent'],
    estMinutes: 24,
    build: () => [
      step('Moon circle', circ(150, 250, 76), circ(150, 250, 84), crescent(146, 122, 26)),
      step('Sieve jaal', jaalCircle(150, 250, 76, 16)),
      step('Scallops', scallop(150, 250, 84, 24, 5), bandCurve(362, 8, 10), petals(150, 122, 34, 46, 7, 7, 0)),
      step('Dots', dotRing(150, 250, 104, 24, 2.2), dotRing(150, 250, 94, 24, 1.6, 7.5), dotRing(146, 122, 52, 14, 1.6), dot(160, 122, 2.6)),
    ],
  },
  {
    id: 'palm-jaal-02',
    name: 'Bridal Jaal Palm',
    placement: 'palm',
    difficulty: 'hard',
    styles: ['pakistani', 'indian'],
    occasions: ['wedding', 'eid'],
    tags: ['jaal', 'lattice', 'mandala', 'bridal', 'fingertips', 'dots'],
    estMinutes: 55,
    build: () => {
      const hole = { cx: 150, cy: 286, r: 58 };
      const j = jaalRect(36, 214, 264, 366, 24, hole);
      return [
        step('Frame', arch(36, 264, 366, 214, 176), P('M36 366H264'), P('M24 378H276M24 386H276'), zigzag(24, 276, 386, 7, 20)),
        step('Center mandala', circ(150, 286, 16), petals(150, 286, 16, 40, 10, 13), circ(150, 286, 46), scallop(150, 286, 46, 20, 3), fan(150, 214, 6, 34, -62, 62, 5, 9)),
        step('Jaal', j.lines),
        step('Finger bands', bandsOn(HAND5, [0.5, 0.78], 6), eachDigit(HAND5, (d) => [...leaf(0, d.L * 0.64, 10, -90, false)])),
        step('Fingertips', capsOn(HAND5, 0.3, 1)),
        step('Cell dots', dotsAt(j.cells, 1.8), dotRing(150, 286, 56, 22, 1.8), dotRing(150, 286, 30, 10, 1.6, 18), dot(150, 286, 3), dotsOn(HAND5, [0.42, 0.88], 1.8)),
      ];
    },
  },
  {
    id: 'palm-peacock-02',
    name: 'Peacock Bridal Palm',
    placement: 'palm',
    difficulty: 'hard',
    styles: ['indian'],
    occasions: ['wedding', 'diwali'],
    tags: ['peacock', 'feather', 'mandala', 'fingertips', 'bridal'],
    estMinutes: 55,
    build: () => {
      const fan0: Pt = [140, 312];
      const angles = [32, 52, 72, 92, 112];
      const lens = [70, 88, 96, 88, 70];
      const feathers = angles.flatMap((a, i) => petals(fan0[0], fan0[1], 0, lens[i], 1, 260 / lens[i], a));
      const eyes = angles.flatMap((a, i) => {
        const c = pol(fan0[0], fan0[1], lens[i] * 0.74, a);
        return [...circ(c[0], c[1], lens[i] * 0.1), ...dot(c[0], c[1], 2)];
      });
      return [
        step('Peacock body', peacockBody(116, 276, 1.05)),
        step('Feather fan', feathers),
        step('Feather eyes', eyes, veins(fan0[0], fan0[1], 14, 40, 18, 2)),
        step('Wrist mandala', fan(150, 384, 22, 58, -80, 80, 9, 8), scallopRow(30, 270, 392, 12, 3, -1), P('M30 392H270')),
        step('Finger trails', capsOn(HAND5, 0.28, 1), bandsOn(HAND5, [0.55], 6), eachDigit(HAND5, (d) => [...leaf(0, d.L * 0.82, 12, -60, false), ...leaf(0, d.L * 0.82, 12, -120, false)])),
        step('Dots', dotsAt([-84, -72, -60, -48, -36, -24, -12, 0, 12, 24, 36, 48, 60, 72, 84].map((a) => pol(150, 384, 66, a)), 1.8), dotsOn(HAND5, [0.42, 0.72], 1.8), dot(128, 216, 1.8), dot(96, 330, 1.8), dot(108, 342, 1.8)),
      ];
    },
  },
  {
    id: 'palm-arch-01',
    name: 'Mughal Arch Palm',
    placement: 'palm',
    difficulty: 'hard',
    styles: ['pakistani', 'indian'],
    occasions: ['wedding', 'eid'],
    tags: ['arch', 'mughal', 'lotus', 'bridal', 'fingertips'],
    estMinutes: 50,
    build: () => {
      let ladder = '';
      for (let y = 244; y <= 356; y += 10) ladder += `M46 ${y}H62M238 ${y}H254`;
      return [
        step('Arch frame', arch(46, 254, 360, 230, 176), P(ladder)),
        step('Inner arch', arch(62, 238, 360, 238, 198), bud(150, 178, 26, -90)),
        step('Lotus', sideLotus(150, 334, 1.6), flower(150, 256, 22, 8), petals(150, 256, 22, 34, 8, 9, 22.5)),
        step('Borders', scallopRow(46, 254, 360, 8, 6, 1), P('M30 384H270'), zigzag(30, 270, 384, 8, 22)),
        step('Finger bands', capsOn(HAND5, 0.3, 1), bandsOn(HAND5, [0.6], 6), eachDigit(HAND5, (d) => fingerBand(0, d.L * 0.86, d.w, 0, 3))),
        step('Dots', dotRing(150, 256, 42, 16, 1.8), scallopDots(46, 254, 360, 8, 4, 2), dotsOn(HAND5, [0.44, 0.74], 1.8), dot(150, 214, 2.4)),
      ];
    },
  },
];
