/**
 * S-14 Backup & restore (F-19, product.md §3.11): one `.hennabackup` file of the database + imported designs + result
 * photos (+ videos when "Include videos" is on), optional password; restoring one replaces everything after the
 * whole file was checked. Native parts (files, picker, share) come in through `BackupFiles` / native.ts so Jest runs
 * all of it. Never logs data or file contents. From A010 src/backup/service.ts.
 */
import { countDataJson, dumpJson, replaceAllDataJson, TABLE_NAMES, type DataJsonCounts } from '@/db/repos/data';
import { DEVICE_LOCAL_SETTINGS, getSettings, updateSettings } from '@/db/repos/settings';
import type { AppDb } from '@/db/types';
import { localDate, localIso } from '@/domain/dates';
import { BACKUP_ROOTS, isVideoPath, thumbPathFor } from '@/services/paths';

import { BACKUP_KDF, BackupError, newBackupKey, readHeader, sealAsync, unwrap, wrapPlain, KDF_NONE, type Rng } from './format';
import { clampToNow } from './lastBackup';
import { packBackup, unpackBackup, type BackupCounts, type Manifest } from './pack';

/** The app's own files for backup / restore (relative to the document directory). */
export interface BackupFiles {
  /** Every file under `root` (recursive), relative paths; [] when missing. */
  list(root: string): string[];
  size(path: string): number;
  readBytes(path: string): Promise<Uint8Array>;
  /** Creates folders as needed; replaces an existing file. */
  writeBytes(path: string, bytes: Uint8Array): Promise<void>;
  /** Missing is fine. */
  deleteDir(path: string): void;
  /**
   * Moves a folder to `to` (same last name, e.g. `designs` → `restore-old/designs`; replaces `to`; parent created).
   * Missing `from` is fine. Resolves only once the move is complete.
   */
  moveDir(from: string, to: string): Promise<void>;
  freeBytes(): number;
}

export interface BackupDeps {
  db: AppDb;
  files: BackupFiles;
  rng: Rng;
  now?: () => Date;
  appVersion?: string | null;
  /** PBKDF2 cost (tests use a small one; the app the BACKUP_KDF default). */
  kdfIterations?: number;
  /** Tell open screens which tables changed (@/db markTablesChanged): restore's deletes send no change event. */
  tablesChanged?: (tables: readonly string[]) => void;
  /** Hold screen refreshes while a restore runs off the JS thread (@/db suspendLiveUpdates). */
  suspendLive?: () => () => void;
}

export type BackupStep = 'packing' | 'encrypting' | 'reading' | 'checking' | 'restoring';
export type OnStep = (step: BackupStep) => void;

/** Restore writes here first, so a failure never leaves half the old files and half the new. */
export const RESTORE_STAGING = 'restore-staging';
export const BACKUP_EXTENSION = 'hennabackup';
export const BACKUP_MIME = 'application/octet-stream';
/** Room kept free beyond the file itself. */
const SPACE_MARGIN = 20 * 1024 * 1024;

/** "HennaTrace-2026-12-08.hennabackup" (phone's local day). */
export function backupFileName(at: Date): string {
  return `HennaTrace-${localDate(at)}.${BACKUP_EXTENSION}`;
}

export interface BackupOptions {
  /** null / '' = no password (the file opens anywhere; S-14 says a password protects it). */
  password: string | null;
  /** S-14 "Include videos" (default on). */
  includeVideos: boolean;
}

/** The files a backup carries (videos and their thumbnails only with includeVideos). */
export function backupFilePaths(files: Pick<BackupFiles, 'list'>, includeVideos: boolean): string[] {
  const all = BACKUP_ROOTS.flatMap((r) => files.list(r));
  if (includeVideos) return all;
  const skip = new Set<string>();
  for (const p of all) if (isVideoPath(p)) skip.add(p).add(thumbPathFor(p));
  return all.filter((p) => !skip.has(p));
}

