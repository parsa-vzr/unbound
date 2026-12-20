import { useEffect, useState } from 'react';

import { RANKS } from '@/data/ranks';
import { useJourney } from '@/context/journey-context';
import { getCurrentRankIndex, getElapsedMs } from '@/lib/progression';

export function useRankUnlock(startedAtMs: number | undefined) {
  const { journey, acknowledgeRank } = useJourney();
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!journey || startedAtMs === undefined) {
      return;
    }

    const check = () => {
      const current = getCurrentRankIndex(getElapsedMs(startedAtMs));
      const last = journey.lastCelebratedRankIndex;
      if (current > last) {
        setPendingIndex((prev) => (prev === null ? current : Math.max(prev, current)));
      }
    };

    check();
    const id = setInterval(check, 1000);
    return () => clearInterval(id);
  }, [journey, startedAtMs]);

  const dismiss = async () => {
    if (pendingIndex === null) {
      return;
    }
    await acknowledgeRank(pendingIndex);
    setPendingIndex(null);
  };

  const pendingRank =
    startedAtMs === undefined || pendingIndex === null ? null : RANKS[pendingIndex];

  return { pendingRank, dismissUnlock: dismiss };
}