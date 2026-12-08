import {
  expectedVideoMs,
  formatClock,
  frameFileName,
  hasRoomForTimelapse,
  MAX_RECORD_MS,
  OUTPUT_FPS,
  OUTPUT_LONG_SIDE,
  TimelapseRecorder,
  type EncodeResult,
  type RecorderDeps,
} from '../recorder';

/** Fake clock + timers + native module. */
function setup(opts: { failFinish?: boolean; slowCapture?: boolean } = {}) {
  let now = 1_000_000;
  const timers: { ms: number; fn: () => void; next: number; on: boolean }[] = [];
  const captured: string[] = [];
  const deleted: string[] = [];
  const nativeFrames: string[] = [];
  const calls: string[] = [];
  let pendingCapture: (() => void) | null = null;
  let finishImpl: () => Promise<EncodeResult> = async () => ({
    path: '/out/t.mp4',
    durationMs: Math.round((nativeFrames.length * 1000) / OUTPUT_FPS),
    frames: nativeFrames.length,
    width: 576,
    height: 1280,
    skipped: 0,
  });
  if (opts.failFinish) finishImpl = async () => Promise.reject(new Error('codec died'));

  const deps: RecorderDeps = {
    now: () => now,
    every: (ms, fn) => {
      const t = { ms, fn, next: now + ms, on: true };
      timers.push(t);
      return () => {
        t.on = false;
      };
    },
    captureFrame: (path) => {
      captured.push(path);
      if (opts.slowCapture) return new Promise<void>((res) => (pendingCapture = res));
      return Promise.resolve();
    },
    makeSessionDir: () => '/cache/frames/s1/',
    deleteDir: (d) => deleted.push(d),
    deleteFile: (f) => deleted.push(f),
    makeOutputPath: () => '/out/t.mp4',
    native: {
      start: (dir) => {
        calls.push(`start ${dir}`);
        nativeFrames.length = 0;
      },
      addFrame: (p) => nativeFrames.push(p),
      finish: (out, fps, longSide) => {
        calls.push(`finish ${out} ${fps} ${longSide}`);
        return finishImpl();
      },
      encode: (paths, out) => {
        calls.push(`encode ${paths.length} ${out}`);
        return finishImpl();
      },
      cancel: () => calls.push('cancel'),
      reset: () => calls.push('reset'),
    },
  };

  /** Advance the fake clock, firing due timers; lets promise callbacks run. */
  async function advance(ms: number) {
    await flush();
    const end = now + ms;
    for (;;) {
      const due = timers.filter((t) => t.on && t.next <= end).sort((a, b) => a.next - b.next)[0];
      if (!due) break;
      now = due.next;
      due.next += due.ms;
      due.fn();
      await flush();
    }
    now = end;
    await flush();
  }
  return {
    deps,
    captured,
    deleted,
    nativeFrames,
    calls,
    advance,
    setFinish: (f: () => Promise<EncodeResult>) => (finishImpl = f),
    releaseCapture: () => pendingCapture?.(),
  };
}

const flush = () => new Promise<void>((r) => setImmediate(r));

