/** @jest-environment node */
/**
 * Regression (2026-12-09, found by lane 2D): expo-file-system 58's File.write / move / copy and Directory.move are
 * Promises. Called without await they return before the bytes are on disk (2D: 7 of 3,600 frames "do not exist").
 * The fakes here complete writes / moves only after a real timer, and can reject at any call (the app killed
 * half-way): every service must resolve only once its files are in place, and a failure must leave the old data.
 */
import { dumpAll } from '@/db/repos/data';
import { getUserDesign, listUserDesigns } from '@/db/repos/designs';
import { getResult, listResults } from '@/db/repos/results';
import { getSettings, updateSettings } from '@/db/repos/settings';
import { saveImportedDesign, renameDesign } from '@/services/designs';
import { saveResult } from '@/services/results';
import { makeTestDeps, sleep, type TestDeps } from '@/services/testing/fakes';
import { loadTestSample } from '@/sample/testing';
import { SAMPLE_NOW } from '@/sample/sampleData';

import { makeBackupActions, type PickedFolder } from '../actions';
import { buildBackup, openBackup, restoreBackup, type OpenedBackup } from '../service';
import { backupFilesOf, testRng } from '../testing/fakes';

const draft = { person: '', occasion: null, drawnOn: null, date: '2026-12-08', note: '' } as const;

describe('services: resolve only after the file is in place; a failed move writes no row', () => {
  it('saveResult (photo + thumb, video + thumb) with slow moves', async () => {
    const deps = makeTestDeps();
    deps.files.delayMs = 25;
    const pending = saveResult(deps, { ...draft, kind: 'video', fileUri: deps.files.temp('v.mp4'), thumbUri: deps.files.temp('v.jpg'), durationMs: 1000, designRef: null });
    expect(listResults(deps.db)).toHaveLength(0); // no row while the files are still moving
    const r = await pending;
    if (!r.ok) throw new Error('save');
    const row = getResult(deps.db, r.id)!;
    expect(deps.files.exists(row.filePath)).toBe(true);
    expect(deps.files.exists(row.thumbPath!)).toBe(true);
  });

  it('saveResult: the move of the photo is killed → rejects, no row, no file', async () => {
    const deps = makeTestDeps();
    deps.files.failImports = 1;
    await expect(saveResult(deps, { ...draft, kind: 'photo', fileUri: deps.files.temp('a.jpg'), designRef: null })).rejects.toThrow('killed');
    expect(listResults(deps.db)).toHaveLength(0);
    expect(deps.files.files.size).toBe(0);
  });

  it('saveResult: the thumb move fails after the video landed → the video is removed again, no row', async () => {
    const deps = makeTestDeps();
    await expect(saveResult(deps, { ...draft, kind: 'video', fileUri: deps.files.temp('v.mp4'), thumbUri: 'file:///cache/gone.jpg', durationMs: 1, designRef: null })).rejects.toThrow();
    expect(listResults(deps.db)).toHaveLength(0);
    expect(deps.files.files.size).toBe(0);
  });

  it('saveImportedDesign: slow move awaited; killed move → no row, no file; rename touches no file', async () => {
    const deps = makeTestDeps();
    deps.files.delayMs = 25;
    const pending = saveImportedDesign(deps, { imageUri: deps.files.temp('d.png'), width: 10, height: 10, mode: 'lines', detail: 5, inverted: false, name: 'A' });
    expect(listUserDesigns(deps.db)).toHaveLength(0);
    const ok = await pending;
    if (!ok.ok) throw new Error('save');
    expect(deps.files.exists(getUserDesign(deps.db, ok.id)!.filePath)).toBe(true);

    deps.files.failImports = 1;
    await expect(saveImportedDesign(deps, { imageUri: deps.files.temp('e.png'), width: 10, height: 10, mode: 'lines', detail: 5, inverted: false, name: 'B' })).rejects.toThrow();
    expect(listUserDesigns(deps.db)).toHaveLength(1);
    expect([...deps.files.files.keys()]).toHaveLength(1);

    const before = new Map(deps.files.files);
    expect(renameDesign(deps, ok.id, 'Renamed')).toMatchObject({ ok: true, name: 'Renamed' });
    expect(deps.files.files).toEqual(before);
  });
});

