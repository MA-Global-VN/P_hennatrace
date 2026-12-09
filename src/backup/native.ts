/**
 * Phone side of backup (Jest never loads this file; tests pass fakes): expo-file-system (document dir + picked folder),
 * expo-document-picker, expo-sharing (src/share), expo-crypto. From A010 src/backup/native.ts, one-off folder writes
 * only (no automatic backup in 1.0, so no stored folder permission / iOS bookmark).
 */
import * as DocumentPicker from 'expo-document-picker';
import { getRandomBytes } from 'expo-crypto';
import { Directory, File, Paths } from 'expo-file-system';

import { shareFile } from '../share/native';
import type { PickedFolder } from './actions';
import { BackupError, type Rng } from './format';
import { BACKUP_MIME, type BackupFiles } from './service';

/** Hermes has no crypto.getRandomValues; expo-crypto uses the OS generator. */
export const nativeRng: Rng = (n) => getRandomBytes(n);

const docFile = (path: string) => new File(Paths.document, path);
const docDir = (path: string) => new Directory(Paths.document, path);

function ensureParent(path: string) {
  const parts = path.split('/');
  parts.pop();
  if (parts.length) new Directory(Paths.document, ...parts).create({ idempotent: true, intermediates: true });
}

function walk(dir: Directory, prefix: string, out: string[]) {
  for (const item of dir.list()) {
    if (item instanceof Directory) walk(item, `${prefix}/${item.name}`, out);
    else out.push(`${prefix}/${item.name}`);
  }
}

export const expoBackupFiles: BackupFiles = {
  list(root) {
    const d = docDir(root);
    if (!d.exists) return [];
    const out: string[] = [];
    walk(d, root, out);
    return out;
  },
  size(path) {
    const f = docFile(path);
    return f.exists ? (f.size ?? 0) : 0;
  },
  async readBytes(path) {
    return docFile(path).bytes();
  },
  async writeBytes(path, bytes) {
    if (Paths.availableDiskSpace < bytes.length + 5_000_000) throw new BackupError('no_space');
    ensureParent(path);
    const f = docFile(path);
    if (f.exists) f.delete();
    f.create();
    // write() is a Promise in expo-file-system 58: resolved = every byte is on disk.
    await f.write(bytes);
  },
  deleteDir(path) {
    const d = docDir(path);
    if (d.exists) d.delete();
  },
  async moveDir(from, to) {
    const src = docDir(from);
    if (!src.exists) return;
    const parts = to.split('/');
    const name = parts.pop();
    if (name !== from.split('/').pop()) throw new Error('moveDir keeps the folder name');
    const dest = docDir(to);
    if (dest.exists) dest.delete();
    const parent = parts.length ? new Directory(Paths.document, ...parts) : new Directory(Paths.document);
    if (parts.length) parent.create({ idempotent: true, intermediates: true });
    // move() into the parent keeps the folder's own name; a Promise in expo-file-system 58 (resolved = moved).
    await src.move(parent);
  },
  freeBytes: () => Paths.availableDiskSpace,
};

/** Writes the made backup into the cache (for the share sheet); returns its uri. Older exported files are removed. */
export async function writeCacheFile(name: string, bytes: Uint8Array): Promise<string> {
  const dir = new Directory(Paths.cache, 'backup');
  try {
    if (dir.exists) dir.delete();
  } catch {
    // The OS cleans the cache anyway.
  }
  dir.create({ intermediates: true, idempotent: true });
  const f = new File(dir, name);
  f.create();
  await f.write(bytes);
  return f.uri;
}

/** Share sheet. true = shown and closed — NOT that the file was saved (A008 B-68). */
export function shareBackupFile(uri: string, dialogTitle: string): Promise<boolean> {
  return shareFile(uri, { mimeType: BACKUP_MIME, dialogTitle });
}

/** "Restore from file": system file picker → the file's bytes, or null when cancelled. */
export async function pickBackupFile(): Promise<Uint8Array | null> {
  const r = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true, multiple: false });
  if (r.canceled || !r.assets?.length) return null;
  const f = new File(r.assets[0]!.uri);
  try {
    return await f.bytes();
  } finally {
    try {
      f.delete();
    } catch {
      // Cache copy.
    }
  }
}

/**
 * Folder picker for one backup (Android SAF tree / iOS Files). The file is written right away, while the picked
 * folder's permission is fresh. Replace, not overwrite: some providers keep the old tail of a longer file.
 */
export async function pickBackupFolder(): Promise<PickedFolder | null> {
  let dir: Directory | null;
  try {
    dir = await Directory.pickDirectoryAsync();
  } catch {
    return null; // cancelled
  }
  if (!dir) return null;
  const picked = dir;
  return {
    async write(name, bytes) {
      for (const item of picked.list()) if (item instanceof File && item.name === name) item.delete();
      const f = picked.createFile(name, BACKUP_MIME);
      await f.write(bytes);
    },
  };
}
