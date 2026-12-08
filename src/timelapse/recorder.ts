/**
 * Timelapse recording state machine (product.md §3.8) — no React, no native imports: everything platform-side is
 * injected, so the rules are unit-tested.
 *
 *   idle ─start→ recording ⇄ paused ─stop→ finishing ─→ done
 *                                             └─→ failed ─retry→ finishing
 *   (any) ─discard→ idle     finishing ─cancel→ idle (frames + video dropped)
 */

export type IntervalSeconds = 0.5 | 1 | 2;
export const INTERVALS: IntervalSeconds[] = [0.5, 1, 2];
export const DEFAULT_INTERVAL: IntervalSeconds = 1;
export const MAX_RECORD_MS = 60 * 60 * 1000;
export const OUTPUT_FPS = 30;
export const OUTPUT_LONG_SIDE = 1280;
export const MIN_FREE_BYTES = 300 * 1024 * 1024;

export type TimelapseState = 'idle' | 'recording' | 'paused' | 'finishing' | 'failed' | 'done';
export type PauseReason = 'user' | 'background';

export type EncodeResult = { path: string; durationMs: number; frames: number; width: number; height: number; skipped: number };

export type Snapshot = {
  state: TimelapseState;
  /** Recording time (pauses excluded) — the red "● 03:24" clock. */
  elapsedMs: number;
  frames: number;
  pauseReason: PauseReason | null;
  /** The 60-minute limit stopped the recording (tell the user). */
  limitReached: boolean;
  /** 0–1 while finishing. */
  progress: number;
  result: EncodeResult | null;
  error: string | null;
};

export type RecorderDeps = {
  now(): number;
  /** Repeating timer; returns a cancel function. */
  every(ms: number, fn: () => void): () => void;
  /** Writes one JPEG frame (long side ≤ OUTPUT_LONG_SIDE) at `path`. */
  captureFrame(path: string): Promise<void>;
  /** Creates and returns an empty folder for this recording's frames. */
  makeSessionDir(): string;
  deleteDir(dir: string): void;
  deleteFile(path: string): void;
  native: {
    start(dir: string): void;
    addFrame(path: string): number;
    finish(outPath: string, fps: number, longSide: number): Promise<EncodeResult>;
    encode(paths: string[], outPath: string, fps: number, longSide: number): Promise<EncodeResult>;
    cancel(): void;
    reset(): void;
  };
  /** Where the finished MP4 goes. */
  makeOutputPath(): string;
};

export function frameFileName(index: number): string {
  return `f-${String(index).padStart(6, '0')}.jpg`;
}

/** Video length the user gets: 10 min at 1 s → 600 frames → 20 s at 30 fps (§3.8). */
export function expectedVideoMs(recordMs: number, interval: IntervalSeconds, fps = OUTPUT_FPS): number {
  const frames = Math.floor(recordMs / (interval * 1000));
  return Math.round((frames * 1000) / fps);
}

export function hasRoomForTimelapse(freeBytes: number): boolean {
  return Number.isFinite(freeBytes) && freeBytes >= MIN_FREE_BYTES;
}