async function phone(): Promise<TestDeps> {
  const deps = makeTestDeps({ now: SAMPLE_NOW });
  await loadTestSample(deps);
  updateSettings(deps.db, { lastBackupAt: '2026-12-01T09:00:00.000Z' });
  return deps;
}

describe('backup: the file is written before it counts', () => {
  it('to a folder: "Last backup" only after the slow write finished; a failed write records nothing', async () => {
    const deps = await phone();
    const written: string[] = [];
    const slowFolder: PickedFolder = {
      async write(name) {
        await sleep(30);
        written.push(name);
      },
    };
    const env = { db: deps.db, files: backupFilesOf(deps.files), rng: testRng, now: () => deps.clock.now(), kdfIterations: 1000 };
    const actions = makeBackupActions({ ...env, pickFolder: async () => slowFolder, pickFile: async () => null, writeCache: async () => '', share: async () => true });
    const r = await actions.backUpToFolder({ password: null, includeVideos: true });
    expect(written).toEqual(['HennaTrace-2026-12-08.hennabackup']);
    expect(r.where === 'folder' && getSettings(deps.db).lastBackupAt).toBe(r.where === 'folder' ? r.made.createdAt : '');

    updateSettings(deps.db, { lastBackupAt: '2026-12-01T09:00:00.000Z' });
    const broken = makeBackupActions({
      ...env,
      pickFolder: async () => ({ write: async () => (await sleep(5), Promise.reject(new Error('provider gone'))) }),
      pickFile: async () => null,
      writeCache: async () => '',
      share: async () => true,
    });
    await expect(broken.backUpToFolder({ password: null, includeVideos: true })).rejects.toThrow('provider gone');
    expect(getSettings(deps.db).lastBackupAt).toBe('2026-12-01T09:00:00.000Z');
  });

  it('share: the share sheet opens only after the cache file is fully written', async () => {
    const deps = await phone();
    let cached = false;
    let sharedWhenCached: boolean | null = null;
    const actions = makeBackupActions({
      db: deps.db,
      files: backupFilesOf(deps.files),
      rng: testRng,
      now: () => deps.clock.now(),
      pickFolder: async () => null,
      pickFile: async () => null,
      writeCache: async (name) => (await sleep(30), (cached = true), `file:///cache/${name}`),
      share: async () => ((sharedWhenCached = cached), true),
    });
    expect((await actions.backUpAndShare({ password: null, includeVideos: true })).where).toBe('shared');
    expect(sharedWhenCached).toBe(true);
  });
});

describe('restore killed at ANY write or move → the phone keeps its rows and files', () => {
  it('every call number in turn', async () => {
    const src = await phone();
    const made = await buildBackup({ db: src.db, files: backupFilesOf(src.files), rng: testRng, now: () => src.clock.now() }, { password: null, includeVideos: true });

    // A phone with different data of its own.
    const mkTarget = async () => {
      const deps = makeTestDeps({ now: '2026-12-09T10:00:00' });
      const r = await saveResult(deps, { ...draft, kind: 'photo', fileUri: deps.files.temp('mine.jpg'), designRef: null, person: 'Mine' });
      if (!r.ok) throw new Error('save');
      await saveImportedDesign(deps, { imageUri: deps.files.temp('mine.png'), width: 1, height: 1, mode: 'lines', detail: 5, inverted: false, name: 'Mine' });
      return deps;
    };

    // How many writes / moves a full restore makes.
    const probe = await mkTarget();
    const probeFiles = backupFilesOf(probe.files);
    const opened: OpenedBackup = await openBackup(probe.db, made.bytes, null);
    await restoreBackup({ db: probe.db, files: probeFiles, rng: testRng }, opened);
    const total = probeFiles.calls;
    expect(total).toBeGreaterThan(made.counts.files); // every staged file + the folder moves
    expect(listResults(probe.db)).toHaveLength(6);

    for (let n = 1; n <= total; n++) {
      const t = await mkTarget();
      const rows = dumpAll(t.db);
      const files = new Map(t.files.files);
      const io = backupFilesOf(t.files);
      io.failAtCall = n;
      await expect(restoreBackup({ db: t.db, files: io, rng: testRng }, await openBackup(t.db, made.bytes, null))).rejects.toThrow('killed');
      expect(dumpAll(t.db)).toEqual(rows);
      expect(t.files.files).toEqual(files);
    }
  });
});
