import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { MAX_SEGMENTS, renderFiles } from '../../../tools/patterns/generate';
import { countSegments } from '../../../tools/patterns/geom';
import { CATALOG, composeArt, composeSvg, getPatternArt, getPatternMeta } from '../index';
import type { Difficulty, Occasion, PatternMeta, Placement, Style } from '../types';

const countBy = <K extends string>(keys: (p: PatternMeta) => K[]) => {
  const m: Partial<Record<K, number>> = {};
  for (const p of CATALOG) for (const k of keys(p)) m[k] = (m[k] ?? 0) + 1;
  return m;
};

describe('catalog distribution (product.md §3.1 / §8)', () => {
  it('has 48 designs with unique ids', () => {
    expect(CATALOG).toHaveLength(48);
    expect(new Set(CATALOG.map((p) => p.id)).size).toBe(48);
    expect(new Set(CATALOG.map((p) => p.name)).size).toBe(48);
  });

  it('placements: palm 11 · back 11 · finger 9 · wrist 8 · foot 9', () => {
    expect(countBy((p) => [p.placement])).toEqual<Record<Placement, number>>({ palm: 11, back_of_hand: 11, finger: 9, wrist: 8, foot: 9 });
  });

  it('difficulty: easy 20 · medium 16 · hard 12', () => {
    expect(countBy((p) => [p.difficulty])).toEqual<Record<Difficulty, number>>({ easy: 20, medium: 16, hard: 12 });
  });

  it('every placement has ≥ 3 easy designs', () => {
    const easy = countBy((p) => (p.difficulty === 'easy' ? [p.placement] : []));
    for (const pl of ['palm', 'back_of_hand', 'finger', 'wrist', 'foot'] as Placement[]) expect(easy[pl]).toBeGreaterThanOrEqual(3);
  });

  it('every style ≥ 6, every occasion except everyday ≥ 8', () => {
    const styles = countBy((p) => p.styles);
    for (const s of ['arabic', 'indian', 'pakistani', 'moroccan', 'minimal'] as Style[]) expect(styles[s]).toBeGreaterThanOrEqual(6);
    const occ = countBy((p) => p.occasions);
    for (const o of ['wedding', 'eid', 'diwali', 'karva_chauth'] as Occasion[]) expect(occ[o]).toBeGreaterThanOrEqual(8);
  });

  it('filter {palm, wrist} AND easy = palm-easy + wrist-easy (8)', () => {
    const hits = CATALOG.filter((p) => (p.placement === 'palm' || p.placement === 'wrist') && p.difficulty === 'easy');
    expect(hits).toHaveLength(8);
  });

  it('search prefix "lot" covers every lotus-tagged design', () => {
    const words = (p: PatternMeta) => [...p.name.toLowerCase().split(/[^a-z]+/), ...p.tags.map((t) => t.toLowerCase())];
    const found = new Set(CATALOG.filter((p) => words(p).some((w) => w.startsWith('lot'))).map((p) => p.id));
    const lotus = CATALOG.filter((p) => p.tags.includes('lotus'));
    expect(lotus.length).toBeGreaterThanOrEqual(3);
    for (const p of lotus) expect(found.has(p.id)).toBe(true);
  });
});

