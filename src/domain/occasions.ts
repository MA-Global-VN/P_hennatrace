/**
 * Occasion card at the top of the Library (product.md §3.3): "Coming up: Diwali · in 12 days".
 * Priority: the nearest dated occasion within the next 30 days → wedding season (1 Nov – 28/29 Feb) → "Wedding".
 * After the table ends (dates beyond 2028 unknown) no dated occasion is ever chosen, so no "in N days" is shown —
 * only the season / Wedding card. Pure; `today` is the phone's local day.
 *
 * Dates checked 2026-12-08 (lane 2C) — approximate, the real Islamic dates depend on the moon sighting (±1 day) and
 * Hindu dates differ by a day between regions:
 * - Eid al-Fitr 2027: 9 Mar (UAE Astronomy Centre, USC calendar; product.md had ≈ 10 Mar) · 2028: 27 Feb (26–27).
 * - Eid al-Adha 2027: 16 May (sources 16–17; product.md ≈ 17) · 2028: 5 May.
 * - Karva Chauth 2027: 18 Oct (Drik Panchang; some list 19) · 2028: 7 Oct (Calendarific; product.md ≈ 6).
 * - Diwali 2027: 29 Oct · 2028: 17 Oct (product.md).
 */
import type { Occasion } from '@/catalog/types';

import { daysBetween, type IsoDate } from './dates';

/** The event named on the card; `occasion` is the collection it opens (both Eids open "Eid"). */
export type OccasionEvent = 'eid_al_fitr' | 'eid_al_adha' | 'karva_chauth' | 'diwali';

export interface DatedOccasion {
  event: OccasionEvent;
  occasion: Occasion;
  date: IsoDate;
}

export const OCCASION_DATES: readonly DatedOccasion[] = [
  { event: 'eid_al_fitr', occasion: 'eid', date: '2027-03-09' },
  { event: 'eid_al_adha', occasion: 'eid', date: '2027-05-16' },
  { event: 'karva_chauth', occasion: 'karva_chauth', date: '2027-10-18' },
  { event: 'diwali', occasion: 'diwali', date: '2027-10-29' },
  { event: 'eid_al_fitr', occasion: 'eid', date: '2028-02-27' },
  { event: 'eid_al_adha', occasion: 'eid', date: '2028-05-05' },
  { event: 'karva_chauth', occasion: 'karva_chauth', date: '2028-10-07' },
  { event: 'diwali', occasion: 'diwali', date: '2028-10-17' },
];

/** "Coming up" window: an occasion 0–30 days ahead. */
export const COMING_UP_DAYS = 30;

export type ComingUp =
  /** "Coming up: Diwali · in 12 days" (inDays 0 = today). */
  | { kind: 'dated'; event: OccasionEvent; occasion: Occasion; date: IsoDate; inDays: number }
  /** "Wedding season is here". */
  | { kind: 'wedding_season'; occasion: 'wedding' }
  /** Plain "Wedding" (always available). */
  | { kind: 'wedding'; occasion: 'wedding' };

/** 1 November – end of February, every year. */
export function isWeddingSeason(today: IsoDate): boolean {
  const m = Number(today.slice(5, 7));
  return m === 11 || m === 12 || m === 1 || m === 2;
}

export function comingUp(today: IsoDate, table: readonly DatedOccasion[] = OCCASION_DATES): ComingUp {
  let best: (DatedOccasion & { inDays: number }) | null = null;
  for (const o of table) {
    const inDays = daysBetween(today, o.date);
    if (inDays < 0 || inDays > COMING_UP_DAYS) continue;
    if (!best || inDays < best.inDays) best = { ...o, inDays };
  }
  if (best) return { kind: 'dated', event: best.event, occasion: best.occasion, date: best.date, inDays: best.inDays };
  if (isWeddingSeason(today)) return { kind: 'wedding_season', occasion: 'wedding' };
  return { kind: 'wedding', occasion: 'wedding' };
}

/** S-02 "Collections" row, fixed order (Everyday is a filter, not a collection). */
export const COLLECTIONS: readonly Occasion[] = ['wedding', 'eid', 'diwali', 'karva_chauth'];

export function isCollection(v: string): v is Occasion {
  return (COLLECTIONS as readonly string[]).includes(v);
}

/** English text of the card (i18n keys belong to the Library lane; this is the reference wording of product.md §8). */
export function comingUpTextEn(c: ComingUp): string {
  if (c.kind === 'wedding_season') return 'Wedding season is here';
  if (c.kind === 'wedding') return 'Wedding';
  const name = { eid_al_fitr: 'Eid al-Fitr', eid_al_adha: 'Eid al-Adha', karva_chauth: 'Karva Chauth', diwali: 'Diwali' }[c.event];
  const when = c.inDays === 0 ? 'today' : `in ${c.inDays} ${c.inDays === 1 ? 'day' : 'days'}`;
  return `Coming up: ${name} · ${when}`;
}
