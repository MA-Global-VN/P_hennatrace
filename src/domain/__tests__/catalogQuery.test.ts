import {
  EMPTY_FILTER,
  activeFilterCount,
  countMatches,
  matchesQuery,
  normalizeFilter,
  normalizeSort,
  queryCatalog,
  quickPlacementOf,
  setQuickPlacement,
  sortPatterns,
  toggleFilter,
  visibleFavorites,
  words,
  type LibraryFilter,
} from '../catalogQuery';
import { TEST_CATALOG } from '../testing/testCatalog';

const ids = (list: { id: string }[]) => list.map((p) => p.id);
const f = (patch: Partial<LibraryFilter>): LibraryFilter => ({ ...EMPTY_FILTER, ...patch });

describe('§3.2 filters: AND between groups, OR inside a group', () => {
  it('palm + wrist, easy → (palm OR wrist) AND easy = palm-easy + wrist-easy', () => {
    const filter = f({ placements: ['palm', 'wrist'], difficulties: ['easy'] });
    const got = queryCatalog(TEST_CATALOG, { filter });
    const palmEasy = TEST_CATALOG.filter((p) => p.placement === 'palm' && p.difficulty === 'easy').length;
    const wristEasy = TEST_CATALOG.filter((p) => p.placement === 'wrist' && p.difficulty === 'easy').length;
    expect(got).toHaveLength(palmEasy + wristEasy);
    expect(ids(got).sort()).toEqual(['palm-lotus-01', 'wrist-dots-01']);
    expect(countMatches(TEST_CATALOG, { filter })).toBe(2);
  });

  it('styles / occasions match when the design has ANY of the chosen values', () => {
    expect(ids(queryCatalog(TEST_CATALOG, { filter: f({ styles: ['minimal'] }) })).sort()).toEqual(['back-crescent-01', 'finger-caps-01', 'wrist-dots-01']);
    expect(countMatches(TEST_CATALOG, { filter: f({ occasions: ['diwali', 'karva_chauth'] }) })).toBe(2);
  });

  it('every group at once', () => {
    const filter = f({ placements: ['back_of_hand'], difficulties: ['easy'], styles: ['arabic'], occasions: ['eid'] });
    expect(ids(queryCatalog(TEST_CATALOG, { filter }))).toEqual(['back-leaf-01', 'back-crescent-01']);
  });

  it('no filter = all; "Show 0 designs" is a normal answer', () => {
    expect(countMatches(TEST_CATALOG, { filter: EMPTY_FILTER })).toBe(TEST_CATALOG.length);
    expect(countMatches(TEST_CATALOG, { filter: f({ placements: ['foot'], difficulties: ['easy'] }) })).toBe(0);
  });

  it('S-02a collection = occasion on top of the filter', () => {
    expect(ids(queryCatalog(TEST_CATALOG, { occasion: 'eid', filter: f({ difficulties: ['easy'] }) }))).toEqual(['back-leaf-01', 'back-crescent-01']);
  });
});

describe('§3.2 search: case-insensitive word prefix in name or tags', () => {
  it('"lot" finds every design tagged lotus (and only lotus / Lotus words)', () => {
    const got = queryCatalog(TEST_CATALOG, { query: 'lot' });
    const tagged = TEST_CATALOG.filter((p) => p.tags.includes('lotus'));
    for (const p of tagged) expect(ids(got)).toContain(p.id);
    expect(ids(got).sort()).toEqual(['palm-diya-01', 'palm-lotus-01']);
  });

  it('upper case, extra spaces and the middle of a word', () => {
    expect(matchesQuery(TEST_CATALOG[0]!, '  LOTUS ')).toBe(true);
    expect(matchesQuery(TEST_CATALOG[0]!, 'otus')).toBe(false); // prefix only
    expect(matchesQuery(TEST_CATALOG[0]!, 'bloom')).toBe(true); // a later word of the name
  });

  it('several words: each must match (name or tag)', () => {
    expect(ids(queryCatalog(TEST_CATALOG, { query: 'vine eid' }))).toEqual(['back-crescent-01']);
    expect(ids(queryCatalog(TEST_CATALOG, { query: 'paisley vine' }))).toEqual(['back-paisley-01']);
  });

  it('search + filters together', () => {
    expect(ids(queryCatalog(TEST_CATALOG, { query: 'dots', filter: f({ placements: ['wrist'] }) }))).toEqual(['wrist-dots-01']);
  });

  it('splits on punctuation and drops accents', () => {
    expect(words('Dots & veins')).toEqual(['dots', 'veins']);
    expect(words('Mehndí-Jaal')).toEqual(['mehndi', 'jaal']);
  });
});

describe('§3.2 sort', () => {
  it('Featured = featuredRank', () => {
    expect(ids(sortPatterns([...TEST_CATALOG].reverse(), 'featured'))).toEqual(ids(TEST_CATALOG));
  });

  it('Easiest first = difficulty, then minutes', () => {
    const got = sortPatterns(TEST_CATALOG, 'easiest');
    expect(ids(got).slice(0, 5)).toEqual(['wrist-dots-01', 'finger-caps-01', 'palm-lotus-01', 'back-crescent-01', 'back-leaf-01']);
    expect(got.at(-1)!.id).toBe('palm-bridal-01');
  });

  it('Quickest = minutes (ties by featured rank)', () => {
    const got = sortPatterns(TEST_CATALOG, 'quickest');
    expect(ids(got).slice(0, 3)).toEqual(['wrist-dots-01', 'finger-caps-01', 'palm-lotus-01']);
    expect(got.map((p) => p.estMinutes)).toEqual([...got.map((p) => p.estMinutes)].sort((a, b) => a - b));
  });
});

describe('filter state', () => {
  it('chip toggles keep the canonical order; badge counts chips', () => {
    let x = toggleFilter(EMPTY_FILTER, 'placements', 'wrist');
    x = toggleFilter(x, 'placements', 'palm');
    expect(x.placements).toEqual(['palm', 'wrist']);
    x = toggleFilter(x, 'difficulties', 'easy');
    expect(activeFilterCount(x)).toBe(3);
    expect(toggleFilter(x, 'placements', 'palm').placements).toEqual(['wrist']);
  });

  it('quick placement chips', () => {
    expect(quickPlacementOf(EMPTY_FILTER)).toBe('all');
    expect(quickPlacementOf(setQuickPlacement(EMPTY_FILTER, 'foot'))).toBe('foot');
    expect(quickPlacementOf(f({ placements: ['palm', 'foot'] }))).toBeNull();
    expect(setQuickPlacement(f({ placements: ['palm', 'foot'] }), null).placements).toEqual([]);
  });

  it('a stored filter with junk reads back clean', () => {
    expect(normalizeFilter({ placements: ['palm', 'moon', 'palm'], styles: 'arabic', occasions: ['eid'] })).toEqual(f({ placements: ['palm'], occasions: ['eid'] }));
    expect(normalizeFilter(null)).toEqual(EMPTY_FILTER);
    expect(normalizeSort('quickest')).toBe('quickest');
    expect(normalizeSort('random')).toBe('featured');
  });
});

describe('S-10 favorites', () => {
  it('ids the catalog no longer has are hidden, order kept', () => {
    const byId = new Map(TEST_CATALOG.map((p) => [p.id, p]));
    expect(ids(visibleFavorites(byId, ['foot-rose-01', 'gone-01', 'palm-lotus-01']))).toEqual(['foot-rose-01', 'palm-lotus-01']);
  });
});
