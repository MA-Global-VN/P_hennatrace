import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme, valueRowStacked } from '@/theme';

import { Icon, type IconName } from './icons/Icon';
import { Switch } from './Selection';
import { Txt } from './Txt';

/**
 * Settings-style row (mockup Navigation › Settings list, ≥ 56 dp): icon tile, title, subtitle, value on the right
 * ("Hand", "Every 1 s"), chevron when it opens something, or a switch (`switchValue`: the whole row toggles it).
 * `danger` = danger-text title (Delete all data). From 150 % text the value goes under the title.
 */
export function ListRow({
  title,
  subtitle,
  value,
  icon,
  chevron,
  danger,
  switchValue,
  onSwitch,
  onPress,
  right,
  testID,
}: {
  title: string;
  subtitle?: string;
  value?: string;
  icon?: IconName;
  chevron?: boolean;
  danger?: boolean;
  switchValue?: boolean;
  onSwitch?: (v: boolean) => void;
  onPress?: () => void;
  right?: ReactNode;
  testID?: string;
}) {
  const { colors, space, radius } = useTheme();
  const stacked = valueRowStacked(useWindowDimensions().fontScale);
  const isSwitch = switchValue != null;
  const press = isSwitch ? () => onSwitch?.(!switchValue) : onPress;
  const label = [title, subtitle, value].filter(Boolean).join(', ');
  return (
    <Pressable
      testID={testID}
      onPress={press}
      disabled={!press}
      accessibilityRole={isSwitch ? 'switch' : press ? 'button' : 'text'}
      accessibilityState={isSwitch ? { checked: switchValue } : undefined}
      accessibilityLabel={label}
      style={({ pressed }) => [styles.row, { paddingHorizontal: space[4], gap: space[3], opacity: pressed ? 0.7 : 1 }]}
    >
      {icon ? (
        <View style={[styles.tile, { backgroundColor: danger ? colors.paperSunken : colors.hennaSoft, borderRadius: radius.md }]}>
          <Icon name={icon} size={20} color={danger ? colors.dangerText : colors.hennaText} />
        </View>
      ) : null}
      <View style={styles.texts}>
        <Txt variant="label" style={danger ? { color: colors.dangerText } : null}>
          {title}
        </Txt>
        {subtitle ? (
          <Txt variant="bodySm" color="inkMuted">
            {subtitle}
          </Txt>
        ) : null}
        {value && stacked ? (
          <Txt variant="bodySm" color="hennaText">
            {value}
          </Txt>
        ) : null}
      </View>
      {value && !stacked ? (
        <Txt variant="bodySm" color="inkMuted" style={styles.value}>
          {value}
        </Txt>
      ) : null}
      {right}
      {isSwitch ? (
        <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden pointerEvents="none">
          <Switch value={switchValue} />
        </View>
      ) : null}
      {chevron ? <Icon name="chevR" size={20} color={colors.inkMuted} /> : null}
    </Pressable>
  );
}

/** Group of rows on a paper-raised card with hairlines between them (S-13, S-14, S-17). */
export function ListGroup({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors, radius, space } = useTheme();
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <View style={[{ backgroundColor: colors.paperRaised, borderRadius: radius.lg, marginHorizontal: space[4], overflow: 'hidden' }, style]}>
      {items.map((c, i) => (
        <Fragment key={c.key ?? i}>
          {i > 0 ? <View style={[styles.hair, { backgroundColor: colors.line, marginLeft: space[4] }]} /> : null}
          {c}
        </Fragment>
      ))}
    </View>
  );
}

/** Group title above a ListGroup ("TRACING", "YOUR DATA"): overline, ink-muted. */
export function GroupLabel({ children }: { children: string }) {
  const { space } = useTheme();
  return (
    <Txt variant="overline" color="inkMuted" accessibilityRole="header" style={{ marginHorizontal: space[4] + 4, marginTop: space[5], marginBottom: space[2] }}>
      {children}
    </Txt>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  tile: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  texts: { flex: 1, minWidth: 0, gap: 2 },
  value: { flexShrink: 0, maxWidth: '45%', textAlign: 'right' },
  hair: { height: StyleSheet.hairlineWidth },
});
