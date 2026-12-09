import { randomBytes } from 'crypto';

import { sleep, type FakeFiles } from '@/services/testing/fakes';

import type { PickedFolder } from '../actions';
import type { Rng } from '../format';
import type { BackupFiles } from '../service';

export const testRng: Rng = (n) => new Uint8Array(randomBytes(n));

export const bytes = (s: string) => new TextEncoder().encode(s);

export interface FakeBackupFiles extends BackupFiles {
  /** Every write rejects. */
  failWrites?: boolean;
  /** The write / move with this 1-based number rejects (the app killed half-way); counted from creation. */
  failAtCall?: number;
  calls: number;
}

/**
 * BackupFiles over the services' in-memory FakeFiles (same map: what services saved is what a backup reads). Writes and
 * moves are Promises that complete after `fake.delayMs` (like expo-file-system 58): not awaiting them shows.
 */
export function backupFilesOf(fake: FakeFiles): FakeBackupFiles {
  const under = (dir: string) => [...fake.files.keys()].filter((p) => p.startsWith(`${dir}/`));
  const step = async () => {
    io.calls++;
    await sleep(fake.delayMs);
    if (io.failAtCall === io.calls) throw new Error('killed');
  };
  const io: FakeBackupFiles = {
    calls: 0,
    list: (root) => fake.list(root),
    size: (p) => fake.size(p),
    async readBytes(p) {
      const b = fake.files.get(p);
      if (!b) throw new Error('missing');
      return b;
    },
    async writeBytes(p, b) {
      await step();
      if (io.failWrites) throw new Error('disk');
      fake.files.set(p, b);
    },
    deleteDir: (d) => fake.deleteDir(d),
    async moveDir(from, to) {
      await step();
      for (const p of under(to)) fake.files.delete(p);
      for (const p of under(from)) {
        fake.files.set(`${to}${p.slice(from.length)}`, fake.files.get(p)!);
        fake.files.delete(p);
      }
    },
    freeBytes: () => fake.free,
  };
  return io;
}

export function makeFakeFolder(): PickedFolder & { files: Map<string, Uint8Array> } {
  const files = new Map<string, Uint8Array>();
  return {
    files,
    async write(name, b) {
      await sleep(2);
      files.set(name, b);
    },
  };
}
