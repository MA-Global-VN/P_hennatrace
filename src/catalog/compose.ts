import type { PatternArt } from './types';

export interface ComposeOptions {
  /** ink colour, e.g. "#9A4A1C" or "rgba(255,255,255,0.8)" */
  color: string;
  /** opacity of the steps before `step` (0–1); the current step is always 1 */
  prevOpacity: number;
  /** multiplies the base stroke width 2.2 (default 1) */
  strokeScale?: number;
}

export const BASE_STROKE = 2.2;

const SAFE_COLOR = /^[#\w(),.%\s-]+$/;

/**
 * Full SVG document for steps 1…step (progressive): earlier steps at
 * `prevOpacity`, the current step at full strength. Pure string work.
 */
export function composeArt(art: PatternArt, step: number, opts: ComposeOptions): string {
  const n = art.layers.length;
  const s = Math.min(Math.max(Math.round(Number.isFinite(step) ? step : n), 1), n);
  if (!SAFE_COLOR.test(opts.color)) throw new Error(`Invalid color: ${opts.color}`);
  const prev = Math.min(Math.max(opts.prevOpacity, 0), 1);
  const width = Math.round(BASE_STROKE * (opts.strokeScale ?? 1) * 100) / 100;
  let body = '';
  for (let i = 0; i < s; i++) {
    const layer = art.layers[i].split('currentColor').join(opts.color);
    body += i < s - 1 && prev < 1 ? `<g opacity="${prev}">${layer}</g>` : `<g>${layer}</g>`;
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${art.viewBox}" fill="none" stroke="${opts.color}" ` +
    `stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
  );
}
