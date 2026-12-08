/**
 * Trace / Lightbox screen rules that are numbers and decisions, not drawing (product.md §3.5 locks, §3.6 camera,
 * §3.7 photo, §4 Back). Pure — the screens (lane 3C, camera core 2D) use these so the rules are tested once.
 */

/** §3.5 hold the lock this long to unlock (progress ring). */
export const UNLOCK_HOLD_MS = 2000;
/** §3.5 "Hold the lock to unlock" hint after a touch elsewhere / Back while locked. */
export const UNLOCK_HINT_MS = 1500;
/** §3.6 tap-to-focus ring. */
export const FOCUS_RING_MS = 800;
/** §3.6 hold this long = AE/AF lock. */
export const AE_AF_LOCK_HOLD_MS = 1000;
/** §3.7 white flash after the shutter. */
export const CAPTURE_FLASH_MS = 150;
/** §3.7 photos: JPEG quality and long edge. */
export const PHOTO_JPEG_QUALITY = 0.9;
export const PHOTO_MAX_EDGE = 2560;
/** §5.0 short messages. */
export const TOAST_MS = 2000;

export interface TraceUiState {
  screenLocked: boolean;
  recording: boolean;
}

/**
 * Android Back / "←" on Trace: locked → only the hint (never leaves); recording → ask "Stop recording and leave?";
 * otherwise leave at once (the overlay was saved already).
 */
export function backAction(s: TraceUiState): 'unlock_hint' | 'confirm_stop' | 'leave' {
  if (s.screenLocked) return 'unlock_hint';
  if (s.recording) return 'confirm_stop';
  return 'leave';
}

/** Controls greyed out while recording (tap → "Stop recording to change this"). */
export const LOCKED_WHILE_RECORDING = ['modeSwitch', 'flip', 'cameraZoom'] as const;
export type TraceControl = (typeof LOCKED_WHILE_RECORDING)[number] | 'opacity' | 'lineColor' | 'grid' | 'steps' | 'pin' | 'torch';

export const controlEnabled = (control: TraceControl, recording: boolean) => !(recording && (LOCKED_WHILE_RECORDING as readonly string[]).includes(control));

/** §3.5 / §3.8: starting a recording pins the design (it stays pinned after; the user can unpin when stopped). */
export function pinOnRecordingStart<T extends { positionLocked: boolean }>(s: T): T {
  return s.positionLocked ? s : { ...s, positionLocked: true };
}

/** §3.6 camera zoom buttons: 1× / 2×, plus 0.5× when the phone has an ultra-wide lens. */
export function cameraZoomOptions(hasUltraWide: boolean): number[] {
  return hasUltraWide ? [0.5, 1, 2] : [1, 2];
}

/** §3.7 size a captured photo is saved at (long edge ≤ 2,560 px, never enlarged). */
export function photoSaveSize(width: number, height: number): { width: number; height: number } {
  const long = Math.max(width, height);
  if (!(long > PHOTO_MAX_EDGE)) return { width: Math.round(width), height: Math.round(height) };
  const k = PHOTO_MAX_EDGE / long;
  return { width: Math.round(width * k), height: Math.round(height * k) };
}

/** §3.12: the small "Natural henna only · Patch test first" card shows the first time On hand opens. */
export const showHandSafetyCard = (mode: 'hand' | 'paper' | 'lightbox', alreadySeen: boolean) => mode === 'hand' && !alreadySeen;
