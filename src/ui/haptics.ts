import * as Haptics from 'expo-haptics';

/** Light tick on a favourite / chip / segmented change, "success" on save. Never throws. */
export const haptics = {
  tick: () => Haptics.selectionAsync().catch(() => {}),
  success: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}),
  error: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {}),
};
