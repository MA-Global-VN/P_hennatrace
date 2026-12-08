/**
 * Drizzle schema (product.md §7). Owned by lane 2C: user_designs, favorites, results, trace_state, settings.
 * After editing: `npm run db:generate` → a NEW migration file in drizzle/ (never rewrite one a device has run, fact
 * metro-cache-shared-migrations), then add the tables to REQUIRED_TABLES in migrate.ts and to TABLES in repos/data.ts.
 *
 * Every column a later app version adds needs a SQL default (or must be nullable): restoring a backup made by an
 * older version leaves it out (src/backup/__tests__/oldBackup.test.ts).
 * File paths are stored RELATIVE to the app's document directory (`designs/…`, `results/…`): an iOS reinstall or a
 * restore on another phone moves the container, absolute URIs would break (A010).
 * The pattern catalog is NOT in the database: assets/patterns/catalog.json (lane 2B).
 */
import { sql } from 'drizzle-orm';
import { index, integer, primaryKey, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

import type { DesignMode, DrawnOn, LineColor, OverlayMode, ResultKind, ResultOccasion, StrokeWidth } from '@/domain/types';

export type { DesignMode, DrawnOn, LineColor, OverlayMode, ResultKind, ResultOccasion, StrokeWidth };

const now = sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`;

/**
 * S-07 imported images (My designs). AUTOINCREMENT: an id is never reused, so a result's `user:<id>` can't point at
 * a later design after its own was deleted.
 */
export const userDesigns = sqliteTable('user_designs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  /** Relative: `designs/<file>.png`. */
  filePath: text('file_path').notNull(),
  width: integer('width').notNull(),
  height: integer('height').notNull(),
  mode: text('mode').$type<DesignMode>().notNull().default('lines'),
  /** S-07 "Detail" 1–10. */
  detail: integer('detail').notNull().default(5),
  inverted: integer('inverted', { mode: 'boolean' }).notNull().default(false),
  createdAt: text('created_at').notNull().default(now),
});

/** ♡ on catalog designs (`design_id` = catalog id). An id the catalog no longer has is hidden, never an error. */
export const favorites = sqliteTable('favorites', {
  designId: text('design_id').primaryKey(),
  createdAt: text('created_at').notNull().default(now),
});

/**
 * My henna: one photo or one timelapse video. `design_ref`: `catalog:<id>` | `user:<id>` | `deleted` (its imported
 * design was deleted — shown as "Deleted design") | null (no design).
 */
export const results = sqliteTable(
  'results',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    kind: text('kind').$type<ResultKind>().notNull(),
    /** Relative: `results/<file>.jpg|mp4`. */
    filePath: text('file_path').notNull(),
    /** Relative 512 px JPEG; null when it couldn't be made (the grid then decodes the photo itself). */
    thumbPath: text('thumb_path'),
    durationMs: integer('duration_ms'),
    designRef: text('design_ref'),
    /** "For" — '' = not given. */
    person: text('person').notNull().default(''),
    occasion: text('occasion').$type<ResultOccasion>(),
    drawnOn: text('drawn_on').$type<DrawnOn>(),
    /** YYYY-MM-DD, the phone's local day, never after today. */
    date: text('date').notNull(),
    note: text('note').notNull().default(''),
    savedToPhotos: integer('saved_to_photos', { mode: 'boolean' }).notNull().default(false),
    createdAt: text('created_at').notNull().default(now),
    updatedAt: text('updated_at').notNull().default(now),
  },
  (t) => [index('results_date_idx').on(t.date, t.createdAt), index('results_design_idx').on(t.designRef)],
);

/** Overlay per design + mode (§3.4 "Nhớ theo mẫu + chế độ"). x / y = centre in dp; scale 1 = fitted (80 % width). */
export const traceState = sqliteTable(
  'trace_state',
  {
    designRef: text('design_ref').notNull(),
    mode: text('mode').$type<OverlayMode>().notNull(),
    x: real('x').notNull(),
    y: real('y').notNull(),
    scale: real('scale').notNull().default(1),
    rotation: real('rotation').notNull().default(0),
    flipH: integer('flip_h', { mode: 'boolean' }).notNull().default(false),
    /** 10–100. */
    opacity: integer('opacity').notNull(),
    lineColor: text('line_color').$type<LineColor>().notNull(),
    stepIndex: integer('step_index').notNull().default(0),
    showAll: integer('show_all', { mode: 'boolean' }).notNull().default(false),
    showGrid: integer('show_grid', { mode: 'boolean' }).notNull().default(false),
    strokeWidth: text('stroke_width').$type<StrokeWidth>().notNull().default('normal'),
    updatedAt: text('updated_at').notNull().default(now),
  },
  (t) => [primaryKey({ columns: [t.designRef, t.mode] })],
);

/** Key → JSON value (repos/settings.ts lists the keys and defaults). */
export const settings = sqliteTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
