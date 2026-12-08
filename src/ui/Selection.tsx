import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch as RNSwitch, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

import { segmentedLayout, useTheme } from '@/theme';

import { haptics } from './haptics';
import { Icon, type IconName } from './icons/Icon';
import { TOUCH_MIN } from './touch';
import { Txt } from './Txt';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon?: IconName;
}

/**
 * Segmented control (mockup Inputs › Segmented): paper-sunken track, the chosen option raised (paper-raised). S-10
 * "Favorites | My designs", S-07 crop ratio, S-08 "Drawn on". Each option is a 48 dp radio; from 200 % text the
 * options stack, on a narrow screen the row scrolls.
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
  style,
}: {
  options: SegmentOption<T>[];
  value: T;
  onChange: (v: T) => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors, radius, shadows } = useTheme();
  const { width, fontScale } = useWindowDimensions();
  const layout = segmentedLayout(width, fontScale, options.length);
  const items = options.map((o) => {
    const on = o.value === value;
    return (
      <Pressable
        key={o.value}
        onPress={() => {
          if (!on) {
            haptics.tick();
            onChange(o.value);
          }
        }}
        accessibilityRole="radio"
        accessibilityState={{ selected: on, checked: on }}
        accessibilityLabel={o.label}
        style={[
          styles.seg,
          layout === 'row' && styles.segRow,
          { borderRadius: radius.md - 2 },
          on && { backgroundColor: colors.paperRaised, boxShadow: shadows.card },
        ]}
      >
        {o.icon ? <Icon name={o.icon} size={18} color={on ? colors.ink : colors.inkMuted} /> : null}
        <Txt variant="label" style={{ color: on ? colors.ink : colors.inkMuted, textAlign: 'center' }}>
          {o.label}
        </Txt>
      </Pressable>
    );
  });
  const track = [styles.track, { backgroundColor: colors.paperSunken, borderRadius: radius.md }];
  if (layout === 'scroll')
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel} style={style} contentContainerStyle={[track, styles.row]}>
        {items}
      </ScrollView>
    );
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel} style={[track, layout === 'row' ? styles.row : null, style]}>
      {items}
    </View>
  );
}

/** Switch in the theme colours (on = henna). Use inside `SwitchRow` so the whole row is the 48 dp target. */
export function Switch({ value, onValueChange, disabled, accessibilityLabel }: { value: boolean; onValueChange?: (v: boolean) => void; disabled?: boolean; accessibilityLabel?: string }) {
  const { colors } = useTheme();
  return (
    <RNSwitch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      trackColor={{ false: colors.lineStrong, true: colors.henna }}
      thumbColor={value ? colors.onHenna : colors.paperRaised}
      ios_backgroundColor={colors.lineStrong}
    />
  );
}

/** Radio dot (S-13 picker sheets, S-11 "For" sheet). Decorative — the row is the radio. */
export function RadioDot({ on }: { on: boolean }) {
  const { colors, radius } = useTheme();
  return (
    <View style={[styles.radio, { borderColor: on ? colors.henna : colors.lineStrong, borderRadius: radius.pill }]}>
      {on ? <View style={[styles.radioIn, { backgroundColor: colors.henna, borderRadius: radius.pill }]} /> : null}
    </View>
  );
}

/** A choice row with a radio dot on the left (picker sheets): the whole row (≥ 56 dp) is the target. */
export function RadioRow({ label, detail, selected, onPress, right }: { label: string; detail?: string; selected: boolean; onPress: () => void; right?: ReactNode }) {
  const { space } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected, checked: selected }}
      accessibilityLabel={detail ? `${label}, ${detail}` : label}
      style={({ pressed }) => [styles.radioRow, { gap: space[3], opacity: pressed ? 0.7 : 1 }]}
    >
      <RadioDot on={selected} />
      <View style={{ flex: 1 }}>
        <Txt variant="label">{label}</Txt>
        {detail ? (
          <Txt variant="bodySm" color="inkMuted">
            {detail}
          </Txt>
        ) : null}
      </View>
      {right}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: { padding: 3, gap: 3 },
  row: { flexDirection: 'row' },
  seg: { minHeight: TOUCH_MIN, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  segRow: { flex: 1 },
  radio: { width: 22, height: 22, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioIn: { width: 11, height: 11 },
  radioRow: { minHeight: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4 },
});
