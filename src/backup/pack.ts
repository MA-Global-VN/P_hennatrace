/**
 * Inside the envelope: a zip with
 *   manifest.json — app, formats, schema version, creation time, counts, SHA-256 of data.json and of every file
 *   data.json     — every table row (repos/data `dumpJson`, minus this phone's own settings)
 *   files/…       — designs/… and results/… (videos only with "Include videos"), same relative paths
 * Photos / videos are stored without recompression; JSON is deflated. A file without a password has no GCM tag, so
 * data.json carries its own hash too. From A010 pack.ts.
 */
import { sha256 } from '@noble/hashes/sha2.js';
import { bytesToHex } from '@noble/hashes/utils.js';
import { strToU8, zipSync, type Zippable } from 'fflate';

import { assertAppPath } from '@/services/paths';

import journal from '../../drizzle/meta/_journal.json';
import { codec } from './codec';
import { BackupError } from './format';
import { entryBytes, entryText, readZip, writeZip, type ZipEntry, type ZipInput } from './zip';

/** Database schema version = number of migrations this app ships. A file from a newer schema can't be restored. */
export const SCHEMA_VERSION = journal.entries.length;
export const PACK_FORMAT = 1;
export const APP_ID = 'hennatrace';

export interface BackupCounts {
  designs: number;
  results: number;
  favorites: number;
}

export interface Manifest {
  app: typeof APP_ID;
  pack: number;
  schema: number;
  createdAt: string;
  appVersion: string | null;
  /** Videos were left out ("Include videos" off): their results come back without a playable file. */
  includesVideos: boolean;
  counts: BackupCounts & { files: number };
  dataSha256: string;
  files: Record<string, { size: number; sha256: string }>;
}

const STORED = /\.(jpe?g|png|webp|heic|mp4|mov|zip)$/i;

export interface PackInput {
  /** data.json as text or its UTF-8 bytes (`dumpJson`): never parsed in JS. */
  dataJson: string | Uint8Array;
  counts: BackupCounts;
  files: Record<string, Uint8Array>;
  createdAt: string;
  includesVideos: boolean;
  appVersion?: string | null;
}

function manifestOf(input: PackInput, dataSha256: string): Manifest {
  return {
    app: APP_ID,
    pack: PACK_FORMAT,
    schema: SCHEMA_VERSION,
    createdAt: input.createdAt,
    appVersion: input.appVersion ?? null,
    includesVideos: input.includesVideos,
    counts: { ...input.counts, files: Object.keys(input.files).length },
    dataSha256,
    files: {},
  };
}

/** The reference packer (fflate, all JS) — tests make "old app" files with it. The app uses packBackup. */
export function pack(input: PackInput): Uint8Array {
  const data = typeof input.dataJson === 'string' ? strToU8(input.dataJson) : input.dataJson;
  const manifest = manifestOf(input, bytesToHex(sha256(data)));
  const zip: Zippable = { 'data.json': [data, { level: 6 }] };
  for (const [path, bytes] of Object.entries(input.files)) {
    assertAppPath(path);
    manifest.files[path] = { size: bytes.length, sha256: bytesToHex(sha256(bytes)) };
    zip[`files/${path}`] = [bytes, { level: STORED.test(path) ? 0 : 6 }];
  }
  zip['manifest.json'] = [strToU8(JSON.stringify(manifest)), { level: 6 }];
  return zipSync(zip);
}

/** Same entries, names, levels and manifest as `pack`, through the codec (native on the phone). */
export async function packBackup(input: PackInput): Promise<Uint8Array> {
  const c = codec();
  const dataBytes = typeof input.dataJson === 'string' ? strToU8(input.dataJson) : input.dataJson;
  const manifest = manifestOf(input, await c.sha256Hex(dataBytes));
  const entries: ZipInput[] = [{ name: 'data.json', bytes: dataBytes, level: 6 }];
  for (const [path, bytes] of Object.entries(input.files)) {
    assertAppPath(path);
    manifest.files[path] = { size: bytes.length, sha256: await c.sha256Hex(bytes) };
    entries.push({ name: `files/${path}`, bytes, level: STORED.test(path) ? 0 : 6 });
  }
  entries.push({ name: 'manifest.json', text: JSON.stringify(manifest), level: 6 });
  return writeZip(entries, c);
}

export interface Unpacked {
  manifest: Manifest;
  /** data.json as UTF-8 bytes (checked, counted and restored by SQLite: never a JS string). */
  dataJson: Uint8Array;
  files: Record<string, Uint8Array>;
}

/** Unzips and checks the manifest, data.json and every file (size + hash, safe paths) before anything is written. */
export async function unpackBackup(zipBytes: Uint8Array): Promise<Unpacked> {
  const c = codec();
  let entries: Map<string, ZipEntry>;
  try {
    entries = readZip(zipBytes);
  } catch {
    throw new BackupError('corrupt', 'zip');
  }
  const me = entries.get('manifest.json');
  if (!me) throw new BackupError('not_backup', 'missing manifest.json');
  let manifest: Manifest;
  try {
    manifest = JSON.parse(await entryText(me, c)) as Manifest;
  } catch {
    throw new BackupError('corrupt', 'bad manifest.json');
  }
  if (!manifest || manifest.app !== APP_ID) throw new BackupError('not_backup');
  if (!(manifest.pack >= 1) || !(manifest.schema >= 1)) throw new BackupError('corrupt', 'manifest');
  if (manifest.pack > PACK_FORMAT || manifest.schema > SCHEMA_VERSION) throw new BackupError('newer_version');

  const de = entries.get('data.json');
  if (!de) throw new BackupError('corrupt', 'missing data.json');
  let dataJson: Uint8Array;
  try {
    dataJson = await entryBytes(de, c);
  } catch {
    throw new BackupError('corrupt', 'bad data.json');
  }
  if (typeof manifest.dataSha256 !== 'string' || (await c.sha256Hex(dataJson)) !== manifest.dataSha256) throw new BackupError('corrupt', 'data hash');

  const files: Record<string, Uint8Array> = {};
  for (const [path, meta] of Object.entries(manifest.files ?? {})) {
    try {
      assertAppPath(path);
    } catch {
      throw new BackupError('corrupt', 'path');
    }
    const e = entries.get(`files/${path}`);
    let bytes: Uint8Array | null = null;
    try {
      bytes = e ? await entryBytes(e, c) : null;
    } catch {
      bytes = null;
    }
    if (!bytes || bytes.length !== meta.size || (await c.sha256Hex(bytes)) !== meta.sha256) throw new BackupError('corrupt', 'file');
    files[path] = bytes;
  }
  return { manifest, dataJson, files };
}
