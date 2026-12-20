import { useEffect, useState } from 'react';

import { getElapsedMs } from '@/lib/progression';

export function useElapsedMs(startedAtMs: number, active = true, tickMs = 1000): number {
  const [nowMs, setNowMs] = useState(Date.now);

  useEffect(() => {
    if (!active) {
      return;
    }
    const id = setInterval(() => setNowMs(Date.now()), tickMs);
    return () => clearInterval(id);
  }, [startedAtMs, tickMs, active]);

  return getElapsedMs(startedAtMs, nowMs);
}