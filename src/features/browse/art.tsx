import { Image } from 'expo-image';
import { memo } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { parse, SvgAst, type JsxAST } from 'react-native-svg';

import { composeSvg, getPatternArt } from '@/catalog';
import { appDeps } from '@/services/app';

/**
 * Pattern drawings of the browse screens (S-02 grid, S-02a, S-04, S-10, collections, occasion card). The SVG of a
 * catalog design comes from `composeSvg` (lane 2B) and is parsed ONCE per (id, step, colour) — a cached
 * react-native-svg AST: each design is ≤ 2 `<path>` per step, so a card is a handful of native views and a re-render
 * (♡, filter, theme) re-uses the parsed tree instead of re-reading 5–16 KB of markup (perf-by-design).
 */
const AST_CACHE = new Map<string, JsxAST | null>();
const AST_CACHE_MAX = 400;

function cached(key: string, make: () => string): JsxAST | null {
  let ast = AST_CACHE.get(key);
  if (ast === undefined) {
    try {
      ast = parse(make());
    } catch {
      ast = null;
    }
    if (AST_CACHE.size >= AST_CACHE_MAX) AST_CACHE.delete(AST_CACHE.keys().next().value as string);
    AST_CACHE.set(key, ast);
  }
  return ast;
}

/** Parsed SVG of a catalog design, steps 1…step (default all), earlier steps at `prevOpacity`. Null when unknown. */
export function patternAst(id: string, color: string, step?: number, prevOpacity = 1): JsxAST | null {
  const art = getPatternArt(id);
  if (!art) return null;
  const s = step ?? art.layers.length;
  return cached(`p|${id}|${s}|${color}|${prevOpacity}`, () => composeSvg(id, s, { color, prevOpacity }));
}

/** Any fixed markup (onboarding / safety illustrations), parsed once per key. */
export function markupAst(key: string, make: () => string): JsxAST | null {
  return cached(`m|${key}`, make);
}

/** Tests only. */
export const artCacheSize = () => AST_CACHE.size;

/**
 * A catalog design, contained in its box (the viewBox keeps its 3:4 or 1:1 shape, centred). `scale` = share of the
 * box the drawing fills (mockup `.ht-thumb .ht-pattern` 84 %).
 */
export const PatternArt = memo(function PatternArt({
  id,
  color,
  step,
  prevOpacity,
  scale = 0.84,
}: {
  id: string;
  color: string;
  step?: number;
  prevOpacity?: number;
  scale?: number;
}) {
  const ast = patternAst(id, color, step, prevOpacity);
  if (!ast) return null;
  const pct = `${Math.round(scale * 100)}%`;
  return <SvgAst ast={ast} override={{ width: pct, height: pct }} />;
});

/** Fixed illustration markup at a given size. */
export const MarkupArt = memo(function MarkupArt({ artKey, make, width, height }: { artKey: string; make: () => string; width: number; height: number }) {
  const ast = markupAst(artKey, make);
  if (!ast) return null;
  return <SvgAst ast={ast} override={{ width, height }} />;
});

/**
 * An imported design (S-07 → My designs): its PNG / JPEG in designs/, contained. The file name carries a timestamp +
 * token, so a new import never shows a cached old image (A009 B-50).
 */
export function UserDesignImage({ filePath, style }: { filePath: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.fill, style]}>
      <Image source={{ uri: appDeps.files.uri(filePath) }} style={styles.img} contentFit="contain" recyclingKey={filePath} transition={0} accessibilityIgnoresInvertColors />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  img: { width: '88%', height: '88%' },
});
