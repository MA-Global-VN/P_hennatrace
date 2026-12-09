/**
 * S-14 buttons as one object per environment: `makeBackupActions(env)` — the phone's instance is `backupActions` in
 * ./index.ts, tests pass fakes. "Last backup" changes only when the file surely got saved.
 */
import { updateSettings } from '@/db/repos/settings';

import { buildBackup, inspectBackup, openBackup, recordBackup, restoreBackup, type BackupDeps, type BackupOptions, type MadeBackup, type OnStep, type OpenedBackup } from './service';

/** A folder the user picked (Android SAF / iOS Files) for this one backup. */
export interface PickedFolder {
  write(name: string, bytes: Uint8Array): Promise<void>;
}

export interface BackupEnv extends BackupDeps {
  /** Folder picker; null = cancelled. Its `write` resolves only once the file is completely written. */
  pickFolder: () => Promise<PickedFolder | null>;
  /** System file picker → the file's bytes; null = cancelled. */
  pickFile: () => Promise<Uint8Array | null>;
  /** Writes the made file into the cache for the share sheet; resolves with its uri once fully written. */
  writeCache: (name: string, bytes: Uint8Array) => Promise<string>;
  /** Share sheet; false when the phone has none. */
  share: (uri: string) => Promise<boolean>;
}

/**
 * 'folder' = written and recorded. 'shared' = the share sheet closed, but Android / iOS don't say whether the file was
 * saved or the sheet cancelled (A008 B-68) → nothing recorded: S-14 asks "Did you save the backup?" → `confirmShared`.
 */
export type BackUpResult = { where: 'folder' | 'shared'; made: MadeBackup } | { where: 'cancelled' | 'not_shared' };

export function makeBackupActions(env: BackupEnv) {
  return {
    /** "Back up now" → "Save to a folder". The folder is picked first, then the file is made (progress) and written. */
    async backUpToFolder(opts: BackupOptions, onStep?: OnStep): Promise<BackUpResult> {
      updateSettings(env.db, { backupIncludeVideos: opts.includeVideos });
      const folder = await env.pickFolder();
      if (!folder) return { where: 'cancelled' };
      const made = await buildBackup(env, opts, onStep);
      await folder.write(made.fileName, made.bytes);
      recordBackup(env.db, made);
      env.tablesChanged?.(['settings']);
      return { where: 'folder', made };
    },

    /** "Back up now" → "Share…" (Drive, Files, email). */
    async backUpAndShare(opts: BackupOptions, onStep?: OnStep): Promise<BackUpResult> {
      updateSettings(env.db, { backupIncludeVideos: opts.includeVideos });
      const made = await buildBackup(env, opts, onStep);
      const uri = await env.writeCache(made.fileName, made.bytes);
      if (!(await env.share(uri))) return { where: 'not_shared' };
      return { where: 'shared', made };
    },

    /** The user said the shared file was saved: now it counts as "Last backup". */
    confirmShared(made: Pick<MadeBackup, 'createdAt' | 'bytes'>): void {
      recordBackup(env.db, made);
      env.tablesChanged?.(['settings']);
    },

    /**
     * "Restore from file" step 1: pick it and check its header (throws BackupError not_backup / newer_version /
     * corrupt before asking for a password). null = cancelled.
     */
    async pickRestoreFile(): Promise<{ file: Uint8Array; needsPassword: boolean } | null> {
      const file = await env.pickFile();
      if (!file) return null;
      return { file, ...inspectBackup(file) };
    },

    /** Step 2 (password when needed): decrypted + fully checked, nothing changed yet. */
    open: (file: Uint8Array, password: string | null, onStep?: OnStep): Promise<OpenedBackup> => openBackup(env.db, file, password, onStep),

    /** Step 3, after "Replace everything on this phone?". */
    restore: (opened: OpenedBackup, onStep?: OnStep): Promise<void> => restoreBackup(env, opened, onStep),
  };
}

export type BackupActions = ReturnType<typeof makeBackupActions>;
