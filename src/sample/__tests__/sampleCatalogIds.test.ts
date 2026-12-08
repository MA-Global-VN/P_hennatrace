import { CATALOG } from '../../catalog';
import { SAMPLE_FAVORITES, SAMPLE_RESULTS } from '../sampleData';

// Sample data must point at real catalog designs, or the demo shows "Deleted design".
describe('sample data catalog ids', () => {
  const ids = new Set(CATALOG.map((p) => p.id));

  it('every catalog result design exists', () => {
    const refs = SAMPLE_RESULTS.map((r) => r.design).filter((d): d is string => typeof d === 'string' && d.startsWith('catalog:'));
    expect(refs.length).toBeGreaterThan(0);
    for (const ref of refs) expect(ids.has(ref.slice('catalog:'.length))).toBe(true);
  });

  it('every favorite exists', () => {
    for (const id of SAMPLE_FAVORITES) expect(ids.has(id)).toBe(true);
  });
});
