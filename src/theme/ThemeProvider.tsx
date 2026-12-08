import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { Appearance, useColorScheme } from 'react-native';

import { fixed, palettes, radius, shadows, size, space, type, type FixedColors, type Palette, type Scheme, type Shadows } from './tokens';

export interface Theme {
  scheme: Scheme;
  dark: boolean;
  /** Colours of this theme (follow the phone). */
  colors: Palette;
  /** Trace / Lightbox / overlay colours — the same in both themes. */
  fixed: FixedColors;
  shadows: Shadows;
  type: typeof type;
  space: typeof space;
  radius: typeof radius;
  size: typeof size;
}

export function themeFor(scheme: Scheme): Theme {
  return { scheme, dark: scheme === 'dark', colors: palettes[scheme], fixed, shadows: shadows[scheme], type, space, radius, size };
}

export const THEMES: Record<Scheme, Theme> = { light: themeFor('light'), dark: themeFor('dark') };

/** product.md §5.0: the app follows the phone (no in-app Appearance setting in 1.0). */
export type ThemeMode = 'system' | Scheme;

export function resolveScheme(mode: ThemeMode, system: string | null | undefined): Scheme {
  if (mode === 'light' || mode === 'dark') return mode;
  return system === 'dark' ? 'dark' : 'light';
}

const ThemeCtx = createContext<Theme | null>(null);

/**
 * Light / dark from the phone. Nest one with `mode="dark"` / `"light"` to force a subtree (tests, a gallery). The Trace
 * and Lightbox screens do not need it: they draw with `fixed` colours and force the system bars (`ForcedSystemBars`).
 */
export function ThemeProvider({ mode = 'system', children }: { mode?: ThemeMode; children: ReactNode }) {
  const system = useColorScheme();
  const scheme = resolveScheme(mode, system);
  const value = useMemo(() => THEMES[scheme], [scheme]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

/**
 * Current theme. Only the context — no `useColorScheme()` per component (A010 perf3). Outside a provider (unit tests,
 * the crash screen before the root mounts) it is the phone's scheme at render time.
 */
export function useTheme(): Theme {
  return useContext(ThemeCtx) ?? THEMES[Appearance.getColorScheme() === 'dark' ? 'dark' : 'light'];
}

/** '#9A4A1C' + 0.12 → 'rgba(154,74,28,0.12)'. Anything not #rrggbb comes back unchanged. */
export function withAlpha(hex: string, alpha: number): string {
  const h = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return hex;
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}
