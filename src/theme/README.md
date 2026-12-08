# src/theme — Henna Trace theme (3A)

Tokens are read from `design/hennatrace-v1/tokens.json` (the design-system artifact's own file, see
`design/hennatrace-v1/SOURCE.md`); `__tests__/tokens.test.ts` keeps them equal to the mockup CSS (`tokens.css`).
Never type a colour, size or font name by hand.

- `useTheme()` → `{ scheme, dark, colors, fixed, shadows, type, space, radius, size }`
  - `colors` (24, follow the phone): `paper, paperRaised, paperSunken, line, lineStrong, ink, inkMuted, henna, onHenna,
    hennaText, hennaSoft, turmeric, onTurmeric, turmericSoft, leaf, leafSoft, danger, onDanger, dangerText, patternInk,
    focusRing, scrim, toastBg, onToast` — usage of each in tokens.json (`usage`) and design/hennatrace-v1/README.md.
  - `fixed` (9, same in both themes): `traceScrim, traceInk, traceActive, record, lightboxBg, overlayBlack, overlayWhite,
    overlayHenna, overlayRed`. `lineColorHex('black'|'white'|'henna'|'red')` (product.md §3.4, `LINE_COLORS` order).
  - `type`: `display, titleLg, title` (Fraunces-SemiBold) · `heading, body, label, bodySm, caption, overline` (Figtree
    400–700). `font(weight, size, lineHeight)` for a one-off. Weights are separate families — never `fontWeight`.
  - `space[1|2|3|4|5|6|8]` · `radius.sm|md|lg|xl|pill` · `size.tapMin|buttonH|chipH|tabbarH|traceBtn|shutter` ·
    `shadows.card|sheet` (CSS strings for `boxShadow`).
- `ThemeProvider mode="system|light|dark"` (root = system; no in-app Appearance setting in 1.0). `withAlpha(hex, a)`,
  `contrastRatio(a, b)`.
- Text size (`textScale.ts`): text grows to **200 % and no further** (`MAX_FONT_SCALE`, Txt / TextField set it);
  `gridColumns(fontScale)` → 1 column from 160 %; `segmentedLayout`, `valueRowStacked`, `atLeastScale` (Android 1.2999).
- System bars: `<SystemBars />` (root; status bar + Android navigation bar buttons via `modules/system-bars`, window
  colour) follows the theme; **`<ForcedSystemBars surface="dark" />` on S-05 Trace, `surface="light"` on S-06 Lightbox**
  (while focused; newest wins).
- Fonts: `assets/fonts/*.ttf` embedded by app.json `expo-font` and loaded by `useAppFonts()`. Splash: `keepSplash()` /
  `hideSplash()` (idempotent); `AppRoot` in `@/ui` does both for the root layout.
