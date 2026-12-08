/** @jest-environment node */
import { readFileSync } from 'fs';
import { join } from 'path';

import { DEFAULT_SETTINGS, getSetting, getSettings, resetSettings, updateSettings } from '../repos/settings';
import { TABLE_NAMES, deleteAllRows, dumpAll, dumpJson, countDataJson, replaceAllDataJson } from '../repos/data';
import { addFavorite, isFavorite, listFavoriteIds, removeFavorite } from '../repos/designs';
import { getTraceState, upsertTraceState } from '../repos/results';
import { rawRows, rawRun } from '../raw';
import { makeTestDb } from '../testing/testDb';

jest.mock('../client', () => ({ expoDb: {}, sqlite: {} }));
jest.mock('drizzle-orm/expo-sqlite/migrator', () => ({ migrate: jest.fn() }));
jest.mock('../../../drizzle/migrations', () => ({ __esModule: true, default: {} }));
// eslint-disable-next-line import/first
import { REQUIRED_TABLES, assertSchema } from '../migrate';

describe('schema after the migrations', () => {
  it('has every table of product.md §7 with its columns', () => {
    const db = makeTestDb();
    const tables = rawRows<{ name: string }>(db, "select name from sqlite_master where type = 'table'").map((r) => r.name);
    for (const t of REQUIRED_TABLES) expect(tables).toContain(t);
    expect([...REQUIRED_TABLES].sort()).toEqual([...TABLE_NAMES].sort());
    const cols = (t: string) => rawRows<{ name: string }>(db, `pragma table_info("${t}")`).map((r) => r.name);
    expect(cols('user_designs')).toEqual(['id', 'name', 'file_path', 'width', 'height', 'mode', 'detail', 'inverted', 'created_at']);
    expect(cols('favorites')).toEqual(['design_id', 'created_at']);
    expect(cols('results')).toEqual([
      'id', 'kind', 'file_path', 'thumb_path', 'duration_ms', 'design_ref', 'person', 'occasion', 'drawn_on', 'date', 'note', 'saved_to_photos', 'created_at', 'updated_at',
    ]);
    expect(cols('trace_state')).toEqual([
      'design_ref', 'mode', 'x', 'y', 'scale', 'rotation', 'flip_h', 'opacity', 'line_color', 'step_index', 'show_all', 'show_grid', 'stroke_width', 'updated_at',
    ]);
    expect(cols('settings')).toEqual(['key', 'value']);
    // The guard the app runs after migrating passes on this database.
    expect(() => assertSchema({ getAllSync: <T,>(s: string) => rawRows(db, s) as T[] } as never)).not.toThrow();
  });

  it('the bundled migration file creates exactly the app tables (no other app’s SQL)', () => {
    const sqlText = readFileSync(join(__dirname, '../../../drizzle/0000_init.sql'), 'utf8');
    const created = [...sqlText.matchAll(/CREATE TABLE `([a-z_]+)`/g)].map((m) => m[1]).sort();
    expect(created).toEqual([...REQUIRED_TABLES].sort());
  });

  it('trace_state is keyed by (design_ref, mode)', () => {
    const db = makeTestDb();
    const row = {
      designRef: 'catalog:palm-lotus-01',
      mode: 'hand' as const,
      x: 180.5,
      y: 320.25,
      scale: 1.5,
      rotation: 90,
      flipH: true,
      opacity: 55,
      lineColor: 'white' as const,
      stepIndex: 2,
      showAll: false,
      showGrid: true,
      strokeWidth: 'normal' as const,
      updatedAt: '2026-12-08T10:00:00.000Z',
    };
    upsertTraceState(db, row);
    upsertTraceState(db, { ...row, mode: 'paper', opacity: 75 });
    upsertTraceState(db, { ...row, scale: 2 });
    expect(getTraceState(db, row.designRef, 'hand')).toEqual({ ...row, scale: 2 });
    expect(getTraceState(db, row.designRef, 'paper')?.opacity).toBe(75);
    expect(getTraceState(db, row.designRef, 'lightbox')).toBeNull();
    expect(rawRows(db, 'select * from trace_state')).toHaveLength(2);
  });
});

