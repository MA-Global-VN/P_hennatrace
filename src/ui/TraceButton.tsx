import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

import { Icon, type IconName } from './icons/Icon';
import { Txt } from './Txt';

/** Locked while recording (Hand|Paper, Flip, camera zoom): 40 % opacity (mockup TraceControls). */
export const TRACE_DIM_OPACITY = 0.4;

/**
 * Round 48 dp control floating over the camera (mockup TraceControls — always dark, never themed): trace-scrim disc,
 * trace-ink icon; `active` = trace-active disc with a dark icon (pin, grid on); `dimmed` = locked while recording —
 * still pressable so the screen can say "Stop recording to change this". `label` draws text instead of an icon ("1×").
 * `children` replaces the content (the line-colour swatch). Also used by S-06 Lightbox with `tone="light"`.
 */
export function TraceButton({
  icon,
  label,
  children,
  onPress,
  onLongPress,
  accessibilityLabel,
  active,
  dimmed,
  tone = 'dark',
  style,
  testID,
}: {
  icon?: IconName;
  label?: string;
  children?: ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  accessibilityLabel: string;
  active?: boolean;
  dimmed?: boolean;
  /** 'light' = Lightbox look: ink at 12 % on white, ink icon. */
  tone?: 'dark' | 'light';
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const { colors, fixed, radius, size } = useTheme();
  const lightTone = tone === 'light';
  const bg = active ? fixed.traceActive : lightTone ? colors.paperSunken : fixed.traceScrim;
  const fg = active ? colors.onTurmeric : lightTone ? fixed.overlayBlack : fixed.traceInk;
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole={active != null ? 'switch' : 'button'}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ ...(active != null ? { checked: !!active } : null), disabled: !!dimmed }}
      style={({ pressed }) => [
        styles.btn,
        { width: size.traceBtn, height: size.traceBtn, borderRadius: radius.pill, backgroundColor: bg, opacity: dimmed ? TRACE_DIM_OPACITY : pressed ? 0.7 : 1 },
        style,
      ]}
    >
      {children ??
        (icon ? (
          <Icon name={icon} size={22} color={fg} />
        ) : label ? (
          <Txt variant="label" maxFontSizeMultiplier={1.3} style={{ color: fg }}>
            {label}
          </Txt>
        ) : null)}
    </Pressable>
  );
}

/** Line-colour swatch inside a TraceButton (S-05 "Màu nét"): 22 dp disc with a thin ring so white shows on white. */
export function ColorSwatch({ color }: { color: string }) {
  const { fixed, radius } = useTheme();
  return <View style={[styles.swatch, { backgroundColor: color, borderRadius: radius.pill, borderColor: fixed.traceInk }]} />;
}

const styles = StyleSheet.create({
  btn: { alignItems: 'center', justifyContent: 'center' },
  swatch: { width: 22, height: 22, borderWidth: 2 },
});
