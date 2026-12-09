/** @jest-environment node */
import { sha256 } from '@noble/hashes/sha2.js';
import { strToU8, zipSync } from 'fflate';

import { dumpAll } from '@/db/repos/data';
import { listResults } from '@/db/repos/results';
import { getSettings, updateSettings } from '@/db/repos/settings';
import { makeTestDb } from '@/db/testing/testDb';
import { completeOnboarding, markTipSeen } from '@/services/appSettings';
import { makeTestDeps, type TestDeps } from '@/services/testing/fakes';
import { loadTestSample } from '@/sample/testing';
import { SAMPLE_NOW } from '@/sample/sampleData';

import { makeBackupActions } from '../actions';
import { installCodec, makeCodec, resetCodec } from '../codec';
import { BackupError, FORMAT_VERSION, HEADER_LENGTH, MAGIC, readHeader, wrapPlain } from '../format';
import { clampToNow, lastBackupDay } from '../lastBackup';
import { APP_ID, SCHEMA_VERSION, pack } from '../pack';
import { backupFileName, buildBackup, estimateBackup, inspectBackup, openBackup, restoreBackup, type BackupDeps } from '../service';
import { backupFilesOf, bytes, makeFakeFolder, testRng } from '../testing/fakes';
import { nodeNativeCodec } from '../testing/nodeCodec';

const KDF = 1000; // small PBKDF2 cost in tests (the app uses BACKUP_KDF)

async function phoneWithSample(): Promise<{ deps: TestDeps; backup: BackupDeps }> {
  const deps = makeTestDeps({ now: SAMPLE_NOW });
  await loadTestSample(deps);
  completeOnboarding(deps);
  markTipSeen(deps, 'trace.pin');
  updateSettings(deps.db, { drawingHand: 'left', lastBackupAt: '2026-12-01T09:00:00.000+07:00' });
  return { deps, backup: { db: deps.db, files: backupFilesOf(deps.files), rng: testRng, now: () => deps.clock.now(), kdfIterations: KDF, appVersion: '1.0.0' } };
}

function emptyPhone(now = '2026-12-10T08:00:00'): { deps: TestDeps; backup: BackupDeps & { tables: string[][] } } {
  const deps = makeTestDeps({ now });
  const tables: string[][] = [];
  return {
    deps,
    backup: { db: deps.db, files: backupFilesOf(deps.files), rng: testRng, now: () => deps.clock.now(), kdfIterations: KDF, tablesChanged: (t) => tables.push([...t]), tables },
  };
}

const appRows = (db: TestDeps['db']) => {
  const d = dumpAll(db);
  return { ...d, settings: d.settings.filter((s) => !['onboarded', 'seenTips', 'lastBackupAt', 'lastBackupBytes', 'sampleLoaded'].includes(s.key)) };
};
const appFiles = (deps: TestDeps) => new Map([...deps.files.files].filter(([p]) => p.startsWith('designs/') || p.startsWith('results/')));

afterEach(() => resetCodec());

