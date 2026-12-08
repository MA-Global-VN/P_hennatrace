/**
 * Settings the screens change (S-13, S-02/S-03 filter, S-04 drawing hand), onboarding gate (§4: first open → S-01),
 * one-time tips. Thin layer over repos/settings so the screens never touch the database directly.
 */
import { getSetting, getSettings, updateSettings, type AppSettings, type TipId } from '@/db/repos/settings';
import { EMPTY_FILTER, type LibraryFilter, type SortKey } from '@/domain/catalogQuery';
import { routes } from '@/routes';

import type { AppDeps } from './ports';

type Db = Pick<AppDeps, 'db'>;

export { getSettings, type AppSettings, type TipId };

/** S-13 toggles / pickers: write only the keys given. */
export function changeSettings(deps: Db, patch: Partial<AppSettings>): void {
  updateSettings(deps.db, patch);
}

// ---------------------------------------------------------------- onboarding gate

/** First open (and after Delete all data): S-01 before the Library. */
export const needsOnboarding = (deps: Db) => !getSetting(deps.db, 'onboarded');

/** Where the app starts: the router redirects here when it is not the Library. */
export const initialRoute = (deps: Db) => (needsOnboarding(deps) ? routes.onboarding() : routes.library());

/** S-01 "Start browsing designs" / "Skip". "Replay onboarding" (S-15) does not reset it. */
export function completeOnboarding(deps: Db): void {
  updateSettings(deps.db, { onboarded: true });
}

// ---------------------------------------------------------------- tips (coach marks, safety card, lightbox guide)

export const tipSeen = (deps: Db, tip: TipId) => getSetting(deps.db, 'seenTips').includes(tip);

export function markTipSeen(deps: Db, tip: TipId): void {
  const seen = getSetting(deps.db, 'seenTips');
  if (!seen.includes(tip)) updateSettings(deps.db, { seenTips: [...seen, tip] });
}

/** S-13 "Show tips again". */
export function showTipsAgain(deps: Db): void {
  updateSettings(deps.db, { seenTips: [] });
}

// ---------------------------------------------------------------- library filter (kept across tabs and restarts)

export function saveLibraryFilter(deps: Db, filter: LibraryFilter, sort?: SortKey): void {
  updateSettings(deps.db, sort ? { libraryFilter: filter, librarySort: sort } : { libraryFilter: filter });
}

/** "Clear all" (the screen also clears its search text). */
export function clearLibraryFilter(deps: Db): void {
  updateSettings(deps.db, { libraryFilter: EMPTY_FILTER });
}
