import { useEffect, useState } from 'react';

import { getElapsedMs } from '@/lib/progression';

export function useElapsedMs(startedAtMs: number, tickMs = 1000): number {
  const [nowMs, setNowMs] = useState(Date.now);

  useEffect(() => {
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), tickMs);
    return () => clearInterval(id);
  }, [startedAtMs, tickMs]);

  return getElapsedMs(startedAtMs, nowMs);
}