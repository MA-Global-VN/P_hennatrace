/**
 * "Save & add to Photos" / Settings › Auto-save to Photos (product.md §6): write-only access asked at the first save.
 * Same flow as lane 3D's src/features/results/photos.ts (S-12) — TODO(merge 3D): use that one once it is on dev.
 * Jest never loads expo-media-library from here: the port is injected in tests.
 */
import { Linking } from 'react-native';

import type { PhotosOutcome } from './model';

export interface PhotosPort {
  request(): Promise<{ granted: boolean; canAskAgain: boolean }>;
  save(fileUri: string): Promise<void>;
}

export async function saveToPhotosWith(port: PhotosPort, fileUri: string): Promise<PhotosOutcome> {
  let granted = false;
  try {
    granted = (await port.request()).granted;
  } catch {
    granted = false;
  }
  if (!granted) return 'denied';
  try {
    await port.save(fileUri);
    return 'saved';
  } catch (e) {
    return /permission|denied|authori[sz]/i.test(String((e as Error)?.message ?? e)) ? 'denied' : 'failed';
  }
}

/** The phone's port (expo-media-library legacy API, write-only). Loaded lazily so Jest never touches the module. */
function nativePort(): PhotosPort {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const MediaLibrary = require('expo-media-library/legacy') as typeof import('expo-media-library/legacy');
  return {
    async request() {
      const now = await MediaLibrary.getPermissionsAsync(true);
      if (now.granted || !now.canAskAgain) return now;
      return MediaLibrary.requestPermissionsAsync(true);
    },
    save: (uri) => MediaLibrary.saveToLibraryAsync(uri),
  };
}

export const saveToPhotos = (fileUri: string) => saveToPhotosWith(nativePort(), fileUri);

export const openAppSettings = () => void Linking.openSettings().catch(() => undefined);
