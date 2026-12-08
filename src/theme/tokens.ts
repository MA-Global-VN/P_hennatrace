import type { TextStyle } from 'react-native';

import raw from '../../design/hennatrace-v1/tokens.json';

/**
 * Design tokens of the Henna Trace design system, read from `design/hennatrace-v1/tokens.json` (the artifact's own
 * tokens.json, version 1796717803-e844 — see design/hennatrace-v1/SOURCE.md). Never typed in by hand: token names
 * become camelCase keys (`paper-raised` → `paperRaised`); a token missing from the JSON fails at import (and in
 * __tests__/tokens.test.ts, which also checks the values against tokens.css).
 */

export type Scheme = 'light' | 'dark';

/** Colours that follow the phone's light / dark theme (25). */
export const COLOR_NAMES = [
  'paper',
  'paper-raised',
  'paper-sunken',
  'line',
  'line-strong',
  'ink',
  'ink-muted',
  'henna',
  'on-henna',
  'henna-text',
  'henna-soft',
  'turmeric',
  'on-turmeric',
  'turmeric-soft',
  'leaf',
  'leaf-soft',
  'danger',
  'on-danger',
  'danger-text',
  'pattern-ink',
  'focus-ring',
  'scrim',
  'toast-bg',
  'on-toast',
] as const;

/**
 * Colours that never change with the theme (9): the Trace screen (always over the camera), the Lightbox (always
 * white) and the four overlay line colours of product.md §3.4.
 */
export const FIXED_NAMES = [
  'trace-scrim',
  'trace-ink',
  'trace-active',
  'record',
  'lightbox-bg',
  'overlay-black',
  'overlay-white',
  'overlay-henna',
  'overlay-red',
] as const;

export type ColorName = (typeof COLOR_NAMES)[number];
export type FixedName = (typeof FIXED_NAMES)[number];

type Camel<S extends string> = S extends `${infer A}-${infer B}` ? `${A}${Camel<Capitalize<B>>}` : S;
export type ColorKey = Camel<ColorName>;
export type FixedKey = Camel<FixedName>;
/** One theme's colours: `colors.paperRaised`, `colors.inkMuted`… */
export type Palette = Record<ColorKey, string>;
/** `fixed.traceScrim`, `fixed.overlayWhite`… */
export type FixedColors = Record<FixedKey, string>;

export const camel = (name: string) => name.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());

const px = (v: string): number => {
  const n = parseFloat(v);
  if (!Number.isFinite(n)) throw new Error(`tokens.json: "${v}" is not a px value`);
  return n;
};

type RawColor = { name: string; value: string | { light: string; dark: string } };
const colorList = raw.color.tokens as RawColor[];

function findColor(name: string): RawColor {
  const tok = colorList.find((t) => t.name === name);
  if (!tok) throw new Error(`tokens.json: colour "${name}" missing`);
  return tok;
}

function buildPalettes(): Record<Scheme, Palette> {
  const light = {} as Palette;
  const dark = {} as Palette;
  for (const name of COLOR_NAMES) {
    const v = findColor(name).value;
    if (typeof v === 'string') throw new Error(`tokens.json: "${name}" should have light / dark values`);
    light[camel(name) as ColorKey] = v.light;
    dark[camel(name) as ColorKey] = v.dark;
  }
  return { light, dark };
}

function buildFixed(): FixedColors {
  const out = {} as FixedColors;
  for (const name of FIXED_NAMES) {
    const v = findColor(name).value;
    if (typeof v !== 'string') throw new Error(`tokens.json: "${name}" should be one fixed value`);
    out[camel(name) as FixedKey] = v;
  }
  return out;
}

export const palettes: Record<Scheme, Palette> = buildPalettes();
export const fixed: FixedColors = buildFixed();

/** product.md §3.4: the four overlay line colours, in the order of the Trace palette. */
export const LINE_COLORS = ['black', 'white', 'henna', 'red'] as const;
export type LineColor = (typeof LINE_COLORS)[number];
export function lineColorHex(c: LineColor): string {
  return fixed[camel(`overlay-${c}`) as FixedKey];
}

// ---------------------------------------------------------------- type

/**
 * Static font files in assets/fonts (OFL, see assets/fonts/README.md). On both platforms a file is its own family —
 * `fontFamily: 'Figtree-SemiBold'`, never `fontWeight` (Android ignores weights of a custom family).
 */
