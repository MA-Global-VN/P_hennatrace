/** Value types shared by the domain rules and the database columns (schema.ts imports them — never the other way). */
export type DesignMode = 'lines' | 'photo';
export type ResultKind = 'photo' | 'video';
/** product.md §3.10 "Occasion" of a result (the catalog's occasions + "Other"). */
export type ResultOccasion = 'wedding' | 'eid' | 'diwali' | 'karva_chauth' | 'everyday' | 'other';
export type DrawnOn = 'hand' | 'paper' | 'other';
/** S-05 Hand | Paper, S-06 Lightbox — each remembers its own overlay (trace_state key). */
export type OverlayMode = 'hand' | 'paper' | 'lightbox';
export type LineColor = 'black' | 'white' | 'henna' | 'red';
/** S-06 "Thin / Normal / Bold" (lightbox only). */
export type StrokeWidth = 'thin' | 'normal' | 'bold';
/** product.md §7 `design_ref` as stored on a result: also `deleted` (its imported design was deleted). */
export type StoredDesignRef = `catalog:${string}` | `user:${number}` | 'deleted';