describe('settings', () => {
  it('defaults for keys never written; written values read back', () => {
    const db = makeTestDb();
    expect(getSettings(db)).toEqual(DEFAULT_SETTINGS);
    updateSettings(db, { drawingHand: 'left', timelapseIntervalMs: 2000, libraryFilter: { placements: ['palm'], difficulties: [], styles: [], occasions: ['eid'] } });
    const s = getSettings(db);
    expect(s.drawingHand).toBe('left');
    expect(s.timelapseIntervalMs).toBe(2000);
    expect(s.libraryFilter.occasions).toEqual(['eid']);
    expect(getSetting(db, 'drawingHand')).toBe('left');
    resetSettings(db, ['drawingHand']);
    expect(getSetting(db, 'drawingHand')).toBe('right');
  });

  it('a damaged or out-of-range value reads as its default; unknown keys are ignored', () => {
    const db = makeTestDb();
    rawRun(db, `insert into settings (key, value) values ('drawingHand', '"middle"'), ('keepScreenOn', 'not json'), ('timelapseIntervalMs', '1500'), ('legacy.key', '1')`);
    const s = getSettings(db);
    expect(s.drawingHand).toBe('right');
    expect(s.keepScreenOn).toBe(true);
    expect(s.timelapseIntervalMs).toBe(1000);
    expect(getSetting(db, 'keepScreenOn')).toBe(true);
  });

  it('S-13 defaults match product.md', () => {
    expect(DEFAULT_SETTINGS).toMatchObject({
      defaultMode: 'hand',
      drawingHand: 'right',
      defaultLineColor: 'auto',
      keepScreenOn: true,
      includeDesignInPhotos: false,
      includeDesignInTimelapse: false,
      timelapseIntervalMs: 1000,
      autoSaveToPhotos: false,
      shutterSound: true,
      backupIncludeVideos: true,
      lastBackupAt: null,
    });
  });
});

describe('favorites', () => {
  it('add is idempotent, newest first, remove', () => {
    const db = makeTestDb();
    addFavorite(db, 'a', '2026-12-01T00:00:00Z');
    addFavorite(db, 'b', '2026-12-02T00:00:00Z');
    addFavorite(db, 'a', '2026-12-03T00:00:00Z');
    expect(listFavoriteIds(db)).toEqual(['b', 'a']);
    removeFavorite(db, 'b');
    expect(isFavorite(db, 'b')).toBe(false);
    expect(isFavorite(db, 'a')).toBe(true);
  });
});

describe('whole database', () => {
  function seed() {
    const db = makeTestDb();
    rawRun(db, `insert into user_designs (name, file_path, width, height, mode, inverted, created_at) values ('My design 1', 'designs/d1.png', 800, 600, 'lines', 1, '2026-12-01T00:00:00Z')`);
    rawRun(db, `insert into results (kind, file_path, date, saved_to_photos, design_ref, person) values ('photo', 'results/r1.jpg', '2026-12-01', 1, 'user:1', 'Aisha'), ('video', 'results/r2.mp4', '2026-12-02', 0, null, '')`);
    rawRun(db, `insert into favorites (design_id) values ('palm-lotus-01')`);
    updateSettings(db, { drawingHand: 'left', onboarded: true });
    return db;
  }

  it('dumpJson = JSON.stringify(dumpAll) minus the skipped settings, with counts', async () => {
    const db = seed();
    const { json, counts } = await dumpJson(db, { skipSettings: ['onboarded'] });
    const all = dumpAll(db);
    expect(JSON.parse(json as string)).toEqual({ ...all, settings: all.settings.filter((s) => s.key !== 'onboarded') });
    expect(json).toBe(JSON.stringify({ ...all, settings: all.settings.filter((s) => s.key !== 'onboarded') }));
    expect(counts).toEqual({ user_designs: 1, favorites: 1, results: 2, trace_state: 0, settings: 1 });
    expect(await countDataJson(db, json)).toEqual({ designs: 1, results: 2, favorites: 1 });
    expect(await countDataJson(db, '{"nope":1}')).toBeNull();
    expect(await countDataJson(db, 'not json')).toBeNull();
  });

  it('replaceAllDataJson restores exactly; a bad file rolls back and leaves the data', async () => {
    const src = seed();
    const { json } = await dumpJson(src, { skipSettings: [] }, 'bytes');
    const target = makeTestDb();
    rawRun(target, `insert into favorites (design_id) values ('old')`);
    await replaceAllDataJson(target, json, (rows) => rows);
    expect(dumpAll(target)).toEqual(dumpAll(src));

    const before = dumpAll(target);
    const bad = JSON.stringify({ ...dumpAll(src), results: [{ id: 1, kind: 'photo' }] }); // no file_path / date (NOT NULL)
    await expect(replaceAllDataJson(target, bad, (rows) => rows)).rejects.toThrow();
    expect(dumpAll(target)).toEqual(before);
  });

  it('deleteAllRows empties every table and restarts ids', () => {
    const db = seed();
    deleteAllRows(db);
    for (const t of TABLE_NAMES) expect(rawRows(db, `select * from ${t}`)).toHaveLength(0);
    rawRun(db, `insert into results (kind, file_path, date) values ('photo', 'results/x.jpg', '2026-12-08')`);
    expect(rawRows<{ id: number }>(db, 'select id from results')[0]!.id).toBe(1);
  });
});