describe('pattern metadata', () => {
  it.each(CATALOG.map((p) => [p.id, p] as const))('%s has valid fields', (_id, p) => {
    expect(p.id).toMatch(/^(palm|back|finger|wrist|foot)-[a-z]+-\d\d$/);
    expect(p.name.length).toBeLessThanOrEqual(28);
    expect(p.styles.length).toBeGreaterThanOrEqual(1);
    expect(p.styles.length).toBeLessThanOrEqual(2);
    expect(p.occasions.length).toBeLessThanOrEqual(3);
    expect(p.tags.length).toBeGreaterThanOrEqual(2);
    expect(p.steps.length).toBeGreaterThanOrEqual(2);
    expect(p.steps.length).toBeLessThanOrEqual(6);
    for (const s of p.steps) {
      expect(s.length).toBeGreaterThan(0);
      expect(s.length).toBeLessThanOrEqual(18);
    }
    const [lo, hi] = { easy: [5, 15], medium: [15, 30], hard: [30, 60] }[p.difficulty];
    expect(p.estMinutes).toBeGreaterThanOrEqual(lo);
    expect(p.estMinutes).toBeLessThanOrEqual(hi);
    expect(p.aspect).toBe(p.placement === 'finger' || p.placement === 'wrist' ? '1:1' : '3:4');
    expect(p.source).toBe('Henna Trace original');
    expect(p.licence).toBe('Free to use for personal henna');
    expect(p.addedIn).toBe('1.0.0');
  });

  it('featuredRank is 1…48 without gaps', () => {
    expect(CATALOG.map((p) => p.featuredRank).sort((a, b) => a - b)).toEqual(Array.from({ length: 48 }, (_, i) => i + 1));
  });
});

describe('mockup designs keep their shape (product.md §8, DOI-CHIEU §6)', () => {
  const MOCKUP: [string, string, Placement, Difficulty, string[]][] = [
    ['palm-lotus-01', 'Lotus Palm Bloom', 'palm', 'easy', ['Outline', 'Lotus petals', 'Dots & veins']],
    ['palm-bridal-01', 'Royal Bridal Mandala', 'palm', 'hard', ['Frame', 'Inner petals', 'Outer petals', 'Scallops', 'Lattice', 'Dots']],
    ['back-paisley-01', 'Paisley Vine Trail', 'back_of_hand', 'medium', ['Vine', 'Paisleys', 'Leaves', 'Dots']],
    ['back-leaf-01', 'Arabic Leaf Cascade', 'back_of_hand', 'easy', ['Stem & flower', 'Leaves', 'Shading dots']],
    ['finger-caps-01', 'Fingertip Caps', 'finger', 'easy', ['Caps', 'Bands & dots']],
    ['finger-jaal-01', 'Jaal Lattice Ring', 'finger', 'medium', ['Ring lines', 'Lattice', 'Dots']],
    ['wrist-peacock-01', 'Peacock Wrist Band', 'wrist', 'medium', ['Band', 'Feathers', 'Scallops', 'Dots']],
    ['wrist-dots-01', 'Minimal Dot Bracelet', 'wrist', 'easy', ['Chain', 'Drops']],
    ['foot-moroccan-01', 'Moroccan Ankle Grid', 'foot', 'hard', ['Ankle band', 'Grid', 'Stars', 'Arches', 'Dots']],
    ['foot-rose-01', 'Rose Toe Garden', 'foot', 'medium', ['Vine', 'Roses', 'Leaves', 'Dots']],
    ['palm-diya-01', 'Diwali Diya Palm', 'palm', 'medium', ['Diya', 'Rays', 'Border', 'Dots']],
    ['back-eid-01', 'Eid Crescent Vine', 'back_of_hand', 'easy', ['Crescent & vine', 'Star & leaves', 'Dots']],
  ];

  it.each(MOCKUP)('%s', (id, name, placement, difficulty, steps) => {
    const p = getPatternMeta(id);
    expect(p).toMatchObject({ name, placement, difficulty, steps });
  });

  it('mockup designs come first in featured order', () => {
    expect(CATALOG.slice(0, 12).map((p) => p.id)).toEqual(MOCKUP.map((m) => m[0]));
  });
});

