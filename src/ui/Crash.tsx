/**
 * Last line of defence (product requirement: no crash, no lost data). Two ways an error reaches it:
 * - thrown while rendering → expo-router's `ErrorBoundary` export of app/_layout.tsx shows <CrashScreen>;
 * - thrown in a handler, timer or listener → React Native's global handler, which in a release build closes the app.
 *   `installCrashHandler` routes those to the same screen instead (development keeps the red box).
 * Everything the user saved is already committed in SQLite (every multi-step write is one transaction), so "Reload"
 * re-mounts the screens and re-reads the database; nothing is lost. The error text is never logged: a database error
 * can quote the query's values (user data).
 */
import { useSyncExternalStore } from 'react';
import { Pressable, Text, useColorScheme, View } from 'react-native';

import { t } from '@/i18n';

type Listener = () => void;
let crashed = false;
const listeners = new Set<Listener>();
const emit = () => listeners.forEach((l) => l());

/** Shows the crash screen (from the global handler). */
export function reportCrash(): void {
  crashed = true;
  emit();
}

export function clearCrash(): void {
  crashed = false;
  emit();
}

const subscribe = (l: Listener) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

/** True after an error escaped a handler (until Reload). */
export const isCrashed = () => crashed;

export function useCrashed(): boolean {
  return useSyncExternalStore(subscribe, isCrashed);
}

interface GlobalErrorUtils {
  getGlobalHandler(): (error: unknown, isFatal?: boolean) => void;
  setGlobalHandler(handler: (error: unknown, isFatal?: boolean) => void): void;
}

/**
 * Once per JS runtime. Fatal errors outside rendering show the crash screen instead of closing the app (release);
 * in development the original handler (red box) runs too. Returns the uninstaller (tests).
 */
export function installCrashHandler(
  utils: GlobalErrorUtils | undefined = (globalThis as { ErrorUtils?: GlobalErrorUtils }).ErrorUtils,
  dev = __DEV__,
): () => void {
  if (!utils) return () => {};
  const original = utils.getGlobalHandler();
  utils.setGlobalHandler((error, isFatal) => {
    if (dev || !isFatal) original(error, isFatal);
    else {
      console.error(`Henna Trace: unexpected ${error instanceof Error ? error.name : 'error'} (details not logged)`);
      reportCrash();
    }
  });
  return () => utils.setGlobalHandler(original);
}

/**
 * "Something went wrong" + Reload. Works outside every provider (colours follow the phone); the caller adds the system
 * bars. Unstyled until the mockup's theme lands (3A swaps in the UI kit's Txt / Button).
 */
export function CrashScreen({ onReload }: { onReload: () => void }) {
  const dark = useColorScheme() === 'dark';
  const ink = dark ? '#FFFFFF' : '#000000';
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12, backgroundColor: dark ? '#000000' : '#FFFFFF' }}>
      <Text accessibilityRole="header" style={{ color: ink, fontSize: 20, textAlign: 'center' }}>
        {t('common:crash.title')}
      </Text>
      <Text style={{ color: ink, textAlign: 'center' }}>{t('common:crash.body')}</Text>
      <Pressable accessibilityRole="button" onPress={onReload} style={{ minHeight: 48, justifyContent: 'center', paddingHorizontal: 24 }}>
        <Text style={{ color: ink, fontSize: 16 }}>{t('common:crash.reload')}</Text>
      </Pressable>
    </View>
  );
}