/** "03:24" / "1:02:03" for the recording clock. */
export function formatClock(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export class TimelapseRecorder {
  private deps: RecorderDeps;
  private interval: IntervalSeconds;
  private snap: Snapshot = TimelapseRecorder.initial();
  private listeners = new Set<(s: Snapshot) => void>();
  private stopTimer: (() => void) | null = null;
  private runningSince: number | null = null;
  private accumulated = 0;
  private dir: string | null = null;
  private framePaths: string[] = [];
  private nextIndex = 0;
  private inflight: Promise<void> | null = null;
  private cancelled = false;

  constructor(deps: RecorderDeps, interval: IntervalSeconds = DEFAULT_INTERVAL) {
    this.deps = deps;
    this.interval = interval;
  }

  static initial(): Snapshot {
    return { state: 'idle', elapsedMs: 0, frames: 0, pauseReason: null, limitReached: false, progress: 0, result: null, error: null };
  }

  get snapshot(): Snapshot {
    return { ...this.snap, elapsedMs: this.elapsed() };
  }

  subscribe(fn: (s: Snapshot) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  /** Frames kept on disk for "Try again" (§3.8). */
  get frameFiles(): readonly string[] {
    return this.framePaths;
  }

  setInterval(interval: IntervalSeconds): void {
    this.interval = interval;
    if (this.snap.state === 'recording') {
      this.stopTicking();
      this.startTicking();
    }
  }

  start(): void {
    if (this.snap.state !== 'idle' && this.snap.state !== 'done') throw new Error(`cannot start while ${this.snap.state}`);
    this.dir = this.deps.makeSessionDir();
    this.deps.native.start(this.dir);
    this.framePaths = [];
    this.nextIndex = 0;
    this.accumulated = 0;
    this.cancelled = false;
    this.snap = { ...TimelapseRecorder.initial(), state: 'recording' };
    this.runningSince = this.deps.now();
    this.startTicking();
    // First frame right away: the video starts at the empty hand, not one interval later.
    void this.tick();
    this.emit();
  }

  pause(reason: PauseReason = 'user'): void {
    if (this.snap.state !== 'recording') return;
    this.stopTicking();
    this.accumulated = this.elapsed();
    this.runningSince = null;
    this.snap = { ...this.snap, state: 'paused', pauseReason: reason };
    this.emit();
  }

  resume(): void {
    if (this.snap.state !== 'paused') return;
    this.runningSince = this.deps.now();
    this.snap = { ...this.snap, state: 'recording', pauseReason: null };
    this.startTicking();
    this.emit();
  }

  /** AppState: going to background / locking the phone pauses (§3.8); coming back does NOT resume by itself. */
  onAppStateChange(active: boolean): void {
    if (!active && this.snap.state === 'recording') this.pause('background');
  }

  /** Stop → encode. Resolves with the snapshot after encoding (done or failed). */
  async stop(): Promise<Snapshot> {
    if (this.snap.state !== 'recording' && this.snap.state !== 'paused') return this.snapshot;
    this.stopTicking();
    this.accumulated = this.elapsed();
    this.runningSince = null;
    // The frame being written right now belongs to the video.
    if (this.inflight) await this.inflight;
    return this.encode();
  }

  /** After a failed encode: the frames are still there. */
  async retry(): Promise<Snapshot> {
    if (this.snap.state !== 'failed') return this.snapshot;
    return this.encode(true);
  }

  /** "Cancel" while making the video = drop the whole timelapse (the UI asks first). */
  cancel(): void {
    if (this.snap.state === 'finishing') {
      this.cancelled = true;
      this.deps.native.cancel();
    }
    this.discard();
  }

  /** Drop frames (and the session), back to idle. Call after the video was saved, too. */
  discard(): void {
    this.stopTicking();
    if (this.dir) this.deps.deleteDir(this.dir);
    this.deps.native.reset();
    this.dir = null;
    this.framePaths = [];
    this.runningSince = null;
    this.accumulated = 0;
    const keep = this.snap.state === 'done' ? this.snap.result : null;
    this.snap = { ...TimelapseRecorder.initial(), result: keep };
    this.emit();
  }

  /** Encode progress from the native event. */
  onProgress(p: number): void {
    if (this.snap.state !== 'finishing') return;
    this.snap = { ...this.snap, progress: Math.min(1, Math.max(0, p)) };
    this.emit();
  }

  private async encode(isRetry = false): Promise<Snapshot> {
    if (this.framePaths.length === 0) {
      this.snap = { ...this.snap, state: 'failed', error: 'no-frames', progress: 0 };
      this.emit();
      return this.snapshot;
    }
    this.snap = { ...this.snap, state: 'finishing', progress: 0, error: null };
    this.emit();
    const out = this.deps.makeOutputPath();
    try {
      // On retry the native session may be gone (app restarted) — encode the files we kept.
      const result = isRetry
        ? await this.deps.native.encode([...this.framePaths], out, OUTPUT_FPS, OUTPUT_LONG_SIDE)
        : await this.deps.native.finish(out, OUTPUT_FPS, OUTPUT_LONG_SIDE);
      if (this.cancelled) return this.snapshot;
      // Success: temporary frames go now (§3.8).
      if (this.dir) this.deps.deleteDir(this.dir);
      this.dir = null;
      this.framePaths = [];
      this.deps.native.reset();
      this.snap = { ...this.snap, state: 'done', progress: 1, result };
    } catch (e) {
      if (this.cancelled) return this.snapshot;
      this.deps.deleteFile(out);
      this.snap = { ...this.snap, state: 'failed', error: e instanceof Error ? e.message : String(e) };
    }
    this.emit();
    return this.snapshot;
  }

  private elapsed(): number {
    return this.accumulated + (this.runningSince != null ? this.deps.now() - this.runningSince : 0);
  }

  private startTicking(): void {
    this.stopTimer = this.deps.every(this.interval * 1000, () => void this.tick());
  }

  private stopTicking(): void {
    this.stopTimer?.();
    this.stopTimer = null;
  }

  private async tick(): Promise<void> {
    if (this.snap.state !== 'recording' || !this.dir) return;
    if (this.elapsed() >= MAX_RECORD_MS) {
      this.snap = { ...this.snap, limitReached: true };
      await this.stop();
      return;
    }
    // A slow capture (big snapshot on a weak phone) skips this tick instead of piling up.
    if (this.inflight) return;
    this.inflight = this.capture(this.dir);
    try {
      await this.inflight;
    } finally {
      this.inflight = null;
    }
  }

  private async capture(dir: string): Promise<void> {
    const path = `${dir.replace(/\/$/, '')}/${frameFileName(this.nextIndex++)}`;
    try {
      await this.deps.captureFrame(path);
      // Discarded while the frame was being written: drop it.
      if (this.dir !== dir) return;
      this.deps.native.addFrame(path);
      this.framePaths.push(path);
      this.snap = { ...this.snap, frames: this.framePaths.length };
      this.emit();
    } catch {
      // One missed frame is invisible in a timelapse; the camera may be restarting.
    }
  }

  private emit(): void {
    const s = this.snapshot;
    for (const l of this.listeners) l(s);
  }
}