describe('§3.11 back up → restore on another phone', () => {
  it.each([
    ['no password', null],
    ['with a password', 'mehndi night 2026'],
  ])('%s: every row and every file come back; nothing of the other phone is left', async (_, password) => {
    const src = await phoneWithSample();
    const made = await buildBackup(src.backup, { password, includeVideos: true });
    expect(made.fileName).toBe('HennaTrace-2026-12-08.hennabackup');
    expect(made.encrypted).toBe(!!password);
    expect(made.counts).toEqual({ designs: 1, results: 6, favorites: 3, files: 13 });
    expect(inspectBackup(made.bytes)).toEqual({ needsPassword: !!password });

    const dst = emptyPhone();
    dst.deps.files.files.set('results/r-old.jpg', bytes('old phone photo'));
    updateSettings(dst.deps.db, { onboarded: true, drawingHand: 'right' });
    const opened = await openBackup(dst.deps.db, made.bytes, password);
    expect(opened.counts).toEqual({ designs: 1, results: 6, favorites: 3 });
    await restoreBackup(dst.backup, opened);

    expect(appRows(dst.deps.db)).toEqual(appRows(src.deps.db));
    expect(appFiles(dst.deps)).toEqual(appFiles(src.deps));
    expect(dst.deps.files.exists('restore-staging/results/r-old.jpg')).toBe(false);
    expect(getSettings(dst.deps.db).drawingHand).toBe('left'); // user settings travel
    expect(dst.backup.tables.at(-1)).toEqual(expect.arrayContaining(['results', 'settings', 'favorites', 'user_designs', 'trace_state']));
  });

  it("this phone's own settings stay (onboarding, tips, last backup); the file's newer date becomes Last backup", async () => {
    const src = await phoneWithSample();
    const made = await buildBackup(src.backup, { password: null, includeVideos: true });
    const dst = emptyPhone();
    updateSettings(dst.deps.db, { onboarded: true, seenTips: ['trace.lock'], lastBackupAt: '2026-11-01T10:00:00.000Z' });
    await restoreBackup(dst.backup, await openBackup(dst.deps.db, made.bytes, null));
    const s = getSettings(dst.deps.db);
    expect(s.onboarded).toBe(true);
    expect(s.seenTips).toEqual(['trace.lock']);
    expect(s.sampleLoaded).toBe(false);
    expect(s.lastBackupAt).toBe(made.createdAt);
    expect(s.lastBackupBytes).toBe(made.bytes.length);
  });

  it('"Include videos" off: videos, their thumbnails and their results are left out; file is smaller', async () => {
    const src = await phoneWithSample();
    const est = estimateBackup(src.backup.files, false);
    const withVideos = estimateBackup(src.backup.files, true);
    expect(withVideos.bytes - est.bytes).toBe(withVideos.videoBytes);
    expect(withVideos.videoBytes).toBe(2048);

    const all = await buildBackup(src.backup, { password: null, includeVideos: true });
    const small = await buildBackup(src.backup, { password: null, includeVideos: false });
    expect(small.bytes.length).toBeLessThan(all.bytes.length);
    expect(small.counts).toMatchObject({ results: 5, files: 11 });
    const dst = emptyPhone();
    await restoreBackup(dst.backup, await openBackup(dst.deps.db, small.bytes, null));
    expect(listResults(dst.deps.db).every((r) => r.kind === 'photo')).toBe(true);
    expect([...dst.deps.files.files.keys()].some((p) => p.endsWith('.mp4'))).toBe(false);
    expect(listResults(dst.deps.db)).toHaveLength(5);
  });

  it('a file made with the native codec opens with JS, and the other way round', async () => {
    const src = await phoneWithSample();
    installCodec(makeCodec(nodeNativeCodec));
    const nativeMade = await buildBackup(src.backup, { password: 'pw', includeVideos: true });
    resetCodec();
    const jsMade = await buildBackup(src.backup, { password: 'pw', includeVideos: true });
    const dst = emptyPhone();
    await restoreBackup(dst.backup, await openBackup(dst.deps.db, nativeMade.bytes, 'pw'));
    expect(appRows(dst.deps.db)).toEqual(appRows(src.deps.db));
    installCodec(makeCodec(nodeNativeCodec));
    await expect(openBackup(dst.deps.db, jsMade.bytes, 'pw')).resolves.toMatchObject({ counts: { results: 6 } });
  });
});