export interface BackupEstimate {
  /** Bytes the file will roughly take (photos / videos are stored as is; the database is small next to them). */
  bytes: number;
  /** Of which videos (S-14 can say how much "Include videos" adds). */
  videoBytes: number;
}

/** S-14 "About 152 MB" under the "Include videos" switch. */
export function estimateBackup(files: Pick<BackupFiles, 'list' | 'size'>, includeVideos: boolean): BackupEstimate {
  let bytes = 64 * 1024; // header, manifest, data.json of a typical database
  let videoBytes = 0;
  for (const p of backupFilePaths(files, true)) {
    const n = files.size(p);
    if (isVideoPath(p)) videoBytes += n;
    else bytes += n;
  }
  return { bytes: bytes + (includeVideos ? videoBytes : 0), videoBytes };
}

export interface MadeBackup {
  bytes: Uint8Array;
  fileName: string;
  createdAt: string;
  encrypted: boolean;
  counts: BackupCounts & { files: number };
}

/** Builds the file in memory. Throws BackupError('no_space') when the phone can't hold it. */
export async function buildBackup(deps: BackupDeps, opts: BackupOptions, onStep?: OnStep): Promise<MadeBackup> {
  const at = deps.now?.() ?? new Date();
  const est = estimateBackup(deps.files, opts.includeVideos);
  // The finished file is written once (cache for the share sheet, or the picked folder): it must fit.
  if (deps.files.freeBytes() < est.bytes + SPACE_MARGIN) throw new BackupError('no_space');
  onStep?.('packing');
  const { json, counts: rows } = await dumpJson(deps.db, { skipSettings: DEVICE_LOCAL_SETTINGS, skipVideoResults: !opts.includeVideos }, 'bytes');
  const counts: BackupCounts = { designs: rows.user_designs, results: rows.results, favorites: rows.favorites };
  const files: Record<string, Uint8Array> = {};
  for (const p of backupFilePaths(deps.files, opts.includeVideos)) files[p] = await deps.files.readBytes(p);
  const createdAt = localIso(at);
  const zip = await packBackup({ dataJson: json, counts, files, createdAt, includesVideos: opts.includeVideos, appVersion: deps.appVersion });
  let bytes: Uint8Array;
  if (opts.password) {
    onStep?.('encrypting');
    bytes = await sealAsync(zip, await newBackupKey(opts.password, deps.rng, deps.kdfIterations ?? BACKUP_KDF.iterations), deps.rng);
  } else bytes = wrapPlain(zip);
  return { bytes, fileName: backupFileName(at), createdAt, encrypted: !!opts.password, counts: { ...counts, files: Object.keys(files).length } };
}

/** After the file surely got saved: S-14 "Last backup: 8 Dec 2026". */
export function recordBackup(db: AppDb, made: Pick<MadeBackup, 'createdAt' | 'bytes'>): void {
  updateSettings(db, { lastBackupAt: made.createdAt, lastBackupBytes: made.bytes.length });
}

// ---------------------------------------------------------------------------
// Restore
// ---------------------------------------------------------------------------

/** Step 1 (right after picking): is it a backup, can this app open it, does it need a password? Nothing changes. */
export function inspectBackup(file: Uint8Array): { needsPassword: boolean } {
  return { needsPassword: readHeader(file).kdf !== KDF_NONE };
}

export interface OpenedBackup {
  manifest: Manifest;
  /** data.json as UTF-8 bytes (SQLite checks, counts and restores it). */
  data: Uint8Array;
  files: Record<string, Uint8Array>;
  /** For "Replace everything on this phone?": "Backup from 3 Dec 2026 · 12 results · 2 designs". */
  counts: DataJsonCounts;
  createdAt: string;
  bytes: number;
}

/**
 * Step 2: decrypt (when it has a password) and check the whole file — nothing on the phone changes. BackupError
 * codes: not_backup · newer_version · password_needed · wrong_password · corrupt.
 */
