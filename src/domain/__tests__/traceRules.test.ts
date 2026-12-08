import {
  UNLOCK_HINT_MS,
  UNLOCK_HOLD_MS,
  backAction,
  cameraZoomOptions,
  controlEnabled,
  photoSaveSize,
  pinOnRecordingStart,
  showHandSafetyCard,
} from '../traceRules';

describe('§3.5 locks and §4 Back on Trace', () => {
  it('locked: Back only shows the hint; recording: asks; else leaves', () => {
    expect(backAction({ screenLocked: true, recording: true })).toBe('unlock_hint');
    expect(backAction({ screenLocked: false, recording: true })).toBe('confirm_stop');
    expect(backAction({ screenLocked: false, recording: false })).toBe('leave');
    expect(UNLOCK_HOLD_MS).toBe(2000);
    expect(UNLOCK_HINT_MS).toBe(1500);
  });

  it('recording pins the design and greys out Hand|Paper, flip, camera zoom only', () => {
    expect(pinOnRecordingStart({ positionLocked: false, x: 1 })).toEqual({ positionLocked: true, x: 1 });
    for (const c of ['modeSwitch', 'flip', 'cameraZoom'] as const) expect(controlEnabled(c, true)).toBe(false);
    for (const c of ['opacity', 'lineColor', 'grid', 'steps', 'pin', 'torch'] as const) expect(controlEnabled(c, true)).toBe(true);
    expect(controlEnabled('flip', false)).toBe(true);
  });
});

describe('§3.6 / §3.7 camera and photo', () => {
  it('0.5× only with an ultra-wide lens', () => {
    expect(cameraZoomOptions(true)).toEqual([0.5, 1, 2]);
    expect(cameraZoomOptions(false)).toEqual([1, 2]);
  });

  it('photos saved with the long edge ≤ 2,560 px, never enlarged', () => {
    expect(photoSaveSize(4000, 3000)).toEqual({ width: 2560, height: 1920 });
    expect(photoSaveSize(3000, 4000)).toEqual({ width: 1920, height: 2560 });
    expect(photoSaveSize(1280, 960)).toEqual({ width: 1280, height: 960 });
  });
});

describe('§3.12 safety card', () => {
  it('first On hand only', () => {
    expect(showHandSafetyCard('hand', false)).toBe(true);
    expect(showHandSafetyCard('hand', true)).toBe(false);
    expect(showHandSafetyCard('paper', false)).toBe(false);
  });
});
