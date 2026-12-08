import { BlendMode, Canvas, Group, Path, Picture, Skia, type SkImage, type SkPicture } from '@shopify/react-native-skia';
import { useMemo } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';

import { gridPathData } from './grid';
import { GRID_OPACITY, overlayMatrix, type Affine, type OverlayTransform, type Size } from './math';

/** Skia 3×3 row-major from our affine. */
export function toSkMatrixValues(m: Affine): number[] {
  'worklet';
  return [m[0], m[2], m[4], m[1], m[3], m[5], 0, 0, 1];
}

/**
 * What is drawn: a catalog SVG (colour + earlier steps already composed by `composeSvg`), or an imported design
 * (line-art PNG / kept photo, src/lineart) optionally re-tinted to the line colour.
 */
export type DesignSource = { kind: 'svg'; svg: string } | { kind: 'image'; image: SkImage; tint?: string | null };

/**
 * Records the design once into an SkPicture: moving / zooming only replays it with a new matrix (no SVG DOM walk
 * per frame). `null` when the SVG can't be parsed.
 */
export function recordDesignPicture(source: DesignSource, design: Size): SkPicture | null {
  const rec = Skia.PictureRecorder();
  const canvas = rec.beginRecording(Skia.XYWHRect(0, 0, design.width, design.height));
  if (source.kind === 'svg') {
    const dom = Skia.SVG.MakeFromString(source.svg);
    if (!dom) return null;
    canvas.drawSvg(dom, design.width, design.height);
  } else {
    const paint = Skia.Paint();
    // Line art is black on transparent: srcIn keeps its alpha and takes the line colour.
    if (source.tint) paint.setColorFilter(Skia.ColorFilter.MakeBlend(Skia.Color(source.tint), BlendMode.SrcIn));
    const img = source.image;
    canvas.drawImageRect(img, Skia.XYWHRect(0, 0, img.width(), img.height()), Skia.XYWHRect(0, 0, design.width, design.height), paint);
  }
  return rec.finishRecordingAsPicture();
}

/** Shorthand for a catalog SVG. */
export function recordSvgPicture(svg: string, design: Size): SkPicture | null {
  return recordDesignPicture({ kind: 'svg', svg }, design);
}

export type DesignOverlayProps = {
  source: DesignSource;
  /** Design box: SVG viewBox size, or the imported image's pixel size. */
  design: Size;
  transform: SharedValue<OverlayTransform>;
  /** Snapped rotation from useOverlayGestures (degrees). */
  displayRotation: SharedValue<number>;
  /** 0.1–1. */
  opacity: number;
  showGrid: boolean;
  /** Grid colour (= line colour, §3.4). */
  lineColor: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * Full-screen Skia canvas that draws the design over the camera (§3.4). Touch-transparent: put it inside the
 * GestureDetector of useOverlayGestures together with the camera view.
 */
export function DesignOverlay({ source, design, transform, displayRotation, opacity, showGrid, lineColor, style }: DesignOverlayProps) {
  const picture = useMemo(() => recordDesignPicture(source, design), [source, design]);
  const grid = useMemo(() => {
    const p = gridPathData(design);
    return { fine: Skia.Path.MakeFromSVGString(p.fine), axes: Skia.Path.MakeFromSVGString(p.axes) };
  }, [design]);
  // Group opacity through a layer: overlapping strokes don't double up, and Picture ignores a plain paint alpha.
  const layer = useMemo(() => {
    const paint = Skia.Paint();
    paint.setAlphaf(Math.min(1, Math.max(0, opacity)));
    return paint;
  }, [opacity]);

  const matrix = useDerivedValue(() => {
    return Skia.Matrix(toSkMatrixValues(overlayMatrix(transform.value, design, displayRotation.value)));
  });
  // Grid lines stay ~1 dp whatever the zoom.
  const gridStroke = useDerivedValue(() => 1 / Math.max(0.01, transform.value.scale));
  const axisStroke = useDerivedValue(() => 2 / Math.max(0.01, transform.value.scale));

  return (
    <Canvas style={[StyleSheet.absoluteFill, style]} pointerEvents="none">
      <Group matrix={matrix}>
        {showGrid && grid.fine && grid.axes ? (
          <Group opacity={GRID_OPACITY} color={lineColor} style="stroke">
            <Path path={grid.fine} strokeWidth={gridStroke} />
            <Path path={grid.axes} strokeWidth={axisStroke} />
          </Group>
        ) : null}
        {picture ? (
          <Group layer={layer}>
            <Picture picture={picture} />
          </Group>
        ) : null}
      </Group>
    </Canvas>
  );
}