describe('TimelapseRecorder', () => {
  it('takes a frame at start and every interval, then encodes 30 fps / 1280', async () => {
    const s = setup();
    const r = new TimelapseRecorder(s.deps, 1);
    r.start();
    await flush();
    await s.advance(10_000);
    expect(s.captured).toHaveLength(11);
    expect(s.captured[0]).toBe(`/cache/frames/s1/${frameFileName(0)}`);
    expect(r.snapshot.frames).toBe(11);
    expect(r.snapshot.elapsedMs).toBe(10_000);
    const done = await r.stop();
    expect(done.state).toBe('done');
    expect(s.calls).toContain(`finish /out/t.mp4 ${OUTPUT_FPS} ${OUTPUT_LONG_SIDE}`);
    expect(done.result?.frames).toBe(11);
    // frames deleted after success
    expect(s.deleted).toContain('/cache/frames/s1/');
  });

  it('interval 0.5 s / 2 s', async () => {
    for (const [iv, n] of [
      [0.5, 21],
      [2, 6],
    ] as const) {
      const s = setup();
      const r = new TimelapseRecorder(s.deps, iv);
      r.start();
      await s.advance(10_000);
      expect(s.captured).toHaveLength(n);
    }
  });

  it('pause stops frames and the clock; resume continues', async () => {
    const s = setup();
    const r = new TimelapseRecorder(s.deps, 1);
    r.start();
    await s.advance(3_000);
    r.pause();
    expect(r.snapshot).toMatchObject({ state: 'paused', pauseReason: 'user' });
    await s.advance(60_000);
    expect(s.captured).toHaveLength(4);
    expect(r.snapshot.elapsedMs).toBe(3_000);
    r.resume();
    await s.advance(2_000);
    expect(s.captured).toHaveLength(6);
    expect(r.snapshot.elapsedMs).toBe(5_000);
  });

  it('background pauses by itself and does not resume by itself (§3.8)', async () => {
    const s = setup();
    const r = new TimelapseRecorder(s.deps, 1);
    r.start();
    await s.advance(1_000);
    r.onAppStateChange(false);
    expect(r.snapshot).toMatchObject({ state: 'paused', pauseReason: 'background' });
    r.onAppStateChange(true);
    expect(r.snapshot.state).toBe('paused');
  });

  it('stops by itself at 60 minutes and flags it', async () => {
    const s = setup();
    const r = new TimelapseRecorder(s.deps, 2);
    r.start();
    await s.advance(MAX_RECORD_MS + 4_000);
    expect(r.snapshot.state).toBe('done');
    expect(r.snapshot.limitReached).toBe(true);
    expect(s.captured.length).toBe(MAX_RECORD_MS / 2000); // frames at 0,2,…,3598 s; the 3600 s tick stops
  });

  it('a slow capture skips ticks instead of piling up; stop waits for it', async () => {
    const s = setup({ slowCapture: true });
    const r = new TimelapseRecorder(s.deps, 1);
    r.start();
    await s.advance(5_000);
    expect(s.captured).toHaveLength(1);
    const stopping = r.stop();
    s.releaseCapture();
    const done = await stopping;
    expect(done.state).toBe('done');
    expect(s.nativeFrames).toHaveLength(1);
  });

  it('failed encode keeps the frames; Try again re-encodes the kept files', async () => {
    const s = setup({ failFinish: true });
    const r = new TimelapseRecorder(s.deps, 1);
    r.start();
    await s.advance(2_000);
    const failed = await r.stop();
    expect(failed).toMatchObject({ state: 'failed', error: 'codec died' });
    expect(s.deleted).not.toContain('/cache/frames/s1/');
    expect(s.deleted).toContain('/out/t.mp4'); // partial output removed
    expect(r.frameFiles).toHaveLength(3);
    s.setFinish(async () => ({ path: '/out/t.mp4', durationMs: 100, frames: 3, width: 576, height: 1280, skipped: 0 }));
    const ok = await r.retry();
    expect(ok.state).toBe('done');
    expect(s.calls).toContain('encode 3 /out/t.mp4');
  });

  it('no frames → failed without calling native', async () => {
    const s = setup();
    const r = new TimelapseRecorder(s.deps, 1);
    s.deps.captureFrame = () => Promise.reject(new Error('no camera'));
    r.start();
    await s.advance(3_000);
    const res = await r.stop();
    expect(res).toMatchObject({ state: 'failed', error: 'no-frames' });
    expect(s.calls.some((c) => c.startsWith('finish'))).toBe(false);
  });

  it('cancel while making the video drops everything', async () => {
    const s = setup();
    let release: (v: EncodeResult) => void = () => {};
    s.setFinish(() => new Promise((res) => (release = res)));
    const r = new TimelapseRecorder(s.deps, 1);
    r.start();
    await s.advance(1_000);
    const p = r.stop();
    await flush();
    expect(r.snapshot.state).toBe('finishing');
    r.onProgress(0.42);
    expect(r.snapshot.progress).toBe(0.42);
    r.cancel();
    expect(s.calls).toContain('cancel');
    expect(r.snapshot.state).toBe('idle');
    release({ path: '/out/t.mp4', durationMs: 1, frames: 1, width: 1, height: 1, skipped: 0 });
    await p;
    expect(r.snapshot.state).toBe('idle');
    expect(s.deleted).toContain('/cache/frames/s1/');
  });

  it('cannot start twice', () => {
    const s = setup();
    const r = new TimelapseRecorder(s.deps, 1);
    r.start();
    expect(() => r.start()).toThrow();
  });

  it('notifies subscribers', async () => {
    const s = setup();
    const r = new TimelapseRecorder(s.deps, 1);
    const states: string[] = [];
    r.subscribe((x) => states.push(x.state));
    r.start();
    await s.advance(1_000);
    await r.stop();
    expect(states[0]).toBe('recording');
    expect(states).toContain('finishing');
    expect(states.at(-1)).toBe('done');
  });
});

describe('helpers', () => {
  it('10 min at 1 s ≈ 20 s of video (§3.8)', () => {
    expect(expectedVideoMs(10 * 60_000, 1)).toBe(20_000);
  });
  it('300 MB rule', () => {
    expect(hasRoomForTimelapse(299 * 1024 * 1024)).toBe(false);
    expect(hasRoomForTimelapse(300 * 1024 * 1024)).toBe(true);
    expect(hasRoomForTimelapse(NaN)).toBe(false);
  });
  it('clock', () => {
    expect(formatClock(204_000)).toBe('03:24');
    expect(formatClock(3_723_000)).toBe('1:02:03');
    expect(formatClock(-5)).toBe('00:00');
  });
  it('frame names sort', () => {
    expect(frameFileName(7)).toBe('f-000007.jpg');
  });
});
