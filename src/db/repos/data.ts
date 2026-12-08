/**
 * Whole-database operations: the table list (insert order), dump (backup body), delete all (S-19), replace all
 * (restore). From A010 src/db/repos/data.ts (perf2/perf3: the backup's data.json is built and restored by SQLite in a
 * few statements, off the JS thread on the phone, never parsed in JS).
 */
import { getTableColumns, getTableName } from 'drizzle-orm';
import type { SQLiteColumn } from 'drizzle-orm/sqlite-core';

import { BOOL, JSON_, OTHER, columnKinds, mapperOf, rawAll, rawGetAsync, rawInsertRow, rawRowsAsync, rawRun, rawRunAsync } from '../raw';
import { favorites, results, settings, traceState, userDesigns } from '../schema';
import type { AppDb } from '../types';

/** Tables in insert order. Keys are the SQL table names (= `useLive` table names). */
export const TABLES = {
  user_designs: userDesigns,
  favorites,
  results,
  trace_state: traceState,
  settings,
} as const;
export type TableName = keyof typeof TABLES;
export const TABLE_NAMES = Object.keys(TABLES) as TableName[];

/** Every row of every table — the body of a backup file. */
export type DataDump = { [K in TableName]: (typeof TABLES)[K]['$inferSelect'][] };

export function dumpTable<K extends TableName>(db: AppDb, name: K): DataDump[K] {
  const table = TABLES[name];
  return rawAll(db, `select * from "${getTableName(table)}" order by rowid`, [], mapperOf(table)) as DataDump[K];
}

export function dumpAll(db: AppDb): DataDump {
  const out = {} as Record<TableName, unknown[]>;
  for (const name of TABLE_NAMES) out[name] = dumpTable(db, name);
  return out as DataDump;
}

/** S-19 "Delete everything": every row of every table (settings too → onboarding again); ids restart. Files: the caller. */
export function deleteAllRows(db: AppDb): void {
  db.transaction((tx) => {
    const t = tx as unknown as AppDb;
    for (const name of [...TABLE_NAMES].reverse()) rawRun(t, `delete from "${getTableName(TABLES[name])}"`);
    rawRun(t, 'delete from sqlite_sequence');
  });
}

/** Restore from a parsed dump (tests and the "old backup" path): one transaction — a bad dump leaves the old data. */
export function replaceAllData(db: AppDb, dump: Partial<DataDump>): void {
  db.transaction((tx) => {
    const t = tx as unknown as AppDb;
    for (const name of [...TABLE_NAMES].reverse()) rawRun(t, `delete from "${getTableName(TABLES[name])}"`);
    rawRun(t, 'delete from sqlite_sequence');
    for (const name of TABLE_NAMES) {
      for (const row of dump[name] ?? []) rawInsertRow(t, TABLES[name], row as never);
    }
  });
}

// ---------------------------------------------------------------------------
// Backup body as JSON text, built and restored by SQLite (A010 perf2)
// ---------------------------------------------------------------------------

type SettingRow = { key: string; value: string };

const sqlString = (s: string) => `'${s.replace(/'/g, "''")}'`;
const jsonPath = (key: string) => sqlString(`$."${key}"`);

/** SQL rendering one row like `JSON.stringify(mapperOf(table)(row))` (same keys and order, booleans true / false). */
function rowJsonSql(table: (typeof TABLES)[TableName]): string | null {
  const cols = columnKinds(table);
  if (cols.some((c) => c.kind === OTHER)) return null;
  const args = cols.map((c) => {
    const col = `"${c.name}"`;
    const value =
      c.kind === BOOL ? `json(case when ${col} is null then 'null' when ${col} = 1 then 'true' else 'false' end)` : c.kind === JSON_ ? `json(${col})` : col;
    return `${sqlString(c.key)}, ${value}`;
  });
  return `json_object(${args.join(', ')})`;
}

