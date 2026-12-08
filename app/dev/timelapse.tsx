import { ImageFormat, Skia } from '@shopify/react-native-skia';
import { Directory, File, Paths } from 'expo-file-system';
import { Redirect, useLocalSearchParams } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useRef, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { loadImage, makeLineArt } from '@/lineart/lineart';
import { DETAIL_DEFAULT, LINEART_MAX_LONG_SIDE, PREVIEW_LONG_SIDE } from '@/lineart/params';
import { makeTestPhotos } from '@/lineart/testPhotos';
import { composeMockSvg, MOCK_VIEWBOX } from '@/overlay/mockDesign';
import { renderOverlayRGBA } from '@/overlay/renderOverlay';
import { fitTransform } from '@/overlay/math';
import { OUTPUT_FPS, OUTPUT_LONG_SIDE } from '@/timelapse/recorder';

import { HennaTimelapse } from '../../modules/henna-timelapse';

/**
 * Lane 2D self-test without a camera (iOS Simulator / CI, emulator): draws JPEG frames with Skia, encodes them with
 * the native henna-timelapse module (session API + stateless encode + cancel), runs line art and the overlay
 * burn-in renderer, plays the MP4. Writes everything to cache/2d-selftest.json (CI reads the app container) and logs
 * "[2D] selftest …". `hennatrace://dev/timelapse?auto=1`. Release builds only with EXPO_PUBLIC_DEV_BENCH=1.
 */
const BENCH = __DEV__ || process.env.EXPO_PUBLIC_DEV_BENCH === '1';
const FRAMES = 90;

type Report = Record<string, unknown>;

function log(...a: unknown[]) {
  console.log('[2D] selftest', ...a);
}

/** Portrait 720×1280 frame i: rotating henna design over a moving gradient + a frame counter bar. */
function drawFrames(dir: Directory, n: number): string[] {
  const w = 720;
  const h = 1280;
  const svg = Skia.SVG.MakeFromString(composeMockSvg('all', { color: '#7A3B12' }));
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const surf = Skia.Surface.Make(w, h);
    if (!surf) throw new Error('no raster surface');
    const c = surf.getCanvas();
    const bg = Skia.Paint();
    const t = i / n;
    bg.setShader(
      Skia.Shader.MakeLinearGradient(
        { x: 0, y: 0 },
        { x: w, y: h },
        [Skia.Color(`rgb(${224 - 40 * t},${172 - 30 * t},133)`), Skia.Color('#B98059')],
        null,
        0,
      ),
    );
    c.drawRect(Skia.XYWHRect(0, 0, w, h), bg);
    if (svg) {
      c.save();
      c.translate(w / 2, h / 2);
      c.rotate(360 * t, 0, 0);
      const k = (w * 0.7) / MOCK_VIEWBOX.width;
      c.scale(k, k);
      c.translate(-MOCK_VIEWBOX.width / 2, -MOCK_VIEWBOX.height / 2);
      c.drawSvg(svg, MOCK_VIEWBOX.width, MOCK_VIEWBOX.height);
      c.restore();
    }
    const bar = Skia.Paint();
    bar.setColor(Skia.Color('#1A1A1A'));
    c.drawRect(Skia.XYWHRect(0, h - 40, (w * (i + 1)) / n, 40), bar);
    surf.flush();
    const f = new File(dir, `f-${String(i).padStart(6, '0')}.jpg`);
    f.create({ overwrite: true });
    f.write(surf.makeImageSnapshot().encodeToBytes(ImageFormat.JPEG, 85));
    out.push(f.uri);
  }
  return out;
}

