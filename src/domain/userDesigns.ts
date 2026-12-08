/**
 * Imported designs ("My designs", product.md §3.9, S-07 / S-10 / S-04b): default names, the name rule, and the label
 * a result shows for its design.
 */
import type { PatternMeta } from '@/catalog/types';

import type { StoredDesignRef } from './types';

export const MAX_DESIGN_NAME_LENGTH = 40;
export const DEFAULT_NAME_PREFIX = 'My design';
/** S-07 "Detail" slider. */
export const DETAIL_MIN = 1;
export const DETAIL_MAX = 10;
export const DETAIL_DEFAULT = 5;
/** S-07: images under this many px on the long edge are refused ("This image is too small to trace clearly"). */
export const MIN_IMAGE_EDGE = 300;
/** Imported images are scaled to at most this on the long edge. */
export const MAX_IMAGE_EDGE = 2048;

const chars = (s: string) => [...s];
const key = (s: string) => s.trim().toLowerCase();

/** "My design N" with N one more than the highest used (a deleted number is not reused). */
export function nextDefaultName(existing: readonly string[]): string {
  let max = 0;
  const re = new RegExp(`^${DEFAULT_NAME_PREFIX}\\s+(\\d+)(?:\\s+\\(\\d+\\))?$`, 'i');
  for (const n of existing) {
    const m = re.exec(n.trim());
    if (m) max = Math.max(max, Number(m[1]));
  }
  return `${DEFAULT_NAME_PREFIX} ${max + 1}`;
}

export type DesignNameError = 'empty' | 'too_long';

/** Trimmed, inner spaces collapsed. */
export const cleanDesignName = (name: string) => name.trim().replace(/\s+/g, ' ');

export function validateDesignName(name: string): DesignNameError | null {
  const n = cleanDesignName(name);
  if (!n) return 'empty';
  if (chars(n).length > MAX_DESIGN_NAME_LENGTH) return 'too_long';
  return null;
}

/**
 * The name to store: cleaned, and when another design already has it (case-insensitive) " (2)", " (3)"… is added —
 * the base is shortened so the whole name still fits 40 characters. `existing` = the other designs' names.
 */
export function uniqueDesignName(name: string, existing: readonly string[]): string {
  const base = cleanDesignName(name);
  const taken = new Set(existing.map(key));
  if (!taken.has(key(base))) return base;
  for (let n = 2; ; n++) {
    const suffix = ` (${n})`;
    const room = MAX_DESIGN_NAME_LENGTH - suffix.length;
    const candidate = `${chars(base).slice(0, room).join('').trimEnd()}${suffix}`;
    if (!taken.has(key(candidate))) return candidate;
  }
}

/** What a result (or S-04 / S-05) says about its design. */
export type DesignLabel =
  | { kind: 'catalog'; id: string; name: string }
  | { kind: 'user'; id: number; name: string }
  /** "Deleted design": its imported design was deleted, or the catalog no longer has it. */
  | { kind: 'deleted' }
  | { kind: 'none' };

export function parseStoredRef(ref: string | null | undefined): { kind: 'catalog'; id: string } | { kind: 'user'; id: number } | { kind: 'deleted' } | null {
  if (!ref) return null;
  if (ref === 'deleted') return { kind: 'deleted' };
  if (ref.startsWith('catalog:') && ref.length > 8) return { kind: 'catalog', id: ref.slice(8) };
  const m = /^user:(\d+)$/.exec(ref);
  return m ? { kind: 'user', id: Number(m[1]) } : { kind: 'deleted' };
}

export function designLabel(
  ref: StoredDesignRef | string | null | undefined,
  lookup: { catalog: (id: string) => Pick<PatternMeta, 'name'> | undefined; userName: (id: number) => string | undefined },
): DesignLabel {
  const p = parseStoredRef(ref);
  if (!p) return { kind: 'none' };
  if (p.kind === 'deleted') return p;
  if (p.kind === 'catalog') {
    const meta = lookup.catalog(p.id);
    return meta ? { kind: 'catalog', id: p.id, name: meta.name } : { kind: 'deleted' };
  }
  const name = lookup.userName(p.id);
  return name != null ? { kind: 'user', id: p.id, name } : { kind: 'deleted' };
}

export const clampDetail = (d: number) => (Number.isFinite(d) ? Math.min(DETAIL_MAX, Math.max(DETAIL_MIN, Math.round(d))) : DETAIL_DEFAULT);

/** S-07: picked image size check before cropping. */
export function imageSizeProblem(width: number, height: number): 'too_small' | 'unreadable' | null {
  if (!(width > 0) || !(height > 0)) return 'unreadable';
  return Math.max(width, height) < MIN_IMAGE_EDGE ? 'too_small' : null;
}
