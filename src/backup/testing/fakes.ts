import { randomBytes } from 'crypto';

import type { FakeFiles } from '@/services/testing/fakes';

import type { PickedFolder } from '../actions';
import type { Rng } from '../format';
import type { BackupFiles } from '../service';

export const testRng: Rng = (n) => new Uint8Array(randomBytes(n));

export const bytes = (s: string) => new TextEncoder().encode(s);

/** BackupFiles over the services' in-memory FakeFiles (same map: what services saved is what a backup reads). */
export function backupFilesOf(fake: FakeFiles): BackupFiles & { failWrites?: boolean } {
  const under = (dir: string) => [...fake.files.keys()].filter((p) => p.startsWith(`${dir}/`));
  const io: BackupFiles & { failWrites?: boolean } = {
    list: (root) => fake.list(root),
    size: (p) => fake.size(p),
    async readBytes(p) {
      const b = fake.files.get(p);
      if (!b) throw new Error('missing');
      return b;
    },
    async writeBytes(p, b) {
      if (io.failWrites) throw new Error('disk');
      fake.files.set(p, b);
    },
    deleteDir: (d) => fake.deleteDir(d),
    async moveDir(from, to) {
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
      files.set(name, b);
    },
  };
}
