import {
  applyAffine,
  applyPan,
  applyPinchRotate,
  clampScale,
  fitScale,
  fitTransform,
  isOnScreen,
  multiply,
  normalizeDegrees,
  overlayMatrix,
  rescaleForView,
  snapRotation,
  viewToCoverImage,
  type OverlayTransform,
} from '../math';

const view = { width: 400, height: 800 };
const design = { width: 400, height: 600 };

describe('fit', () => {
  it('fits 80 % of the view width, centred, upright', () => {
    const t = fitTransform(view, design);
    expect(t).toEqual({ x: 200, y: 400, scale: 0.8, rotation: 0, flipH: false });
  });
  it('a tall design is limited by 80 % of the height', () => {
    expect(fitScale({ width: 400, height: 400 }, { width: 100, height: 400 })).toBeCloseTo(0.8);
  });
  it('degenerate design → scale 1', () => {
    expect(fitScale(view, { width: 0, height: 10 })).toBe(1);
  });
  it('keeps flipH (Left hand default)', () => {
    expect(fitTransform(view, design, true).flipH).toBe(true);
  });
});

describe('scale clamp 0.2–5 of the fitted size', () => {
  it('clamps both ends', () => {
    expect(clampScale(0.01, 0.8)).toBeCloseTo(0.16);
    expect(clampScale(100, 0.8)).toBeCloseTo(4);
    expect(clampScale(1, 0.8)).toBe(1);
  });
});

describe('rotation snap ≤ 4°', () => {
  it.each([
    [3, 0, true],
    [-3.9, 0, true],
    [356.5, 0, true],
    [88, 90, true],
    [184, 180, true],
    [272, 270, true],
    [5, 5, false],
    [45, 45, false],
    [-10, 350, false],
  ])('%p° → %p° (snapped %p)', (input, out, snapped) => {
    const r = snapRotation(input);
    expect(r.rotation).toBeCloseTo(out);
    expect(r.snapped).toBe(snapped);
  });
  it('normalises', () => {
    expect(normalizeDegrees(-90)).toBe(270);
    expect(normalizeDegrees(720)).toBe(0);
  });
});

describe('gestures', () => {
  const t0: OverlayTransform = { x: 200, y: 400, scale: 1, rotation: 0, flipH: false };
  it('pan moves the centre', () => {
    expect(applyPan(t0, 10, -5)).toMatchObject({ x: 210, y: 395 });
  });
  it('pinch about the focal point keeps that point fixed on the design', () => {
    const focal = { x: 100, y: 300 };
    const before = overlayMatrix(t0, design);
    const t1 = applyPinchRotate(t0, 2, 0, focal.x, focal.y, 1);
    const after = overlayMatrix(t1, design);
    // design point under the focal before → still under it after
    const inv = (m: number[], x: number, y: number) => {
      const det = m[0]! * m[3]! - m[1]! * m[2]!;
      const dx = x - m[4]!;
      const dy = y - m[5]!;
      return { x: (m[3]! * dx - m[2]! * dy) / det, y: (-m[1]! * dx + m[0]! * dy) / det };
    };
    const p = inv(before, focal.x, focal.y);
    const q = applyAffine(after, p.x, p.y);
    expect(q.x).toBeCloseTo(focal.x);
    expect(q.y).toBeCloseTo(focal.y);
    expect(t1.scale).toBe(2);
  });
  it('twist about the anchor rotates the centre around it', () => {
    const t1 = applyPinchRotate(t0, 1, Math.PI / 2, 200, 300, 1);
    expect(t1.rotation).toBeCloseTo(90);
    // centre (200,400) is 100 below the anchor → 90° clockwise (screen) puts it 100 left
    expect(t1.x).toBeCloseTo(100);
    expect(t1.y).toBeCloseTo(300);
  });
  it('scale clamped during pinch, centre moves by the clamped ratio only', () => {
    const t1 = applyPinchRotate({ ...t0, scale: 4 }, 10, 0, 0, 0, 1);
    expect(t1.scale).toBe(5);
    expect(t1.x).toBeCloseTo(250);
  });
  it('ignores NaN / zero deltas', () => {
    expect(applyPinchRotate(t0, NaN, NaN, 0, 0, 1)).toMatchObject({ x: 200, y: 400, scale: 1, rotation: 0 });
    expect(applyPinchRotate(t0, 0, 0, 0, 0, 1).scale).toBe(1);
  });
});

describe('matrix', () => {
  it('maps the design centre to (x, y)', () => {
    const t = { x: 123, y: 456, scale: 2, rotation: 37, flipH: true };
    const c = applyAffine(overlayMatrix(t, design), design.width / 2, design.height / 2);
    expect(c.x).toBeCloseTo(123);
    expect(c.y).toBeCloseTo(456);
  });
  it('flipH mirrors left/right', () => {
    const t = { x: 0, y: 0, scale: 1, rotation: 0, flipH: true };
    const left = applyAffine(overlayMatrix(t, design), 0, 300);
    expect(left.x).toBeCloseTo(200);
  });
  it('uses the passed (snapped) rotation', () => {
    const t = { x: 0, y: 0, scale: 1, rotation: 3, flipH: false };
    const top = applyAffine(overlayMatrix(t, design, 0), 200, 0);
    expect(top.x).toBeCloseTo(0);
    expect(top.y).toBeCloseTo(-300);
  });
  it('multiply composes (m ∘ n)', () => {
    const m = multiply([2, 0, 0, 2, 10, 0], [1, 0, 0, 1, 5, 5]);
    expect(applyAffine(m, 0, 0)).toEqual({ x: 20, y: 10 });
  });
});

describe('view → cover image (burn-in mapping)', () => {
  it('portrait 4:3 photo behind a taller view: crops left/right', () => {
    // view 400×800, photo 1920×2560 → preview scale = max(400/1920, 800/2560)=0.3125, image 600 wide, 100 cropped each side
    const m = viewToCoverImage({ width: 400, height: 800 }, { width: 1920, height: 2560 });
    expect(applyAffine(m, 0, 0)).toEqual({ x: 320, y: 0 });
    const br = applyAffine(m, 400, 800);
    expect(br.x).toBeCloseTo(1600);
    expect(br.y).toBeCloseTo(2560);
  });
});

describe('misc', () => {
  it('isOnScreen', () => {
    expect(isOnScreen({ x: 200, y: 400, scale: 1, rotation: 0, flipH: false }, design, view)).toBe(true);
    expect(isOnScreen({ x: -1000, y: 400, scale: 1, rotation: 0, flipH: false }, design, view)).toBe(false);
  });
  it('rescaleForView keeps relative position', () => {
    const t = rescaleForView({ x: 200, y: 400, scale: 1, rotation: 10, flipH: false }, view, { width: 800, height: 1000 });
    expect(t).toEqual({ x: 400, y: 500, scale: 2, rotation: 10, flipH: false });
  });
});
