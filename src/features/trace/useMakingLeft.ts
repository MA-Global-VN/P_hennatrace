import { useEffect, useRef, useState } from 'react';

import { makingLeftMs } from './model';

/**
 * "about N min left" while the video is made: time since making started + encoder progress → ms left (null = too early).
 * Fallback until 2D's snapshot.etaMs is on dev (TraceScreen prefers it).
 */
export function useMakingLeft(making: boolean, progress: number): number | null {
  const since = useRef<number | null>(null);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!making) {
      since.current = null;
      return;
    }
    since.current ??= Date.now();
    const start = since.current;
    // Read the clock outside render; a timer callback (not the effect body) updates the line.
    const id = setTimeout(() => setLeft(makingLeftMs(progress, Date.now() - start)), 0);
    return () => clearTimeout(id);
  }, [making, progress]);
  return making ? left : null;
}