export interface DumpJsonOptions {
  /** Settings rows left out (this phone's own): `keys`. */
  skipSettings: readonly string[];
  /** Leave video results out (backup without "Include videos": their files aren't in it). */
  skipVideoResults?: boolean;
}

export type RowCounts = Record<TableName, number>;

/**
 * The backup's data.json (= `JSON.stringify(dumpAll)` minus the skipped settings) built by SQLite in ONE statement
 * (a consistent snapshot), as UTF-8 bytes (`bytes`) or text, + every table's row count.
 */
export async function dumpJson(db: AppDb, opts: DumpJsonOptions, as: 'text' | 'bytes' = 'text'): Promise<{ json: string | Uint8Array; counts: RowCounts }> {
  const keys = opts.skipSettings;
  const settingsWhere = keys.length ? ` where "key" not in (${keys.map(() => '?').join(', ')})` : '';
  const parts: string[] = [];
  const counts: string[] = [];
  for (const name of TABLE_NAMES) {
    const table = TABLES[name];
    const row = rowJsonSql(table);
    if (!row) throw new Error(`dumpJson: ${name} has a column SQLite can't render`);
    const where = name === 'settings' ? settingsWhere : name === 'results' && opts.skipVideoResults ? ` where "kind" <> 'video'` : '';
    const from = `"${getTableName(table)}"${where}`;
    const head = `${parts.length ? ',' : '{'}${JSON.stringify(name)}:[`;
    parts.push(`${sqlString(head)} || coalesce((select group_concat(${row}, ',' order by rowid) from ${from}), '') || ']'`);
    counts.push(`(select count(*) from ${from}) as ${sqlString(name)}`);
  }
  const r = await rawGetAsync<Record<string, unknown>>(
    db,
    `select ${as === 'bytes' ? 'cast(' : ''}${parts.join(' || ')} || '}'${as === 'bytes' ? ' as blob)' : ''} as "json", ${counts.join(', ')}`,
    [...keys, ...keys],
  );
  if (!r || (as === 'bytes' ? !(r.json instanceof Uint8Array) : typeof r.json !== 'string')) throw new Error('dumpJson: no result');
  const out = {} as RowCounts;
  for (const name of TABLE_NAMES) out[name] = Number(r[name] ?? 0);
  return { json: r.json as string | Uint8Array, counts: out };
}

export interface DataJsonCounts {
  designs: number;
  results: number;
  favorites: number;
}

/** Checks a backup's data.json (an object whose results is an array) and counts rows — by SQLite. null = not such JSON. */
export async function countDataJson(db: AppDb, json: string | Uint8Array): Promise<DataJsonCounts | null> {
  let r: Record<string, unknown> | undefined;
  try {
    r = await rawGetAsync<Record<string, unknown>>(
      db,
      `with d(j) as (select cast(? as text))
       select json_valid(j) as ok, json_type(j) as top, json_type(j, '$.results') as r,
         json_array_length(j, '$.results') as nr,
         case when json_type(j, '$.user_designs') = 'array' then json_array_length(j, '$.user_designs') else 0 end as nd,
         case when json_type(j, '$.favorites') = 'array' then json_array_length(j, '$.favorites') else 0 end as nf
       from d`,
      [json],
    );
  } catch {
    return null;
  }
  if (!r || Number(r.ok) !== 1 || r.top !== 'object' || r.r !== 'array') return null;
  return { designs: Number(r.nd ?? 0), results: Number(r.nr ?? 0), favorites: Number(r.nf ?? 0) };
}

const RESTORE_ROWS = 'restore_rows';

/**
 * Restore "Replace" from data.json: one transaction, rows inserted by SQLite from the JSON (INSERT … SELECT over
 * json_each). A property missing from every row of a table (a backup from an older app) takes its SQL default.
 * `settingsOf` gets the file's settings rows and returns the rows to write (this phone's own kept). Any failure rolls
 * everything back — the data on the phone is untouched.
 */