export const FONT_FAMILY = {
  display: 'Fraunces-SemiBold',
  400: 'Figtree-Regular',
  500: 'Figtree-Medium',
  600: 'Figtree-SemiBold',
  700: 'Figtree-Bold',
} as const;
export type FontWeight = 400 | 500 | 600 | 700;

export const TYPE_NAMES = ['display', 'title-lg', 'title', 'heading', 'body', 'label', 'body-sm', 'caption', 'overline'] as const;
export type TypeName = (typeof TYPE_NAMES)[number];
export type TypeKey = Camel<TypeName>;

type RawStyle = { name: string; fontSize: string; lineHeight: string; fontWeight: number; letterSpacing?: string };
type RawGroup = { family: 'display' | 'sans'; styles: RawStyle[] };

/** Text style from the type scale; `letterSpacing` in em becomes dp. Overline is upper-case in the mockup. */
function buildType(): Record<TypeKey, TextStyle> {
  const out = {} as Record<TypeKey, TextStyle>;
  for (const g of raw.type.groups as RawGroup[]) {
    for (const s of g.styles) {
      const size = px(s.fontSize);
      const em = s.letterSpacing ? parseFloat(s.letterSpacing) : 0;
      const family = g.family === 'display' ? FONT_FAMILY.display : FONT_FAMILY[s.fontWeight as FontWeight];
      if (!family) throw new Error(`tokens.json: no static font for ${g.family} ${s.fontWeight}`);
      out[camel(s.name) as TypeKey] = {
        fontFamily: family,
        fontSize: size,
        lineHeight: px(s.lineHeight),
        ...(em ? { letterSpacing: Math.round(em * size * 100) / 100 } : null),
        ...(s.name === 'overline' ? { textTransform: 'uppercase' as const } : null),
      };
    }
  }
  for (const n of TYPE_NAMES) if (!out[camel(n) as TypeKey]) throw new Error(`tokens.json: type style "${n}" missing`);
  return out;
}

export const type: Record<TypeKey, TextStyle> = buildType();

/** One-off text style in the sans family: `font(600, 13, 18)`. */
export function font(weight: FontWeight, size: number, lineHeight: number): TextStyle {
  return { fontFamily: FONT_FAMILY[weight], fontSize: size, lineHeight };
}

// ---------------------------------------------------------------- space, radius, size, shadow

type RawNamed = { name: string; value: string };
function scale<K extends string>(list: RawNamed[], prefix: string): Record<K, number> {
  const out = {} as Record<K, number>;
  for (const t of list) out[t.name.replace(prefix, '') as K] = t.name === 'radius-pill' ? 999 : px(t.value);
  return out;
}

/** space[1|2|3|4|5|6|8] — 4 · 8 · 12 · 16 (screen edge) · 20 · 24 · 32. */
export const space = scale<'1' | '2' | '3' | '4' | '5' | '6' | '8'>(raw.spacing.tokens, 'space-');
/** radius.sm 8 · md 12 · lg 16 (cards) · xl 28 (sheets, dialogs) · pill 999. */
export const radius = scale<'sm' | 'md' | 'lg' | 'xl' | 'pill'>(raw.radius.tokens, 'radius-');
const sizeRaw = scale<'tap-min' | 'button-h' | 'chip-h' | 'tabbar-h' | 'trace-btn' | 'shutter'>(raw.size.tokens, '');
/** size.tapMin 48 · buttonH 52 · chipH 36 · tabbarH 72 · traceBtn 48 · shutter 76. */
export const size = {
  tapMin: sizeRaw['tap-min'],
  buttonH: sizeRaw['button-h'],
  chipH: sizeRaw['chip-h'],
  tabbarH: sizeRaw['tabbar-h'],
  traceBtn: sizeRaw['trace-btn'],
  shutter: sizeRaw.shutter,
} as const;

type RawShadow = { name: string; value: { light: string; dark: string } };
export type Shadows = { card: string; sheet: string };
/** CSS strings for React Native's `boxShadow` (New Architecture). */
export const shadows: Record<Scheme, Shadows> = (() => {
  const list = raw.shadow.tokens as RawShadow[];
  const get = (n: string) => {
    const s = list.find((t) => t.name === n);
    if (!s) throw new Error(`tokens.json: shadow "${n}" missing`);
    return s.value;
  };
  const card = get('shadow-card');
  const sheet = get('shadow-sheet');
  return { light: { card: card.light, sheet: sheet.light }, dark: { card: card.dark, sheet: sheet.dark } };
})();
