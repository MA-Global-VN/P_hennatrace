import common from './en/common.json';
import library from './en/library.json';
import results from './en/results.json';
import settings from './en/settings.json';
import trace from './en/trace.json';

/**
 * One namespace per file so parallel sessions never edit the same JSON (PLAN.md Phase 2 / Phase 3):
 * - common   — app name, tabs, shared actions, crash + database error screens. Coordinator only; add keys sparingly.
 * - library  — S-01 Onboarding, S-02 Library, S-02a Collection, S-03 Filters, S-04 Pattern detail, S-10 Favorites /
 *              My designs, S-15 How to trace, S-16 Safety tips; catalog labels (placement, difficulty, style, occasion) (3B, 2B)
 * - trace    — S-05 Trace, S-06 Lightbox, S-08 Save result, S-09 Timelapse preview; camera / overlay texts (3C, 2D)
 * - results  — S-07 Import your image, S-11 My henna, S-12 Result detail (3D)
 * - settings — S-13 Settings, S-14 Backup & restore, S-17 Credits, S-18 Privacy & about, S-19 Delete all data;
 *              backup errors (3D, 2C)
 * Keys inside a namespace: `s<NN>.<key>` per screen, shared ones under a plain group (`labels.palm`).
 * A new language (Hindi / Urdu / Arabic later) = a new folder next to `en/` with the same files, added below.
 */
export const resources = {
  en: { common, library, trace, results, settings },
} as const;

export const namespaces = ['common', 'library', 'trace', 'results', 'settings'] as const;
export type Namespace = (typeof namespaces)[number];
export const defaultNS = 'common' satisfies Namespace;
