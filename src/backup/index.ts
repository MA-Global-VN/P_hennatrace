/**
 * Backup on the phone: the S-14 actions bound to expo modules, plus the S-14 status hook. Jest imports the inner files
 * (format, pack, service, actions) directly. README.md in this folder.
 */
import Constants from 'expo-constants';

import { db, markTablesChanged, suspendLiveUpdates, useLive } from '@/db';
import { getSettings } from '@/db/repos/settings';
import { expoFileStore } from '@/services/native/expoFiles';

import { HennatraceCrypto } from '../../modules/hennatrace-crypto';
import { makeBackupActions } from './actions';
import { installCodec, makeCodec } from './codec';
import { installPbkdf2, makePbkdf2 } from './kdf';
import { lastBackupDay } from './lastBackup';
import { cacheOutput, expoBackupFiles, nativeRng, openInput, pickBackupFile, pickBackupFolder, shareBackupFile } from './native';
import { estimateBackup } from './service';

// PBKDF2, DEFLATE, AES-GCM, SHA-256 in native code when the module is in this build and passes its self-check, else JS.
installPbkdf2(makePbkdf2(HennatraceCrypto));
installCodec(makeCodec(HennatraceCrypto));

export const backupActions = makeBackupActions({
  db,
  files: expoBackupFiles,
  rng: nativeRng,
  appVersion: Constants.expoConfig?.version ?? null,
  pickFolder: pickBackupFolder,
  pickFile: pickBackupFile,
  openInput,
  output: cacheOutput,
  // TODO(merge 3A/3D): dialog title from i18n (settings:s14.backUpNow) once the S-14 screen exists.
  share: (uri) => shareBackupFile(uri, 'Henna Trace backup'),
  tablesChanged: markTablesChanged,
  suspendLive: suspendLiveUpdates,
});

export { BackupError, type BackupErrorCode } from './format';
export { lastBackupDay } from './lastBackup';
export { type BackUpResult, type PickedFile } from './actions';
export { type BackupEstimate, type BackupOptions, type BackupStep, type MadeBackup, type OpenedBackup } from './service';

export interface BackupStatus {
  /** Day for "Last backup: 3 Dec 2026", null = "Never". */
  lastBackupDay: string | null;
  lastBackupBytes: number | null;
  /** S-14 "Include videos" (remembered). */
  includeVideos: boolean;
}

/** S-14 header state. */
export function useBackupStatus(): BackupStatus {
  'use no memo';
  return useLive(
    () => {
      const s = getSettings(db);
      return { lastBackupDay: lastBackupDay(s.lastBackupAt, new Date()), lastBackupBytes: s.lastBackupBytes, includeVideos: s.backupIncludeVideos };
    },
    [],
    ['settings'],
  );
}

/** S-14 "About 152 MB" for the switch's state (reads file sizes: call on focus / when the switch changes, not per frame). */
export function backupEstimate(includeVideos: boolean) {
  return estimateBackup({ list: expoFileStore.list, size: expoFileStore.size }, includeVideos);
}