async function run(report: Report): Promise<void> {
  const native = HennaTimelapse;
  report.platform = `${Platform.OS} ${String(Platform.Version)}`;
  report.native = native != null;
  if (!native) throw new Error('HennaTimelapse native module missing');

  const dir = new Directory(Paths.cache, 'selftest-frames');
  if (dir.exists) dir.delete();
  dir.create({ intermediates: true });
  let t = performance.now();
  const frames = drawFrames(dir, FRAMES);
  report.drawFramesMs = Math.round(performance.now() - t);

  // 1) Session API (what the recorder uses): start → addFrame × n → finish.
  const progress: number[] = [];
  const sub = native.addListener('onProgress', (e) => {
    const q = Math.round(e.progress * 4) / 4;
    if (!progress.includes(q)) progress.push(q);
  });
  native.start(dir.uri);
  for (const f of frames) native.addFrame(f);
  const out1 = new File(Paths.cache, 'selftest-session.mp4');
  t = performance.now();
  const r1 = await native.finish(out1.uri, OUTPUT_FPS, OUTPUT_LONG_SIDE);
  report.session = { ...r1, ms: Math.round(performance.now() - t), bytes: out1.size, progress };
  sub.remove();
  native.reset();

  // 2) Stateless encode ("Try again" after a restart) with one unreadable file in the middle → skipped = 1.
  const bad = new File(dir, 'broken.jpg');
  bad.create({ overwrite: true });
  bad.write('not a jpeg');
  const withBad = [...frames.slice(0, 30), bad.uri, ...frames.slice(30, 60)];
  const out2 = new File(Paths.cache, 'selftest-encode.mp4');
  t = performance.now();
  const r2 = await native.encode(withBad, out2.uri, OUTPUT_FPS, OUTPUT_LONG_SIDE);
  report.encode = { ...r2, ms: Math.round(performance.now() - t) };

  // 3) Cancel mid-encode → ERR_CANCELLED, no partial file.
  const big = Array.from({ length: 600 }, (_, i) => frames[i % frames.length]!);
  const out3 = new File(Paths.cache, 'selftest-cancel.mp4');
  if (out3.exists) out3.delete();
  const p3 = native.encode(big, out3.uri, OUTPUT_FPS, OUTPUT_LONG_SIDE);
  setTimeout(() => native.cancel(), 300);
  try {
    await p3;
    report.cancel = 'not cancelled (finished first)';
  } catch (e) {
    report.cancel = { error: String(e), fileLeft: out3.exists };
  }

  // 4) Line art on drawn photos (preview + full size, both polarities).
  const la: string[] = [];
  for (const uri of makeTestPhotos()) {
    const img = await loadImage(uri);
    for (const invert of [false, true]) {
      const a = performance.now();
      const prev = makeLineArt(img, { detail: DETAIL_DEFAULT, invert, maxLongSide: PREVIEW_LONG_SIDE });
      const b = performance.now();
      const full = makeLineArt(img, { detail: DETAIL_DEFAULT, invert, maxLongSide: LINEART_MAX_LONG_SIDE });
      const png = full.encodeToBytes(ImageFormat.PNG, 100);
      const c = performance.now();
      const name = uri.split('/').pop()!;
      const f = new File(uri.replace(/\.jpg$/, invert ? '-inv.png' : '-lines.png'));
      f.create({ overwrite: true });
      f.write(png);
      la.push(`${name} inv=${invert} preview ${prev.width()}x${prev.height()} ${Math.round(b - a)}ms full ${full.width()}x${full.height()} ${Math.round(c - b)}ms`);
    }
  }
  report.lineart = la;

  // 5) Overlay burn-in renderer (offscreen Skia → RGBA) at photo size.
  t = performance.now();
  const view = { width: 390, height: 844 };
  const rgba = renderOverlayRGBA({
    source: { kind: 'svg', svg: composeMockSvg('all', { color: '#FFFFFF' }) },
    design: MOCK_VIEWBOX,
    transform: fitTransform(view, MOCK_VIEWBOX),
    rotation: 0,
    opacity: 0.55,
    out: { width: 1920, height: 2560 },
    viewToOut: [1920 / 390, 0, 0, 1920 / 390, 0, 0],
  });
  report.burnIn = rgba ? { w: rgba.width, h: rgba.height, bytes: rgba.buffer.byteLength, ms: Math.round(performance.now() - t) } : 'null';

  dir.delete();
}

export default function DevTimelapseScreen() {
  if (!BENCH) return <Redirect href="/" />;
  return <SelfTest />;
}

function SelfTest() {
  const { auto } = useLocalSearchParams<{ auto?: string }>();
  const [report, setReport] = useState<Report>({});
  const [state, setState] = useState<'idle' | 'running' | 'done' | 'failed'>('idle');
  const started = useRef(false);
  const videoUri = state === 'done' ? new File(Paths.cache, 'selftest-session.mp4').uri : null;
  const player = useVideoPlayer(videoUri, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  useEffect(() => {
    if (!videoUri) return;
    const sub = player.addListener('statusChange', (e) => {
      log('video', e.status, player.duration.toFixed(2));
      setReport((r) => {
        const next = { ...r, video: { status: e.status, durationS: Number(player.duration.toFixed(3)), error: e.error?.message ?? null } };
        writeReport(next);
        return next;
      });
    });
    return () => sub.remove();
  }, [player, videoUri]);

  useEffect(() => {
    if (auto !== '1' || started.current) return;
    started.current = true;
    setState('running');
    const r: Report = { startedAt: new Date().toISOString() };
    void run(r)
      .then(() => {
        r.result = 'ok';
        setState('done');
      })
      .catch((e: unknown) => {
        r.result = `failed: ${String(e)}`;
        setState('failed');
      })
      .finally(() => {
        writeReport(r);
        setReport({ ...r });
        log(JSON.stringify(r));
      });
  }, [auto]);

  return (
    <ScrollView contentContainerStyle={styles.pad}>
      <Text style={styles.h}>2D self-test: {state}</Text>
      <Text selectable style={styles.mono}>
        {JSON.stringify(report, null, 1)}
      </Text>
      {videoUri ? (
        <View style={styles.videoBox}>
          <VideoView player={player} style={styles.video} nativeControls={false} />
        </View>
      ) : null}
    </ScrollView>
  );
}

function writeReport(r: Report) {
  try {
    const f = new File(Paths.cache, '2d-selftest.json');
    f.create({ overwrite: true });
    f.write(JSON.stringify(r, null, 1));
  } catch {
    // report stays on screen
  }
}

const styles = StyleSheet.create({
  pad: { padding: 12, paddingBottom: 48, backgroundColor: '#fff' },
  h: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  mono: { fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }), fontSize: 10 },
  videoBox: { marginTop: 12, width: 144, height: 256, backgroundColor: '#000' },
  video: { width: 144, height: 256 },
});
