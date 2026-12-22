import * as SplashScreen from 'expo-splash-screen';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

import {
  clearJourney,
  loadJourney,
  saveJourney,
  type JourneyRecord,
} from '@/lib/journey-storage';
import { getCurrentRankIndex, getElapsedMs, validateStartDate } from '@/lib/progression';

type JourneyContextValue = {
  hydrated: boolean;
  journey: JourneyRecord | null;
  startJourney: (habitName: string, startedAtMs: number) => Promise<void>;
  renameHabit: (habitName: string) => Promise<void>;
  resetJourney: (startedAtMs?: number) => Promise<void>;
  acknowledgeRank: (rankIndex: number) => Promise<void>;
};

const JourneyContext = createContext<JourneyContextValue | null>(null);

export function JourneyProvider({ children }: PropsWithChildren) {
  const [hydrated, setHydrated] = useState(false);
  const [journey, setJourney] = useState<JourneyRecord | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const stored = await loadJourney();
        if (!cancelled) {
          if (stored && stored.lastCelebratedRankIndex < 0) {
            const currentRank = getCurrentRankIndex(getElapsedMs(stored.startedAtMs));
            const next = { ...stored, lastCelebratedRankIndex: currentRank };
            await saveJourney(next);
            setJourney(next);
          } else {
            setJourney(stored);
          }
        }
      } catch {
        if (!cancelled) {
          setJourney(null);
        }
      } finally {
        if (!cancelled) {
          setHydrated(true);
          await SplashScreen.hideAsync().catch(() => {});
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback(async (next: JourneyRecord | null) => {
    if (next) {
      await saveJourney(next);
    } else {
      await clearJourney();
    }
    setJourney(next);
  }, []);

  const startJourney = useCallback(
    async (habitName: string, startedAtMs: number) => {
      const trimmed = habitName.trim();
      if (!trimmed) {
        throw new Error('Habit name is required');
      }
      const validation = validateStartDate(startedAtMs);
      if (!validation.ok) {
        throw new Error(validation.reason);
      }
      const record: JourneyRecord = {
        habitName: trimmed,
        startedAtMs,
        hasCompletedOnboarding: true,
        lastCelebratedRankIndex: getCurrentRankIndex(getElapsedMs(startedAtMs)),
      };
      await persist(record);
    },
    [persist],
  );

  const renameHabit = useCallback(
    async (habitName: string) => {
      const trimmed = habitName.trim();
      if (!trimmed || !journey) {
        throw new Error('Invalid habit name');
      }
      await persist({ ...journey, habitName: trimmed });
    },
    [journey, persist],
  );

  const resetJourney = useCallback(
    async (startedAtMs: number = Date.now()) => {
      const validation = validateStartDate(startedAtMs);
      if (!validation.ok) {
        throw new Error(validation.reason);
      }
      const habitName = journey?.habitName?.trim() || 'My habit';
      const record: JourneyRecord = {
        habitName,
        startedAtMs,
        hasCompletedOnboarding: true,
        lastCelebratedRankIndex: getCurrentRankIndex(getElapsedMs(startedAtMs)),
      };
      await persist(record);
    },
    [journey?.habitName, persist],
  );

  const acknowledgeRank = useCallback(
    async (rankIndex: number) => {
      if (!journey) {
        return;
      }
      if (rankIndex <= journey.lastCelebratedRankIndex) {
        return;
      }
      await persist({ ...journey, lastCelebratedRankIndex: rankIndex });
    },
    [journey, persist],
  );

  const value = useMemo(
    () => ({
      hydrated,
      journey,
      startJourney,
      renameHabit,
      resetJourney,
      acknowledgeRank,
    }),
    [hydrated, journey, startJourney, renameHabit, resetJourney, acknowledgeRank],
  );

  return <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>;
}

export function useJourney() {
  const ctx = useContext(JourneyContext);
  if (!ctx) {
    throw new Error('useJourney must be used within JourneyProvider');
  }
  return ctx;
}