describe('§3.11 a bad file never touches the data on the phone', () => {
  async function phoneAndFile(password: string | null) {
    const src = await phoneWithSample();
    const made = await buildBackup(src.backup, { password, includeVideos: true });
    const dst = await phoneWithSample(); // a phone with its own data
    const before = { rows: dumpAll(dst.deps.db), files: new Map(dst.deps.files.files) };
    const untouched = () => {
      expect(dumpAll(dst.deps.db)).toEqual(before.rows);
      expect(dst.deps.files.files).toEqual(before.files);
    };
    return { made, dst, untouched };
  }

  const code = async (p: Promise<unknown>) => {
    try {
      await p;
    } catch (e) {
      return e instanceof BackupError ? e.code : `other: ${(e as Error).message}`;
    }
    return 'no error';
  };

  it('wrong password / no password given', async () => {
    const { made, dst, untouched } = await phoneAndFile('right one');
    expect(await code(openBackup(dst.deps.db, made.bytes, 'wrong one'))).toBe('wrong_password');
    expect(await code(openBackup(dst.deps.db, made.bytes, null))).toBe('password_needed');
    untouched();
  });

  it('not a backup (a photo, an empty file, another app’s zip)', async () => {
    const { dst, untouched } = await phoneAndFile(null);
    expect(() => inspectBackup(bytes('\xff\xd8 a JPEG'))).toThrow(expect.objectContaining({ code: 'not_backup' }));
    expect(() => inspectBackup(new Uint8Array(0))).toThrow(expect.objectContaining({ code: 'not_backup' }));
    expect(() => readHeader(bytes('TRPBAK' + 'x'.repeat(200)))).toThrow(expect.objectContaining({ code: 'not_backup' }));
    const otherApp = wrapPlain(zipSync({ 'manifest.json': strToU8(JSON.stringify({ app: 'terpbook', pack: 1, schema: 1, files: {} })), 'data.json': strToU8('{}') }));
    expect(await code(openBackup(dst.deps.db, otherApp, null))).toBe('not_backup');
    untouched();
  });

  it('damaged anywhere: header, encrypted body, plain body, a photo inside', async () => {
    const enc = await phoneAndFile('pw');
    for (const at of [8, 50, HEADER_LENGTH + 10, enc.made.bytes.length - 3]) {
      const bad = enc.made.bytes.slice();
      bad[at]! ^= 0x40;
      expect(await code(openBackup(enc.dst.deps.db, bad, 'pw'))).toMatch(/corrupt|wrong_password/);
    }
    enc.untouched();

    const plain = await phoneAndFile(null);
    const bad = plain.made.bytes.slice();
    // A byte inside a stored (not deflated) photo / video: the manifest's SHA-256 catches it.
    bad[Math.floor(HEADER_LENGTH + bad.length / 2)]! ^= 0x01;
    expect(await code(openBackup(plain.dst.deps.db, bad, null))).toBe('corrupt');
    expect(await code(openBackup(plain.dst.deps.db, plain.made.bytes.slice(0, plain.made.bytes.length - 40), null))).toBe('corrupt');
    plain.untouched();
  });

  it('made by a newer app (envelope version, or database schema)', async () => {
    const { made, dst, untouched } = await phoneAndFile(null);
    const v2 = made.bytes.slice();
    v2[6] = FORMAT_VERSION + 1;
    v2.set(sha256(v2.subarray(0, 56)).subarray(0, 8), 56);
    expect(await code(openBackup(dst.deps.db, v2, null))).toBe('newer_version');
    const newerSchema = wrapPlain(pack({ dataJson: '{"results":[]}', counts: { designs: 0, results: 0, favorites: 0 }, files: {}, createdAt: 'x', includesVideos: true }));
    // Re-pack with a higher schema number.
    const { unzipSync } = jest.requireActual<typeof import('fflate')>('fflate');
    const entries = unzipSync(newerSchema.subarray(HEADER_LENGTH));
    const m = JSON.parse(new TextDecoder().decode(entries['manifest.json']));
    entries['manifest.json'] = strToU8(JSON.stringify({ ...m, schema: SCHEMA_VERSION + 1 }));
    expect(await code(openBackup(dst.deps.db, wrapPlain(zipSync(entries)), null))).toBe('newer_version');
    untouched();
  });

  it('rows that fail mid-restore roll back; staged files are removed', async () => {
    const { dst, untouched } = await phoneAndFile(null);
    const badData = JSON.stringify({ results: [{ id: 1, kind: 'photo' }], user_designs: [], favorites: [], trace_state: [], settings: [] });
    const file = wrapPlain(pack({ dataJson: badData, counts: { designs: 0, results: 1, favorites: 0 }, files: { 'results/x.jpg': bytes('x') }, createdAt: '2026-12-01T00:00:00Z', includesVideos: true }));
    const opened = await openBackup(dst.deps.db, file, null);
    const deps = { db: dst.deps.db, files: backupFilesOf(dst.deps.files), rng: testRng };
    expect(await code(restoreBackup(deps, opened))).toBe('corrupt');
    untouched();
  });

  it('not enough space: refused before anything is written; a failing write cleans its staging', async () => {
    const { made, dst, untouched } = await phoneAndFile(null);
    const opened = await openBackup(dst.deps.db, made.bytes, null);
    dst.deps.files.free = 1000;
    expect(await code(restoreBackup(dst.backup, opened))).toBe('no_space');
    expect(await code(buildBackup(dst.backup, { password: null, includeVideos: true }))).toBe('no_space');
    untouched();
    dst.deps.files.free = 1e10;
    const files = backupFilesOf(dst.deps.files);
    files.failWrites = true;
    expect(await code(restoreBackup({ ...dst.backup, files }, opened))).toMatch(/other: disk/);
    untouched();
  });

  it('a path escaping the app folders inside a file is refused', async () => {
    const { dst, untouched } = await phoneAndFile(null);
    const data = '{"results":[],"user_designs":[],"favorites":[],"trace_state":[],"settings":[]}';
    const evil = pack({ dataJson: data, counts: { designs: 0, results: 0, favorites: 0 }, files: {}, createdAt: 'x', includesVideos: true });
    const { unzipSync } = jest.requireActual<typeof import('fflate')>('fflate');
    const entries = unzipSync(evil);
    const m = JSON.parse(new TextDecoder().decode(entries['manifest.json']));
    m.files['../hennatrace.db'] = { size: 1, sha256: 'x' };
    entries['manifest.json'] = strToU8(JSON.stringify(m));
    entries['files/../hennatrace.db'] = bytes('x');
    expect(await code(openBackup(dst.deps.db, wrapPlain(zipSync(entries)), null))).toBe('corrupt');
    untouched();
  });
});

