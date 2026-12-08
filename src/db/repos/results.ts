/** My henna results and remembered overlays (`trace_state`). Raw SQL. */
import type { ResultOccasion } from '@/domain/types';

import { mapperOf, rawAll, rawGet, rawInsert, rawRows, rawRun, rawUpdate, rawValue } from '../raw';
import { results, traceState } from '../schema';
import type { AppDb, ResultRow, TraceStateRow } from '../types';

const mapResult = mapperOf(results);
const mapTrace = mapperOf(traceState);

export interface ResultQuery {
  occasion?: ResultOccasion | null;
  /** "For" (case-insensitive, trimmed). */
  person?: string | null;
}

/** Newest first (day, then saved time). */
export function listResults(db: AppDb, q: ResultQuery = {}): ResultRow[] {
  const where: string[] = [];
  const params: unknown[] = [];
  if (q.occasion) {
    where.push('"occasion" = ?');
    params.push(q.occasion);
  }
  if (q.person?.trim()) {
    where.push('lower(trim("person")) = lower(?)');
    params.push(q.person.trim());
  }
  return rawAll(
    db,
    `select * from "results"${where.length ? ` where ${where.join(' and ')}` : ''} order by "date" desc, "created_at" desc, "id" desc`,
    params,
    mapResult,
  );
}

export const countResults = (db: AppDb) => Number(rawValue(db, 'select count(*) from "results"') ?? 0);

/** S-04 / S-04b "Your results (2)". */
export function listResultsForDesign(db: AppDb, designRef: string): ResultRow[] {
  return rawAll(db, 'select * from "results" where "design_ref" = ? order by "date" desc, "created_at" desc, "id" desc', [designRef], mapResult);
}

export function getResult(db: AppDb, id: number): ResultRow | null {
  return rawGet(db, 'select * from "results" where "id" = ?', [id], mapResult);
}

/** "For" values used, most recently used first (one per spelling; suggestions dedupe case-insensitively). */
export function usedPersons(db: AppDb): string[] {
  return rawRows<{ p: string }>(
    db,
    `select trim("person") as "p" from "results" where trim("person") <> '' group by trim("person") order by max("updated_at") desc, max("id") desc`,
  ).map((r) => r.p);
}

export function insertResult(db: AppDb, row: Omit<ResultRow, 'id'>): number {
  return rawInsert(db, results, row);
}

export function updateResultRow(db: AppDb, id: number, patch: Partial<Omit<ResultRow, 'id'>>): void {
  rawUpdate(db, results, id, patch);
}

export function deleteResultRow(db: AppDb, id: number): void {
  rawRun(db, 'delete from "results" where "id" = ?', [id]);
}

/** Every file path the results use (orphan clean-up, storage). */
export function resultFilePaths(db: AppDb): string[] {
  return rawRows<{ p: string }>(db, `select "file_path" as "p" from "results" union select "thumb_path" from "results" where "thumb_path" is not null`).map((r) => r.p);
}

// ---------------------------------------------------------------- trace_state

export function getTraceState(db: AppDb, designRef: string, mode: TraceStateRow['mode']): TraceStateRow | null {
  return rawGet(db, 'select * from "trace_state" where "design_ref" = ? and "mode" = ?', [designRef, mode], mapTrace);
}

export function upsertTraceState(db: AppDb, row: TraceStateRow): void {
  rawRun(
    db,
    `insert into "trace_state" ("design_ref", "mode", "x", "y", "scale", "rotation", "flip_h", "opacity", "line_color", "step_index", "show_all", "show_grid", "stroke_width", "updated_at")
     values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     on conflict ("design_ref", "mode") do update set "x" = excluded."x", "y" = excluded."y", "scale" = excluded."scale",
       "rotation" = excluded."rotation", "flip_h" = excluded."flip_h", "opacity" = excluded."opacity", "line_color" = excluded."line_color",
       "step_index" = excluded."step_index", "show_all" = excluded."show_all", "show_grid" = excluded."show_grid",
       "stroke_width" = excluded."stroke_width", "updated_at" = excluded."updated_at"`,
    [
      row.designRef,
      row.mode,
      row.x,
      row.y,
      row.scale,
      row.rotation,
      row.flipH ? 1 : 0,
      row.opacity,
      row.lineColor,
      row.stepIndex,
      row.showAll ? 1 : 0,
      row.showGrid ? 1 : 0,
      row.strokeWidth,
      row.updatedAt,
    ],
  );
}
