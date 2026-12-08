import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';

import { routes } from '@/routes';

/** Unknown path (no deep links in 1.0): a way back to Library. Unthemed until 3A. */
export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: '' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Link href={routes.library()}>
          <Text>Library</Text>
        </Link>
      </View>
    </>
  );
}
