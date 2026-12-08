import {
  useExclusiveGestures,
  useLongPressGesture,
  usePanGesture,
  usePinchGesture,
  useRotationGesture,
  useSimultaneousGestures,
  useTapGesture,
} from 'react-native-gesture-handler';
import { useDerivedValue, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { applyPan, applyPinchRotate, fitScale, fitTransform, snapRotation, type OverlayTransform, type Size } from './math';

export type OverlayGestureOptions = {
  transform: SharedValue<OverlayTransform>;
  /** Design viewBox size. */
  design: SharedValue<Size>;
  /** Size of the area the gesture detector covers (= camera view). */
  view: SharedValue<Size>;
  /** positionLocked (§3.5): drag / pinch / twist / double-tap are ignored; taps still reach the camera. */
  locked: SharedValue<boolean>;
  /** Single tap anywhere (camera focus + metering at the point). JS thread. */
  onTap?: (x: number, y: number) => void;
  /** 1 s hold (AE/AF lock). JS thread. */
  onLongPress?: (x: number, y: number) => void;
  /** Rotation entered a right-angle snap — fire the light haptic. JS thread. */
  onSnap?: () => void;
  /** Double tap reset the design to the fitted default. JS thread. */
  onReset?: () => void;
  /** A move / pinch / twist ended — persist the transform. JS thread. */
  onChangeEnd?: (t: OverlayTransform) => void;
};

/**
 * All gestures of the Trace / Lightbox surface (§3.4–3.6) as one composed gesture for a v3 `GestureDetector` that
 * wraps the camera view and the overlay canvas. Everything runs on the UI thread; `transform.rotation` keeps the raw
 * angle while twisting — read `displayRotation` (snapped) for drawing.
 */
export function useOverlayGestures(o: OverlayGestureOptions) {
  const { transform, design, view, locked } = o;
  const { onTap, onLongPress, onSnap, onReset, onChangeEnd } = o;
  const snapped = useSharedValue(true);
  const enabled = useDerivedValue(() => !locked.get());

  const displayRotation = useDerivedValue(() => snapRotation(transform.get().rotation).rotation);

  const endChange = () => {
    'worklet';
    const s = snapRotation(transform.get().rotation);
    transform.set({ ...transform.get(), rotation: s.rotation });
    if (onChangeEnd) scheduleOnRN(onChangeEnd, transform.get());
  };

  const pan = usePanGesture({
    enabled,
    maxPointers: 1,
    onUpdate: (e) => {
      transform.set(applyPan(transform.get(), e.changeX, e.changeY));
    },
    onDeactivate: () => endChange(),
  });

  const pinch = usePinchGesture({
    enabled,
    onUpdate: (e) => {
      const fit = fitScale(view.get(), design.get());
      transform.set(applyPinchRotate(transform.get(), e.scaleChange, 0, e.focalX, e.focalY, fit));
    },
    onDeactivate: () => endChange(),
  });

  const rotation = useRotationGesture({
    enabled,
    onUpdate: (e) => {
      const fit = fitScale(view.get(), design.get());
      const next = applyPinchRotate(transform.get(), 1, e.rotationChange, e.anchorX, e.anchorY, fit);
      transform.set(next);
      const s = snapRotation(next.rotation).snapped;
      if (s && !snapped.get() && onSnap) scheduleOnRN(onSnap);
      snapped.set(s);
    },
    onDeactivate: () => endChange(),
  });

  const doubleTap = useTapGesture({
    enabled,
    numberOfTaps: 2,
    onActivate: () => {
      transform.set(fitTransform(view.get(), design.get(), transform.get().flipH));
      if (onReset) scheduleOnRN(onReset);
      if (onChangeEnd) scheduleOnRN(onChangeEnd, transform.get());
    },
  });

  const longPress = useLongPressGesture({
    minDuration: 1000,
    onActivate: (e) => {
      if (onLongPress) scheduleOnRN(onLongPress, e.x, e.y);
    },
  });

  const singleTap = useTapGesture({
    onActivate: (e) => {
      if (onTap) scheduleOnRN(onTap, e.x, e.y);
    },
  });

  const taps = useExclusiveGestures(doubleTap, longPress, singleTap);
  const gesture = useSimultaneousGestures(pan, pinch, rotation, taps);
  return { gesture, displayRotation };
}
