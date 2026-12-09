/** @jest-environment node */
/**
 * S-14 + S-19 through the services, as the screens call them: Back up now (folder, password) → Delete all data →
 * Restore from file (wrong password first) → everything back. Errors map to the S-14 toast texts.
 */
import { makeBackupActions } from '@/backup/actions';
import { BackupError } from '@/backup/format';
import { backupFilesOf, makeFakeFolder, memOutputs, testRng } from '@/backup/testing/fakes';
import { dumpAll } from '@/db/repos/data';
import { getSettings } from '@/db/repos/settings';
import { completeOnboarding, needsOnboarding } from '@/services/appSettings';
import { deleteAllData, deleteConfirmed } from '@/services/housekeeping';
import { makeTestDeps } from '@/services/testing/fakes';
import { SAMPLE_NOW } from '@/sample/sampleData';
import { loadTestSample } from '@/sample/testing';

import { aboutText, backupErrorText, isWrongPassword, STEP_PROGRESS, stepText } from '../backupText';

const PHONE_ONLY = ['onboarded', 'seenTips', 'lastBackupAt', 'lastBackupBytes', 'sampleLoaded'];
const appRows = (db: Parameters<typeof dumpAll>[0]) => {
  const d = dumpAll(db);
  return { ...d, settings: d.settings.filter((s) => !PHONE_ONLY.includes(s.key)) };
};

describe('S-14 → S-19 → S-14 on one phone', () => {
  it('backs up to a folder, deletes everything, restores it all', async () => {
    const deps = makeTestDeps({ now: SAMPLE_NOW });
    await loadTestSample(deps);
    completeOnboarding(deps);
    const filesBefore = new Map([...deps.files.files].filter(([p]) => /^(designs|results)\//.test(p)));
    expect(filesBefore.size).toBeGreaterThan(0);

    const folder = makeFakeFolder();
    let picked: Uint8Array | null = null;
    const inputs = memOutputs();
    const steps: string[] = [];
    const actions = makeBackupActions({
      db: deps.db,
      files: backupFilesOf(deps.files),
      rng: testRng,
      now: () => deps.clock.now(),
      kdfIterations: 1000,
      pickFolder: async () => folder,
      pickFile: async () => (picked ? (inputs.store.set('file:///picked', picked), { uri: 'file:///picked', size: picked.length }) : null),
      openInput: inputs.openInput,
      output: inputs.output,
      share: async () => true,
    });

    const out = await actions.backUpToFolder({ includeVideos: true, password: 'henna' }, (s) => steps.push(s));
    expect(out.where).toBe('folder');
    // Taken after the backup: "Back up now" remembers the Include videos switch first.
    const before = appRows(deps.db);
    expect(steps).toEqual(['packing', 'encrypting']);
    expect([...folder.files.keys()]).toEqual(['HennaTrace-2026-12-08.hennabackup']);
    expect(getSettings(deps.db).lastBackupAt).not.toBeNull();

    // S-19: only "DELETE" enables the button.
    expect(deleteConfirmed('delete')).toBe(false);
    expect(deleteConfirmed(' DELETE ')).toBe(true);
    deleteAllData(deps);
    expect(dumpAll(deps.db).results).toEqual([]);
    expect([...deps.files.files.keys()].filter((p) => /^(designs|results)\//.test(p))).toEqual([]);
    expect(needsOnboarding(deps)).toBe(true);

    // S-14 Restore: cancelled picker, then the file.
    expect(await actions.pickRestoreFile()).toBeNull();
    picked = folder.files.get('HennaTrace-2026-12-08.hennabackup')!;
    const p = await actions.pickRestoreFile();
    expect(p?.needsPassword).toBe(true);
    const wrong = await actions.open(p!, 'nope').catch((e: unknown) => e);
    expect(wrong).toBeInstanceOf(BackupError);
    expect(isWrongPassword(wrong)).toBe(true);
    expect(backupErrorText(wrong, 'restore')).toBe('Wrong password');

    const opened = await actions.open(p!, 'henna');
    expect(opened.counts).toEqual({ designs: 1, results: 6, favorites: 3 });
    await actions.restore(opened);
    expect(appRows(deps.db)).toEqual(before);
    for (const [path, b] of filesBefore) expect(deps.files.files.get(path)).toEqual(b);
  });

  it('a file that is not a backup changes nothing and says so', async () => {
    const deps = makeTestDeps({ now: SAMPLE_NOW });
    await loadTestSample(deps);
    const before = appRows(deps.db);
    const notBackup = memOutputs();
    const actions = makeBackupActions({
      db: deps.db,
      files: backupFilesOf(deps.files),
      rng: testRng,
      pickFolder: async () => null,
      pickFile: async () => (notBackup.store.set('file:///x.txt', new TextEncoder().encode('just a text file, not a backup at all……………………………………………………………')), { uri: 'file:///x.txt', size: 1 }),
      openInput: notBackup.openInput,
      output: notBackup.output,
      share: async () => false,
    });
    const e = await actions.pickRestoreFile().catch((x: unknown) => x);
    expect(backupErrorText(e, 'restore')).toBe('This file isn’t a Henna Trace backup');
    expect(appRows(deps.db)).toEqual(before);
    expect(await actions.backUpToFolder({ includeVideos: false, password: null })).toEqual({ where: 'cancelled' });
    expect(await actions.backUpAndShare({ includeVideos: false, password: null })).toEqual({ where: 'not_shared' });
  });
});

describe('S-14 texts', () => {
  it('maps every error code, and unknown errors to "nothing was changed"', () => {
    expect(backupErrorText(new BackupError('no_space'), 'backup')).toBe('Not enough storage to create the backup');
    expect(backupErrorText(new BackupError('no_space'), 'restore')).toBe('Not enough storage to restore this backup');
    expect(backupErrorText(new BackupError('newer_version'), 'restore')).toBe('This backup is from a newer version — update the app first');
    expect(backupErrorText(new BackupError('corrupt'), 'restore')).toMatch(/damaged/);
    expect(backupErrorText(new Error('boom'), 'backup')).toBe('Something went wrong — nothing was changed');
    expect(backupErrorText(null, 'backup')).toBe('Something went wrong — nothing was changed');
  });
  it('steps and size', () => {
    expect(stepText('packing')).toBe('Backing up…');
    expect(Object.values(STEP_PROGRESS).every((v) => v > 0 && v < 1)).toBe(true);
    expect(aboutText(152_000_000)).toBe('About 152 MB');
  });
});
