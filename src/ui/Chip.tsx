import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { FONT_FAMILY, useTheme } from '@/theme';

import { Icon, type IconName } from './icons/Icon';
import { TOUCH_MIN } from './touch';
import { Txt } from './Txt';

/**
 * Selectable chip (mockup Chips): 36 dp pill inside a 48 dp touch frame. Off = paper-raised + line-strong border;
 * on = turmeric with a check icon (never colour alone). Placement row (S-02), Filters sheet (S-03), Occasion (S-08),
 * My henna filter (S-11). `badge` = number of active filters on the "Filters" chip.
 */
export function Chip({
  label,
  selected = false,
  onPress,
  icon,
  badge,
  accessibilityLabel,
  style,
  testID,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  /** Leading icon when not selected (selected shows the check). */
  icon?: IconName;
  badge?: number;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const { colors, radius, size, space } = useTheme();
  const fg = selected ? colors.onTurmeric : colors.ink;
  const lead: IconName | undefined = selected ? 'check' : icon;
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={accessibilityLabel ?? (badge ? `${label}, ${badge}` : label)}
      accessibilityState={onPress ? { selected } : undefined}
      style={({ pressed }) => [styles.frame, { opacity: pressed ? 0.7 : 1 }, style]}
    >
      <View
        style={[
          styles.chip,
          {
            minHeight: size.chipH,
            borderRadius: radius.pill,
            paddingHorizontal: space[3] + 2,
            backgroundColor: selected ? colors.turmeric : colors.paperRaised,
            borderColor: selected ? colors.turmeric : colors.lineStrong,
          },
        ]}
      >
        {lead ? <Icon name={lead} size={16} color={fg} /> : null}
        <Txt variant="bodySm" style={[styles.label, { color: fg }]}>
          {label}
        </Txt>
        {badge ? (
          <View style={[styles.badge, { backgroundColor: colors.henna, borderRadius: radius.pill }]}>
            <Txt variant="caption" style={{ color: colors.onHenna }}>
              {String(badge)}
            </Txt>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

/** Non-pressable info tag (S-04 "Palm" · "Easy" · "~10 min" · "4 steps"): paper-sunken, optional icon. */
export function Tag({ label, icon, style }: { label: string; icon?: IconName; style?: StyleProp<ViewStyle> }) {
  const { colors, radius, space } = useTheme();
  return (
    <View style={[styles.tag, { backgroundColor: colors.paperSunken, borderRadius: radius.pill, paddingHorizontal: space[3] }, style]}>
      {icon ? <Icon name={icon} size={16} color={colors.inkMuted} /> : null}
      <Txt variant="bodySm" color="ink" style={styles.label}>
        {label}
      </Txt>
    </View>
  );
}

/** One row of chips that scrolls sideways (S-02 placement row) or wraps (`wrap`, S-03 sheet groups). */
export function ChipRow({ children, wrap, style }: { children: ReactNode; wrap?: boolean; style?: StyleProp<ViewStyle> }) {
  const { space } = useTheme();
  if (wrap) return <View style={[styles.wrap, { columnGap: space[2] }, style]}>{children}</View>;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.scroll, { gap: space[2], paddingHorizontal: space[4] }]} style={style}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  frame: { minHeight: TOUCH_MIN, justifyContent: 'center' },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, paddingVertical: 6 },
  label: { fontFamily: FONT_FAMILY[600], flexShrink: 1 },
  badge: { minWidth: 20, height: 20, paddingHorizontal: 6, alignItems: 'center', justifyContent: 'center' },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 32, paddingVertical: 4, alignSelf: 'flex-start' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  scroll: { alignItems: 'center' },
});
