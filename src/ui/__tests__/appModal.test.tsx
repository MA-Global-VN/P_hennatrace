/**
 * B4-20: a Modal open during a display size (density) change is shown again, so React Native sizes it in the new dp.
 * Renderer: `test-renderer` (React 19, shipped with jest-expo).
 */
import { act, useState } from 'react';
import { Text, View } from 'react-native';
import { createRoot } from 'test-renderer';

import { AppModal } from '../AppModal';

let mockScale = 2.625;
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  __esModule: true,
  default: () => ({ width: 411, height: 914, scale: mockScale, fontScale: 1 }),
}));

let mounts = 0;
function Probe() {
  const [id] = useState(() => ++mounts); // the initializer runs once per mount
  return <Text>{`mount ${id}`}</Text>;
}

const tree = () => (
  <View>
    <AppModal visible transparent>
      <Probe />
    </AppModal>
  </View>
);

const mountText = (root: ReturnType<typeof createRoot>) =>
  root.container.queryAll((n) => n.type === 'Text').map((n) => String(n.props.children));

it('remounts the Modal content when the density changes, not otherwise', async () => {
  mounts = 0;
  mockScale = 2.625;
  const root = createRoot();
  await act(async () => root.render(tree()));
  expect(mountText(root)).toEqual(['mount 1']);

  // Same density (e.g. a font size change): the open Modal stays as it is.
  await act(async () => root.render(tree()));
  expect(mountText(root)).toEqual(['mount 1']);

  // Display size changed: new density → the Modal is created again.
  mockScale = 3.5;
  await act(async () => root.render(tree()));
  expect(mountText(root)).toEqual(['mount 2']);
});