describe('S-14 actions', () => {
  function env(b: BackupDeps, over: Partial<Parameters<typeof makeBackupActions>[0]> = {}) {
    const folder = makeFakeFolder();
    const shared: string[] = [];
    const actions = makeBackupActions({
      ...b,
      pickFolder: async () => folder,
      pickFile: async () => null,
      writeCache: async (name) => `file:///cache/backup/${name}`,
      share: async (uri) => (shared.push(uri), true),
      ...over,
    });
    return { actions, folder, shared };
  }

  it('to a folder: written, Last backup recorded, Include videos remembered', async () => {
    const { deps, backup } = await phoneWithSample();
    const { actions, folder } = env(backup);
    const r = await actions.backUpToFolder({ password: null, includeVideos: false });
    expect(r.where).toBe('folder');
    expect([...folder.files.keys()]).toEqual(['HennaTrace-2026-12-08.hennabackup']);
    const s = getSettings(deps.db);
    expect(s.backupIncludeVideos).toBe(false);
    expect(s.lastBackupAt).toBe(r.where === 'folder' ? r.made.createdAt : null);
  });

  it('folder picker cancelled → nothing made, nothing recorded', async () => {
    const { deps, backup } = await phoneWithSample();
    const { actions } = env(backup, { pickFolder: async () => null });
    expect(await actions.backUpToFolder({ password: null, includeVideos: true })).toEqual({ where: 'cancelled' });
    expect(getSettings(deps.db).lastBackupAt).toBe('2026-12-01T09:00:00.000+07:00');
  });

  it('share: recorded only after the user confirms it was saved', async () => {
    const { deps, backup } = await phoneWithSample();
    const { actions, shared } = env(backup);
    const r = await actions.backUpAndShare({ password: 'pw', includeVideos: true });
    expect(shared).toEqual(['file:///cache/backup/HennaTrace-2026-12-08.hennabackup']);
    expect(getSettings(deps.db).lastBackupAt).toBe('2026-12-01T09:00:00.000+07:00');
    if (r.where !== 'shared') throw new Error(r.where);
    actions.confirmShared(r.made);
    expect(getSettings(deps.db).lastBackupAt).toBe(r.made.createdAt);
    expect((await env(backup, { share: async () => false }).actions.backUpAndShare({ password: null, includeVideos: true })).where).toBe('not_shared');
  });

  it('restore flow: pick → needs password? → open → replace', async () => {
    const src = await phoneWithSample();
    const made = await buildBackup(src.backup, { password: 'pw', includeVideos: true });
    const dst = emptyPhone();
    const { actions } = env(dst.backup, { pickFile: async () => made.bytes });
    const picked = await actions.pickRestoreFile();
    expect(picked?.needsPassword).toBe(true);
    const opened = await actions.open(picked!.file, 'pw');
    await actions.restore(opened);
    expect(listResults(dst.deps.db)).toHaveLength(6);
    expect(await env(dst.backup).actions.pickRestoreFile()).toBeNull();
  });
});

describe('"Last backup" with a clock that went back (A010 B-02)', () => {
  it('a future time shows as today, never a future day; bad values = Never', () => {
    const now = new Date('2026-12-08T10:00:00');
    expect(lastBackupDay('2026-12-03T09:00:00.000+07:00', now)).toBe('2026-12-03');
    expect(lastBackupDay('2027-06-01T09:00:00.000Z', now)).toBe('2026-12-08');
    expect(lastBackupDay(null, now)).toBeNull();
    expect(lastBackupDay('garbage', now)).toBeNull();
    expect(clampToNow('2030-01-01T00:00:00Z', now)).toBe(now.toISOString());
  });

  it('restoring a file "from the future" does not set Last backup in the future', async () => {
    const src = await phoneWithSample();
    src.deps.clock.set('2027-03-01T10:00:00');
    const made = await buildBackup(src.backup, { password: null, includeVideos: true });
    const dst = emptyPhone('2026-12-10T08:00:00');
    await restoreBackup(dst.backup, await openBackup(dst.deps.db, made.bytes, null));
    expect(new Date(getSettings(dst.deps.db).lastBackupAt!).getTime()).toBeLessThanOrEqual(new Date('2026-12-10T08:00:00').getTime());
  });
});

describe('format basics', () => {
  it('magic HNTBAK, file name, app id', () => {
    expect(new TextDecoder().decode(MAGIC)).toBe('HNTBAK');
    expect(backupFileName(new Date(2026, 11, 3, 23, 30))).toBe('HennaTrace-2026-12-03.hennabackup');
    expect(APP_ID).toBe('hennatrace');
    expect(SCHEMA_VERSION).toBeGreaterThanOrEqual(1);
  });

  it('the database is never needed to make an estimate', () => {
    const db = makeTestDb();
    expect(db).toBeTruthy();
    expect(estimateBackup({ list: () => [], size: () => 0 }, true).bytes).toBeGreaterThan(0);
  });
});
