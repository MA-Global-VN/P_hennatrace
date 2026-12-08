/**
 * Text size rules (product.md §5.0: text up to 200 % without breaking). Layout decisions use (width, fontScale), never
 * how long a text happens to be. Pure, for tests.
 */

/** Text grows with the phone's setting up to 200 %, never past it (Txt sets `maxFontSizeMultiplier`). */
export const MAX_FONT_SCALE = 2;

/** Android reports 1.3 as 1.2999999 (A008 B-69): compare scales with a small tolerance. */
export const atLeastScale = (fontScale: number, min: number) => fontScale >= min - 0.005;

/** product.md §5.0 / mockup LargeText: the pattern grids go to one column from 160 % text. */
export const ONE_COLUMN_SCALE = 1.6;
export function gridColumns(fontScale: number, columns = 2): number {
  return atLeastScale(fontScale, ONE_COLUMN_SCALE) ? 1 : columns;
}

/** Two cells side by side (dialog buttons): the width a cell asks for before wrapping grows with the text size. */
export function cellBasis(fontScale: number, base = 120): number {
  return Math.round(base * Math.max(1, fontScale));
}

/** Rows with a value on the right (settings row "Default mode · Hand"): from 150 % the value goes under the title. */
export function valueRowStacked(fontScale: number): boolean {
  return atLeastScale(fontScale, 1.5);
}

/**
 * Segmented control: 'row' when every option has room, 'scroll' when the width is short but the text not huge, 'stack'
 * from 200 % text (A010 B-09). `width` is the window width; 40 = screen padding + the control's own.
 */
export type SegmentedLayout = 'row' | 'scroll' | 'stack';
export function segmentedLayout(width: number, fontScale: number, count: number): SegmentedLayout {
  if (count < 2) return 'row';
  if (atLeastScale(fontScale, 2)) return 'stack';
  return (width - 40) / count / Math.max(1, fontScale) < 72 ? 'scroll' : 'row';
}
