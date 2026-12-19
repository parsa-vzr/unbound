import { useEffect, useState } from 'react';

import { getCurrentRankIndex, getElapsedMs } from '@/lib/progression';

/** Updates only when the derived rank index changes (not every timer tick). */
export function useRankIndex(startedAtMs: number): number {
  const [rankIndex, setRankIndex] = useState(() =>
    getCurrentRankIndex(getElapsedMs(startedAtMs)),
  );

  useEffect(() => {
    const tick = () => {
      const next = getCurrentRankIndex(getElapsedMs(startedAtMs));
      setRankIndex((prev) => (prev === next ? prev : next));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [startedAtMs]);

  return rankIndex;
}