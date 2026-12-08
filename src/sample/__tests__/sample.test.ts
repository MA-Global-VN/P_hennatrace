/** @jest-environment node */
import { listFavoriteIds, listUserDesigns } from '@/db/repos/designs';
import { listResults } from '@/db/repos/results';
import { getSettings } from '@/db/repos/settings';
import { groupByMonth, formatDuration } from '@/domain/results';
import { forSuggestions } from '@/services/results';
import { makeTestDeps } from '@/services/testing/fakes';

import { SAMPLE_EXPECT, SAMPLE_FAVORITES, SAMPLE_NOW } from '../sampleData';
import { loadTestSample } from '../testing';

describe('§8 sample data', () => {
  it('loads through the services with the expected numbers', async () => {
    const deps = makeTestDeps({ now: SAMPLE_NOW });
    const { resultIds, designId } = await loadTestSample(deps);
    const rows = listResults(deps.db);
    expect(rows).toHaveLength(SAMPLE_EXPECT.results);
    expect(rows.map((r) => r.id)).toEqual(resultIds);
    expect(rows.filter((r) => r.kind === 'video')).toHaveLength(SAMPLE_EXPECT.videos);
    expect(formatDuration(rows.find((r) => r.kind === 'video')!.durationMs!)).toBe(SAMPLE_EXPECT.videoLength);
    expect(groupByMonth(rows).map((g) => g.month)).toEqual(SAMPLE_EXPECT.months);
    for (const [occ, n] of Object.entries(SAMPLE_EXPECT.byOccasion)) expect(listResults(deps.db, { occasion: occ as never })).toHaveLength(n);
    expect(new Set(rows.map((r) => r.person))).toEqual(new Set(['Me', 'Aisha', 'Priya']));
    expect(forSuggestions(deps)).toEqual(SAMPLE_EXPECT.forChips);
    expect(listFavoriteIds(deps.db)).toEqual([...SAMPLE_FAVORITES]);
    expect(listUserDesigns(deps.db).map((d) => d.id)).toEqual([designId]);
    expect(rows.some((r) => r.designRef === `user:${designId}`)).toBe(true);
    // Every row's files are in the app's folders.
    for (const r of rows) {
      expect(deps.files.exists(r.filePath)).toBe(true);
      expect(r.thumbPath && deps.files.exists(r.thumbPath)).toBe(true);
    }
    expect(getSettings(deps.db).sampleLoaded).toBe(true);
    await expect(loadTestSample(deps)).rejects.toThrow('already loaded');
  });
});
