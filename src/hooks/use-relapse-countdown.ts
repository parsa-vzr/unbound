import { useCallback, useEffect, useRef, useState } from 'react';

function relapseDuration(fromElapsedMs: number): number {
  return Math.min(5000, Math.max(1500, fromElapsedMs / 80));
}

export function useRelapseCountdown(onComplete: () => void | Promise<void>) {
  const [fromElapsedMs, setFromElapsedMs] = useState<number | null>(null);
  const [displayElapsedMs, setDisplayElapsedMs] = useState<number | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const startRelapse = useCallback((elapsedMs: number) => {
    if (elapsedMs <= 0) {
      void onCompleteRef.current();
      return;
    }
    setFromElapsedMs(elapsedMs);
    setDisplayElapsedMs(elapsedMs);
  }, []);

  useEffect(() => {
    if (fromElapsedMs === null) {
      return;
    }

    const duration = relapseDuration(fromElapsedMs);
    const startedAt = performance.now();
    let raf = 0;
    let finished = false;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const remaining = Math.max(0, Math.round(fromElapsedMs * (1 - progress)));
      setDisplayElapsedMs(remaining);

      if (progress < 1) {
        raf = requestAnimationFrame(frame);
        return;
      }

      if (finished) {
        return;
      }
      finished = true;
      setDisplayElapsedMs(0);
      setFromElapsedMs(null);
      void Promise.resolve(onCompleteRef.current()).finally(() => {
        setDisplayElapsedMs(null);
      });
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
    };
  }, [fromElapsedMs]);

  return {
    displayElapsedMs,
    isRelapsing: fromElapsedMs !== null,
    startRelapse,
  };
}