import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { RankProgress } from '@/components/RankProgress';
import { ThemedText } from '@/components/themed-text';
import { Fonts, Spacing } from '@/constants/theme';
import { useElapsedMs } from '@/hooks/use-elapsed-ms';
import { progressToNextRank } from '@/lib/progression';
import { formatElapsedParts, pad2, padDays } from '@/lib/format-elapsed';

type ElapsedTimerProps = {
  startedAtMs: number;
  /** When set, shows this elapsed value instead of live time (e.g. relapse count-back). */
  displayElapsedMs?: number | null;
};

function ElapsedTimerInner({ startedAtMs, displayElapsedMs }: ElapsedTimerProps) {
  const liveElapsedMs = useElapsedMs(startedAtMs, displayElapsedMs == null);
  const elapsedMs = displayElapsedMs ?? liveElapsedMs;
  const { days, hours, minutes, seconds } = formatElapsedParts(elapsedMs);
  const { progress, nextIndex } = progressToNextRank(elapsedMs);

  return (
    <View style={styles.wrap}>
      <View style={styles.daysRow}>
        <ThemedText style={styles.days}>{padDays(days)}</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.daysLabel}>
          DAYS
        </ThemedText>
      </View>
      <ThemedText style={styles.hms}>
        {pad2(hours)} : {pad2(minutes)} : {pad2(seconds)}
      </ThemedText>
      <RankProgress progress={progress} nextRankIndex={nextIndex} elapsedMs={elapsedMs} />
    </View>
  );
}

export const ElapsedTimer = memo(ElapsedTimerInner);

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
  },
  daysRow: {
    alignItems: 'center',
    gap: Spacing.half,
  },
  days: {
    fontSize: 72,
    lineHeight: 76,
    fontWeight: '700',
    fontFamily: Fonts.mono,
    letterSpacing: 2,
  },
  daysLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 4,
  },
  hms: {
    fontSize: 20,
    fontFamily: Fonts.mono,
    fontWeight: '500',
    letterSpacing: 2,
    marginBottom: Spacing.two,
  },
});