# src/ui — Henna Trace UI kit (3A)

Built from the mockup's component cards (`design/hennatrace-v1/components/*`, classes `ht-*` of bundle.css), structure
copied from A010 (Sheet / SheetFrame / ConfirmDialog / keyboard room). All TypeScript, colours from `useTheme()` only,
no database. Import from `@/ui`. `Crash.tsx` (2A) stays theme-free on purpose.

| Area | Components |
|---|---|
| Root | `AppRoot ready` — ThemeProvider + SystemBars + fonts + splash + ToastHost (see "Root wiring") |
| Text / icons | `Txt variant color align` (≤ 200 %) · `Icon name size color` — 61 icons, same names as `HennaTrace.icon` (`ICON_NAMES`) |
| Buttons | `Button label variant=primary\|secondary\|soft\|ghost\|danger size=md\|sm icon block disabled loading` · `ButtonRow` · `IconButton icon accessibilityLabel tone=plain\|sunken\|raised\|accent selected` · `TextButton label danger` |
| Chips | `Chip label selected onPress icon badge` (selected = turmeric + check) · `Tag label icon` · `ChipRow wrap` |
| Cards | `Card onPress` · `PatternCard name meta art favorite onToggleFavorite onPress aspectRatio` (art = the caller's pattern SVG) |
| Lists | `ListGroup` · `ListRow title subtitle value icon chevron danger switchValue onSwitch onPress right` · `GroupLabel` |
| Choices | `Segmented options value onChange` · `Switch` · `RadioRow label detail selected onPress` · `RadioDot` |
| Fields | `TextField label value help error leadingIcon showCount maxLength multiline ref` |
| Overlays | `Sheet visible onClose title subtitle footer dirty discard` (Modal) · `SheetFrame` (route as formSheet) · `SheetSurface/Header/Footer` · `ConfirmDialog title body confirmLabel destructive single onCancel onConfirm` · `DiscardDialog` · `useDiscardGuard(dirty, wording)` |
| Feedback | `showToast({ message, icon, action, tone: default\|trace\|error, duration })` (2 s) · `useToastOffset(px)` / `TAB_TOAST_OFFSET` · `ToastCard` · `EmptyState title body icon art actionLabel onAction actionVariant` · `Note icon tone children action` · `ProgressBar value` |
| Trace | `TraceButton icon label accessibilityLabel active dimmed tone=dark\|light onPress onLongPress` (48 dp, fixed colours) · `ColorSwatch color` |
| Tabs | `useTabBarOptions()` · `TabIcon name focused` · `TAB_ICONS` (route → icon) |

Rules kept by `__tests__/kitRules.test.ts`: 48 dp frames (no hitSlop), no `@/db` / `@/services` import, no hex /
rgba colours and no font file names in the kit, icon set = the bundle's 61 icons.

Icons are generated: `src/ui/icons/paths.ts` from `design/hennatrace-v1/components/bundle.js` (`var ICONS`) — rerun the
generator (scratch script `gen_icons.py`, logic: parse each `<path|circle|rect>` of an entry) if the design system changes.

## Root wiring (coordinator, app/_layout.tsx — not done by 3A, outside its files)

```tsx
import { keepSplash } from '@/theme';
import { AppRoot, TAB_ICONS, TabIcon, useTabBarOptions } from '@/ui';
keepSplash(); // module level, before RootLayout
// RootLayout: no early `return null` while the database opens —
<GestureHandlerRootView style={{ flex: 1 }}><SafeAreaProvider>
  <AppRoot ready={dbState !== 'opening'}>{crashed ? <CrashScreen …/> : dbState === 'failed' ? <DatabaseError …/> : <RootStack key={mount} />}</AppRoot>
</SafeAreaProvider></GestureHandlerRootView>
// (tabs)/_layout.tsx:
const opts = useTabBarOptions();
<Tabs screenOptions={({ route }) => ({ ...opts, tabBarIcon: ({ focused }) => <TabIcon name={TAB_ICONS[route.name as keyof typeof TAB_ICONS]} focused={focused} /> })}>
```
RootStack `contentStyle: { backgroundColor: colors.paper }` and header colours from `useTheme()`; S-03 / S-08 can become
`presentation: 'formSheet'` + `SheetFrame`.
