import type { Size } from './math';

/** Symmetry grid (§3.4): one vertical + one horizontal axis through the design centre, plus a fine 6 × 8 grid. */
export type GridLine = { x1: number; y1: number; x2: number; y2: number; axis: boolean };

export const GRID_COLUMNS = 6;
export const GRID_ROWS = 8;

/** Lines in design units (viewBox), so they rotate / scale / flip with the design. */
export function gridLines(design: Size, columns = GRID_COLUMNS, rows = GRID_ROWS): GridLine[] {
  const { width: w, height: h } = design;
  const lines: GridLine[] = [];
  for (let i = 1; i < columns; i++) {
    const x = (w * i) / columns;
    lines.push({ x1: x, y1: 0, x2: x, y2: h, axis: i * 2 === columns });
  }
  for (let j = 1; j < rows; j++) {
    const y = (h * j) / rows;
    lines.push({ x1: 0, y1: y, x2: w, y2: y, axis: j * 2 === rows });
  }
  // Odd counts have no centre line among the cells: add the axes explicitly.
  if (columns % 2 === 1) lines.push({ x1: w / 2, y1: 0, x2: w / 2, y2: h, axis: true });
  if (rows % 2 === 1) lines.push({ x1: 0, y1: h / 2, x2: w, y2: h / 2, axis: true });
  // Border so the fine grid reads as a box.
  lines.push(
    { x1: 0, y1: 0, x2: w, y2: 0, axis: false },
    { x1: 0, y1: h, x2: w, y2: h, axis: false },
    { x1: 0, y1: 0, x2: 0, y2: h, axis: false },
    { x1: w, y1: 0, x2: w, y2: h, axis: false },
  );
  return lines;
}

/** SVG path data for the grid (one path for the fine lines, one for the axes) — drawn as two Skia paths. */
export function gridPathData(design: Size): { fine: string; axes: string } {
  let fine = '';
  let axes = '';
  for (const l of gridLines(design)) {
    const seg = `M${l.x1} ${l.y1}L${l.x2} ${l.y2}`;
    if (l.axis) axes += seg;
    else fine += seg;
  }
  return { fine, axes };
}
