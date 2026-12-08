/** Jest: the sample loaded into fake deps (temp pictures = small byte arrays). */
import type { TestDeps } from '@/services/testing/fakes';

import { loadSampleData, type SampleImages } from './load';

export function fakeSampleImages(deps: TestDeps): SampleImages {
  return {
    design: async () => deps.files.temp('sample-design.png', new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1])),
    async result(key, kind) {
      if (kind === 'video') return { fileUri: deps.files.temp(`${key}.mp4`, new Uint8Array(2048).fill(7)), thumbUri: deps.files.temp(`${key}.jpg`, new Uint8Array([0xff, 0xd8, 2])) };
      return { fileUri: deps.files.temp(`${key}.jpg`, new Uint8Array([0xff, 0xd8, key.charCodeAt(1)])) };
    },
  };
}

export const loadTestSample = (deps: TestDeps) => loadSampleData(deps, fakeSampleImages(deps));
