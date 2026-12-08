import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

import { Button } from './Button';
import { Icon, type IconName } from './icons/Icon';
import { Txt } from './Txt';

/**
 * Empty state (mockup Feedback › Empty state): paper-sunken circle holding the art (a pattern drawing or an icon),
 * title (Fraunces `title`), text ink-muted, one main button. S-02 "No designs match", S-10 ×2, S-11.
 * `<EmptyState icon="heart" title="No favorites yet" body="Tap ♡ on any design to keep it here." actionLabel="Browse designs" onAction={…} />`
 */
export function EmptyState({
  title,
  body,
  icon,
  art,
  actionLabel,
  actionIcon,
  onAction,
  actionVariant = 'primary',
  style,
}: {
  title: string;
  body?: string;
  /** Icon in the circle (when no `art`). */
  icon?: IconName;
  /** Drawing in the circle (pattern art) — wins over `icon`. */
  art?: ReactNode;
  actionLabel?: string;
  actionIcon?: IconName;
  onAction?: () => void;
  /** S-02 "Clear all" is a secondary button in the mockup. */
  actionVariant?: 'primary' | 'secondary';
  style?: StyleProp<ViewStyle>;
}) {
  const { colors, radius, space } = useTheme();
  return (
    <View style={[styles.wrap, { paddingHorizontal: space[6], paddingVertical: space[8], gap: space[3] }, style]}>
      <View style={[styles.art, { backgroundColor: colors.paperSunken, borderRadius: radius.pill }]}>{art ?? (icon ? <Icon name={icon} size={56} color={colors.hennaText} /> : null)}</View>
      <Txt variant="title" align="center" accessibilityRole="header">
        {title}
      </Txt>
      {body ? (
        <Txt color="inkMuted" align="center">
          {body}
        </Txt>
      ) : null}
      {actionLabel && onAction ? <Button label={actionLabel} icon={actionIcon} variant={actionVariant} onPress={onAction} style={{ alignSelf: 'center', marginTop: space[2] }} /> : null}
    </View>
  );
}

export type NoteTone = 'neutral' | 'warn' | 'error' | 'success';

/**
 * Note box (mockup `ht-note`): icon + text on henna-soft / paper-sunken. "We'll ask for the camera when you start
 * tracing." (S-01), "No photo-library permission needed." (S-07), "Copies already saved to Photos are not deleted."
 * (S-19); `warn` = turmeric-soft banner ("Recording paused" outside Trace), `error` = danger-text icon (S-07 image errors).
 */
export function Note({ icon = 'info', tone = 'neutral', children, action, style }: { icon?: IconName; tone?: NoteTone; children: ReactNode; action?: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors, radius, space } = useTheme();
  const bg = tone === 'warn' ? colors.turmericSoft : tone === 'success' ? colors.leafSoft : tone === 'error' ? colors.paperSunken : colors.hennaSoft;
  const ic = tone === 'error' ? colors.dangerText : tone === 'success' ? colors.leaf : tone === 'warn' ? colors.ink : colors.hennaText;
  return (
    <View style={[styles.note, { backgroundColor: bg, borderRadius: radius.md, padding: space[3], gap: space[3] }, style]}>
      <Icon name={icon} size={20} color={ic} />
      <View style={{ flex: 1, gap: space[1] }}>{typeof children === 'string' ? <Txt variant="bodySm">{children}</Txt> : children}</View>
      {action}
    </View>
  );
}

/** Thin progress bar (S-14 "Backing up… 64 %"): henna on paper-sunken. `value` 0…1. */
export function ProgressBar({ value, accessibilityLabel }: { value: number; accessibilityLabel?: string }) {
  const { colors, radius } = useTheme();
  const v = Math.max(0, Math.min(1, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(v * 100) }}
      style={[styles.bar, { backgroundColor: colors.paperSunken, borderRadius: radius.pill }]}
    >
      <View style={{ width: `${v * 100}%`, height: '100%', backgroundColor: colors.henna, borderRadius: radius.pill }} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  art: { width: 128, height: 128, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: 4 },
  note: { flexDirection: 'row', alignItems: 'flex-start' },
  bar: { height: 8, overflow: 'hidden', alignSelf: 'stretch' },
});
