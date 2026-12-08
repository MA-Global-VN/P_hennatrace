import { StyleSheet, View } from 'react-native';

import { FONT_FAMILY, useTheme } from '@/theme';

import { Icon, type IconName } from './icons/Icon';

/** Tab order of product.md §4 and the mockup's tab bar: Library · Favorites · My henna · Settings. */
export const TAB_ICONS = { index: 'library', favorites: 'heart', 'my-henna': 'hand', settings: 'settings' } as const satisfies Record<string, IconName>;

/** Tab icon: the selected one sits in a henna-soft pill, henna-text; Favorites shows a filled heart when selected. */
export function TabIcon({ name, focused }: { name: IconName; focused: boolean }) {
  const { colors, radius } = useTheme();
  const icon: IconName = focused && name === 'heart' ? 'heartFill' : name;
  return (
    <View style={[styles.pill, { borderRadius: radius.pill, backgroundColor: focused ? colors.hennaSoft : 'transparent' }]}>
      <Icon name={icon} size={24} color={focused ? colors.hennaText : colors.inkMuted} />
    </View>
  );
}

/**
 * screenOptions for app/(tabs)/_layout.tsx (mockup Navigation › Tab bar, 72 dp + safe area):
 * `<Tabs screenOptions={({ route }) => ({ ...tabBarOptions, tabBarIcon: ({ focused }) => <TabIcon name={TAB_ICONS[route.name]} focused={focused} /> })}>`.
 */
export function useTabBarOptions() {
  const { colors, size, type } = useTheme();
  return {
    headerShown: false,
    tabBarActiveTintColor: colors.hennaText,
    tabBarInactiveTintColor: colors.inkMuted,
    tabBarStyle: { backgroundColor: colors.paperRaised, borderTopColor: colors.line, minHeight: size.tabbarH },
    tabBarLabelStyle: { ...type.caption, fontFamily: FONT_FAMILY[600] },
    tabBarItemStyle: { paddingTop: 6 },
    sceneStyle: { backgroundColor: colors.paper },
  } as const;
}

const styles = StyleSheet.create({
  pill: { width: 64, height: 32, alignItems: 'center', justifyContent: 'center' },
});