describe('pattern art', () => {
  it.each(CATALOG.map((p) => [p.id, p] as const))('%s: valid SVG layers', (id, p) => {
    const art = getPatternArt(id)!;
    expect(art.viewBox).toBe(p.aspect === '1:1' ? '0 0 300 300' : '0 0 300 400');
    expect(art.layers).toHaveLength(p.steps.length);
    let segments = 0;
    for (const layer of art.layers) {
      expect(layer.length).toBeGreaterThan(0);
      // only <path d="…"/> elements, dots filled with currentColor
      expect(layer).toMatch(/^(<path d="[MLQCAZ0-9 .-]+"( fill="currentColor" stroke="none")?\/>)+$/);
      expect(layer).not.toMatch(/NaN|Infinity|undefined/);
      segments += countSegments(layer);
    }
    expect(segments).toBeGreaterThan(5);
    expect(segments).toBeLessThanOrEqual(MAX_SEGMENTS);
  });

  it('coordinates stay inside the viewBox (± stroke margin)', () => {
    for (const p of CATALOG) {
      const [, , w, h] = getPatternArt(p.id)!.viewBox.split(' ').map(Number);
      for (const layer of getPatternArt(p.id)!.layers) {
        for (const m of layer.matchAll(/d="([^"]*)"/g)) {
          const nums = m[1].replace(/A[^A-Z]*?(?=[MLQCAZ]|$)/g, (a) => 'L' + a.trim().split(/\s+/).slice(-2).join(' ')).match(/-?\d+(\.\d+)?/g)!.map(Number);
          for (let i = 0; i + 1 < nums.length; i += 2) {
            expect([p.id, nums[i] >= -6 && nums[i] <= w + 6]).toEqual([p.id, true]);
            expect([p.id, nums[i + 1] >= -6 && nums[i + 1] <= h + 6]).toEqual([p.id, true]);
          }
        }
      }
    }
  });
});

describe('composeSvg', () => {
  const opts = { color: '#9A4A1C', prevOpacity: 0.5 };

  it('is progressive: step N contains every layer 1…N, earlier ones faded', () => {
    const p = getPatternMeta('palm-bridal-01')!;
    const art = getPatternArt(p.id)!;
    let prevLen = 0;
    for (let s = 1; s <= p.steps.length; s++) {
      const svg = composeSvg(p.id, s, opts);
      expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"')).toBe(true);
      expect(svg.endsWith('</svg>')).toBe(true);
      expect((svg.match(/<g/g) ?? []).length).toBe(s);
      expect((svg.match(/<g opacity="0.5">/g) ?? []).length).toBe(s - 1);
      for (let i = 0; i < s; i++) expect(svg).toContain(art.layers[i].split('currentColor').join('#9A4A1C'));
      expect(svg.length).toBeGreaterThan(prevLen);
      prevLen = svg.length;
    }
  });

  it('clamps the step, applies colour and stroke scale', () => {
    const full = composeSvg('wrist-dots-01', 99, { color: 'rgba(255,255,255,0.8)', prevOpacity: 1, strokeScale: 1.5 });
    expect((full.match(/<g>/g) ?? []).length).toBe(2);
    expect(full).toContain('stroke-width="3.3"');
    expect(full).not.toContain('currentColor');
    expect(full).toContain('fill="rgba(255,255,255,0.8)"');
    expect((composeSvg('wrist-dots-01', 0, opts).match(/<g/g) ?? []).length).toBe(1);
  });

  it('rejects unknown ids and unsafe colours', () => {
    expect(() => composeSvg('nope', 1, opts)).toThrow('Unknown pattern');
    expect(() => composeArt(getPatternArt('palm-lotus-01')!, 1, { color: '"/><script>', prevOpacity: 1 })).toThrow('Invalid color');
    expect(getPatternMeta('nope')).toBeUndefined();
    expect(getPatternArt('toString')).toBeUndefined();
  });
});

describe('generator', () => {
  it('regenerates exactly the committed files (run: npx tsx tools/patterns/build.ts)', () => {
    const root = resolve(__dirname, '..', '..', '..');
    for (const [rel, text] of Object.entries(renderFiles())) {
      const onDisk = readFileSync(resolve(root, rel), 'utf8').replace(/\r\n/g, '\n');
      expect([rel, onDisk === text]).toEqual([rel, true]);
    }
  });
});