export async function openBackup(db: AppDb, file: Uint8Array, password: string | null, onStep?: OnStep): Promise<OpenedBackup> {
  onStep?.('checking');
  const zip = await unwrap(file, password);
  const { manifest, dataJson, files } = await unpackBackup(zip);
  const counts = await countDataJson(db, dataJson);
  if (!counts) throw new BackupError('corrupt', 'dump');
  return { manifest, data: dataJson, files, counts, createdAt: manifest.createdAt, bytes: file.length };
}

/** The phone's current folders wait here during a restore, so a failure can put them back. */
export const RESTORE_OLD = 'restore-old';

/**
 * Step 3, "Replace". Order (every write / move awaited — expo-file-system's are Promises):
 *  1. space check, then every file of the backup written to a staging folder (fails → staging removed, nothing changed);
 *  2. the phone's folders moved aside, the staged ones moved in (a failed move → the old folders go back);
 *  3. all rows in one transaction (a bad row rolls back → the old folders go back too);
 *  4. only then the old folders are deleted.
 * So any failure leaves the phone's rows and files as they were. This phone's own settings (onboarding, tips seen,
 * last backup) are kept; "Last backup" becomes the file's date when that is newer.
 */
export async function restoreBackup(deps: BackupDeps, opened: OpenedBackup, onStep?: OnStep): Promise<void> {
  const { db, files } = deps;
  onStep?.('restoring');
  const need = Object.values(opened.files).reduce((n, b) => n + b.length, 0);
  if (files.freeBytes() < need + SPACE_MARGIN) throw new BackupError('no_space');
  files.deleteDir(RESTORE_STAGING);
  files.deleteDir(RESTORE_OLD);
  try {
    for (const [path, bytes] of Object.entries(opened.files)) await files.writeBytes(`${RESTORE_STAGING}/${path}`, bytes);
  } catch (e) {
    files.deleteDir(RESTORE_STAGING);
    throw e;
  }

  // What has happened to each folder so far, to undo exactly that (a failed move-aside must not delete the folder).
  const aside: string[] = [];
  const movedIn = new Set<string>();
  const putBack = async () => {
    for (const root of [...aside].reverse()) {
      if (movedIn.has(root)) files.deleteDir(root);
      await files.moveDir(`${RESTORE_OLD}/${root}`, root);
    }
    files.deleteDir(RESTORE_STAGING);
    files.deleteDir(RESTORE_OLD);
  };
  const resume = deps.suspendLive?.();
  try {
    try {
      for (const root of BACKUP_ROOTS) {
        await files.moveDir(root, `${RESTORE_OLD}/${root}`);
        aside.push(root);
        await files.moveDir(`${RESTORE_STAGING}/${root}`, root);
        movedIn.add(root);
      }
    } catch (e) {
      await putBack();
      throw e;
    }

    const phone = getSettings(db) as unknown as Record<string, unknown>;
    const keep = DEVICE_LOCAL_SETTINGS.map((key) => ({ key, value: JSON.stringify(phone[key]) }));
    const local = new Set<string>(DEVICE_LOCAL_SETTINGS);
    const settingsOf = (fromFile: { key: string; value: string }[]) => [...fromFile.filter((r) => typeof r.key === 'string' && typeof r.value === 'string' && !local.has(r.key)), ...keep];
    try {
      await replaceAllDataJson(db, opened.data, settingsOf);
    } catch (e) {
      await putBack();
      throw new BackupError('corrupt', `rows: ${(e as Error)?.message ?? e}`);
    }
    files.deleteDir(RESTORE_OLD);
    files.deleteDir(RESTORE_STAGING);

    const last = getSettings(db).lastBackupAt;
    const fileAt = clampToNow(opened.createdAt, deps.now?.() ?? new Date());
    if (fileAt && (!last || new Date(last).getTime() < new Date(fileAt).getTime())) {
      updateSettings(db, { lastBackupAt: fileAt, lastBackupBytes: opened.bytes });
    }
  } finally {
    resume?.();
    deps.tablesChanged?.(TABLE_NAMES);
  }
}
