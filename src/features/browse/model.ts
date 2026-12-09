/**
 * Pure selectors of the browse screens (unit-tested): what the Library / Collection / Favorites grids show.
 */
import type { Occasion, PatternMeta } from '@/catalog/types';
import { activeFilterCount, countMatches, queryCatalog, quickPlacementOf, visibleFavorites, type LibraryFilter, type SortKey } from '@/domain/catalogQuery';
import { comingUp, type ComingUp } from '@/domain/occasions';
import type { IsoDate } from '@/domain/dates';

export interface LibraryModel {
  items: PatternMeta[];
  /** A filter chip or search text is on: the top blocks (occasion card, own image, collections) hide. */
  narrowed: boolean;
  badge: number;
  quick: ReturnType<typeof quickPlacementOf>;
  total: number;
}

export function libraryModel(catalog: readonly PatternMeta[], filter: LibraryFilter, sort: SortKey, query: string): LibraryModel {
  const q = query.trim();
  const badge = activeFilterCount(filter);
  return {
    items: queryCatalog(catalog, { filter, query: q, sort }),
    narrowed: badge > 0 || q.length > 0,
    badge,
    quick: quickPlacementOf(filter),
    total: catalog.length,
  };
}

/** S-02a: the designs of one occasion, its own sort. */
export const collectionItems = (catalog: readonly PatternMeta[], occasion: Occasion, sort: SortKey) => queryCatalog(catalog, { occasion, sort });

/** Occasion card + its "See N designs". */
export function occasionCard(catalog: readonly PatternMeta[], today: IsoDate): { coming: ComingUp; count: number } {
  const coming = comingUp(today);
  return { coming, count: countMatches(catalog, { occasion: coming.occasion }) };
}

/** S-10 Favorites grid (ids newest first; designs no longer in the catalog are hidden). */
export function favoriteItems(catalog: readonly PatternMeta[], ids: readonly string[]): PatternMeta[] {
  return visibleFavorites(new Map(catalog.map((p) => [p.id, p])), ids);
}

/** Card art for each collection / occasion (mockup S-02 "Collections" row + occasion card). */
export const OCCASION_ART: Record<Occasion, string> = {
  wedding: 'palm-bridal-01',
  eid: 'back-eid-01',
  diwali: 'palm-diya-01',
  karva_chauth: 'wrist-peacock-01',
  everyday: 'back-leaf-01',
};

/** Detail route id of an imported design: `user:<rowId>` under /pattern/[id] (S-04b, no route of its own). */
export const USER_DESIGN_PREFIX = 'user:';
export function parseDetailId(raw: string | string[] | undefined): { kind: 'catalog'; id: string } | { kind: 'user'; id: number } | null {
  const v = Array.isArray(raw) ? raw[0] : raw;
  if (!v) return null;
  if (v.startsWith(USER_DESIGN_PREFIX)) {
    const n = Number(v.slice(USER_DESIGN_PREFIX.length));
    return Number.isSafeInteger(n) && n > 0 && /^\d+$/.test(v.slice(USER_DESIGN_PREFIX.length)) ? { kind: 'user', id: n } : null;
  }
  return /^[a-z0-9][a-z0-9-]*$/.test(v) ? { kind: 'catalog', id: v } : null;
}
