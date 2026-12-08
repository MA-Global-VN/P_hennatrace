/**
 * Library search, filters and sort (product.md §3.2, S-02 / S-02a / S-03). Pure: works on any PatternMeta list (the
 * bundled catalog from lane 2B, or a test catalog).
 * - Filters: AND between groups, OR inside a group (palm + wrist, easy → (palm OR wrist) AND easy).
 * - Search: case-insensitive PREFIX of a word of the name or of a tag ("lot" → lotus); every typed word must match.
 * - Sort: Featured (featuredRank) · Easiest first (difficulty, then estMinutes) · Quickest (estMinutes).
 */
import type { Difficulty, Occasion, PatternMeta, Placement, Style } from '@/catalog/types';

export const PLACEMENTS: readonly Placement[] = ['palm', 'back_of_hand', 'finger', 'wrist', 'foot'];
export const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard'];
export const STYLES: readonly Style[] = ['arabic', 'indian', 'pakistani', 'moroccan', 'minimal'];
export const OCCASIONS: readonly Occasion[] = ['wedding', 'eid', 'diwali', 'karva_chauth', 'everyday'];

export interface LibraryFilter {
  placements: Placement[];
  difficulties: Difficulty[];
  styles: Style[];
  occasions: Occasion[];
}

export type FilterGroup = keyof LibraryFilter;
export type SortKey = 'featured' | 'easiest' | 'quickest';
export const SORT_KEYS: readonly SortKey[] = ['featured', 'easiest', 'quickest'];

export const EMPTY_FILTER: LibraryFilter = Object.freeze({ placements: [], difficulties: [], styles: [], occasions: [] }) as LibraryFilter;

const ALLOWED: { [G in FilterGroup]: readonly LibraryFilter[G][number][] } = {
  placements: PLACEMENTS,
  difficulties: DIFFICULTIES,
  styles: STYLES,
  occasions: OCCASIONS,
};

export interface CatalogQuery {
  filter?: LibraryFilter;
  query?: string;
  sort?: SortKey;
  /** S-02a: only designs of this occasion (on top of the filter). */
  occasion?: Occasion | null;
}

/** A filter read back from settings: unknown / repeated values dropped, missing groups empty. */
export function normalizeFilter(value: unknown): LibraryFilter {
  const v = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
  const pick = <G extends FilterGroup>(g: G): LibraryFilter[G] => {
    const list = Array.isArray(v[g]) ? (v[g] as unknown[]) : [];
    return ALLOWED[g].filter((a) => list.includes(a)) as LibraryFilter[G];
  };
  return { placements: pick('placements'), difficulties: pick('difficulties'), styles: pick('styles'), occasions: pick('occasions') };
}

export const normalizeSort = (v: unknown): SortKey => ((SORT_KEYS as readonly unknown[]).includes(v) ? (v as SortKey) : 'featured');

/** S-03 chip tap: adds or removes one value (kept in the canonical order). */
export function toggleFilter<G extends FilterGroup>(f: LibraryFilter, group: G, value: LibraryFilter[G][number]): LibraryFilter {
  const list = f[group] as string[];
  const next = list.includes(value) ? list.filter((x) => x !== value) : [...list, value];
  return { ...f, [group]: ALLOWED[group].filter((a) => next.includes(a)) };
}

/** S-02 quick chips: "All" (null) or exactly one placement. */
export function setQuickPlacement(f: LibraryFilter, placement: Placement | null): LibraryFilter {
  return { ...f, placements: placement ? [placement] : [] };
}

/** Which quick chip is lit: 'all' (no placement), the one placement, or null (several — chosen in S-03). */
export function quickPlacementOf(f: LibraryFilter): Placement | 'all' | null {
  if (f.placements.length === 0) return 'all';
  return f.placements.length === 1 ? f.placements[0]! : null;
}

/** Badge on "Filters": number of chips selected. */
export const activeFilterCount = (f: LibraryFilter) => f.placements.length + f.difficulties.length + f.styles.length + f.occasions.length;
export const isFilterEmpty = (f: LibraryFilter) => activeFilterCount(f) === 0;

export function matchesFilter(p: PatternMeta, f: LibraryFilter): boolean {
  if (f.placements.length && !f.placements.includes(p.placement)) return false;
  if (f.difficulties.length && !f.difficulties.includes(p.difficulty)) return false;
  if (f.styles.length && !p.styles.some((s) => f.styles.includes(s))) return false;
  if (f.occasions.length && !p.occasions.some((o) => f.occasions.includes(o))) return false;
  return true;
}

/** Lower-case words (letters / digits of any script); "Dots & veins" → ["dots", "veins"]. */
export function words(text: string): string[] {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

/** Search index of one design (name + tags), cached per object. */
const indexCache = new WeakMap<PatternMeta, string[]>();
function indexOf(p: PatternMeta): string[] {
  let w = indexCache.get(p);
  if (!w) indexCache.set(p, (w = [...words(p.name), ...p.tags.flatMap(words)]));
  return w;
}

/** Every typed word is the start of a word of the name or a tag. Empty query matches everything. */
export function matchesQuery(p: PatternMeta, query: string): boolean {
  const q = words(query);
  if (!q.length) return true;
  const idx = indexOf(p);
  return q.every((t) => idx.some((w) => w.startsWith(t)));
}

const DIFFICULTY_RANK: Record<Difficulty, number> = { easy: 0, medium: 1, hard: 2 };

const byFeatured = (a: PatternMeta, b: PatternMeta) => a.featuredRank - b.featuredRank || a.id.localeCompare(b.id);

export function sortPatterns(list: readonly PatternMeta[], sort: SortKey = 'featured'): PatternMeta[] {
  const out = [...list];
  if (sort === 'easiest') out.sort((a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty] || a.estMinutes - b.estMinutes || byFeatured(a, b));
  else if (sort === 'quickest') out.sort((a, b) => a.estMinutes - b.estMinutes || byFeatured(a, b));
  else out.sort(byFeatured);
  return out;
}

function matches(p: PatternMeta, q: CatalogQuery): boolean {
  if (q.occasion && !p.occasions.includes(q.occasion)) return false;
  if (q.filter && !matchesFilter(p, q.filter)) return false;
  return !q.query || matchesQuery(p, q.query);
}

/** The grid: designs matching filter + search (+ occasion), sorted. */
export function queryCatalog(catalog: readonly PatternMeta[], q: CatalogQuery = {}): PatternMeta[] {
  return sortPatterns(
    catalog.filter((p) => matches(p, q)),
    q.sort,
  );
}

/** S-03 "Show N designs" (N updates live; 0 still enabled). */
export function countMatches(catalog: readonly PatternMeta[], q: CatalogQuery = {}): number {
  let n = 0;
  for (const p of catalog) if (matches(p, q)) n++;
  return n;
}

/** S-10 Favorites: favourite ids still in the catalog (a removed design is hidden, never an error), newest first. */
export function visibleFavorites(catalogById: ReadonlyMap<string, PatternMeta>, favoriteIdsNewestFirst: readonly string[]): PatternMeta[] {
  const out: PatternMeta[] = [];
  for (const id of favoriteIdsNewestFirst) {
    const p = catalogById.get(id);
    if (p) out.push(p);
  }
  return out;
}
