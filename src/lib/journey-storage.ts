import Storage from 'expo-sqlite/kv-store';

const JOURNEY_KEY = 'journey';

export type JourneyRecord = {
  habitName: string;
  startedAtMs: number;
  hasCompletedOnboarding: boolean;
  lastCelebratedRankIndex: number;
};

function parseJourney(raw: string | null): JourneyRecord | null {
  if (!raw) {
    return null;
  }
  try {
    const data = JSON.parse(raw) as Partial<JourneyRecord>;
    if (
      typeof data.habitName !== 'string' ||
      typeof data.startedAtMs !== 'number' ||
      typeof data.hasCompletedOnboarding !== 'boolean' ||
      typeof data.lastCelebratedRankIndex !== 'number'
    ) {
      return null;
    }
    return {
      habitName: data.habitName.trim(),
      startedAtMs: data.startedAtMs,
      hasCompletedOnboarding: data.hasCompletedOnboarding,
      lastCelebratedRankIndex: data.lastCelebratedRankIndex,
    };
  } catch {
    return null;
  }
}

export async function loadJourney(): Promise<JourneyRecord | null> {
  const raw = await Storage.getItemAsync(JOURNEY_KEY);
  return parseJourney(raw);
}

export async function saveJourney(journey: JourneyRecord): Promise<void> {
  await Storage.setItemAsync(JOURNEY_KEY, JSON.stringify(journey));
}

export async function clearJourney(): Promise<void> {
  await Storage.removeItemAsync(JOURNEY_KEY);
}