/**
 * Pure overlay maths (product.md §3.4). Every function is a worklet so gestures run it on the UI thread.
 *
 * TODO(merge 2C): lane 2C writes the persisted overlay model in `src/domain/overlay`. These helpers are deliberately
 * small (transform maths only, no persistence) — the coordinator keeps one of the two when merging.
 *
 * Coordinates: `x, y` = centre of the design in view dp; `scale` = view dp per design unit (viewBox unit);
 * `rotation` in degrees, clockwise (screen y points down); `flipH` mirrors the design about its own vertical axis
 * before rotating.
 */

export type OverlayTransform = {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  flipH: boolean;
};

export type Size = { width: number; height: number };

export const MIN_SCALE_FACTOR = 0.2;
export const MAX_SCALE_FACTOR = 5;
/** Default fit: 80 % of the view width (§3.4). */
export const FIT_WIDTH_RATIO = 0.8;
/** Snap to 0/90/180/270 when within this many degrees (§3.4). */
export const SNAP_DEGREES = 4;
/** Symmetry grid opacity (§3.4). */
export const GRID_OPACITY = 0.35;

/** Scale that fits the design to 80 % of the view width (and never taller than 80 % of the view height). */
export function fitScale(view: Size, design: Size): number {
  'worklet';
  if (design.width <= 0 || design.height <= 0) return 1;
  const byWidth = (view.width * FIT_WIDTH_RATIO) / design.width;
  const byHeight = (view.height * FIT_WIDTH_RATIO) / design.height;
  return Math.min(byWidth, byHeight);
}

/** Default transform when a design is opened for the first time: fitted, centred, upright. */
export function fitTransform(view: Size, design: Size, flipH = false): OverlayTransform {
  'worklet';
  return { x: view.width / 2, y: view.height / 2, scale: fitScale(view, design), rotation: 0, flipH };
}

/**
 * Product range 0.2–5.0 is relative to the fitted size, so a big viewBox and a small one zoom the same amount.
 * Returns the clamped absolute scale.
 */
export function clampScale(scale: number, fit: number): number {
  'worklet';
  const min = fit * MIN_SCALE_FACTOR;
  const max = fit * MAX_SCALE_FACTOR;
  return Math.min(max, Math.max(min, scale));
}

/** Angle in [0, 360). */
export function normalizeDegrees(deg: number): number {
  'worklet';
  const r = deg % 360;
  return r < 0 ? r + 360 : r;
}

/**
 * Rotation shown to the user: snaps to the nearest right angle when within SNAP_DEGREES.
 * `snapped` tells the caller to fire the light haptic once on entering the snap.
 */
export function snapRotation(deg: number, threshold?: number): { rotation: number; snapped: boolean } {
  'worklet';
  // No default parameter: the worklet plugin doesn't capture constants used in defaults on the UI thread.
  const th = threshold ?? SNAP_DEGREES;
  const n = normalizeDegrees(deg);
  const nearest = Math.round(n / 90) * 90;
  if (Math.abs(n - nearest) <= th) return { rotation: normalizeDegrees(nearest), snapped: true };
  return { rotation: n, snapped: false };
}

/** One-finger drag. */
export function applyPan(t: OverlayTransform, dx: number, dy: number): OverlayTransform {
  'worklet';
  return { ...t, x: t.x + dx, y: t.y + dy };
}

/**
 * Two-finger pinch + twist about the focal point (fingers stay on the same spot of the design).
 * `scaleChange` / `rotationChange` are the per-event deltas (ratio, radians) from gesture-handler.
 * Rotation is NOT snapped here — keep the raw angle and snap only for display (snapRotation), otherwise the design
 * sticks at 0° forever.
 */
export function applyPinchRotate(
  t: OverlayTransform,
  scaleChange: number,
  rotationChangeRad: number,
  focalX: number,
  focalY: number,
  fit: number,
): OverlayTransform {
  'worklet';
  const scale = clampScale(t.scale * (Number.isFinite(scaleChange) && scaleChange > 0 ? scaleChange : 1), fit);
  const k = scale / t.scale;
  const a = Number.isFinite(rotationChangeRad) ? rotationChangeRad : 0;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const dx = (t.x - focalX) * k;
  const dy = (t.y - focalY) * k;
  return {
    ...t,
    scale,
    rotation: t.rotation + (a * 180) / Math.PI,
    x: focalX + dx * cos - dy * sin,
    y: focalY + dx * sin + dy * cos,
  };
}

/** 2D affine matrix [a, b, c, d, e, f]: x' = a·x + c·y + e, y' = b·x + d·y + f. */
export type Affine = [number, number, number, number, number, number];

export const IDENTITY: Affine = [1, 0, 0, 1, 0, 0];

export function multiply(m: Affine, n: Affine): Affine {
  'worklet';
  return [
    m[0] * n[0] + m[2] * n[1],
    m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3],
    m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4],
    m[1] * n[4] + m[3] * n[5] + m[5],
  ];
}

export function applyAffine(m: Affine, x: number, y: number): { x: number; y: number } {
  'worklet';
  return { x: m[0] * x + m[2] * y + m[4], y: m[1] * x + m[3] * y + m[5] };
}

/**
 * Design units → view dp. `rotationDeg` is passed separately so callers can use the snapped angle.
 * translate(x, y) · rotate(θ) · scale(±s, s) · translate(−w/2, −h/2)
 */
export function overlayMatrix(t: OverlayTransform, design: Size, rotationDeg = t.rotation): Affine {
  'worklet';
  const r = (rotationDeg * Math.PI) / 180;
  const cos = Math.cos(r);
  const sin = Math.sin(r);
  const sx = t.flipH ? -t.scale : t.scale;
  const sy = t.scale;
  const ox = -design.width / 2;
  const oy = -design.height / 2;
  // R · S
  const a = cos * sx;
  const b = sin * sx;
  const c = -sin * sy;
  const d = cos * sy;
  return [a, b, c, d, a * ox + c * oy + t.x, b * ox + d * oy + t.y];
}

/**
 * View dp → pixels of an image that fills the view with "cover" (centred crop, as the camera preview).
 * Used to burn the overlay into a captured photo whose pixels are `image` sized.
 */
export function viewToCoverImage(view: Size, image: Size): Affine {
  'worklet';
  // preview scale (dp per image px)
  const ps = Math.max(view.width / image.width, view.height / image.height);
  const offX = (view.width - image.width * ps) / 2;
  const offY = (view.height - image.height * ps) / 2;
  const k = 1 / ps;
  return [k, 0, 0, k, -offX * k, -offY * k];
}

/** True when the transform still keeps part of the design on screen (used to recover a design flung off-screen). */
export function isOnScreen(t: OverlayTransform, design: Size, view: Size): boolean {
  'worklet';
  const half = (Math.max(design.width, design.height) * t.scale) / 2;
  return t.x + half > 0 && t.x - half < view.width && t.y + half > 0 && t.y - half < view.height;
}

/** Stored transforms are in dp of the view they were made on; re-centre proportionally when the view size changes. */
export function rescaleForView(t: OverlayTransform, from: Size, to: Size): OverlayTransform {
  'worklet';
  if (from.width <= 0 || from.height <= 0) return t;
  const k = to.width / from.width;
  return { ...t, x: t.x * k, y: (t.y / from.height) * to.height, scale: t.scale * k };
}
