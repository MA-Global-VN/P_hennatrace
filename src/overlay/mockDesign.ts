/**
 * Stand-in design for the 2D dev route until lane 2B lands the catalog.
 *
 * TODO(merge 2B): replace with `composeSvg(id, step, { color, prevOpacity })` from `src/catalog` — same contract:
 * returns a complete SVG string, the current step drawn in `color` at full alpha, earlier steps at `prevOpacity`
 * (the overlay's own opacity slider is applied on top by DesignOverlay).
 */

export const LINE_COLORS = {
  black: '#1A1A1A',
  white: '#FFFFFF',
  henna: '#7A3B12',
  red: '#C62828',
} as const;
export type LineColorName = keyof typeof LINE_COLORS;

/** Earlier steps are drawn at 50 % of the chosen opacity (§3.4). */
export const PREV_STEP_OPACITY = 0.5;

export const MOCK_VIEWBOX = { width: 400, height: 600 };
export const MOCK_STEP_NAMES = ['Centre flower', 'Petals & vines', 'Dots & fingertips'];

function flower(cx: number, cy: number, r: number, petals: number): string {
  let d = `M${cx + r * 0.35} ${cy}A${r * 0.35} ${r * 0.35} 0 1 0 ${cx - r * 0.35} ${cy}A${r * 0.35} ${r * 0.35} 0 1 0 ${cx + r * 0.35} ${cy}`;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    const a1 = a - Math.PI / petals;
    const a2 = a + Math.PI / petals;
    const p = (ang: number, rad: number) => `${(cx + Math.cos(ang) * rad).toFixed(1)} ${(cy + Math.sin(ang) * rad).toFixed(1)}`;
    d += `M${p(a1, r * 0.4)}Q${p(a1, r * 1.05)} ${p(a, r)}Q${p(a2, r * 1.05)} ${p(a2, r * 0.4)}`;
  }
  return d;
}

function vine(x0: number, y0: number, x1: number, y1: number, bend: number): string {
  const mx = (x0 + x1) / 2 + bend;
  const my = (y0 + y1) / 2;
  let d = `M${x0} ${y0}Q${mx} ${my} ${x1} ${y1}`;
  // leaves along the vine
  for (let i = 1; i <= 4; i++) {
    const t = i / 5;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1;
    const s = i % 2 === 0 ? 1 : -1;
    d += `M${x.toFixed(1)} ${y.toFixed(1)}q${18 * s} -6 ${26 * s} -22q${-14 * s} 2 ${-26 * s} 22`;
  }
  return d;
}

function dots(cx: number, cy: number, r: number, n: number, dotR: number): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    d += `M${(x + dotR).toFixed(1)} ${y.toFixed(1)}a${dotR} ${dotR} 0 1 0 ${-2 * dotR} 0a${dotR} ${dotR} 0 1 0 ${2 * dotR} 0`;
  }
  return d;
}

const STEPS: string[] = [
  flower(200, 300, 90, 8) + flower(200, 300, 45, 6),
  vine(200, 390, 200, 590, 40) + vine(200, 210, 120, 20, -30) + vine(200, 210, 280, 20, 30) + flower(120, 20, 18, 5) + flower(280, 20, 18, 5),
  dots(200, 300, 110, 24, 4) + dots(200, 300, 128, 32, 2.5) + flower(60, 470, 26, 6) + flower(340, 470, 26, 6),
];

export const MOCK_STEP_COUNT = STEPS.length;

export type ComposeOptions = { color: string; prevOpacity?: number };

/** `step` is 1-based; 'all' = every step at full alpha (the "All" switch). */
export function composeMockSvg(step: number | 'all', { color, prevOpacity = PREV_STEP_OPACITY }: ComposeOptions): string {
  const current = step === 'all' ? STEPS.length : Math.min(STEPS.length, Math.max(1, Math.round(step)));
  const groups = STEPS.slice(0, current).map((d, i) => {
    const isCurrent = step === 'all' || i === current - 1;
    const opacity = isCurrent ? '' : ` opacity="${prevOpacity}"`;
    return `<g${opacity}><path d="${d}"/></g>`;
  });
  const { width, height } = MOCK_VIEWBOX;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">` +
    `<g fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${groups.join('')}</g></svg>`
  );
}
