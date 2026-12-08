import type { Href } from 'expo-router';

/**
 * Every link between screens goes through these builders — never a hand-written path in a screen.
 * Owner: 2A / coordinator. A lane that needs a new route or param asks the coordinator. The files under app/ follow
 * product.md §4 (4 tabs + stack). Scheme `hennatrace://` + the same path (no deep links in 1.0; used by dev/QA only).
 *
 * Designs are referenced as `catalog:<patternId>` (bundled catalog, assets/patterns) or `user:<rowId>` (an imported
 * design, SQLite `user_designs`) — the `design_ref` of product.md §7. Query values arrive as strings
 * (`useLocalSearchParams`); parse with `parseId` / `parseDesignRef` / `parseTraceMode`.
 */
export type Id = number | string;

/** product.md §7 `design_ref`. */
export type DesignRef = `catalog:${string}` | `user:${number}`;

/** S-05 opening mode ("Hand | Paper"); Lightbox (S-06) is its own route. */
export type TraceMode = 'hand' | 'paper';
export const TRACE_MODES: readonly TraceMode[] = ['hand', 'paper'];

/** S-10 segmented control. */
export type FavoritesSegment = 'favorites' | 'designs';

type Query = Record<string, string | number | boolean | undefined>;

function withQuery(path: string, query?: Query): Href {
  const parts = Object.entries(query ?? {})
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`);
  return (parts.length ? `${path}?${parts.join('&')}` : path) as Href;
}

const seg = (id: Id) => encodeURIComponent(String(id));

export const routes = {
  // ── Tabs (product.md §4) ──────────────────────────────────────────────
  /** S-02 Library — tab 1, also the app's home `/`. */
  library: () => '/' as Href,
  /** S-10 Favorites / My designs — tab 2. */
  favorites: (opts?: { segment?: FavoritesSegment }) => withQuery('/favorites', { segment: opts?.segment }),
  /** S-11 My henna — tab 3. */
  myHenna: () => '/my-henna' as Href,
  /** S-13 Settings — tab 4. */
  settings: () => '/settings' as Href,

  // ── Browse ────────────────────────────────────────────────────────────
  /** S-01 Onboarding (first open; "Replay onboarding" from S-15). */
  onboarding: () => '/onboarding' as Href,
  /** S-02a Collection — one occasion (catalog occasion id, e.g. `bridal`). */
  collection: (occasion: string) => `/collection/${seg(occasion)}` as Href,
  /** S-03 Filters (sheet over Library or a collection). */
  filters: (opts?: { occasion?: string }) => withQuery('/filters', { occasion: opts?.occasion }),
  /** S-04 Pattern detail (catalog pattern id). */
  pattern: (patternId: string) => `/pattern/${seg(patternId)}` as Href,

  // ── Trace ─────────────────────────────────────────────────────────────
  /** S-05 Trace (full screen, camera). `mode` omitted = Settings › Default mode. */
  trace: (design: DesignRef, opts?: { mode?: TraceMode }) => withQuery('/trace', { design, mode: opts?.mode }),
  /** S-06 Lightbox (no camera, white screen). */
  lightbox: (design: DesignRef) => withQuery('/lightbox', { design }),
  /** S-07 Import your image. */
  importImage: () => '/import' as Href,
  /** S-08 Save result (sheet after a photo). `photo` = file URI of the captured photo (temporary until saved). */
  saveResult: (photo: string, design?: DesignRef) => withQuery('/save-result', { photo, design }),
  /** S-09 Timelapse preview. `video` = file URI of the finished MP4 (temporary until saved). */
  timelapse: (video: string, design?: DesignRef) => withQuery('/timelapse', { video, design }),

  // ── My henna ──────────────────────────────────────────────────────────
  /** S-12 Result detail (SQLite `results` row id). */
  result: (resultId: Id) => `/result/${seg(resultId)}` as Href,

  // ── Settings stack ────────────────────────────────────────────────────
  /** S-14 Backup & restore. */
  backup: () => '/settings/backup' as Href,
  /** S-15 How to trace. */
  howToTrace: () => '/settings/how-to-trace' as Href,
  /** S-16 Henna safety tips. */
  safety: () => '/settings/safety' as Href,
  /** S-17 Design credits & licences. */
  credits: () => '/settings/credits' as Href,
  /** S-18 Privacy & about. */
  about: () => '/settings/about' as Href,
  /** S-19 Delete all data. */
  deleteAll: () => '/settings/delete-all' as Href,

  // ── Development builds only ───────────────────────────────────────────
  /** Every route above with sample params (dev / QA). */
  devRoutes: () => '/dev' as Href,
} as const;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/** Route param → row id. Returns null for missing or malformed values. */
export function parseId(value: string | string[] | undefined): number | null {
  const v = first(value);
  if (!v || !/^\d+$/.test(v)) return null;
  const n = Number(v);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

/** Route param → design reference, or null. */
export function parseDesignRef(value: string | string[] | undefined): DesignRef | null {
  const v = first(value);
  if (!v) return null;
  if (/^catalog:[a-z0-9][a-z0-9-]*$/.test(v)) return v as DesignRef;
  const m = /^user:(\d+)$/.exec(v);
  return m && parseId(m[1]) !== null ? (v as DesignRef) : null;
}

/** Route param → trace mode, or null (caller falls back to Settings › Default mode). */
export function parseTraceMode(value: string | string[] | undefined): TraceMode | null {
  const v = first(value);
  return (TRACE_MODES as readonly string[]).includes(v ?? '') ? (v as TraceMode) : null;
}
