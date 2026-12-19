import { RANKS } from '@/data/ranks';
import { MS_PER_DAY } from '@/lib/time';

export function getElapsedMs(startedAtMs: number, nowMs: number = Date.now()): number {
  return Math.max(0, nowMs - startedAtMs);
}

export function getCurrentRankIndex(elapsedMs: number): number {
  let index = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (elapsedMs >= RANKS[i].unlockAfterMs) {
      index = i;
    } else {
      break;
    }
  }
  return index;
}

export function getRankByIndex(index: number) {
  return RANKS[Math.min(Math.max(index, 0), RANKS.length - 1)];
}

export function getNextRankIndex(currentIndex: number): number | null {
  const next = currentIndex + 1;
  return next < RANKS.length ? next : null;
}

export function progressToNextRank(elapsedMs: number): {
  currentIndex: number;
  nextIndex: number | null;
  progress: number;
} {
  const currentIndex = getCurrentRankIndex(elapsedMs);
  const nextIndex = getNextRankIndex(currentIndex);

  if (nextIndex === null) {
    return { currentIndex, nextIndex, progress: 1 };
  }

  const currentThreshold = RANKS[currentIndex].unlockAfterMs;
  const nextThreshold = RANKS[nextIndex].unlockAfterMs;
  const span = nextThreshold - currentThreshold;
  const progress = span <= 0 ? 1 : Math.min(1, Math.max(0, (elapsedMs - currentThreshold) / span));

  return { currentIndex, nextIndex, progress };
}

export type StartDateValidation =
  | { ok: true }
  | { ok: false; reason: 'future' | 'too_old' | 'invalid' };

export function validateStartDate(ms: number, nowMs: number = Date.now()): StartDateValidation {
  if (!Number.isFinite(ms)) {
    return { ok: false, reason: 'invalid' };
  }
  if (ms > nowMs) {
    return { ok: false, reason: 'future' };
  }
  const oldest = nowMs - 50 * 365 * MS_PER_DAY;
  if (ms < oldest) {
    return { ok: false, reason: 'too_old' };
  }
  return { ok: true };
}

export function formatMilestoneDays(unlockAfterMs: number): string {
  const days = unlockAfterMs / MS_PER_DAY;
  if (days === 0) {
    return 'Start';
  }
  if (Number.isInteger(days)) {
    return `Day ${days}`;
  }
  return `Day ${days}`;
}