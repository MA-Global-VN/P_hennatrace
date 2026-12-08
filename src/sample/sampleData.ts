/**
 * Sample data (product.md §8 "My henna mẫu" — `__DEV__` builds, Jest and store screenshots only): 6 results
 * (For: Me, Aisha, Priya; Occasion: Wedding ×2, Eid, Diwali, Everyday ×2; one 0:21 video), 3 favourites, 1 imported
 * design. Expected numbers are exported next to the data so tests and QA check the same values.
 * Pictures are renders of designs on paper — never photos of real hands from the internet.
 */
import type { DrawnOn, ResultKind, ResultOccasion } from '@/domain/types';

/** The clock the sample was written for (§8 "2026-12-08"). */
export const SAMPLE_TODAY = '2026-12-08';
export const SAMPLE_NOW = '2026-12-08T10:00:00';

// TODO(merge 2B): check these ids against assets/patterns/catalog.json (a missing id reads as "Deleted design").
export const SAMPLE_FAVORITES = ['palm-lotus-01', 'back-paisley-01', 'wrist-peacock-01'] as const;

export const SAMPLE_DESIGN = { name: 'Mum’s rose', width: 900, height: 1200, mode: 'lines' as const, detail: 6, inverted: false };

export interface SampleResult {
  key: string;
  kind: ResultKind;
  /** `catalog:<id>`, or 'sample-design' = the imported sample design, or null. */
  design: string | null;
  person: string;
  occasion: ResultOccasion;
  drawnOn: DrawnOn;
  date: string;
  note: string;
  durationMs?: number;
}

export const SAMPLE_RESULTS: readonly SampleResult[] = [
  { key: 'r1', kind: 'photo', design: 'catalog:palm-bridal-01', person: 'Aisha', occasion: 'wedding', drawnOn: 'hand', date: '2026-12-06', note: 'Mehndi night — left hand done first.' },
  { key: 'r2', kind: 'video', design: 'catalog:palm-lotus-01', person: 'Me', occasion: 'wedding', drawnOn: 'paper', date: '2026-12-05', note: 'Practice run on paper.', durationMs: 21_000 },
  { key: 'r3', kind: 'photo', design: 'catalog:back-crescent-01', person: 'Priya', occasion: 'eid', drawnOn: 'hand', date: '2026-11-28', note: '' },
  { key: 'r4', kind: 'photo', design: 'catalog:palm-diya-01', person: 'Priya', occasion: 'diwali', drawnOn: 'hand', date: '2026-11-08', note: 'Stain came out dark orange.' },
  { key: 'r5', kind: 'photo', design: 'sample-design', person: 'Me', occasion: 'everyday', drawnOn: 'paper', date: '2026-10-21', note: '' },
  { key: 'r6', kind: 'photo', design: null, person: 'Me', occasion: 'everyday', drawnOn: 'other', date: '2026-10-02', note: 'Freehand dots.' },
];

/** What the screens show with the sample loaded (S-11 / S-08). */
export const SAMPLE_EXPECT = {
  results: 6,
  videos: 1,
  /** S-11 month headers, newest first. */
  months: ['2026-12', '2026-11', '2026-10'],
  byOccasion: { wedding: 2, eid: 1, diwali: 1, karva_chauth: 0, everyday: 2, other: 0 },
  /** "For" chips after the sample: "Me" first, then by last use. */
  forChips: ['Me', 'Aisha', 'Priya'],
  videoLength: '0:21',
} as const;
