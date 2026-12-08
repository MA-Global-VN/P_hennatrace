/**
 * A small stand-in catalog for the rule tests (the real one is lane 2B's assets/patterns/catalog.json, checked by its
 * own §8 test). Names from product.md §8 "Mẫu cho mockup".
 */
import type { Difficulty, Occasion, PatternMeta, Placement, Style } from '@/catalog/types';

function p(
  id: string,
  name: string,
  placement: Placement,
  difficulty: Difficulty,
  steps: number,
  estMinutes: number,
  featuredRank: number,
  styles: Style[],
  occasions: Occasion[],
  tags: string[],
): PatternMeta {
  return {
    id,
    name,
    placement,
    difficulty,
    styles,
    occasions,
    tags,
    steps: ['Outline', 'Big flowers', 'Leaves', 'Fill', 'Dots & veins', 'Finish'].slice(0, steps),
    estMinutes,
    featuredRank,
    aspect: placement === 'finger' || placement === 'wrist' ? '1:1' : '3:4',
    source: 'Henna Trace original',
    licence: 'Free to use for personal henna',
    addedIn: '1.0.0',
  };
}

export const TEST_CATALOG: PatternMeta[] = [
  p('palm-lotus-01', 'Lotus Palm Bloom', 'palm', 'easy', 3, 10, 1, ['indian'], ['wedding', 'everyday'], ['lotus', 'dots']),
  p('palm-bridal-01', 'Royal Bridal Mandala', 'palm', 'hard', 6, 55, 2, ['indian', 'pakistani'], ['wedding'], ['mandala', 'peacock']),
  p('back-paisley-01', 'Paisley Vine Trail', 'back_of_hand', 'medium', 4, 20, 3, ['arabic'], ['eid', 'wedding'], ['paisley', 'vine']),
  p('back-leaf-01', 'Arabic Leaf Cascade', 'back_of_hand', 'easy', 3, 12, 4, ['arabic'], ['eid', 'everyday'], ['leaf', 'vine']),
  p('finger-caps-01', 'Fingertip Caps', 'finger', 'easy', 2, 6, 5, ['minimal'], ['everyday'], ['fingertips', 'dots']),
  p('finger-jaal-01', 'Jaal Lattice Ring', 'finger', 'medium', 3, 18, 6, ['moroccan'], ['wedding'], ['jaal']),
  p('wrist-peacock-01', 'Peacock Wrist Band', 'wrist', 'medium', 4, 25, 7, ['indian'], ['diwali', 'karva_chauth'], ['peacock', 'bracelet']),
  p('wrist-dots-01', 'Minimal Dot Bracelet', 'wrist', 'easy', 2, 5, 8, ['minimal'], ['everyday'], ['dots', 'bracelet']),
  p('foot-grid-01', 'Moroccan Ankle Grid', 'foot', 'hard', 5, 40, 9, ['moroccan'], ['wedding'], ['jaal', 'grid']),
  p('foot-rose-01', 'Rose Toe Garden', 'foot', 'medium', 4, 22, 10, ['pakistani'], ['eid'], ['rose']),
  p('palm-diya-01', 'Diwali Diya Palm', 'palm', 'medium', 4, 20, 11, ['indian'], ['diwali', 'karva_chauth'], ['diya', 'lotus']),
  p('back-crescent-01', 'Eid Crescent Vine', 'back_of_hand', 'easy', 3, 10, 12, ['arabic', 'minimal'], ['eid'], ['crescent', 'vine']),
];
