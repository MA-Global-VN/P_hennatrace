import { P, circ, dot } from '../geom';
import { bud, flower, leaf, paisley, paisleyDots, zigzag } from '../motifs';
import { type Design, step } from './def';
import { FINGERS, bandsOn, capsOn, dotsOn, eachDigit, jaalOn, petalsOn, zigzagOn } from './kit';

const F = FINGERS;

export const FINGER_DESIGNS: Design[] = [
  {
    id: 'finger-rings-01',
    name: 'Dot Ring Fingers',
    placement: 'finger',
    difficulty: 'easy',
    styles: ['minimal', 'moroccan'],
    occasions: ['everyday'],
    tags: ['rings', 'dots', 'minimal', 'bands'],
    estMinutes: 5,
    build: () => [
      step('Rings', bandsOn(F, [0.5], 8), bandsOn(F, [0.74], 0)),
      step('Dots', eachDigit(F, (d) => [...dot(0, d.L * 0.28, 3), ...dot(0, d.L * 0.37, 2), ...dot(0, d.L * 0.5 + 4.5, 1.8), ...dot(-9, d.L * 0.82, 1.8), ...dot(9, d.L * 0.82, 1.8)])),
    ],
  },
  {
    id: 'finger-chevron-01',
    name: 'Chevron Finger Bands',
    placement: 'finger',
    difficulty: 'easy',
    styles: ['moroccan', 'minimal'],
    occasions: ['everyday', 'eid'],
    tags: ['chevron', 'geometric', 'rings', 'bands'],
    estMinutes: 8,
    build: () => [
      step('Bands', bandsOn(F, [0.4, 0.56, 0.72], 0)),
      step('Chevrons', eachDigit(F, (d) => [...zigzag(-d.w / 2, d.w / 2, d.L * 0.4, d.L * 0.16, 3), ...zigzag(-d.w / 2, d.w / 2, d.L * 0.72, -d.L * 0.16, 3)])),
      step('Dots', dotsOn(F, [0.26, 0.84], 2.4), eachDigit(F, (d) => [...dot(-d.w / 3, d.L * 0.45, 1.6), ...dot(d.w / 3, d.L * 0.45, 1.6), ...dot(-d.w / 3, d.L * 0.67, 1.6), ...dot(d.w / 3, d.L * 0.67, 1.6)])),
    ],
  },
  {
    id: 'finger-leaf-01',
    name: 'Leaf Finger Trail',
    placement: 'finger',
    difficulty: 'easy',
    styles: ['arabic'],
    occasions: ['eid', 'everyday'],
    tags: ['leaf', 'vine', 'fingertips'],
    estMinutes: 9,
    build: () => [
      step('Stems', eachDigit(F, (d) => P(`M0 ${d.L * 0.2}L0 ${d.L * 0.86}`)), eachDigit(F, (d) => bud(0, d.L * 0.2, 20, -90))),
      step('Leaves', eachDigit(F, (d) => [0.34, 0.5, 0.66].flatMap((t) => [...leaf(0, d.L * t, 20, -58), ...leaf(0, d.L * t, 20, -122)]))),
      step('Dots', eachDigit(F, (d) => [...dot(0, d.L * 0.92, 2.4), ...dot(-12, d.L * 0.8, 1.8), ...dot(12, d.L * 0.8, 1.8)])),
    ],
  },
  {
    id: 'finger-flower-01',
    name: 'Tiny Flower Knuckles',
    placement: 'finger',
    difficulty: 'easy',
    styles: ['minimal', 'indian'],
    occasions: ['diwali', 'everyday'],
    tags: ['flower', 'dots', 'knuckle', 'minimal'],
    estMinutes: 7,
    build: () => [
      step('Flowers', eachDigit(F, (d) => [...flower(0, d.L * 0.32, 14, 5, 0, false), ...flower(0, d.L * 0.68, 11, 5, 36, false)])),
      step('Centers & dots', eachDigit(F, (d) => [...circ(0, d.L * 0.32, 4.2), ...dot(0, d.L * 0.32, 1.8), ...circ(0, d.L * 0.68, 3.3), ...dot(0, d.L * 0.5, 2.2), ...dot(0, d.L * 0.86, 1.8), ...dot(0, d.L * 0.92, 1.4)])),
    ],
  },
  {
    id: 'finger-bridal-01',
    name: 'Bridal Finger Stack',
    placement: 'finger',
    difficulty: 'medium',
    styles: ['indian', 'pakistani'],
    occasions: ['wedding', 'karva_chauth'],
    tags: ['fingertips', 'jaal', 'bridal', 'bands', 'caps'],
    estMinutes: 22,
    build: () => [
      step('Caps', capsOn(F, 0.26, 1)),
      step('Bands', bandsOn(F, [0.4, 0.56, 0.82], 5)),
      step('Jaal & petals', jaalOn(F, 0.585, 0.82, 10), petalsOn(F, 0.56, 3, 12, -1)),
      step('Dots', dotsOn(F, [0.33, 0.92], 2.2), eachDigit(F, (d) => [...dot(-d.w / 3, d.L * 0.9, 1.6), ...dot(d.w / 3, d.L * 0.9, 1.6)])),
    ],
  },
  {
    id: 'finger-paisley-01',
    name: 'Paisley Fingertips',
    placement: 'finger',
    difficulty: 'medium',
    styles: ['pakistani', 'arabic'],
    occasions: ['eid', 'wedding'],
    tags: ['paisley', 'fingertips', 'mango', 'bands'],
    estMinutes: 18,
    build: () => [
      step('Tip caps', capsOn(F, 0.22, 0), bandsOn(F, [0.74], 6)),
      step('Paisleys', eachDigit(F, (d) => paisley(0, d.L * 0.47, 0.3, 200))),
      step('Dots', eachDigit(F, (d) => [...paisleyDots(0, d.L * 0.47, 0.3, 200), ...dot(0, d.L * 0.12, 2.4), ...dot(-8, d.L * 0.86, 1.8), ...dot(8, d.L * 0.86, 1.8)])),
    ],
  },
  {
    id: 'finger-mandala-01',
    name: 'Full Finger Mandala',
    placement: 'finger',
    difficulty: 'hard',
    styles: ['indian', 'pakistani'],
    occasions: ['wedding', 'diwali'],
    tags: ['fingertips', 'jaal', 'mandala', 'bridal', 'caps'],
    estMinutes: 35,
    build: () => [
      step('Caps', capsOn(F, 0.26, 1), eachDigit(F, (d) => flower(0, d.w / 2 + 1, d.w * 0.28, 5, 0, false))),
      step('Segments', bandsOn(F, [0.3, 0.52, 0.76], 5), bandsOn(F, [0.92], 0), zigzagOn(F, 0.92, -6, 4)),
      step('Petal bands', petalsOn(F, 0.52, 3, 14, -1), petalsOn(F, 0.3 + 0.03, 3, 8, 1)),
      step('Jaal fill', jaalOn(F, 0.545, 0.76, 9)),
      step('Dots', dotsOn(F, [0.84], 2.2), eachDigit(F, (d) => [...dot(0, d.w / 2 + 1, 1.8), ...dot(-d.w / 3, d.L * 0.86, 1.6), ...dot(d.w / 3, d.L * 0.86, 1.6)])),
    ],
  },
];