export async function replaceAllDataJson(db: AppDb, json: string | Uint8Array, settingsOf: (fromFile: SettingRow[]) => SettingRow[]): Promise<void> {
  rawRun(db, 'begin immediate');
  try {
    for (const name of [...TABLE_NAMES].reverse()) await rawRunAsync(db, `delete from "${getTableName(TABLES[name])}"`);
    await rawRunAsync(db, 'delete from sqlite_sequence');
    await rawRunAsync(db, `create temp table if not exists ${RESTORE_ROWS} (t text not null, i integer not null, v blob not null)`);
    await rawRunAsync(db, `delete from temp.${RESTORE_ROWS}`);
    await rawRunAsync(
      db,
      `insert into temp.${RESTORE_ROWS} (t, i, v) select p.key, e.key, jsonb(e.value) from json_each(cast(? as text)) p, json_each(p.value) e where p.type = 'array'`,
      [json],
    );
    for (const name of TABLE_NAMES) {
      if (name === 'settings') {
        const fromFile = await rawRowsAsync<SettingRow>(
          db,
          `select json_extract(v, '$.key') as "key", json_extract(v, '$.value') as "value" from temp.${RESTORE_ROWS} where t = 'settings' order by i`,
        );
        for (const row of settingsOf(fromFile)) rawInsertRow(db, TABLES.settings, row);
      } else await insertFromRows(db, name);
    }
    await rawRunAsync(db, `delete from temp.${RESTORE_ROWS}`);
    rawRun(db, 'commit');
  } catch (e) {
    try {
      rawRun(db, 'rollback');
    } catch {
      // SQLite already rolled back.
    }
    throw e;
  }
}

async function insertFromRows(db: AppDb, name: TableName): Promise<void> {
  const table = TABLES[name];
  const cols = columnKinds(table);
  const meta = getTableColumns(table) as Record<string, SQLiteColumn>;
  const n = Number((await rawGetAsync<{ n: number }>(db, `select count(*) as n from temp.${RESTORE_ROWS} where t = ?`, [name]))?.n ?? 0);
  if (!n) return;
  const firstKeys = new Set(
    (
      await rawRowsAsync<{ k: string }>(db, `select e.key as k from json_each((select v from temp.${RESTORE_ROWS} where t = ? order by i limit 1)) e`, [name])
    ).map((r) => String(r.k)),
  );
  const present = cols.filter((c) => firstKeys.has(c.key));
  const check = cols.filter((c) => !firstKeys.has(c.key) || (!meta[c.key]!.notNull && meta[c.key]!.hasDefault));
  let uniform = !cols.some((c) => c.kind === OTHER) && present.length > 0;
  if (uniform && check.length) {
    const has = await rawGetAsync<Record<string, unknown>>(
      db,
      `select ${check.map((c, i) => `coalesce(sum(json_type(v, ${jsonPath(c.key)}) is not null), 0) as c${i}`).join(', ')} from temp.${RESTORE_ROWS} where t = ?`,
      [name],
    );
    uniform = check.every((c, i) => Number(has?.[`c${i}`] ?? 0) === (firstKeys.has(c.key) ? n : 0));
  }
  if (uniform) {
    const exprs = present.map((c) => (c.kind === JSON_ ? `nullif(v -> ${jsonPath(c.key)}, 'null')` : `json_extract(v, ${jsonPath(c.key)})`));
    try {
      await rawRunAsync(
        db,
        `insert into "${getTableName(table)}" (${present.map((c) => `"${c.name}"`).join(', ')}) select ${exprs.join(', ')} from temp.${RESTORE_ROWS} where t = ? order by i`,
        [name],
      );
      return;
    } catch (e) {
      if (!/constraint failed/i.test(String((e as Error)?.message ?? e))) throw e;
    }
  }
  // Rows with different properties: row by row (a really bad row throws → rollback).
  const rows = await rawRowsAsync<{ v: string }>(db, `select json(v) as v from temp.${RESTORE_ROWS} where t = ? order by i`, [name]);
  for (const r of rows) rawInsertRow(db, table, JSON.parse(r.v));
}
