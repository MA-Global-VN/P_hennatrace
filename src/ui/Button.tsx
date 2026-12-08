import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme, type Theme } from '@/theme';

import { Icon, type IconName } from './icons/Icon';
import { TOUCH_MIN } from './touch';
import { Txt } from './Txt';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger';

/** Colours of a button variant (mockup `ht-btn`): background, text / icon, border. */
export function buttonLook(variant: ButtonVariant, { colors }: Theme): { bg: string; fg: string; border?: string } {
  switch (variant) {
    case 'primary':
      return { bg: colors.henna, fg: colors.onHenna };
    case 'secondary':
      return { bg: 'transparent', fg: colors.ink, border: colors.lineStrong };
    case 'soft':
      return { bg: colors.hennaSoft, fg: colors.hennaText };
    case 'ghost':
      return { bg: 'transparent', fg: colors.hennaText };
    case 'danger':
      return { bg: colors.danger, fg: colors.onDanger };
  }
}

/** Disabled look (mockup: 38 % opacity). */
export const DISABLED_OPACITY = 0.38;

/**
 * Pill button (mockup Buttons): verb first, sentence case ("Trace on hand"). At most one `primary` per screen; `danger`
 * only for destructive actions (right side of a dialog). Height 52 (`md`) / 48 (`sm`), grows with the text (200 %).
 * `<Button label="Trace on hand" icon="hand" onPress={…} block />`
 */
export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  block,
  disabled,
  loading,
  accessibilityLabel,
  accessibilityHint,
  style,
  testID,
}: {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  icon?: IconName;
  /** Full width of its parent. */
  block?: boolean;
  disabled?: boolean;
  /** Working: spinner instead of the icon, not pressable. */
  loading?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const theme = useTheme();
  const look = buttonLook(variant, theme);
  const off = disabled || loading;
  const h = size === 'md' ? theme.size.buttonH : TOUCH_MIN;
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={off}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!off, busy: !!loading }}
      style={({ pressed }) => [
        styles.btn,
        {
          minHeight: h,
          paddingHorizontal: size === 'md' ? theme.space[6] : theme.space[4],
          borderRadius: theme.radius.pill,
          backgroundColor: look.bg,
          borderColor: look.border ?? 'transparent',
          borderWidth: look.border ? 1.5 : 0,
          opacity: disabled ? DISABLED_OPACITY : pressed ? 0.85 : 1,
        },
        block ? styles.block : null,
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={look.fg} /> : icon ? <Icon name={icon} size={size === 'md' ? 22 : 18} color={look.fg} /> : null}
      <Txt variant="label" style={[{ color: look.fg }, styles.label]}>
        {label}
      </Txt>
    </Pressable>
  );
}

/** Buttons side by side that wrap under each other when the text is large (dialogs, S-08 secondary row). */
export function ButtonRow({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

export type IconButtonTone = 'plain' | 'sunken' | 'raised' | 'accent';

/**
 * Round 48 dp icon button (mockup `ht-iconbtn`): back, close, ♡, ⋯, sort. `tone="accent"` = henna-text icon (♡ on
 * S-04), `raised` = white disc over a pattern image (heart on a card). Always needs an accessibility label.
 */
export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  tone = 'plain',
  color,
  selected,
  disabled,
  style,
  testID,
}: {
  icon: IconName;
  onPress?: () => void;
  accessibilityLabel: string;
  tone?: IconButtonTone;
  /** Icon colour override (theme token value). */
  color?: string;
  /** Toggle buttons (♡): announced as selected. */
  selected?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const { colors, radius } = useTheme();
  const bg = tone === 'sunken' ? colors.paperSunken : tone === 'raised' ? colors.paperRaised : 'transparent';
  const fg = color ?? (tone === 'accent' ? colors.hennaText : colors.ink);
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !!disabled, ...(selected != null ? { selected } : null) }}
      style={({ pressed }) => [styles.icon, { borderRadius: radius.pill, opacity: disabled ? DISABLED_OPACITY : pressed ? 0.6 : 1 }, style]}
    >
      <View style={[styles.iconDisc, { backgroundColor: bg, borderRadius: radius.pill }]}>
        <Icon name={icon} size={22} color={fg} />
      </View>
    </Pressable>
  );
}

/** Text-only action ("Clear all", "Skip", "See 14 designs"): henna-text label in a 48 dp frame. */
export function TextButton({
  label,
  onPress,
  danger,
  disabled,
  style,
  testID,
}: {
  label: string;
  onPress?: () => void;
  danger?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const { colors, space } = useTheme();
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [styles.text, { paddingHorizontal: space[3], opacity: disabled ? DISABLED_OPACITY : pressed ? 0.6 : 1 }, style]}
    >
      <Txt variant="label" style={{ color: danger ? colors.dangerText : colors.hennaText }}>
        {label}
      </Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 10, alignSelf: 'flex-start' },
  block: { alignSelf: 'stretch' },
  label: { textAlign: 'center', flexShrink: 1 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  icon: { width: TOUCH_MIN, height: TOUCH_MIN, alignItems: 'center', justifyContent: 'center' },
  iconDisc: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  text: { minHeight: TOUCH_MIN, minWidth: TOUCH_MIN, justifyContent: 'center', alignItems: 'center' },
});
