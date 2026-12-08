import { Text, View } from 'react-native';

/**
 * Stand-in for a screen its lane has not built yet (2A frame, unthemed until the mockup lands in 3A): the product.md id
 * and name, so every route can be opened and checked. Delete the import from a route file once its screen is in.
 */
export function Placeholder({ id, name }: { id: string; name: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <Text accessibilityRole="header">{`${id} ${name}`}</Text>
    </View>
  );
}
