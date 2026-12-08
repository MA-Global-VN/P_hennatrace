/**
 * The 12 designs of the Hi-Fi mockup (product.md §8), ported 1:1 from
 * design/hennatrace-v1/components/bundle.js — same ids, names, steps, geometry.
 */
import { type Ink, type Pt, P, circ, dot, f1 } from '../geom';
import {
  along,
  band,
  bandCurve,
  bandDots,
  crescent,
  curvePath,
  dotRing,
  fan,
  fingerCap,
  lattice,
  leaf,
  paisley,
  paisleyDots,
  petals,
  rose,
  rpetals,
  scallop,
  star8,
  veins,
  zigzag,
} from '../motifs';
import { type Design, step } from './def';

export const MOCKUP_DESIGNS: Design[] = [
  {
    id: 'palm-lotus-01',
    name: 'Lotus Palm Bloom',
    placement: 'palm',
    difficulty: 'easy',
    styles: ['indian'],
    occasions: ['wedding', 'diwali'],
    tags: ['lotus', 'mandala', 'dots', 'flower'],
    estMinutes: 10,
    build: () => [
      step('Outline', circ(150, 232, 30), petals(150, 232, 30, 78, 8, 17), bandCurve(352, 10, 12), petals(150, 124, 4, 66, 1, 20, 0), petals(150, 124, 4, 54, 1, 22, -46), petals(150, 124, 4, 54, 1, 22, 46)),
      step('Lotus petals', rpetals(150, 232, 78, 108, 8, 17, 22.5), circ(150, 232, 16), P('M150 154V128M150 310V330'), petals(150, 124, 4, 40, 1, 14, -80), petals(150, 124, 4, 40, 1, 14, 80)),
      step('Dots & veins', dotRing(150, 232, 122, 24, 2.4), dotRing(150, 232, 23, 8, 1.8), dot(150, 232, 3.4), veins(150, 232, 40, 66, 8), dot(150, 124, 3), bandDots(370, 0, 13), dot(150, 30, 3), dot(138, 44, 2.2), dot(162, 44, 2.2)),
    ],
  },
  {
    id: 'palm-bridal-01',
    name: 'Royal Bridal Mandala',
    placement: 'palm',
    difficulty: 'hard',
    styles: ['indian', 'pakistani'],
    occasions: ['wedding'],
    tags: ['mandala', 'bridal', 'lattice', 'jaal', 'scallop', 'dots'],
    estMinutes: 50,
    build: () => [
      step('Frame', circ(150, 220, 118), circ(150, 220, 26), band(24, 276, 360, 10)),
      step('Inner petals', petals(150, 220, 26, 64, 12, 12), circ(150, 220, 70)),
      step('Outer petals', rpetals(150, 220, 70, 100, 16, 9, 11.25), veins(150, 220, 76, 94, 16, 11.25)),
      step('Scallops', scallop(150, 220, 118, 28, 6), scallop(150, 220, 106, 32, 3, 5)),
      step('Lattice', lattice(30, 30, 270, 92, 18), band(30, 270, 92, 0), band(30, 270, 30, 0), zigzag(24, 276, 376, 10, 18)),
      step('Dots', dotRing(150, 220, 132, 36, 2.2), dotRing(150, 220, 45, 12, 2, 15), dot(150, 220, 4), dotRing(150, 220, 14, 6, 1.6)),
    ],
  },
  {
    id: 'back-paisley-01',
    name: 'Paisley Vine Trail',
    placement: 'back_of_hand',
    difficulty: 'medium',
    styles: ['indian'],
    occasions: ['wedding', 'eid'],
    tags: ['paisley', 'vine', 'leaf', 'dots'],
    estMinutes: 22,
    build: () => {
      const V: Pt[] = [[60, 386], [90, 320], [150, 280], [180, 210], [168, 140], [210, 80], [246, 24]];
      const leaves: Ink[] = [];
      for (let i = 1; i < 12; i++) {
        const p = along(V, i / 12);
        leaves.push(...leaf(p.x, p.y, 24, p.a + (i % 2 ? -50 : 50), true));
      }
      return [
        step('Vine', curvePath(V)),
        step('Paisleys', paisley(118, 300, 0.95, 160), paisley(208, 196, 0.85, -20), paisley(140, 120, 0.7, 150)),
        step('Leaves', leaves),
        step('Dots', paisleyDots(118, 300, 0.95, 160), paisleyDots(208, 196, 0.85, -20), dotRing(246, 24, 10, 6, 2), dot(246, 24, 3)),
      ];
    },
  },
  {
    id: 'back-leaf-01',
    name: 'Arabic Leaf Cascade',
    placement: 'back_of_hand',
    difficulty: 'easy',
    styles: ['arabic'],
    occasions: ['eid', 'everyday'],
    tags: ['leaf', 'vine', 'flower', 'dots'],
    estMinutes: 12,
    build: () => {
      const V: Pt[] = [[230, 380], [200, 300], [130, 240], [110, 170], [150, 100], [120, 30]];
      const leaves: Ink[] = [];
      for (let i = 1; i < 10; i++) {
        const p = along(V, 0.06 + i / 10.5);
        leaves.push(...leaf(p.x, p.y, 46 - i * 3, p.a + (i % 2 ? -62 : 62)));
      }
      const dots: Ink[] = [];
      for (let i = 0; i < 14; i++) {
        const p = along(V, i / 14);
        dots.push(...dot(p.x + (i % 2 ? 12 : -12), p.y, 1.8));
      }
      return [
        step('Stem & flower', curvePath(V), rpetals(226, 360, 8, 34, 6, 26), circ(226, 360, 8)),
        step('Leaves', leaves),
        step('Shading dots', dots, dotRing(226, 360, 44, 12, 2)),
      ];
    },
  },
  {
    id: 'finger-caps-01',
    name: 'Fingertip Caps',
    placement: 'finger',
    difficulty: 'easy',
    styles: ['arabic', 'minimal'],
    occasions: ['everyday', 'eid'],
    tags: ['fingertips', 'caps', 'dots', 'bands'],
    estMinutes: 6,
    build: () => {
      const xs = [54, 118, 184, 248];
      const ya = [104, 96, 98, 120];
      const yb = [114, 106, 108, 130];
      const d: Ink[] = [];
      for (let i = 0; i < 4; i++) d.push(...dot(xs[i], ya[i], 3), ...dot(xs[i] - 9, yb[i], 2), ...dot(xs[i] + 9, yb[i], 2));
      return [
        step('Caps', fingerCap(54, 40, 40, 90, 1), fingerCap(118, 20, 42, 100, 1), fingerCap(184, 26, 42, 96, 1), fingerCap(248, 56, 38, 84, 1), band(30, 270, 220, 12)),
        step('Bands & dots', d, zigzag(30, 270, 232, 12, 14), bandDots(262, 0, 12)),
      ];
    },
  },
  {
    id: 'finger-jaal-01',
    name: 'Jaal Lattice Ring',
    placement: 'finger',
    difficulty: 'medium',
    styles: ['indian'],
    occasions: ['wedding', 'diwali'],
    tags: ['jaal', 'lattice', 'rings', 'dots'],
    estMinutes: 18,
    build: () => {
      const d: Ink[] = [];
      for (let i = 0; i < 11; i++) d.push(...dot(36 + i * 22.8, 150, 2.6));
      return [
        step('Ring lines', band(20, 280, 110, 80), band(20, 280, 100, 100)),
        step('Lattice', lattice(20, 110, 280, 190, 26)),
        step('Dots', d, zigzag(20, 280, 210, 14, 13), zigzag(20, 280, 90, -14, 13)),
      ];
    },
  },
  {
    id: 'wrist-peacock-01',
    name: 'Peacock Wrist Band',
    placement: 'wrist',
    difficulty: 'medium',
    styles: ['indian'],
    occasions: ['diwali', 'karva_chauth'],
    tags: ['peacock', 'feather', 'bracelet', 'scallop'],
    estMinutes: 20,
    build: () => {
      const feathers: Ink[] = [];
      for (let i = 0; i < 5; i++) feathers.push(...paisley(46 + i * 52, 150, 0.5, 90, false), ...circ(46 + i * 52 + 2, 150, 7));
      let d = 'M16 100';
      for (let i = 0; i < 12; i++) d += `Q${f1(16 + 22.3 * (i + 0.5))} 76 ${f1(16 + 22.3 * (i + 1))} 100`;
      d += 'M16 200';
      for (let i = 0; i < 12; i++) d += `Q${f1(16 + 22.3 * (i + 0.5))} 224 ${f1(16 + 22.3 * (i + 1))} 200`;
      const dots: Ink[] = [];
      for (let i = 0; i < 12; i++) dots.push(...dot(27 + i * 22.3, 74, 2.2), ...dot(27 + i * 22.3, 226, 2.2));
      for (let i = 0; i < 5; i++) dots.push(...dot(48 + i * 52, 150, 2.6));
      return [
        step('Band', band(16, 284, 100, 100), band(16, 284, 110, 80)),
        step('Feathers', feathers),
        step('Scallops', P(d)),
        step('Dots', dots),
      ];
    },
  },
  {
    id: 'wrist-dots-01',
    name: 'Minimal Dot Bracelet',
    placement: 'wrist',
    difficulty: 'easy',
    styles: ['minimal'],
    occasions: ['everyday'],
    tags: ['dots', 'bracelet', 'chain', 'minimal'],
    estMinutes: 5,
    build: () => {
      const s: Ink[] = [];
      for (let i = 1; i < 12; i++) {
        const t = i / 12;
        const x = 20 + 260 * t;
        const y = 120 + 100 * t * (1 - t);
        s.push(...dot(x, y + 14, 2.4));
        if (i % 2 === 0) s.push(...dot(x, y + 26, 1.8));
      }
      return [
        step('Chain', P('M20 120Q150 170 280 120')),
        step('Drops', s, P('M150 145V175'), dot(150, 186, 4), rpetals(150, 200, 4, 22, 5, 26, 180)),
      ];
    },
  },
  {
    id: 'foot-moroccan-01',
    name: 'Moroccan Ankle Grid',
    placement: 'foot',
    difficulty: 'hard',
    styles: ['moroccan'],
    occasions: ['wedding'],
    tags: ['moroccan', 'grid', 'star', 'geometric', 'anklet'],
    estMinutes: 45,
    build: () => {
      const stars: Ink[] = [];
      for (let y = 150; y < 330; y += 40)
        for (let x = 50; x < 270; x += 40) if (((x - 50) / 40 + (y - 150) / 40) % 2 === 0) stars.push(...star8(x, y, 12));
      let arches = '';
      for (let i = 0; i < 6; i++) arches += `M${30 + i * 40} 330Q${50 + i * 40} 372 ${70 + i * 40} 330`;
      const dots: Ink[] = [];
      for (let i = 0; i < 6; i++) dots.push(...dot(50 + i * 40, 356, 2.4));
      for (let i = 0; i < 12; i++) dots.push(...dot(40 + i * 20, 122, 1.8));
      return [
        step('Ankle band', band(30, 270, 40, 70)),
        step('Grid', lattice(30, 130, 270, 330, 40), P('M30 130H270V330H30Z')),
        step('Stars', stars, star8(150, 75, 22)),
        step('Arches', P(arches), zigzag(30, 270, 40, 12, 16)),
        step('Dots', dots, dotRing(150, 75, 30, 12, 2)),
      ];
    },
  },
  {
    id: 'foot-rose-01',
    name: 'Rose Toe Garden',
    placement: 'foot',
    difficulty: 'medium',
    styles: ['arabic'],
    occasions: ['eid', 'everyday'],
    tags: ['rose', 'vine', 'leaf', 'flower', 'dots'],
    estMinutes: 25,
    build: () => {
      const V: Pt[] = [[70, 380], [100, 300], [170, 250], [200, 170], [180, 90]];
      const leaves: Ink[] = [];
      for (let i = 1; i < 9; i++) {
        const p = along(V, i / 9);
        leaves.push(...leaf(p.x, p.y, 30, p.a + (i % 2 ? -55 : 55)));
      }
      const dots: Ink[] = [];
      for (let i = 0; i < 16; i++) {
        const p = along(V, i / 16);
        dots.push(...dot(p.x + (i % 2 ? 16 : -16), p.y + 4, 1.8));
      }
      return [
        step('Vine', curvePath(V)),
        step('Roses', rose(100, 300, 30), rose(198, 180, 34), rose(176, 70, 22)),
        step('Leaves', leaves),
        step('Dots', dots),
      ];
    },
  },
  {
    id: 'palm-diya-01',
    name: 'Diwali Diya Palm',
    placement: 'palm',
    difficulty: 'medium',
    styles: ['indian'],
    occasions: ['diwali'],
    tags: ['diya', 'lamp', 'rays', 'scallop', 'dots'],
    estMinutes: 24,
    build: () => [
      step('Diya', P('M78 230Q150 320 222 230Z'), P('M96 252Q150 300 204 252'), P('M150 200C130 170 140 140 150 118C160 140 170 170 150 200Z')),
      step('Rays', fan(150, 168, 54, 92, -80, 80, 9, 7), P('M150 188C144 176 146 160 150 150C154 160 156 176 150 188Z')),
      step('Border', scallop(150, 230, 128, 30, 5), band(30, 270, 370, 10)),
      step('Dots', dotRing(150, 230, 142, 32, 2), dot(110, 248, 2.6), dot(130, 256, 2.6), dot(150, 259, 2.6), dot(170, 256, 2.6), dot(190, 248, 2.6)),
    ],
  },
  {
    id: 'back-eid-01',
    name: 'Eid Crescent Vine',
    placement: 'back_of_hand',
    difficulty: 'easy',
    styles: ['arabic'],
    occasions: ['eid'],
    tags: ['crescent', 'moon', 'star', 'vine', 'leaf'],
    estMinutes: 14,
    build: () => {
      const V: Pt[] = [[90, 386], [130, 300], [120, 230], [150, 170]];
      const s: Ink[] = [...star8(196, 98, 14)];
      for (let i = 1; i < 7; i++) {
        const p = along(V, i / 7);
        s.push(...leaf(p.x, p.y, 30, p.a + (i % 2 ? -58 : 58)));
      }
      return [
        step('Crescent & vine', crescent(162, 104, 52), curvePath(V)),
        step('Star & leaves', s),
        step('Dots', dotRing(150, 104, 72, 20, 2, 190), dot(196, 98, 2.6), dot(110, 40, 2), dot(230, 160, 2)),
      ];
    },
  },
];
