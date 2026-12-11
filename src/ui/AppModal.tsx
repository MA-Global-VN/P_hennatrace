import { Modal, useWindowDimensions, type ModalProps } from 'react-native';

/**
 * `Modal` that survives a display size (density) change while it is open (B4-20).
 *
 * MainActivity handles `density` itself (no restart, so an unsaved S-08 photo + note stay). A Modal is its own Dialog
 * window, and React Native tells Fabric its size in dp only when the size in pixels changes (`onSizeChanged`): after a
 * density change the pixels are the same, so an open sheet / dialog kept its old dp width (Android emulator: 560 dpi →
 * clipped on the right, 320 dpi → a sheet 411 dp wide on a 540 dp screen). Keying the Modal on the window scale
 * (density) shows it again from scratch. State kept above the Modal (the S-08 draft, the edit form) stays; Modals
 * opened afterwards were always right. Font size changes need no key: dp sizes do not change with them.
 */
export function AppModal(props: ModalProps) {
  const { scale } = useWindowDimensions();
  return <Modal key={scale} {...props} />;
}
