/**
 * S-14 "Last backup: 3 Dec 2026" / "Never". A stored time in the future (the clock was set forward, a backup made,
 * then the clock set back — A010 B-02) is shown as now, never as a future day. Pure; no imports beyond dates.
 */
import type { IsoDate } from '@/domain/dates';
import { localDate } from '@/domain/dates';

/** `iso` clamped to `now` (local ISO back when clamped); null when missing / not a time. */
export function clampToNow(iso: string | null | undefined, now: Date): string | null {
  if (!iso) return null;
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return null;
  return t > now.getTime() ? now.toISOString() : iso;
}

/** The day to show after "Last backup:", or null for "Never". */
export function lastBackupDay(lastBackupAt: string | null | undefined, now: Date): IsoDate | null {
  const at = clampToNow(lastBackupAt, now);
  return at ? localDate(new Date(at)) : null;
}
